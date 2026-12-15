import { Card } from '@presentation/components/ui';
import styles from './PlaceholderScreen.module.css';

export const ThoughtsNewScreen = () => {
  return (
    <div className={styles.container}>
      <Card>
        <h1 className={styles.title}>Nuevo pensamiento</h1>
        <p className={styles.description}>
          Formulario para registrar un nuevo pensamiento (TCC).
        </p>
        <p className={styles.status}>Por implementar</p>
      </Card>
    </div>
  );
};