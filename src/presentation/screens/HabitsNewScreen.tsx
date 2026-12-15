import { Card } from '@presentation/components/ui';
import styles from './PlaceholderScreen.module.css';

export const HabitsNewScreen = () => {
  return (
    <div className={styles.container}>
      <Card>
        <h1 className={styles.title}>Nuevo hábito</h1>
        <p className={styles.description}>
          Formulario para crear un nuevo hábito.
        </p>
        <p className={styles.status}>Por implementar</p>
      </Card>
    </div>
  );
};