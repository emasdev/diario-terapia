import { useState } from 'react';
import { Button, Card } from '@presentation/components/ui';
import { signInWithGoogle } from '@infrastructure/auth/firebase';
import styles from './ThoughtsScreen.module.css';

export const LoginScreen = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSignIn = async () => {
    setLoading(true);
    setError(null);
    try {
      await signInWithGoogle();
    } catch (err) {
      setError(
        err instanceof Error
          ? `No se pudo iniciar sesión: ${err.message}`
          : 'No se pudo iniciar sesión con Google.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className={styles.container}
      style={{ minHeight: '100vh', justifyContent: 'center' }}
    >
      <Card>
        <div className={styles.emptyState}>
          <h1 className={styles.title}>Diario-Terapia</h1>
          <p className={styles.subtitle}>Date cuenta. Sé coherente. Actúa.</p>
          <p className={styles.subtitle}>
            Inicia sesión con tu cuenta de Google para acceder a tu diario.
            Tus registros se siguen guardando exclusivamente en este dispositivo.
          </p>
          <Button size="lg" onClick={() => void handleSignIn()} disabled={loading}>
            {loading ? 'Conectando...' : 'Continuar con Google'}
          </Button>
          {error && <div className={styles.errorBox}>{error}</div>}
        </div>
      </Card>
    </div>
  );
};
