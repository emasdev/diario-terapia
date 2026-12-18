import { storageErrorHandler } from '@shared/utils/error/storageErrorHandler';

/**
 * Interceptador para manejar errores de Dexie en operaciones de repositorio.
 * Puede ser integrado en los métodos del repositorio para capturar y transformar errores.
 */
export const withDexieErrorHandler = async <T>(
  operation: () => Promise<T>,
  context: string
): Promise<T> => {
  try {
    return await operation();
  } catch (error) {
    const appError = storageErrorHandler.handleDexieError(error);
    
    if (appError) {
      // Agregar contexto al error
      appError.context = {
        ...appError.context,
        context,
        timestamp: new Date().toISOString(),
      };
      throw appError;
    }

    // Si no es un error de Dexie conocido, relanzarlo
    throw error;
  }
};

/**
 * Decorator para métodos de repositorio que requieren manejo de errores de Dexie.
 * Útil para aplicar manejo consistente en todos los métodos.
 */
export const handleDexieError = (context: string) => {
  return (
    _target: any,
    _propertyKey: string,
    descriptor: PropertyDescriptor
  ): PropertyDescriptor => {
    const originalMethod = descriptor.value;

    descriptor.value = async function (...args: any[]) {
      return withDexieErrorHandler(
        () => originalMethod.apply(this, args),
        `${context}.${_propertyKey}`
      );
    };

    return descriptor;
  };
};
