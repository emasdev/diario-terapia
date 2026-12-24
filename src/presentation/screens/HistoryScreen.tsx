import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getModuleLabel, type BaseRecord } from '@domain/entities/BaseRecord';
import { isThoughtRecord } from '@domain/entities/ThoughtRecord';
import { recordRepository } from '@infrastructure/repositories/RecordRepository';
import { routes } from '@presentation/navigation/routes';
import { Button, Card, LoadingSpinner } from '@presentation/components/ui';
import { CalendarView } from '@presentation/components/history/CalendarView';
import { usePrivacy } from '@presentation/context/PrivacyContext';
import calendarStyles from '@presentation/components/history/CalendarView.module.css';
import styles from './ThoughtsScreen.module.css';

export const HistoryScreen = () => {
  const { privacyMode } = usePrivacy();
  const [records, setRecords] = useState<BaseRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'calendar' | 'list'>('calendar');
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const all = await recordRepository.getAll();
        all.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        if (active) setRecords(all);
      } catch {
        if (active) setError('No se pudo cargar el historial.');
      } finally {
        if (active) setIsLoading(false);
      }
    };
    load();
    return () => {
      active = false;
    };
  }, []);

  const getRecordLink = (record: BaseRecord): string => {
    if (isThoughtRecord(record)) {
      return record.status === 'draft'
        ? routes.thoughtsEdit(record.id)
        : routes.thoughtsDetail(record.id);
    }
    return routes.thoughts;
  };

  const getRecordPreview = (record: BaseRecord): string => {
    if (isThoughtRecord(record)) {
      return (
        record.situation.trim() ||
        record.thoughts[0]?.content.trim() ||
        record.actualOutcome.trim() ||
        'Entrada sin título'
      );
    }
    return `${getModuleLabel(record.moduleType)} · ${record.recordType}`;
  };

  const visibleRecords =
    viewMode === 'calendar' && selectedDate
      ? records.filter((r) => r.localDate === selectedDate)
      : records;

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Historial</h1>
          <p className={styles.subtitle}>Consulta tus notas por calendario o lista.</p>
        </div>
        <Link to={routes.thoughtsNew}>
          <Button size="lg">Nueva entrada</Button>
        </Link>
      </header>

      <div className={calendarStyles.toggleRow}>
        <button
          type="button"
          className={`${calendarStyles.toggleBtn} ${
            viewMode === 'calendar' ? calendarStyles.toggleBtnActive : ''
          }`}
          onClick={() => setViewMode('calendar')}
        >
          Calendario
        </button>
        <button
          type="button"
          className={`${calendarStyles.toggleBtn} ${
            viewMode === 'list' ? calendarStyles.toggleBtnActive : ''
          }`}
          onClick={() => {
            setViewMode('list');
            setSelectedDate(null);
          }}
        >
          Lista
        </button>
      </div>

      {error && <div className={styles.errorBox}>{error}</div>}

      {isLoading ? (
        <LoadingSpinner />
      ) : (
        <>
          {viewMode === 'calendar' && (
            <CalendarView
              records={records}
              selectedDate={selectedDate}
              onSelectDate={setSelectedDate}
            />
          )}

          {visibleRecords.length === 0 ? (
            <Card>
              <div className={styles.emptyState}>
                <p className={styles.subtitle}>
                  {selectedDate
                    ? `No hay notas registradas el ${selectedDate}.`
                    : 'Aún no hay registros guardados en este dispositivo.'}
                </p>
                <Link to={routes.thoughtsNew}>
                  <Button size="lg">Crear primera entrada</Button>
                </Link>
              </div>
            </Card>
          ) : (
            <div className={styles.list}>
              {selectedDate && viewMode === 'calendar' && (
                <div className={styles.sectionLabel}>
                  Notas del {selectedDate} ({visibleRecords.length})
                </div>
              )}
              {visibleRecords.map((record) => (
                <Link key={record.id} to={getRecordLink(record)} className={styles.entryLink}>
                  <Card className={styles.entryCard}>
                    <div className={styles.entryMeta}>
                      <span>
                        {record.localDate} · {record.localTime}
                      </span>
                      <span className={styles.chip}>{getModuleLabel(record.moduleType)}</span>
                    </div>
                    <p className={styles.entryText}>
                      {privacyMode ? '•••••••••• (modo privado)' : getRecordPreview(record)}
                    </p>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};
