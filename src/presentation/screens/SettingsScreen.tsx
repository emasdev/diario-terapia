import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import type { User } from 'firebase/auth';
import { Card, Button } from '@presentation/components/ui';
import {
  getModuleLabel,
  type ModuleType,
} from '@domain/entities/BaseRecord';
import {
  exportService,
  type BackupData,
} from '@application/services/ExportService';
import { backupService } from '@application/services/BackupService';
import {
  isFirebaseConfigured,
  signInWithGoogle,
  signOutFromGoogle,
  subscribeToAuthChanges,
} from '@infrastructure/auth/firebase';
import styles from './SettingsScreen.module.css';

const EXPORTABLE_MODULES: ModuleType[] = [
  'thoughts',
  'schemas',
  'social-anxiety',
  'habits',
  'behavioral-activation',
];

export const SettingsScreen = () => {
  const [isExporting, setIsExporting] = useState(false);
  const [exportAll, setExportAll] = useState(true);
  const [selectedModules, setSelectedModules] = useState<ModuleType[]>(
    EXPORTABLE_MODULES
  );
  const [exportStatus, setExportStatus] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  const [isImporting, setIsImporting] = useState(false);
  const [pendingBackup, setPendingBackup] = useState<BackupData | null>(null);
  const [importStatus, setImportStatus] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [authUser, setAuthUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(false);
  const [authStatus, setAuthStatus] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  useEffect(() => {
    const unsubscribe = subscribeToAuthChanges((user) => {
      setAuthUser(user);
    });
    return unsubscribe;
  }, []);

  const handleGoogleSignIn = async () => {
    setAuthLoading(true);
    setAuthStatus(null);
    try {
      const user = await signInWithGoogle();
      setAuthStatus({
        type: 'success',
        message: user?.email
          ? `Sesión iniciada como ${user.email}.`
          : 'Sesión iniciada con Google.',
      });
    } catch (error) {
      setAuthStatus({
        type: 'error',
        message:
          error instanceof Error
            ? `No se pudo iniciar sesión: ${error.message}`
            : 'No se pudo iniciar sesión con Google.',
      });
    } finally {
      setAuthLoading(false);
    }
  };

  const handleGoogleSignOut = async () => {
    setAuthLoading(true);
    setAuthStatus(null);
    try {
      await signOutFromGoogle();
      setAuthStatus({
        type: 'success',
        message: 'Sesión cerrada.',
      });
    } catch {
      setAuthStatus({
        type: 'error',
        message: 'No se pudo cerrar la sesión.',
      });
    } finally {
      setAuthLoading(false);
    }
  };

  const toggleModule = (mod: ModuleType) => {
    setSelectedModules((prev) =>
      prev.includes(mod) ? prev.filter((m) => m !== mod) : [...prev, mod]
    );
  };

  const handleExport = async () => {
    setIsExporting(true);
    setExportStatus(null);
    try {
      const backup = exportAll
        ? await exportService.exportAll()
        : await exportService.exportByModules(selectedModules);

      exportService.downloadBackup(backup);
      setExportStatus({
        type: 'success',
        message: `Exportación completada (${backup.metadata.totalRecords} registros).`,
      });
    } catch (error) {
      setExportStatus({
        type: 'error',
        message:
          error instanceof Error
            ? `Error al exportar: ${error.message}`
            : 'Error al exportar los datos.',
      });
    } finally {
      setIsExporting(false);
    }
  };

  const handleFileSelect = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    setImportStatus(null);
    setPendingBackup(null);

    try {
      const text = await file.text();
      const validation = backupService.parseAndValidate(text);
      if (!validation.valid || !validation.data) {
        setImportStatus({
          type: 'error',
          message: validation.errors.join(' '),
        });
        return;
      }
      setPendingBackup(validation.data);
    } catch {
      setImportStatus({
        type: 'error',
        message: 'No se pudo leer el archivo seleccionado.',
      });
    }
  };

  const handleRestore = async (mode: 'merge' | 'replace') => {
    if (!pendingBackup) return;
    setIsImporting(true);
    setImportStatus(null);

    try {
      const result =
        mode === 'merge'
          ? await backupService.restoreWithMerge(pendingBackup)
          : await backupService.restoreWithReplace(pendingBackup);

      setPendingBackup(null);
      setImportStatus({
        type: 'success',
        message:
          mode === 'merge'
            ? `Restauración completada (combinar): ${result.added} agregados, ${result.updated} actualizados, ${result.skipped} omitidos.`
            : `Restauración completada (reemplazo): ${result.added} registros restaurados.`,
      });
    } catch (error) {
      setImportStatus({
        type: 'error',
        message:
          error instanceof Error
            ? `Error al restaurar: ${error.message}`
            : 'Error al restaurar el respaldo.',
      });
    } finally {
      setIsImporting(false);
    }
  };

  return (
    <div className={styles.container}>
      <Card className={styles.section}>
        <h2 className={styles.sectionTitle}>Cuenta (Google)</h2>
        <p className={styles.description}>
          Inicio de sesión opcional con Google. Tus registros del diario siguen
          almacenados exclusivamente en este dispositivo y no se envían a Firebase.
        </p>
        {!isFirebaseConfigured ? (
          <p className={styles.description}>
            Configura las variables <code>VITE_FIREBASE_*</code> en <code>.env</code> para habilitar el acceso con Google.
          </p>
        ) : authUser ? (
          <div className={styles.buttonGroup}>
            <span className={styles.description}>
              Conectado como: <strong>{authUser.email || authUser.displayName}</strong>
            </span>
            <Button variant="secondary" onClick={handleGoogleSignOut} disabled={authLoading}>
              {authLoading ? 'Cerrando...' : 'Cerrar sesión'}
            </Button>
          </div>
        ) : (
          <div className={styles.buttonGroup}>
            <Button onClick={handleGoogleSignIn} disabled={authLoading}>
              {authLoading ? 'Conectando...' : 'Iniciar sesión con Google'}
            </Button>
          </div>
        )}
        {authStatus && (
          <div
            className={
              authStatus.type === 'success'
                ? styles.statusSuccess
                : styles.statusError
            }
            role="status"
          >
            {authStatus.message}
          </div>
        )}
      </Card>

      <Card className={styles.section}>
        <h2 className={styles.sectionTitle}>Privacidad</h2>
        <p className={styles.description}>
          Tus datos se almacenan exclusivamente en este dispositivo.
          IndexedDB no está cifrada. Los datos pueden perderse si eliminas
          los datos del navegador o desinstalas la aplicación.
        </p>
      </Card>

      <Card className={styles.section}>
        <h2 className={styles.sectionTitle}>Exportar datos</h2>
        <p className={styles.description}>
          Exporta todos tus registros o selecciona módulos específicos en formato JSON.
        </p>

        <div className={styles.moduleFilter}>
          <label className={styles.checkboxLabel}>
            <input
              type="checkbox"
              checked={exportAll}
              onChange={(e) => setExportAll(e.target.checked)}
            />
            <span>Exportar todos los registros</span>
          </label>

          {!exportAll &&
            EXPORTABLE_MODULES.map((mod) => (
              <label key={mod} className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  checked={selectedModules.includes(mod)}
                  onChange={() => toggleModule(mod)}
                />
                <span>{getModuleLabel(mod)}</span>
              </label>
            ))}
        </div>

        <div className={styles.buttonGroup}>
          <Button
            onClick={handleExport}
            disabled={isExporting || (!exportAll && selectedModules.length === 0)}
          >
            {isExporting ? 'Exportando...' : 'Exportar JSON'}
          </Button>
        </div>

        {exportStatus && (
          <div
            className={
              exportStatus.type === 'success'
                ? styles.statusSuccess
                : styles.statusError
            }
            role="status"
          >
            {exportStatus.message}
          </div>
        )}
      </Card>

      <Card className={styles.section}>
        <h2 className={styles.sectionTitle}>Importar respaldo</h2>
        <p className={styles.description}>
          Restaura tus registros desde un archivo de respaldo JSON previamente exportado.
        </p>

        <input
          ref={fileInputRef}
          type="file"
          accept=".json,application/json"
          className={styles.fileInput}
          onChange={handleFileSelect}
          aria-label="Seleccionar archivo de respaldo"
        />

        <div className={styles.buttonGroup}>
          <Button
            variant="secondary"
            onClick={() => fileInputRef.current?.click()}
            disabled={isImporting}
          >
            Seleccionar archivo de respaldo
          </Button>
        </div>

        {pendingBackup && (
          <div className={styles.backupPreview}>
            <strong>Respaldo válido listo para restaurar</strong>
            <span>Registros: {pendingBackup.metadata.totalRecords}</span>
            <span>
              Exportado: {new Date(pendingBackup.exportedAt).toLocaleString()}
            </span>
            <div className={styles.buttonGroup}>
              <Button
                onClick={() => handleRestore('merge')}
                disabled={isImporting}
              >
                Combinar (Merge)
              </Button>
              <Button
                variant="secondary"
                onClick={() => handleRestore('replace')}
                disabled={isImporting}
              >
                Reemplazar todo
              </Button>
              <Button
                variant="secondary"
                onClick={() => setPendingBackup(null)}
                disabled={isImporting}
              >
                Cancelar
              </Button>
            </div>
          </div>
        )}

        {importStatus && (
          <div
            className={
              importStatus.type === 'success'
                ? styles.statusSuccess
                : styles.statusError
            }
            role="status"
          >
            {importStatus.message}
          </div>
        )}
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
