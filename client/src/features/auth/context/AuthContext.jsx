import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { useAuth0 } from "@auth0/auth0-react";
import {
  exchangeAuth0Session,
  fetchCurrentUser,
  loginWithPassword,
  logoutSession,
  registerWithPassword,
} from "../services/authService";
import { getErrorMessage, setUnauthorizedHandler } from "../../../shared/api/apiClient";
import { showError, showInfo, showSuccess } from "../../../shared/utils/notifications";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const {
    user: auth0User,
    isAuthenticated: isAuth0Authenticated,
    isLoading: isAuth0Loading,
    error: auth0Error,
    getIdTokenClaims,
    logout: auth0Logout,
  } = useAuth0();

  const [user, setUser] = useState(null);
  const [sessionChecked, setSessionChecked] = useState(false);
  const [isExchangingAuth0, setIsExchangingAuth0] = useState(false);
  const auth0SyncedSubRef = useRef(null);
  const isAuth0CallbackRef = useRef(
    typeof window !== "undefined" &&
      /[?&]code=/.test(window.location.search) &&
      /[?&]state=/.test(window.location.search)
  );

  // Limpia residuos de versiones anteriores que guardaban el JWT en localStorage
  useEffect(() => {
    localStorage.removeItem("validToken");
    localStorage.removeItem("loginUser");
  }, []);

  const refreshUser = useCallback(async () => {
    try {
      const currentUser = await fetchCurrentUser();
      setUser(currentUser);
      return currentUser;
    } catch {
      setUser(null);
      return null;
    }
  }, []);

  // Hidrata la sesión desde la cookie HttpOnly al montar (sobrevive F5 y retorno de Mercado Pago)
  useEffect(() => {
    let active = true;
    const bootstrapSession = async () => {
      try {
        const currentUser = await fetchCurrentUser();
        if (active) setUser(currentUser);
      } catch {
        if (active) setUser(null);
      } finally {
        if (active) setSessionChecked(true);
      }
    };
    bootstrapSession();
    return () => {
      active = false;
    };
  }, []);

  // Intercambia sesión de Auth0 -> Cookie HttpOnly propia del backend (Session Exchange)
  useEffect(() => {
    if (!sessionChecked || isAuth0Loading) return;
    if (!isAuth0Authenticated || !auth0User) return;
    if (user || auth0SyncedSubRef.current === auth0User.sub) return;

    let cancelled = false;
    const syncAuth0 = async () => {
      setIsExchangingAuth0(true);
      auth0SyncedSubRef.current = auth0User.sub;
      try {
        const claims = await getIdTokenClaims();
        const idToken = claims?.__raw;
        const backendUser = await exchangeAuth0Session({ idToken, user: auth0User });
        if (!cancelled && backendUser) {
          setUser(backendUser);
          showSuccess("Usuario logueado con éxito");
        }
      } catch (error) {
        auth0SyncedSubRef.current = null;
        if (!cancelled) {
          showError(getErrorMessage(error, "Error al iniciar sesión con Auth0"));
        }
      } finally {
        setIsExchangingAuth0(false);
      }
    };

    syncAuth0();
    return () => {
      cancelled = true;
    };
  }, [
    sessionChecked,
    isAuth0Loading,
    isAuth0Authenticated,
    auth0User,
    user,
    getIdTokenClaims,
  ]);

  // Manejo centralizado de 401 desde apiClient (sin recargas infinitas)
  useEffect(() => {
    setUnauthorizedHandler(() => {
      setUser((prev) => {
        if (prev) {
          showInfo("Tu sesión expiró. Por favor iniciá sesión nuevamente.");
        }
        return null;
      });
    });

    return () => setUnauthorizedHandler(null);
  }, []);

  const login = useCallback(async ({ email, password }) => {
    try {
      const loggedUser = await loginWithPassword({ email, password });
      setUser(loggedUser);
      showSuccess("Usuario logueado con éxito");
      return loggedUser;
    } catch (error) {
      showError(getErrorMessage(error, "No se pudo iniciar sesión"));
      return null;
    }
  }, []);

  const register = useCallback(async ({ email, password }) => {
    try {
      const createdUser = await registerWithPassword({ email, password });
      setUser(createdUser);
      showSuccess("Usuario registrado con éxito");
      return createdUser;
    } catch (error) {
      showError(getErrorMessage(error, "No se pudo crear el usuario"));
      return null;
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      await logoutSession();
    } catch {
      // Aunque falle la red, limpiamos el estado local
    } finally {
      auth0SyncedSubRef.current = null;
      setUser(null);
      if (isAuth0Authenticated) {
        auth0Logout({ logoutParams: { returnTo: window.location.origin } });
      }
    }
  }, [isAuth0Authenticated, auth0Logout]);

  const waitingForAuth0 =
    !user && !auth0Error && isAuth0CallbackRef.current && isAuth0Loading;
  const isAuthLoading = !user && (!sessionChecked || waitingForAuth0 || isExchangingAuth0);
  const isAuthenticated = Boolean(user);
  const isAdmin = Boolean(user && [0, 2].includes(user.role));

  const value = useMemo(
    () => ({
      user,
      isAuthenticated,
      isAdmin,
      isAuthLoading,
      login,
      register,
      logout,
      refreshUser,
    }),
    [user, isAuthenticated, isAdmin, isAuthLoading, login, register, logout, refreshUser]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth debe usarse dentro de un AuthProvider");
  }
  return ctx;
};
