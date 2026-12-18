/**
 * Código de error estandarizado para la aplicación.
 * Permite identificar, manejar y reportar errores de forma consistente.
 */
export const ErrorCode = {
  // Almacenamiento
  STORAGE_QUOTA_EXCEEDED: 'STORAGE_QUOTA_EXCEEDED',
  STORAGE_READ_FAILED: 'STORAGE_READ_FAILED',
  STORAGE_WRITE_FAILED: 'STORAGE_WRITE_FAILED',
  STORAGE_DELETE_FAILED: 'STORAGE_DELETE_FAILED',
  STORAGE_OPEN_FAILED: 'STORAGE_OPEN_FAILED',

  // Red
  NETWORK_OFFLINE: 'NETWORK_OFFLINE',
  NETWORK_TIMEOUT: 'NETWORK_TIMEOUT',
  NETWORK_REQUEST_FAILED: 'NETWORK_REQUEST_FAILED',

  // Validación
  VALIDATION_INVALID_INPUT: 'VALIDATION_INVALID_INPUT',
  VALIDATION_REQUIRED_FIELD: 'VALIDATION_REQUIRED_FIELD',
  VALIDATION_DATA_INVALID: 'VALIDATION_DATA_INVALID',

  // Negocio
  BUSINESS_RULE_VIOLATION: 'BUSINESS_RULE_VIOLATION',
  BUSINESS_ENTITY_NOT_FOUND: 'BUSINESS_ENTITY_NOT_FOUND',
  BUSINESS_CONCURRENCY_CONFLICT: 'BUSINESS_CONCURRENCY_CONFLICT',

  // Sistema
  SYSTEM_UNEXPECTED_ERROR: 'SYSTEM_UNEXPECTED_ERROR',
  SYSTEM_CRITICAL_ERROR: 'SYSTEM_CRITICAL_ERROR',
} as const;

export type ErrorCode = (typeof ErrorCode)[keyof typeof ErrorCode];

/**
 * Interfaz para objetos de error con código estandarizado.
 */
export interface AppError extends Error {
  code: ErrorCode;
  details?: unknown;
  timestamp: number;
  context?: Record<string, string>;
}