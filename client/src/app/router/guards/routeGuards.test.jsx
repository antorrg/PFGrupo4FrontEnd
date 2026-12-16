import { Suspense } from "react";
import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup, waitFor } from "@testing-library/react";
import { MemoryRouter, Routes, Route, createMemoryRouter, RouterProvider } from "react-router-dom";
import { AuthContext } from "../../../features/auth/context/AuthContext";
import { clientRoutes } from "../client.routes";
import RequireAuth from "./RequireAuth";
import RequireRole from "./RequireRole";

const renderWithRouter = (authValue, initialEntry) => {
  return render(
    <AuthContext.Provider value={authValue}>
      <MemoryRouter initialEntries={[initialEntry]}>
        <Routes>
          <Route path="/home" element={<div>Home Public</div>} />
          <Route element={<RequireAuth />}>
            <Route path="/checkout/Succesfull" element={<div>Checkout OK</div>} />
            <Route element={<RequireRole allowedRoles={[0, 2]} />}>
              <Route path="/perfil/games" element={<div>Admin Panel</div>} />
            </Route>
          </Route>
        </Routes>
      </MemoryRouter>
    </AuthContext.Provider>
  );
};

describe("Route Guards (RequireAuth y RequireRole)", () => {
  afterEach(() => {
    cleanup();
  });

  it("RequireAuth no redirige mientras isAuthLoading es true (evita cortar retorno de Mercado Pago)", () => {
    renderWithRouter(
      { user: null, isAuthenticated: false, isAuthLoading: true },
      "/checkout/Succesfull?payment_id=123"
    );
    expect(screen.queryByText("Home Public")).toBeNull();
    expect(screen.queryByText("Checkout OK")).toBeNull();
  });

  it("RequireAuth redirige a /home si el usuario no está autenticado", () => {
    renderWithRouter(
      { user: null, isAuthenticated: false, isAuthLoading: false },
      "/checkout/Succesfull"
    );
    expect(screen.getByText("Home Public")).toBeTruthy();
  });

  it("RequireAuth permite acceso al checkout si el usuario está autenticado", () => {
    renderWithRouter(
      { user: { id: "u-1", role: 1 }, isAuthenticated: true, isAuthLoading: false },
      "/checkout/Succesfull"
    );
    expect(screen.getByText("Checkout OK")).toBeTruthy();
  });

  it("RequireRole bloquea a usuarios regulares (role 1) y permite admin (0) y superadmin (2)", () => {
    renderWithRouter(
      { user: { id: "u-1", role: 1 }, isAuthenticated: true, isAuthLoading: false },
      "/perfil/games"
    );
    expect(screen.getByText("Home Public")).toBeTruthy();
    cleanup();

    renderWithRouter(
      { user: { id: "a-1", role: 0 }, isAuthenticated: true, isAuthLoading: false },
      "/perfil/games"
    );
    expect(screen.getByText("Admin Panel")).toBeTruthy();
    cleanup();

    renderWithRouter(
      { user: { id: "s-1", role: 2 }, isAuthenticated: true, isAuthLoading: false },
      "/perfil/games"
    );
    expect(screen.getByText("Admin Panel")).toBeTruthy();
  });

  it("clientRoutes renderiza SettingsPage (Editar Usuario) en /perfil cuando el usuario está autenticado", async () => {
    const router = createMemoryRouter(clientRoutes, {
      initialEntries: ["/perfil"],
    });

    render(
      <AuthContext.Provider
        value={{
          user: {
            id: "u-1",
            email: "cliente@test.com",
            role: 1,
            given_name: "Ana",
            nickname: "ana",
            country: "AR",
            picture: "",
            sub: "",
          },
          isAuthenticated: true,
          isAdmin: false,
          isAuthLoading: false,
          refreshUser: async () => {},
          logout: async () => {},
        }}
      >
        <Suspense fallback={<div>Cargando ruta...</div>}>
          <RouterProvider router={router} />
        </Suspense>
      </AuthContext.Provider>
    );

    await waitFor(() => {
      expect(screen.getByText("Editar Usuario")).toBeTruthy();
    });
  });
});
