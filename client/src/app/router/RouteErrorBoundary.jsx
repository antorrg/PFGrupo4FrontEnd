import { isRouteErrorResponse, useNavigate, useRouteError } from "react-router-dom";
import ErrorFallback from "../../shared/components/ErrorFallback";

const getRouteErrorContent = (error) => {
  if (isRouteErrorResponse(error)) {
    if (error.status === 404) {
      return {
        statusCode: "404",
        title: "Página no encontrada",
        message:
          "La ruta que intentaste abrir no existe o fue movida dentro de GameWorld.",
        details: error.statusText || error.data?.message || null,
      };
    }

    if (error.status === 401 || error.status === 403) {
      return {
        statusCode: String(error.status),
        title: "Acceso restringido",
        message: "No tienes permisos para acceder a esta sección o tu sesión expiró.",
        details: error.statusText || error.data?.message || null,
      };
    }

    return {
      statusCode: String(error.status || "ERROR"),
      title: "Error al cargar la ruta",
      message:
        error.data?.message ||
        "No pudimos completar la navegación solicitada. Intenta recargar en unos segundos.",
      details: error.statusText || null,
    };
  }

  const isChunkError =
    error instanceof Error &&
    /dynamically imported module|chunk|loading css/i.test(error.message);

  if (isChunkError) {
    return {
      statusCode: "ACTUALIZACIÓN",
      title: "Nueva versión disponible",
      message:
        "No se pudo cargar un módulo de esta pantalla. Recarga la página para obtener la última versión.",
      details: error.message,
    };
  }

  return {
    statusCode: "ERROR DE RUTA",
    title: "No pudimos mostrar esta sección",
    message:
      "Ocurrió un problema inesperado en esta pantalla. Puedes reintentar, volver atrás o regresar al catálogo.",
    details: error instanceof Error ? `${error.name}: ${error.message}` : String(error || ""),
  };
};

const RouteErrorBoundary = () => {
  const error = useRouteError();
  const navigate = useNavigate();

  const { statusCode, title, message, details } = getRouteErrorContent(error);

  return (
    <ErrorFallback
      statusCode={statusCode}
      title={title}
      message={message}
      details={details}
      onRetry={() => window.location.reload()}
      onGoBack={() => navigate(-1)}
      onGoHome={() => navigate("/home")}
    />
  );
};

export default RouteErrorBoundary;
