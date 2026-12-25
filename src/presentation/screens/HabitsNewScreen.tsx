import { useEffect, useState, type FormEvent } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import {
  HABIT_DIRECTION_LABELS,
  HABIT_DIRECTION_SUBTITLES,
  type HabitDirection,
  type HabitRecord,
} from '@domain/entities/HabitRecord';
import { RecordRepository } from '@infrastructure/repositories/RecordRepository';
import {
  Button,
  Card,
  ErrorMessage,
  Input,
  Label,
  LoadingSpinner,
  Textarea,
} from '@presentation/components/ui';
import { routes } from '@presentation/navigation/routes';
import styles from './HabitsNewScreen.module.css';

const repository = new RecordRepository();

export const HabitsNewScreen = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id?: string }>();
  const isEditing = Boolean(id);
  const [searchParams] = useSearchParams();
  const initialDirection: HabitDirection =
    searchParams.get('direction') === 'break' ? 'break' : 'build';

  const [direction, setDirection] = useState<HabitDirection>(initialDirection);
  const [title, setTitle] = useState('');
  const [cue, setCue] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(isEditing);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (!id) return;
    let active = true;
    const loadHabit = async () => {
      try {
        const record = await repository.getById(id);
        if (!active) return;
        if (!record || record.isDeleted || record.moduleType !== 'habits') {
          setError('No se encontró la conducta que intentas editar.');
          return;
        }
        const habit = record as HabitRecord;
        setDirection(habit.direction === 'break' ? 'break' : 'build');
        setTitle(habit.title || '');
        setCue(habit.cue || '');
        setNotes(habit.notes || '');
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : 'No se pudo cargar el hábito para editar.'
          );
        }
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    };
    void loadHabit();
    return () => {
      active = false;
    };
  }, [id]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      setError('Escribe el nombre de la conducta o hábito.');
      return;
    }

    setError(null);
    setIsSaving(true);
    try {
      const payload = {
        title: trimmedTitle,
        direction,
        cue: cue.trim() || undefined,
        notes: notes.trim() || undefined,
        tags: [direction === 'build' ? 'adquisicion' : 'extincion'],
      };

      if (id) {
        await repository.update(id, payload);
      } else {
        await repository.create({
          moduleType: 'habits',
          recordType: 'habit',
          ...payload,
          logs: {},
        });
      }
      navigate(routes.habits);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'No se pudo guardar el hábito.'
      );
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>
          {isEditing ? 'Editar hábito' : 'Nuevo hábito'}
        </h1>
      </div>

      <Card>
        {isLoading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '2rem 0' }}>
            <LoadingSpinner />
          </div>
        ) : (
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.field}>
            <Label>Tipo de cambio conductual</Label>
            <div className={styles.directionGrid}>
              <button
                type="button"
                onClick={() => setDirection('build')}
                className={`${styles.directionOption} ${
                  direction === 'build' ? styles.directionBuildActive : ''
                }`}
              >
                <span className={styles.directionTitle}>
                  {HABIT_DIRECTION_LABELS.build}
                </span>
                <span className={styles.directionDesc}>
                  {HABIT_DIRECTION_SUBTITLES.build}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setDirection('break')}
                className={`${styles.directionOption} ${
                  direction === 'break' ? styles.directionBreakActive : ''
                }`}
              >
                <span className={styles.directionTitle}>
                  {HABIT_DIRECTION_LABELS.break}
                </span>
                <span className={styles.directionDesc}>
                  {HABIT_DIRECTION_SUBTITLES.break}
                </span>
              </button>
            </div>
          </div>

          <div className={styles.field}>
            <Label htmlFor="habit-title">
              {direction === 'build'
                ? 'Conducta que quieres incorporar'
                : 'Conducta que quieres reducir o dejar'}
            </Label>
            <Input
              id="habit-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={
                direction === 'build'
                  ? 'Ej. Caminar 20 minutos al día'
                  : 'Ej. Revisar el celular antes de dormir'
              }
              required
            />
          </div>

          <div className={styles.field}>
            <Label htmlFor="habit-cue">Señal o disparador (opcional)</Label>
            <Input
              id="habit-cue"
              value={cue}
              onChange={(e) => setCue(e.target.value)}
              placeholder={
                direction === 'build'
                  ? 'Ej. Al terminar el desayuno'
                  : 'Ej. Cuando siento aburrimiento o ansiedad por la noche'
              }
            />
            <p className={styles.helperText}>
              Identificar el contexto o emoción que activa la conducta facilita
              sostener el cambio.
            </p>
          </div>

          <div className={styles.field}>
            <Label htmlFor="habit-notes">
              {direction === 'build'
                ? 'Plan o notas (opcional)'
                : 'Conducta alternativa o sustitutiva (opcional)'}
            </Label>
            <Textarea
              id="habit-notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              placeholder={
                direction === 'build'
                  ? 'Ej. Dejar los tenis junto a la cama la noche anterior'
                  : 'Ej. En lugar de eso, leer 5 páginas o hacer 3 respiraciones lentas'
              }
            />
          </div>

          {error && <ErrorMessage>{error}</ErrorMessage>}

          <div className={styles.actions}>
            <Button
              type="button"
              variant="secondary"
              onClick={() => navigate(routes.habits)}
            >
              Cancelar
            </Button>
            <Button type="submit" disabled={isSaving}>
              {isSaving
                ? 'Guardando...'
                : isEditing
                  ? 'Guardar cambios'
                  : 'Guardar hábito'}
            </Button>
          </div>
        </form>
        )}
      </Card>
    </div>
  );
};
