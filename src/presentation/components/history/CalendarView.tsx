import { useMemo, useState } from 'react';
import type { BaseRecord } from '@domain/entities/BaseRecord';
import { getLocalDateString } from '@shared/utils/date';
import { Card } from '@presentation/components/ui';
import styles from './CalendarView.module.css';

interface CalendarViewProps {
  records: BaseRecord[];
  selectedDate: string | null;
  onSelectDate: (date: string | null) => void;
}

const WEEKDAYS = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];

const pad2 = (n: number) => String(n).padStart(2, '0');

export const CalendarView = ({ records, selectedDate, onSelectDate }: CalendarViewProps) => {
  const todayStr = getLocalDateString(new Date());
  const [viewDate, setViewDate] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });

  const recordsByDate = useMemo(() => {
    const map = new Map<string, number>();
    for (const r of records) {
      map.set(r.localDate, (map.get(r.localDate) ?? 0) + 1);
    }
    return map;
  }, [records]);

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const monthLabel = viewDate.toLocaleDateString('es-MX', {
    month: 'long',
    year: 'numeric',
  });

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  // Convertir domingo (0) a 6 para empezar la semana en lunes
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
    <Card>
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
          <h2 className={styles.monthTitle}>{monthLabel}</h2>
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
            const count = recordsByDate.get(cell.dateStr) ?? 0;
            const isSelected = selectedDate === cell.dateStr;
            const isToday = todayStr === cell.dateStr;

            return (
              <button
                key={cell.dateStr}
                type="button"
                onClick={() => onSelectDate(isSelected ? null : cell.dateStr)}
                className={`${styles.dayCell} ${isToday ? styles.dayToday : ''} ${
                  isSelected ? styles.daySelected : ''
                }`}
                aria-label={`${cell.dateStr}${count > 0 ? `, ${count} registros` : ''}`}
              >
                <span>{cell.day}</span>
                {count > 0 && <span className={styles.dot} />}
              </button>
            );
          })}
        </div>
      </div>
    </Card>
  );
};
