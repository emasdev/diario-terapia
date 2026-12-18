/**
 * Utilidad para detectar y gestionar el estado de conectividad.
 */
export class OfflineIndicator {
  private isOffline: boolean = !navigator.onLine;
  private listeners: ((isOffline: boolean) => void)[] = [];

  constructor() {
    // Estado inicial basado en la conectividad actual
    this.isOffline = !navigator.onLine;

    // Escuchar cambios de conectividad
    window.addEventListener('online', this.handleOnline);
    window.addEventListener('offline', this.handleOffline);
  }

  private handleOnline = () => {
    this.isOffline = false;
    this.notifyListeners(false);
  };

  private handleOffline = () => {
    this.isOffline = true;
    this.notifyListeners(true);
  };

  /**
   * Subscribe to connectivity changes.
   * Returns an unsubscribe function.
   */
  subscribe(callback: (isOffline: boolean) => void): () => void {
    this.listeners.push(callback);
    // Notify immediately with current state
    callback(this.isOffline);

    return () => {
      this.listeners = this.listeners.filter((listener) => listener !== callback);
    };
  }

  /**
   * Check current connectivity status.
   */
  isOfflineNow(): boolean {
    return !navigator.onLine;
  }

  private notifyListeners(isOffline: boolean): void {
    this.listeners.forEach((listener) => listener(isOffline));
  }

  destroy(): void {
    window.removeEventListener('online', this.handleOnline);
    window.removeEventListener('offline', this.handleOffline);
    this.listeners = [];
  }
}

// Instancia singleton para uso global
export const offlineIndicator = new OfflineIndicator();
