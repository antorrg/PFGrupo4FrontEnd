import {
  ExclamationTriangleIcon,
  ArrowPathIcon,
  HomeIcon,
  ArrowLeftIcon,
} from "@heroicons/react/24/outline";

const ErrorFallback = ({
  statusCode = "ERROR",
  title = "Algo salió mal",
  message = "Ocurrió un error inesperado al cargar esta vista. Puedes intentar recargar o volver al inicio.",
  details = null,
  onRetry,
  onGoBack,
  onGoHome,
}) => {
  const showDetails = Boolean(import.meta.env.DEV && details);

  return (
    <main
      role="alert"
      className="flex-1 w-full min-h-[70vh] flex items-center justify-center px-4 py-12 bg-gray-50 dark:bg-primary"
    >
      <div className="relative w-full max-w-xl rounded-2xl border border-secondary/30 dark:border-secondary/60 bg-white dark:bg-[#0B0120] shadow-2xl overflow-hidden">
        <div className="h-2 w-full bg-gradient-to-r from-violet-600 via-secondary to-accent" />

        <div className="p-8 sm:p-10 flex flex-col items-center text-center">
          <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-secondary/10 dark:bg-secondary/25 border border-secondary/30 mb-5">
            <ExclamationTriangleIcon className="w-9 h-9 text-accent" aria-hidden="true" />
          </div>

          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase bg-secondary/15 dark:bg-secondary/40 text-secondary dark:text-accent mb-3">
            {statusCode}
          </span>

          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-primary dark:text-white">
            {title}
          </h1>

          <p className="mt-3 text-sm sm:text-base text-gray-600 dark:text-gray-300 max-w-md leading-relaxed">
            {message}
          </p>

          {showDetails && (
            <details className="mt-5 w-full text-left rounded-xl bg-gray-100 dark:bg-primary/80 border border-secondary/20 p-3 text-xs text-gray-700 dark:text-gray-300">
              <summary className="cursor-pointer font-semibold text-secondary dark:text-accent select-none">
                Detalles técnicos (solo desarrollo)
              </summary>
              <pre className="mt-2 whitespace-pre-wrap break-words font-mono text-[11px] max-h-40 overflow-auto">
                {details}
              </pre>
            </details>
          )}

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 w-full">
            {onRetry && (
              <button
                type="button"
                onClick={onRetry}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-violet-600 to-orange-500 hover:brightness-110 transition shadow-md cursor-pointer"
              >
                <ArrowPathIcon className="w-4 h-4" aria-hidden="true" />
                Reintentar
              </button>
            )}

            {onGoBack && (
              <button
                type="button"
                onClick={onGoBack}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm text-primary dark:text-white border border-secondary/40 hover:bg-secondary/10 dark:hover:bg-secondary/30 transition cursor-pointer"
              >
                <ArrowLeftIcon className="w-4 h-4" aria-hidden="true" />
                Volver atrás
              </button>
            )}

            {onGoHome && (
              <button
                type="button"
                onClick={onGoHome}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm text-white bg-secondary hover:bg-secondary/90 transition shadow-md cursor-pointer"
              >
                <HomeIcon className="w-4 h-4" aria-hidden="true" />
                Ir al inicio
              </button>
            )}
          </div>
        </div>
      </div>
    </main>
  );
};

export default ErrorFallback;
