import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  HABIT_DIRECTION_SECTION_TITLES,
  HABIT_DIRECTION_SUBTITLES,
  getHabitStatusLabel,
  type HabitDayStatus,
  type HabitDirection,
  type HabitRecord,
} from '@domain/entities/HabitRecord';
import { RecordRepository } from '@infrastructure/repositories/RecordRepository';
import { HabitCalendar } from '@presentation/components/habits/HabitCalendar';
import {
  Button,
  Card,
  ErrorMessage,
  LoadingSpinner,
} from '@presentation/components/ui';
import { routes } from '@presentation/navigation/routes';
import { usePrivacy } from '@presentation/context/PrivacyContext';
import { getLocalDateString } from '@shared/utils/date';
import styles from './HabitsScreen.module.css';

const repository = new RecordRepository();

const getNextStatus = (
  current: HabitDayStatus | undefined
): HabitDayStatus | undefined => {
  if (!current) return 'completed';
  if (current === 'completed') return 'missed';
  return undefined;
};

const getCurrentMonthStats = (
  logs: Record<string, HabitDayStatus>,
  monthPrefix: string
) => {
  let completed = 0;
  let missed = 0;
  for (const [dateStr, status] of Object.entries(logs)) {
    if (!dateStr.startsWith(monthPrefix)) continue;
    if (status === 'completed') completed += 1;
    if (status === 'missed') missed += 1;
  }
  return { completed, missed };
};

export const HabitsScreen = () => {
  const navigate = useNavigate();
  const { privacyMode } = usePrivacy();
  const [habits, setHabits] = useState<HabitRecord[]>([]);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const todayStr = getLocalDateString(new Date());
  const currentMonthPrefix = todayStr.slice(0, 7);

  const loadHabits = useCallback(async () => {
    setError(null);
    try {
      const records = await repository.getByModuleType('habits');
      const normalized = records.map((record) => ({
        ...(record as HabitRecord),
        direction:
          record.direction === 'break' ? 'break' : 'build',
        logs:
          record.logs && typeof record.logs === 'object'
            ? (record.logs as Record<string, HabitDayStatus>)
            : {},
      })) as HabitRecord[];
      normalized.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
      setHabits(normalized);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'No se pudieron cargar los hábitos.'
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadHabits();
  }, [loadHabits]);

  useEffect(() => {
    if (!openMenuId) return;
    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target?.closest('[data-habit-menu]')) {
        setOpenMenuId(null);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
    };
  }, [openMenuId]);

  const updateHabitDate = async (
    habit: HabitRecord,
    dateStr: string,
    nextStatus: HabitDayStatus | undefined
  ) => {
    const nextLogs: Record<string, HabitDayStatus> = { ...habit.logs };
    if (nextStatus) {
      nextLogs[dateStr] = nextStatus;
    } else {
      delete nextLogs[dateStr];
    }

    setHabits((prev) =>
      prev.map((item) =>
        item.id === habit.id ? { ...item, logs: nextLogs } : item
      )
    );

    try {
      await repository.update(habit.id, { logs: nextLogs });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'No se pudo actualizar el registro del día.'
      );
      void loadHabits();
    }
  };

  const handleToggleDate = (habit: HabitRecord, dateStr: string) => {
    const nextStatus = getNextStatus(habit.logs[dateStr]);
    void updateHabitDate(habit, dateStr, nextStatus);
  };

  const handleSetTodayStatus = (
    habit: HabitRecord,
    status: HabitDayStatus
  ) => {
    const nextStatus = habit.logs[todayStr] === status ? undefined : status;
    void updateHabitDate(habit, todayStr, nextStatus);
  };

  const handleDelete = async (habit: HabitRecord) => {
    const confirmed = window.confirm(
      `¿Eliminar "${habit.title}" de tu seguimiento de hábitos?`
    );
    if (!confirmed) return;

    try {
      await repository.softDelete(habit.id);
      setHabits((prev) => prev.filter((item) => item.id !== habit.id));
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'No se pudo eliminar el hábito.'
      );
    }
  };

  const renderSection = (direction: HabitDirection) => {
    const items = habits.filter((h) => h.direction === direction);
    return (
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <div>
            <h2 className={styles.sectionTitle}>
              {HABIT_DIRECTION_SECTION_TITLES[direction]}
            </h2>
            <p className={styles.sectionSubtitle}>
              {HABIT_DIRECTION_SUBTITLES[direction]}
            </p>
          </div>
          <button
            type="button"
            className={styles.addLink}
            onClick={() => navigate(`${routes.habitsNew}?direction=${direction}`)}
          >
            + Agregar
          </button>
        </div>

        {items.length === 0 ? (
          <Card>
            <p className={styles.emptyText}>
              {direction === 'build'
                ? 'Aún no has agregado conductas a incorporar.'
                : 'Aún no has agregado conductas a reducir.'}
            </p>
          </Card>
        ) : (
          <div className={styles.list}>
            {items.map((habit) => {
              const todayStatus = habit.logs[todayStr];
              const isExpanded = expandedId === habit.id;
              const stats = getCurrentMonthStats(
                habit.logs,
                currentMonthPrefix
              );

              return (
                <Card key={habit.id}>
                  <div className={styles.habitCard}>
                    <div className={styles.habitTop}>
                      <div className={styles.habitInfo}>
                        <h3 className={styles.habitTitle}>
                          {privacyMode
                            ? '•••••••••• (modo privado)'
                            : habit.title}
                        </h3>
                        {!privacyMode && habit.cue && (
                          <p className={styles.habitMeta}>
                            <strong>Señal:</strong> {habit.cue}
                          </p>
                        )}
                        {!privacyMode && habit.notes && (
                          <p className={styles.habitMeta}>
                            <strong>
                              {direction === 'build'
                                ? 'Plan:'
                                : 'Conducta alternativa:'}
                            </strong>{' '}
                            {habit.notes}
                          </p>
                        )}
                      </div>
                      <span
                        className={
                          direction === 'build'
                            ? styles.badgeBuild
                            : styles.badgeBreak
                        }
                      >
                        {direction === 'build' ? 'Adquisición' : 'Extinción'}
                      </span>
                    </div>

                    <div className={styles.statsRow}>
                      <span>
                        Este mes: <strong>{stats.completed}</strong>{' '}
                        {getHabitStatusLabel(direction, 'completed').toLowerCase()}{' '}
                        · <strong>{stats.missed}</strong>{' '}
                        {getHabitStatusLabel(direction, 'missed').toLowerCase()}
                      </span>
                    </div>

                    <div className={styles.todayControls}>
                      <span className={styles.todayLabel}>Hoy:</span>
                      <button
                        type="button"
                        onClick={() => handleSetTodayStatus(habit, 'completed')}
                        className={`${styles.statusBtn} ${
                          todayStatus === 'completed'
                            ? styles.statusBtnCompletedActive
                            : ''
                        }`}
                      >
                        ✓ {getHabitStatusLabel(direction, 'completed')}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSetTodayStatus(habit, 'missed')}
                        className={`${styles.statusBtn} ${
                          todayStatus === 'missed'
                            ? styles.statusBtnMissedActive
                            : ''
                        }`}
                      >
                        ✕ {getHabitStatusLabel(direction, 'missed')}
                      </button>
                    </div>

                    <div className={styles.cardActions}>
                      <button
                        type="button"
                        className={styles.textBtn}
                        onClick={() =>
                          setExpandedId(isExpanded ? null : habit.id)
                        }
                      >
                        {isExpanded
                          ? 'Ocultar calendario'
                          : 'Ver calendario de seguimiento'}
                      </button>
                      <div className={styles.menuWrapper} data-habit-menu>
                        <button
                          type="button"
                          className={styles.menuTrigger}
                          aria-label="Acciones del hábito"
                          aria-expanded={openMenuId === habit.id}
                          onClick={() =>
                            setOpenMenuId(
                              openMenuId === habit.id ? null : habit.id
                            )
                          }
                        >
                          ⋮
                        </button>
                        {openMenuId === habit.id && (
                          <div className={styles.actionMenu} role="menu">
                            <button
                              type="button"
                              role="menuitem"
                              className={styles.menuItem}
                              onClick={() => {
                                setOpenMenuId(null);
                                navigate(routes.habitsEdit(habit.id));
                              }}
                            >
                              Editar
                            </button>
                            <button
                              type="button"
                              role="menuitem"
                              className={`${styles.menuItem} ${styles.menuItemDanger}`}
                              onClick={() => {
                                setOpenMenuId(null);
                                void handleDelete(habit);
                              }}
                            >
                              Eliminar
                            </button>
                          </div>
                        )}
                      </div>
                    </div>

                    {isExpanded && (
                      <HabitCalendar
                        direction={direction}
                        logs={habit.logs}
                        onToggleDate={(dateStr) =>
                          handleToggleDate(habit, dateStr)
                        }
                      />
                    )}
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </section>
    );
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Gestión de hábitos</h1>
          <p className={styles.subtitle}>
            Separa tus conductas en adquisición y extinción, y registra tu
            constancia en el calendario.
          </p>
        </div>
        <Button onClick={() => navigate(routes.habitsNew)}>
          + Nuevo hábito
        </Button>
      </div>

      {error && <ErrorMessage>{error}</ErrorMessage>}

      {isLoading ? (
        <div className={styles.loadingWrap}>
          <LoadingSpinner />
        </div>
      ) : (
        <>
          {renderSection('build')}
          {renderSection('break')}
        </>
      )}
    </div>
  );
};
