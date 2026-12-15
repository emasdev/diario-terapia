import { Card } from '@presentation/components/ui';
import styles from './PlaceholderScreen.module.css';

export const ThoughtsScreen = () => {
  return (
    <div className={styles.container}>
      <Card>
        <h1 className={styles.title}>Registro de pensamientos</h1>
        <p className={styles.description}>
          Módulo de Terapia Cognitivo-Conductual (TCC).
        </p>
        <p className={styles.status}>Por implementar</p>
      </Card>
    </div>
  );
};