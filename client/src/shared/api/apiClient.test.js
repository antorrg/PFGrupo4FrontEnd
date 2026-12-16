import { describe, it, expect, vi, beforeEach } from "vitest";
import apiClient, {
  getErrorMessage,
  setUnauthorizedHandler,
} from "./apiClient";

describe("apiClient", () => {
  beforeEach(() => {
    setUnauthorizedHandler(null);
  });

  it("configura withCredentials=true y baseURL por defecto en /api", () => {
    expect(apiClient.defaults.withCredentials).toBe(true);
    expect(apiClient.defaults.baseURL).toBe("/api");
  });

  it("extrae mensajes de error con prioridad response.data.error > string > message > fallback", () => {
    expect(getErrorMessage({ response: { data: { error: "Token inválido" } } })).toBe(
      "Token inválido"
    );
    expect(getErrorMessage({ response: { data: "Error plano" } })).toBe("Error plano");
    expect(getErrorMessage({ message: "Network Error" })).toBe("Network Error");
    expect(getErrorMessage({}, "Fallback")).toBe("Fallback");
  });

  it("invoca unauthorizedHandler en 401 de rutas protegidas pero ignora /user/me y /user/login", async () => {
    const handler = vi.fn();
    setUnauthorizedHandler(handler);

    const rejectedInterceptor = apiClient.interceptors.response.handlers[0].rejected;

    await expect(
      rejectedInterceptor({
        response: { status: 401 },
        config: { url: "/user/me", method: "get" },
      })
    ).rejects.toBeDefined();
    expect(handler).not.toHaveBeenCalled();

    await expect(
      rejectedInterceptor({
        response: { status: 401 },
        config: { url: "/user/login", method: "post" },
      })
    ).rejects.toBeDefined();
    expect(handler).not.toHaveBeenCalled();

    await expect(
      rejectedInterceptor({
        response: { status: 401 },
        config: { url: "/createShoppingCart", method: "post" },
      })
    ).rejects.toBeDefined();
    expect(handler).toHaveBeenCalledOnce();
  });
});
