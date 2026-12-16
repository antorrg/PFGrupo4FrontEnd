import { Component } from "react";
import ErrorFallback from "./ErrorFallback";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
    };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    if (import.meta.env.DEV) {
      console.error("ErrorBoundary capturó un error:", error, errorInfo);
    }
    if (typeof this.props.onError === "function") {
      this.props.onError(error, errorInfo);
    }
  }

  handleRetry = () => {
    if (typeof this.props.onReset === "function") {
      this.props.onReset();
    }
    this.setState({ hasError: false, error: null });
  };

  handleGoHome = () => {
    this.setState({ hasError: false, error: null });
    window.location.assign("/home");
  };

  render() {
    if (this.state.hasError) {
      const errorDetails = this.state.error
        ? `${this.state.error.name || "Error"}: ${this.state.error.message || ""}`
        : null;

      return (
        <ErrorFallback
          statusCode="ERROR DE APLICACIÓN"
          title="¡Ups! Ocurrió un fallo inesperado"
          message="Un componente dejó de responder correctamente. Puedes reintentar o volver al inicio de GameWorld."
          details={errorDetails}
          onRetry={this.handleRetry}
          onGoHome={this.handleGoHome}
        />
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
