import { type ReactNode } from 'react';
import { Card } from '@presentation/components/ui/Card';
import { Button } from '@presentation/components/ui/Button';
import { Link } from 'react-router-dom';

interface Props {
  message: string;
  onReset?: () => void;
  onRetry?: () => void;
  route?: string;
}

/**
 * Componente de fallback para rutas que encuentran errores.
 * Muestra un mensaje claro y opciones de acción.
 */
const ErrorFallback = ({ message, onReset, onRetry, route }: Props): ReactNode => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] p-4">
      <Card className="max-w-md w-full p-6 text-center">
        <div className="flex flex-col items-center gap-4">
          <div
            className="w-16 h-16 bg-terracotta rounded-full flex items-center justify-center"
            aria-hidden="true"
          >
            <span className="text-white text-2xl">⚠️</span>
          </div>
          
          <h2 className="text-xl font-semibold text-ink">
            Error al cargar esta página
          </h2>
          
          <p className="text-secondary">
            {message}
          </p>
          
          <div className="flex flex-col gap-3 w-full">
            {onRetry && (
              <Button onClick={onRetry} variant="primary">
                Reintentar
              </Button>
            )}
            
            {route && (
              <Link to={route} className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-botanical rounded-lg hover:bg-botanical/90 transition-colors">
                Volver al inicio
              </Link>
            )}
            
            {onReset && (
              <Button onClick={onReset} variant="secondary">
                Restaurar estado
              </Button>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
};

export { ErrorFallback };
