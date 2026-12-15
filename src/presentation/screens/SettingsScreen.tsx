import { useState } from 'react';
import { Card, Button } from '@presentation/components/ui';
import styles from './SettingsScreen.module.css';

export const SettingsScreen = () => {
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = async () => {
    setIsExporting(true);
    try {
      // TODO: Implementar exportación
      console.log('Exportar datos...');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className={styles.container}>
      <Card className={styles.section}>
        <h2 className={styles.sectionTitle}>Privacidad</h2>
        <p className={styles.description}>
          Tus datos se almacenan exclusivamente en este dispositivo. 
          IndexedDB no está cifrada. Los datos pueden perderse si eliminas 
          los datos del navegador o desinstalas la aplicación.
        </p>
      </Card>

      <Card className={styles.section}>
        <h2 className={styles.sectionTitle}>Datos</h2>
        <p className={styles.description}>
          Exporta todos tus registros en formato JSON. También puedes 
          restaurar desde un archivo de respaldo.
        </p>
        <div className={styles.buttonGroup}>
          <Button onClick={handleExport} disabled={isExporting}>
            {isExporting ? 'Exportando...' : 'Exportar datos'}
          </Button>
          <Button variant="secondary">Importar respaldo</Button>
        </div>
      </Card>

      <Card className={styles.section}>
        <h2 className={styles.sectionTitle}>Acerca de</h2>
        <p className={styles.description}>
          Diario-Terapia v0.0.1 (MVP)<br />
          Date cuenta. Sé coherente. Actúa.
        </p>
      </Card>
    </div>
  );
};