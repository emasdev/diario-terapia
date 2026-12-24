import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { recordRepository } from '@infrastructure/repositories/RecordRepository';
import { isThoughtRecord, type ThoughtRecord } from '@domain/entities/ThoughtRecord';
import { routes } from '@presentation/navigation/routes';
import { Button, Card, LoadingSpinner } from '@presentation/components/ui';
import { usePrivacy } from '@presentation/context/PrivacyContext';
import styles from './ThoughtsScreen.module.css';

export const ThoughtsScreen = () => {
  const { privacyMode } = usePrivacy();
  const [records, setRecords] = useState<ThoughtRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const all = await recordRepository.getByModuleType('thoughts');
        const thoughtRecords = all
          .filter(isThoughtRecord)
          .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        if (active) {
          setRecords(thoughtRecords);
        }
      } catch {
        if (active) {
          setError('No se pudieron cargar los registros. Intenta recargar la página.');
        }
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    };
    load();
    return () => {
      active = false;
    };
  }, []);

  const drafts = records.filter(r => r.status === 'draft');
  const completed = records.filter(r => r.status !== 'draft');

  const renderEntryCard = (entry: ThoughtRecord) => {
    const preview =
      entry.situation.trim() ||
      entry.thoughts[0]?.content.trim() ||
      entry.actualOutcome.trim() ||
      'Entrada sin título';

    return (
      <Link
        key={entry.id}
        to={entry.status === 'draft' ? routes.thoughtsEdit(entry.id) : routes.thoughtsDetail(entry.id)}
        className={styles.entryLink}
      >
        <Card className={styles.entryCard}>
          <div className={styles.entryMeta}>
            <span>
              {entry.localDate} · {entry.localTime}
            </span>
            <span className={entry.status === 'draft' ? styles.badgeDraft : styles.badgeCompleted}>
              {entry.status === 'draft' ? 'Borrador' : 'Guardado'}
            </span>
          </div>
          <p className={styles.entryText}>
            {privacyMode ? '•••••••••• (modo privado)' : preview}
          </p>
          {!privacyMode && entry.emotions.length > 0 && (
            <div className={styles.chipRow}>
              {entry.emotions.slice(0, 4).map(emotion => (
                <span key={emotion.id} className={styles.chip}>
                  {emotion.name} · {emotion.intensity}%
                </span>
              ))}
            </div>
          )}
        </Card>
      </Link>
    );
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Registro TCC</h1>
          <p className={styles.subtitle}>Observa, contrasta con los hechos y aprende a tu ritmo.</p>
        </div>
        <Link to={routes.thoughtsNew}>
          <Button size="lg">Nueva entrada</Button>
        </Link>
      </header>

      {error && <div className={styles.errorBox}>{error}</div>}

      {isLoading ? (
        <LoadingSpinner />
      ) : records.length === 0 ? (
        <Card>
          <div className={styles.emptyState}>
            <p className={styles.subtitle}>
              Todavía no tienes entradas. Puedes empezar con lo mínimo: qué pasó y qué pensaste.
            </p>
            <Link to={routes.thoughtsNew}>
              <Button size="lg">Escribir primera entrada</Button>
            </Link>
          </div>
        </Card>
      ) : (
        <div className={styles.list}>
          {drafts.length > 0 && (
            <>
              <div className={styles.sectionLabel}>En progreso ({drafts.length})</div>
              {drafts.map(renderEntryCard)}
            </>
          )}
          {completed.length > 0 && (
            <>
              {drafts.length > 0 && (
                <div className={styles.sectionLabel}>Entradas guardadas ({completed.length})</div>
              )}
              {completed.map(renderEntryCard)}
            </>
          )}
        </div>
      )}
    </div>
  );
};
