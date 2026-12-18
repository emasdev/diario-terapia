import { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';

interface ToastProps {
  message: string;
  type?: 'error' | 'warning' | 'info' | 'success';
  onClose: () => void;
}

/**
 * Componente Toast para notificaciones temporales.
 * Muestra mensajes breves en la parte inferior de la pantalla.
 */
const Toast = ({ message, type = 'info', onClose }: ToastProps) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Animación de entrada
    setTimeout(() => setVisible(true), 10);
    
    // Auto-cierre después de 5 segundos
    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(onClose, 300); // Esperar a que termine la animación de salida
    }, 5000);

    return () => {
      clearTimeout(timer);
    };
  }, [onClose]);

  const getBackgroundColor = () => {
    switch (type) {
      case 'error':
        return 'bg-terracotta text-white';
      case 'warning':
        return 'bg-sand text-ink';
      case 'success':
        return 'bg-botanical text-white';
      default:
        return 'bg-ink text-white';
    }
  };

  return (
    <div
      className={`fixed bottom-4 left-1/2 transform -translate-x-1/2 z-50 px-4 py-3 rounded-lg shadow-lg transition-all duration-300 ease-in-out ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
      } ${getBackgroundColor()}`}
      role="alert"
      aria-live="assertive"
    >
      <div className="flex items-center gap-2">
        {type === 'error' && <span aria-hidden="true">⚠️</span>}
        {type === 'warning' && <span aria-hidden="true">⚠️</span>}
        {type === 'success' && <span aria-hidden="true">✓</span>}
        <span className="text-sm font-medium">{message}</span>
      </div>
      <button
        onClick={onClose}
        className="absolute top-2 right-2 opacity-70 hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-white rounded-full p-1"
        aria-label="Cerrar notificación"
      >
        <span aria-hidden="true">&times;</span>
      </button>
    </div>
  );
};

// Estado global para gestionar toasts
let toastIdCounter = 0;
let toasts: Record<number, { element: HTMLElement; onClose: () => void }> = {};

const showToast = (message: string, type: ToastProps['type'] = 'info') => {
  const id = ++toastIdCounter;
  const container = document.getElementById('toast-container');

  if (!container) {
    console.error('Toast container not found');
    return;
  }

  const element = document.createElement('div');
  container.appendChild(element);

  const root = createRoot(element);

  const onClose = () => {
    setTimeout(() => {
      root.unmount();
      element.remove();
      delete toasts[id];
    }, 300);
  };

  root.render(
    <Toast message={message} type={type} onClose={onClose} />
  );

  toasts[id] = { element, onClose };
};

const hideToast = (id: number) => {
  if (toasts[id]) {
    toasts[id].onClose();
  }
};

/**
 * Hook para usar Toasts en componentes funcionales.
 */
export const useToast = () => {
  const showToastCallback = (message: string, type: ToastProps['type'] = 'info') => {
    showToast(message, type);
  };

  const hideToastCallback = (id: number) => {
    hideToast(id);
  };

  return { showToast: showToastCallback, hideToast: hideToastCallback };
};

/**
 * Componente que proporciona el contenedor para los toasts.
 * Debe estar presente en la aplicación para que los toasts funcionen.
 */
export const ToastContainer = () => {
  return (
    <div
      id="toast-container"
      className="fixed bottom-0 left-0 right-0 pointer-events-none z-50 flex flex-col items-center gap-2 px-4"
    />
  );
};
