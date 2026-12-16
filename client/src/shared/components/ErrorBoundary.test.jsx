import { useState } from "react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router-dom";
import ErrorBoundary from "./ErrorBoundary";
import RouteErrorBoundary from "../../app/router/RouteErrorBoundary";

const BrokenChild = ({ shouldThrow }) => {
  if (shouldThrow) {
    throw new Error("Fallo simulado en render");
  }
  return <div>Contenido OK</div>;
};

describe("ErrorBoundary y RouteErrorBoundary", () => {
  beforeEach(() => {
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it("ErrorBoundary captura errores de render y permite recuperar al pulsar Reintentar", () => {
    const onResetSpy = vi.fn();

    const Wrapper = () => {
      const [shouldThrow, setShouldThrow] = useState(true);
      return (
        <ErrorBoundary
          onReset={() => {
            onResetSpy();
            setShouldThrow(false);
          }}
        >
          <BrokenChild shouldThrow={shouldThrow} />
        </ErrorBoundary>
      );
    };

    render(<Wrapper />);

    expect(screen.getByRole("alert")).toBeTruthy();
    expect(screen.getByText("ERROR DE APLICACIÓN")).toBeTruthy();
    expect(screen.getByText("¡Ups! Ocurrió un fallo inesperado")).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: /Reintentar/i }));

    expect(onResetSpy).toHaveBeenCalledOnce();
    expect(screen.getByText("Contenido OK")).toBeTruthy();
  });

  it("RouteErrorBoundary captura errores lanzados por una ruta manteniendo el estilo GameWorld", () => {
    const BoomRoute = () => {
      throw new Error("Error de ruta simulado");
    };

    const router = createMemoryRouter(
      [
        {
          path: "/boom",
          element: <BoomRoute />,
          errorElement: <RouteErrorBoundary />,
        },
      ],
      { initialEntries: ["/boom"] }
    );

    render(<RouterProvider router={router} />);

    expect(screen.getByRole("alert")).toBeTruthy();
    expect(screen.getByText("ERROR DE RUTA")).toBeTruthy();
    expect(screen.getByText("No pudimos mostrar esta sección")).toBeTruthy();
    expect(screen.getByRole("button", { name: /Volver atrás/i })).toBeTruthy();
    expect(screen.getByRole("button", { name: /Ir al inicio/i })).toBeTruthy();
  });

  it("RouteErrorBoundary muestra vista 404 cuando React Router lanza una respuesta 404", () => {
    const router = createMemoryRouter(
      [
        {
          path: "/solo-existe-esta",
          element: <div>OK</div>,
          errorElement: <RouteErrorBoundary />,
        },
      ],
      { initialEntries: ["/ruta-inexistente"] }
    );

    render(<RouterProvider router={router} />);

    expect(screen.getByRole("alert")).toBeTruthy();
    expect(screen.getByText("404")).toBeTruthy();
    expect(screen.getByText("Página no encontrada")).toBeTruthy();
  });
});
