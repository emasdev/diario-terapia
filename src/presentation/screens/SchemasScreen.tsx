import { Card } from '@presentation/components/ui';
import styles from './PlaceholderScreen.module.css';

export const SchemasScreen = () => {
  return (
    <div className={styles.container}>
      <Card>
        <h1 className={styles.title}>Terapia de esquemas</h1>
        <p className={styles.description}>
          Identifica y trabaja con esquemas y modos psicológicos.
        </p>
        <p className={styles.status}>Por implementar</p>
      </Card>
    </div>
  );
};