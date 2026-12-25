import { useState } from 'react';
import {
  getHabitStatusLabel,
  type HabitDayStatus,
  type HabitDirection,
} from '@domain/entities/HabitRecord';
import { getLocalDateString } from '@shared/utils/date';
import styles from './HabitCalendar.module.css';

interface HabitCalendarProps {
  direction: HabitDirection;
  logs: Record<string, HabitDayStatus>;
  onToggleDate: (dateStr: string) => void;
}

const WEEKDAYS = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];
const pad2 = (n: number) => String(n).padStart(2, '0');

export const HabitCalendar = ({ direction, logs, onToggleDate }: HabitCalendarProps) => {
  const todayStr = getLocalDateString(new Date());
  const [viewDate, setViewDate] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const monthLabel = viewDate.toLocaleDateString('es-MX', {
    month: 'long',
    year: 'numeric',
  });

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstWeekday = (new Date(year, month, 1).getDay() + 6) % 7;

  const cells: Array<{ day: number | null; dateStr: string | null }> = [];
  for (let i = 0; i < firstWeekday; i += 1) {
    cells.push({ day: null, dateStr: null });
  }
  for (let day = 1; day <= daysInMonth; day += 1) {
    cells.push({
      day,
      dateStr: `${year}-${pad2(month + 1)}-${pad2(day)}`,
    });
  }

  const goPrevMonth = () => setViewDate(new Date(year, month - 1, 1));
  const goNextMonth = () => setViewDate(new Date(year, month + 1, 1));

  return (
    <div className={styles.calendar}>
      <div className={styles.monthHeader}>
        <button
          type="button"
          className={styles.navButton}
          onClick={goPrevMonth}
          aria-label="Mes anterior"
        >
          ‹
        </button>
        <h3 className={styles.monthTitle}>{monthLabel}</h3>
        <button
          type="button"
          className={styles.navButton}
          onClick={goNextMonth}
          aria-label="Mes siguiente"
        >
          ›
        </button>
      </div>

      <div className={styles.weekdays}>
        {WEEKDAYS.map((dayName) => (
          <span key={dayName}>{dayName}</span>
        ))}
      </div>

      <div className={styles.grid}>
        {cells.map((cell, index) => {
          if (!cell.day || !cell.dateStr) {
            return <div key={`empty-${index}`} className={styles.emptyCell} />;
          }

          const status = logs[cell.dateStr];
          const isToday = todayStr === cell.dateStr;
          const statusClass =
            status === 'completed'
              ? styles.dayCompleted
              : status === 'missed'
                ? styles.dayMissed
                : '';

          const statusLabel = status
            ? getHabitStatusLabel(direction, status)
            : 'Sin registrar';

          return (
            <button
              key={cell.dateStr}
              type="button"
              onClick={() => onToggleDate(cell.dateStr!)}
              className={`${styles.dayCell} ${isToday ? styles.dayToday : ''} ${statusClass}`}
              aria-label={`${cell.dateStr}: ${statusLabel}`}
              title={`${cell.dateStr}: ${statusLabel}`}
            >
              <span>{cell.day}</span>
              <span className={styles.statusMark}>
                {status === 'completed' ? '✓' : status === 'missed' ? '✕' : ''}
              </span>
            </button>
          );
        })}
      </div>

      <div className={styles.legend}>
        <span className={styles.legendItem}>
          <span className={`${styles.legendDot} ${styles.dotCompleted}`} />
          {getHabitStatusLabel(direction, 'completed')}
        </span>
        <span className={styles.legendItem}>
          <span className={`${styles.legendDot} ${styles.dotMissed}`} />
          {getHabitStatusLabel(direction, 'missed')}
        </span>
        <span className={styles.legendItem}>
          <span className={`${styles.legendDot} ${styles.dotEmpty}`} />
          Sin registrar
        </span>
      </div>
      <p className={styles.hint}>
        Toca un día para alternar: {getHabitStatusLabel(direction, 'completed')} →{' '}
        {getHabitStatusLabel(direction, 'missed')} → Sin registrar.
      </p>
    </div>
  );
};
