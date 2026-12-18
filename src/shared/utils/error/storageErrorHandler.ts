import { ErrorCode, type AppError } from './ErrorCodes';
import { createAppError } from './createAppError';

// Importar Dexie globalmente para verificar instancias
import Dexie from 'dexie';

/**
 * Manejador específico para errores de IndexedDB/Dexie.
 * Detecta errores comunes y los transforma en AppError estandarizados.
 */
export class StorageErrorHandler {
  /**
   * Captura un error de Dexie y lo convierte en AppError si corresponde.
   * Devuelve el error original si no es un error de almacenamiento conocido.
   */
  public handleDexieError(error: unknown): AppError | null {
    if (error instanceof (Dexie as any).DexieError) {
      return this.mapDexieError(error);
    }

    if (error instanceof DOMException) {
      return this.mapDOMException(error);
    }

    if (error instanceof Error) {
      // Verificar si es un error de cuota de almacenamiento
      if (
        error.name === 'QuotaExceededError' ||
        error.name === 'NS_ERROR_DOM_QUOTA_REACHED'
      ) {
        return createAppError(
          ErrorCode.STORAGE_QUOTA_EXCEEDED,
          'Se ha excedido la cuota de almacenamiento disponible. Elimine algunos registros antiguos para liberar espacio.',
          { errorName: error.name, message: error.message }
        );
      }
    }

    return null;
  }

  private mapDexieError(error: any): AppError {
    switch (error.name) {
      case 'ConstraintError':
        return createAppError(
          ErrorCode.STORAGE_WRITE_FAILED,
          'No se pudo guardar el registro. Puede que ya exista un registro con el mismo identificador.',
          { dexieError: error.name, message: error.message }
        );

      case 'VersionError':
        return createAppError(
          ErrorCode.STORAGE_OPEN_FAILED,
          'La base de datos requiere una migración. Intente recargar la aplicación.',
          { dexieError: error.name, message: error.message }
        );

      case 'OpenFailedError':
        return createAppError(
          ErrorCode.STORAGE_OPEN_FAILED,
          'No se pudo abrir la base de datos. Intente limpiar los datos del navegador.',
          { dexieError: error.name, message: error.message }
        );

      case 'NotFoundError':
        return createAppError(
          ErrorCode.STORAGE_READ_FAILED,
          'El registro solicitado no fue encontrado.',
          { dexieError: error.name, message: error.message }
        );

      default:
        return createAppError(
          ErrorCode.STORAGE_READ_FAILED,
          'Ocurrió un error al acceder al almacenamiento.',
          { dexieError: error.name, message: error.message }
        );
    }
  }

  private mapDOMException(error: DOMException): AppError | null {
    if (error.name === 'QuotaExceededError') {
      return createAppError(
        ErrorCode.STORAGE_QUOTA_EXCEEDED,
        'Se ha excedido la cuota de almacenamiento disponible.',
        { domException: error.name, message: error.message }
      );
    }

    return null;
  }

  /**
   * Verifica si un error indica que se excedió la cuota de almacenamiento.
   * Útil para mostrar mensajes específicos al usuario.
   */
  public isStorageQuotaExceeded(error: unknown): boolean {
    const appError = this.handleDexieError(error);
    if (appError) {
      return appError.code === ErrorCode.STORAGE_QUOTA_EXCEEDED;
    }
    return false;
  }
}

// Instancia singleton
export const storageErrorHandler = new StorageErrorHandler();
