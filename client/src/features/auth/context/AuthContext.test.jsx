import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, waitFor, fireEvent, cleanup } from "@testing-library/react";
import { AuthProvider, useAuth } from "./AuthContext";

const mockAuth0 = vi.hoisted(() => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,
  getIdTokenClaims: vi.fn(),
  logout: vi.fn(),
}));

const mockAuthService = vi.hoisted(() => ({
  fetchCurrentUser: vi.fn(),
  loginWithPassword: vi.fn(),
  registerWithPassword: vi.fn(),
  exchangeAuth0Session: vi.fn(),
  logoutSession: vi.fn(),
}));

vi.mock("@auth0/auth0-react", () => ({
  useAuth0: () => mockAuth0,
}));

vi.mock("../services/authService", () => mockAuthService);
vi.mock("../../../shared/utils/notifications", () => ({
  showSuccess: vi.fn(),
  showError: vi.fn(),
  showInfo: vi.fn(),
}));

const Probe = () => {
  const { user, isAuthenticated, isAdmin, isAuthLoading, login, logout } = useAuth();
  if (isAuthLoading) return <div>loading</div>;
  return (
    <div>
      <div data-testid="auth-status">{isAuthenticated ? user.email : "guest"}</div>
      <div data-testid="admin-status">{isAdmin ? "admin" : "client"}</div>
      <button onClick={() => login({ email: "local@test.com", password: "Password1!" })}>
        do-login
      </button>
      <button onClick={() => logout()}>do-logout</button>
    </div>
  );
};

describe("AuthContext", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
    mockAuth0.user = null;
    mockAuth0.isAuthenticated = false;
    mockAuth0.isLoading = false;
  });

  afterEach(() => {
    cleanup();
  });

  it("hidrata sesión desde /user/me (cookie HttpOnly), limpia localStorage legacy y reconoce rol superadmin (2)", async () => {
    localStorage.setItem("validToken", "legacy-jwt");
    localStorage.setItem("loginUser", JSON.stringify({ token: "legacy-jwt" }));

    mockAuthService.fetchCurrentUser.mockResolvedValueOnce({
      id: "su-1",
      email: "super@test.com",
      role: 2,
    });

    render(
      <AuthProvider>
        <Probe />
      </AuthProvider>
    );

    await waitFor(() => {
      expect(screen.getByTestId("auth-status").textContent).toBe("super@test.com");
    });
    expect(screen.getByTestId("admin-status").textContent).toBe("admin");
    expect(localStorage.getItem("validToken")).toBeNull();
    expect(localStorage.getItem("loginUser")).toBeNull();
  });

  it("intercambia id_token de Auth0 mediante Session Exchange cuando no hay cookie activa", async () => {
    mockAuthService.fetchCurrentUser.mockRejectedValueOnce(new Error("401"));
    mockAuth0.isAuthenticated = true;
    mockAuth0.user = { sub: "google-oauth2|123", email: "oauth@test.com" };
    mockAuth0.getIdTokenClaims.mockResolvedValueOnce({ __raw: "signed-auth0-id-token" });
    mockAuthService.exchangeAuth0Session.mockResolvedValueOnce({
      id: "u-oauth",
      email: "oauth@test.com",
      role: 1,
    });

    render(
      <AuthProvider>
        <Probe />
      </AuthProvider>
    );

    await waitFor(() => {
      expect(screen.getByTestId("auth-status").textContent).toBe("oauth@test.com");
    });
    expect(mockAuthService.exchangeAuth0Session).toHaveBeenCalledWith({
      idToken: "signed-auth0-id-token",
      user: mockAuth0.user,
    });
  });

  it("permite login propio en memoria sin guardar JWT en localStorage y logout limpio", async () => {
    mockAuthService.fetchCurrentUser.mockRejectedValueOnce(new Error("401"));
    mockAuthService.loginWithPassword.mockResolvedValueOnce({
      id: "u-1",
      email: "local@test.com",
      role: 1,
    });
    mockAuthService.logoutSession.mockResolvedValueOnce(undefined);

    render(
      <AuthProvider>
        <Probe />
      </AuthProvider>
    );

    await waitFor(() => {
      expect(screen.getByTestId("auth-status").textContent).toBe("guest");
    });

    fireEvent.click(screen.getByText("do-login"));
    await waitFor(() => {
      expect(screen.getByTestId("auth-status").textContent).toBe("local@test.com");
    });
    expect(localStorage.getItem("validToken")).toBeNull();

    fireEvent.click(screen.getByText("do-logout"));
    await waitFor(() => {
      expect(screen.getByTestId("auth-status").textContent).toBe("guest");
    });
    expect(mockAuthService.logoutSession).toHaveBeenCalledOnce();
  });

  it("no queda bloqueado en loading si Auth0 sigue cargando pero /user/me ya hidrató al usuario", async () => {
    mockAuth0.isLoading = true;
    mockAuthService.fetchCurrentUser.mockResolvedValueOnce({
      id: "u-local",
      email: "local@test.com",
      role: 1,
    });

    render(
      <AuthProvider>
        <Probe />
      </AuthProvider>
    );

    await waitFor(() => {
      expect(screen.getByTestId("auth-status").textContent).toBe("local@test.com");
    });
  });
});
