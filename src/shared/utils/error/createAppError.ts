import type { ErrorCode } from './ErrorCodes';

/**
 * Interfaz para objetos de error con código estandarizado.
 */
export interface AppError extends Error {
  code: ErrorCode;
  details?: unknown;
  timestamp: number;
  context?: Record<string, string>;
}

/**
 * Factoría para crear errores estandarizados de la aplicación.
 * Asegura que todos los errores tengan metadatos consistentes.
 */
export const createAppError = (
  code: ErrorCode,
  message: string,
  details?: unknown,
  context?: Record<string, string>
): AppError => {
  const error: AppError = new Error(message) as AppError;
  error.code = code;
  error.details = details;
  error.timestamp = Date.now();
  error.context = context;

  return error;
};

/**
 * Verifica si un error es una instancia de AppError.
 */
export const isAppError = (error: unknown): error is AppError => {
  return (
    error instanceof Error &&
    'code' in error &&
    'timestamp' in error &&
    typeof (error as AppError).code === 'string' &&
    typeof (error as AppError).timestamp === 'number'
  );
};

/**
 * Verifica si un error indica que se excedió la cuota de almacenamiento.
 */
export const isStorageQuotaExceeded = (error: unknown): boolean => {
  if (!isAppError(error)) {
    return false;
  }
  return error.code === 'STORAGE_QUOTA_EXCEEDED';
};
