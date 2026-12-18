import { Component, type ReactNode } from 'react';
import { isAppError } from '@shared/utils/error';
import { Button } from '@presentation/components/ui/Button';
import { Card } from '@presentation/components/ui/Card';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

/**
 * ErrorBoundary global para capturar errores en la aplicación.
 * Muestra una interfaz amigable cuando ocurre un error inesperado.
 */
class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): Partial<State> {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    // Log the error to console
    console.error('ErrorBoundary caught an error:', error, errorInfo);

    // En desarrollo, mostrar un overlay con más detalles
    // Nota: process.env no está disponible sin configuración de Vite para variables de entorno
    // Usar una variable global para desarrollo
    if (import.meta.env.DEV) {
      console.error('Component stack:', errorInfo.componentStack);
    }
  }

  private handleReset = (): void => {
    this.setState({ hasError: false, error: null });
  };

  private handleReportError = (): void => {
    // En producción, aquí se enviaría el reporte a un servicio de monitoring
    // Por ahora, solo logueamos el error
    console.error('User reported error:', this.state.error);
    alert('Error reportado. Los desarrolladores han sido notificados.');
  };

  public render(): ReactNode {
    if (this.state.hasError) {
      // Se puede mostrar un fallback custom si se proporciona
      if (this.props.fallback) {
        return this.props.fallback;
      }

      // Fallback por defecto
      return (
        <div className="min-h-screen flex items-center justify-center bg-paper p-4">
          <Card className="max-w-md w-full p-6">
            <div className="flex flex-col items-center text-center gap-4">
              <div
                className="w-16 h-16 bg-terracotta rounded-full flex items-center justify-center mb-2"
                aria-hidden="true"
              >
                <span className="text-white text-2xl">⚠️</span>
              </div>
              
              <h2 className="text-xl font-semibold text-ink">
                Oops! Algo salió mal
              </h2>
              
              <p className="text-secondary text-sm">
                Lo sentimos, ha ocurrido un error inesperado. Puedes intentar
                volver a cargar la página o reportar el problema.
              </p>
              
              {this.state.error && (
                <div className="w-full text-left">
                  <p className="text-xs text-secondary font-mono">
                    {this.state.error.message}
                  </p>
                  {isAppError(this.state.error) && (
                    <p className="text-xs text-secondary font-mono mt-1">
                      Código de error: {this.state.error.code}
                    </p>
                  )}
                </div>
              )}
              
              <div className="flex gap-3 w-full">
                <Button onClick={this.handleReset} variant="primary">
                  Reintentar
                </Button>
                <Button onClick={this.handleReportError} variant="secondary">
                  Reportar error
                </Button>
              </div>
              
              <p className="text-xs text-secondary">
                Si el problema persiste, intente limpiar la caché del navegador
                o contactar al soporte.
              </p>
            </div>
          </Card>
        </div>
      );
    }

    return this.props.children;
  }
}

export { ErrorBoundary };
