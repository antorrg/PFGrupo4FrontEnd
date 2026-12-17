import { describe, it, expect, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { AuthContext } from "../../../features/auth/context/AuthContext";
import { CartContext } from "../../../features/cart/context/CartContext";
import NavBar from "./NavBar";

const renderNavBar = (initialPath = "/", cart = []) => {
  return render(
    <AuthContext.Provider
      value={{
        user: null,
        isAuthenticated: false,
        isAdmin: false,
        isAuthLoading: false,
      }}
    >
      <CartContext.Provider value={{ cart }}>
        <MemoryRouter initialEntries={[initialPath]}>
          <NavBar />
          <Routes>
            <Route path="/" element={<div>Landing</div>} />
            <Route path="/home" element={<div>Home View</div>} />
            <Route path="/carrito" element={<div>Cart View</div>} />
          </Routes>
        </MemoryRouter>
      </CartContext.Provider>
    </AuthContext.Provider>
  );
};

describe("NavBar mobile menu", () => {
  afterEach(() => {
    cleanup();
  });

  it("abre el menú hamburguesa, navega a Home y se cierra automáticamente", () => {
    renderNavBar("/", [{ id: "g-1", quantity: 2 }]);

    const toggle = screen.getByRole("button", { name: "Abrir menú" });
    fireEvent.click(toggle);

    expect(screen.getByRole("button", { name: "Cerrar menú" })).toBeTruthy();

    const homeButton = screen.getByRole("button", { name: /Home/i });
    fireEvent.click(homeButton);

    expect(screen.getByText("Home View")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Abrir menú" })).toBeTruthy();
  });
});
