import axios from "axios";

const AUTH_EXEMPT_PATHS = ["/user/me", "/user/login", "/user/auth0", "/user/logout"];

let unauthorizedHandler = null;

export const setUnauthorizedHandler = (handler) => {
  unauthorizedHandler = typeof handler === "function" ? handler : null;
};

const isAuthExemptRequest = (config = {}) => {
  if (config.skipAuthInterceptor) return true;
  const url = String(config.url || "");
  if (AUTH_EXEMPT_PATHS.some((path) => url.startsWith(path))) {
    return true;
  }
  if (url === "/user" && String(config.method || "").toLowerCase() === "post") {
    return true;
  }
  return false;
};

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "/api",
  withCredentials: true,
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    if (status === 401 && !isAuthExemptRequest(error.config)) {
      if (unauthorizedHandler) {
        unauthorizedHandler(error);
      }
    }
    return Promise.reject(error);
  }
);

export const getErrorMessage = (error, fallback = "Ocurrió un error inesperado") => {
  return (
    error?.response?.data?.error ||
    (typeof error?.response?.data === "string" ? error.response.data : null) ||
    error?.message ||
    fallback
  );
};

export default apiClient;
