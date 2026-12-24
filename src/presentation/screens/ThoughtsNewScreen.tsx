import { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  COMMON_EMOTIONS,
  createEmptyThoughtContrast,
  createEmptyThoughtLearning,
  isThoughtRecord,
  type AutomaticThought,
  type EmotionEntry,
  type ThoughtLearning,
  type ThoughtRealityContrast,
  type ThoughtRecordStatus,
} from '@domain/entities/ThoughtRecord';
import { recordRepository } from '@infrastructure/repositories/RecordRepository';
import { routes } from '@presentation/navigation/routes';
import { generateUUID } from '@shared/utils/uuid';
import { Button, Card, Input, Label, LoadingSpinner, Textarea } from '@presentation/components/ui';
import styles from './ThoughtsNewScreen.module.css';

interface DraftPayload {
  status: ThoughtRecordStatus;
  situation: string;
  thoughts: AutomaticThought[];
  emotions: EmotionEntry[];
  actualOutcome: string;
  contrast: ThoughtRealityContrast;
  learning: ThoughtLearning;
}

const createBlankThought = (): AutomaticThought => ({
  id: generateUUID(),
  content: '',
  belief: 50,
});

export const ThoughtsNewScreen = () => {
  const navigate = useNavigate();
  const { id: editId } = useParams<{ id: string }>();

  const [recordId, setRecordId] = useState<string | null>(editId ?? null);
  const [isLoading, setIsLoading] = useState(Boolean(editId));
  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  const [situation, setSituation] = useState('');
  const [thoughts, setThoughts] = useState<AutomaticThought[]>([createBlankThought()]);
  const [emotions, setEmotions] = useState<EmotionEntry[]>([]);
  const [customEmotion, setCustomEmotion] = useState('');
  const [actualOutcome, setActualOutcome] = useState('');
  const [contrast, setContrast] = useState<ThoughtRealityContrast>(createEmptyThoughtContrast());
  const [learning, setLearning] = useState<ThoughtLearning>(createEmptyThoughtLearning());

  const hasUserEditedRef = useRef(false);
  const savingRef = useRef(false);

  useEffect(() => {
    if (!editId) return;
    let active = true;
    const loadExisting = async () => {
      try {
        setIsLoading(true);
        const existing = await recordRepository.getById(editId);
        if (!existing || existing.isDeleted || !isThoughtRecord(existing)) {
          if (active) setError('No se encontró la entrada solicitada.');
          return;
        }
        if (active) {
          setRecordId(existing.id);
          setSituation(existing.situation || '');
          setThoughts(existing.thoughts?.length ? existing.thoughts : [createBlankThought()]);
          setEmotions(existing.emotions || []);
          setActualOutcome(existing.actualOutcome || '');
          setContrast(existing.contrast || createEmptyThoughtContrast());
          setLearning(existing.learning || createEmptyThoughtLearning());
        }
      } catch {
        if (active) setError('No se pudo cargar la entrada para editar.');
      } finally {
        if (active) setIsLoading(false);
      }
    };
    loadExisting();
    return () => {
      active = false;
    };
  }, [editId]);

  const hasAnyContent = (): boolean => {
    if (situation.trim() || actualOutcome.trim()) return true;
    if (thoughts.some(t => t.content.trim())) return true;
    if (emotions.length > 0) return true;
    if (Object.values(contrast).some(v => v.trim())) return true;
    if (Object.values(learning).some(v => v.trim())) return true;
    return false;
  };

  const buildPayload = (status: ThoughtRecordStatus): DraftPayload => ({
    status,
    situation,
    thoughts: thoughts.filter(t => t.content.trim().length > 0 || thoughts.length === 1),
    emotions,
    actualOutcome,
    contrast,
    learning,
  });

  const persistRecord = async (status: ThoughtRecordStatus, silent = false): Promise<string | null> => {
    if (savingRef.current) return recordId;
    savingRef.current = true;
    if (!silent) setIsSaving(true);
    setError(null);

    try {
      const payload = buildPayload(status);
      if (recordId) {
        await recordRepository.update(recordId, { ...payload });
        setSaveMessage(status === 'draft' ? 'Borrador guardado automáticamente' : 'Entrada guardada');
        return recordId;
      } else {
        const newId = await recordRepository.create({
          moduleType: 'thoughts',
          recordType: 'tcc-entry',
          tags: emotions.map(e => e.name.toLowerCase()),
          ...payload,
        });
        setRecordId(newId);
        setSaveMessage(status === 'draft' ? 'Borrador guardado automáticamente' : 'Entrada guardada');
        return newId;
      }
    } catch {
      setError('No se pudo guardar en el almacenamiento local. Tus cambios siguen en pantalla.');
      return null;
    } finally {
      savingRef.current = false;
      if (!silent) setIsSaving(false);
    }
  };

  // Autoguardado suave cada 1.2s cuando el usuario ha editado algo
  useEffect(() => {
    if (isLoading || !hasUserEditedRef.current || !hasAnyContent()) return;
    const timer = window.setTimeout(() => {
      void persistRecord('draft', true);
    }, 1200);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [situation, thoughts, emotions, actualOutcome, contrast, learning]);

  const markEdited = () => {
    hasUserEditedRef.current = true;
    setSaveMessage('Cambios sin guardar...');
  };

  const handleThoughtChange = (id: string, field: 'content' | 'belief', value: string | number) => {
    markEdited();
    setThoughts(prev => prev.map(t => (t.id === id ? { ...t, [field]: value } : t)));
  };

  const handleAddThought = () => {
    markEdited();
    setThoughts(prev => [...prev, createBlankThought()]);
  };

  const handleRemoveThought = (id: string) => {
    markEdited();
    setThoughts(prev => (prev.length > 1 ? prev.filter(t => t.id !== id) : prev));
  };

  const handleToggleCommonEmotion = (name: string) => {
    markEdited();
    setEmotions(prev => {
      const exists = prev.find(e => e.name.toLowerCase() === name.toLowerCase());
      if (exists) return prev.filter(e => e.id !== exists.id);
      return [...prev, { id: generateUUID(), name, intensity: 50 }];
    });
  };

  const handleAddCustomEmotion = () => {
    const trimmed = customEmotion.trim();
    if (!trimmed) return;
    markEdited();
    setEmotions(prev => {
      const exists = prev.find(e => e.name.toLowerCase() === trimmed.toLowerCase());
      if (exists) return prev;
      return [...prev, { id: generateUUID(), name: trimmed, intensity: 50 }];
    });
    setCustomEmotion('');
  };

  const handleEmotionIntensity = (id: string, intensity: number) => {
    markEdited();
    setEmotions(prev => prev.map(e => (e.id === id ? { ...e, intensity } : e)));
  };

  const handleRemoveEmotion = (id: string) => {
    markEdited();
    setEmotions(prev => prev.filter(e => e.id !== id));
  };

  const handleSaveAndExit = async (status: ThoughtRecordStatus) => {
    if (!hasAnyContent()) {
      setError('Escribe al menos un detalle antes de guardar la entrada.');
      return;
    }
    const savedId = await persistRecord(status, false);
    if (savedId) {
      navigate(status === 'draft' ? routes.thoughts : routes.thoughtsDetail(savedId));
    }
  };

  if (isLoading) {
    return (
      <div className={styles.container}>
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.topBar}>
        <div>
          <h1 className={styles.title}>{editId ? 'Editar entrada TCC' : 'Nueva entrada TCC'}</h1>
          {saveMessage && <div className={styles.saveStatus}>{saveMessage}</div>}
        </div>
        <Button variant="ghost" onClick={() => navigate(routes.thoughts)}>
          Volver
        </Button>
      </div>

      {error && <div className={styles.errorBox}>{error}</div>}

      {/* A. Situación */}
      <Card>
        <h2 className={styles.sectionTitle}>A. Situación</h2>
        <p className={styles.prompt}>
          ¿Qué sucedió? ¿Dónde estabas y con quién? Ningún campo es obligatorio.
        </p>
        <Textarea
          rows={4}
          placeholder="Describe brevemente lo que estaba pasando..."
          value={situation}
          onChange={e => {
            markEdited();
            setSituation(e.target.value);
          }}
        />
      </Card>

      {/* B. Mis pensamientos */}
      <Card>
        <h2 className={styles.sectionTitle}>B. Mis pensamientos</h2>
        <p className={styles.prompt}>
          ¿Qué pensaste en ese momento? ¿Qué imaginaste que podía suceder o qué supusiste sobre ti o los demás?
        </p>
        <div className={styles.fieldGroup}>
          {thoughts.map((thought, index) => (
            <div key={thought.id} className={styles.itemCard}>
              <div className={styles.itemHeader}>
                <span className={styles.itemLabel}>Pensamiento {index + 1}</span>
                {thoughts.length > 1 && (
                  <Button variant="ghost" size="sm" onClick={() => handleRemoveThought(thought.id)}>
                    Quitar
                  </Button>
                )}
              </div>
              <Textarea
                rows={3}
                placeholder="Lo que pasó por mi mente..."
                value={thought.content}
                onChange={e => handleThoughtChange(thought.id, 'content', e.target.value)}
              />
              <div>
                <Label>¿Qué tan convencido/a estabas? ({thought.belief}%)</Label>
                <div className={styles.sliderRow}>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={thought.belief}
                    onChange={e => handleThoughtChange(thought.id, 'belief', Number(e.target.value))}
                    className={styles.slider}
                    aria-label={`Convicción pensamiento ${index + 1}`}
                  />
                  <span className={styles.sliderValue}>{thought.belief}%</span>
                </div>
              </div>
            </div>
          ))}
          <Button variant="secondary" onClick={handleAddThought}>
            + Agregar otro pensamiento
          </Button>
        </div>
      </Card>

      {/* C. Mis emociones */}
      <Card>
        <h2 className={styles.sectionTitle}>C. Mis emociones</h2>
        <p className={styles.prompt}>¿Qué sentiste y con qué intensidad (0–100%)?</p>
        <div className={styles.fieldGroup}>
          <div className={styles.chipGrid}>
            {COMMON_EMOTIONS.map(emotionName => {
              const selected = emotions.some(e => e.name.toLowerCase() === emotionName.toLowerCase());
              return (
                <button
                  key={emotionName}
                  type="button"
                  onClick={() => handleToggleCommonEmotion(emotionName)}
                  className={`${styles.emotionChip} ${selected ? styles.emotionChipSelected : ''}`}
                >
                  {emotionName}
                </button>
              );
            })}
          </div>

          <div className={styles.customEmotionRow}>
            <div className={styles.customEmotionInput}>
              <Input
                placeholder="Otra emoción..."
                value={customEmotion}
                onChange={e => setCustomEmotion(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddCustomEmotion();
                  }
                }}
              />
            </div>
            <Button variant="secondary" onClick={handleAddCustomEmotion}>
              Agregar
            </Button>
          </div>

          {emotions.map(emotion => (
            <div key={emotion.id} className={styles.itemCard}>
              <div className={styles.itemHeader}>
                <span className={styles.itemLabel}>{emotion.name}</span>
                <Button variant="ghost" size="sm" onClick={() => handleRemoveEmotion(emotion.id)}>
                  Quitar
                </Button>
              </div>
              <div className={styles.sliderRow}>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={emotion.intensity}
                  onChange={e => handleEmotionIntensity(emotion.id, Number(e.target.value))}
                  className={styles.slider}
                  aria-label={`Intensidad de ${emotion.name}`}
                />
                <span className={styles.sliderValue}>{emotion.intensity}%</span>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* D. Lo que ocurrió realmente */}
      <Card>
        <h2 className={styles.sectionTitle}>D. Lo que ocurrió realmente</h2>
        <p className={styles.prompt}>
          Hechos observables: ¿qué sucedió finalmente?, ¿cómo reaccionaron los demás?, ¿qué hiciste tú?
        </p>
        <Textarea
          rows={4}
          placeholder="Solo los hechos que ocurrieron..."
          value={actualOutcome}
          onChange={e => {
            markEdited();
            setActualOutcome(e.target.value);
          }}
        />
      </Card>

      {/* E. Contraste: mis pensamientos frente a la realidad */}
      <Card className={styles.sectionHighlight}>
        <h2 className={styles.sectionTitle}>E. Contraste: mis pensamientos frente a la realidad</h2>
        <p className={styles.prompt}>
          Examina tus pensamientos con la evidencia disponible, sin juzgarte.
        </p>
        <div className={styles.fieldGroup}>
          <div>
            <Label>¿Qué pensé que iba a suceder?</Label>
            <Textarea
              rows={2}
              value={contrast.expectedOutcome}
              onChange={e => {
                markEdited();
                setContrast(prev => ({ ...prev, expectedOutcome: e.target.value }));
              }}
            />
          </div>
          <div>
            <Label>¿Qué sucedió en realidad?</Label>
            <Textarea
              rows={2}
              value={contrast.actualOutcome}
              onChange={e => {
                markEdited();
                setContrast(prev => ({ ...prev, actualOutcome: e.target.value }));
              }}
            />
          </div>
          <div>
            <Label>¿En qué coincidieron mis pensamientos con los hechos?</Label>
            <Textarea
              rows={2}
              value={contrast.matchesFacts}
              onChange={e => {
                markEdited();
                setContrast(prev => ({ ...prev, matchesFacts: e.target.value }));
              }}
            />
          </div>
          <div>
            <Label>¿En qué se equivocaron o exageraron?</Label>
            <Textarea
              rows={2}
              value={contrast.exaggeratedOrWrong}
              onChange={e => {
                markEdited();
                setContrast(prev => ({ ...prev, exaggeratedOrWrong: e.target.value }));
              }}
            />
          </div>
          <div>
            <Label>¿Qué evidencia encontré que no había considerado?</Label>
            <Textarea
              rows={2}
              value={contrast.ignoredEvidence}
              onChange={e => {
                markEdited();
                setContrast(prev => ({ ...prev, ignoredEvidence: e.target.value }));
              }}
            />
          </div>
          <div>
            <Label>Si volviera a vivir algo similar, ¿qué podría pensar de manera más equilibrada?</Label>
            <Textarea
              rows={3}
              value={contrast.balancedAlternative}
              onChange={e => {
                markEdited();
                setContrast(prev => ({ ...prev, balancedAlternative: e.target.value }));
              }}
            />
          </div>
        </div>
      </Card>

      {/* F. Aprendizaje */}
      <Card>
        <h2 className={styles.sectionTitle}>F. Aprendizaje</h2>
        <div className={styles.fieldGroup}>
          <div>
            <Label>¿Qué me llevo de esta experiencia?</Label>
            <Textarea
              rows={2}
              value={learning.takeaway}
              onChange={e => {
                markEdited();
                setLearning(prev => ({ ...prev, takeaway: e.target.value }));
              }}
            />
          </div>
          <div>
            <Label>¿Qué aprendí sobre mí?</Label>
            <Textarea
              rows={2}
              value={learning.aboutMyself}
              onChange={e => {
                markEdited();
                setLearning(prev => ({ ...prev, aboutMyself: e.target.value }));
              }}
            />
          </div>
          <div>
            <Label>¿Qué quiero intentar la próxima vez?</Label>
            <Textarea
              rows={2}
              value={learning.nextTimeAction}
              onChange={e => {
                markEdited();
                setLearning(prev => ({ ...prev, nextTimeAction: e.target.value }));
              }}
            />
          </div>
        </div>
      </Card>

      <div className={styles.actionsBar}>
        <Button
          variant="secondary"
          size="lg"
          disabled={isSaving}
          onClick={() => void handleSaveAndExit('draft')}
        >
          Guardar borrador
        </Button>
        <Button
          size="lg"
          disabled={isSaving}
          onClick={() => void handleSaveAndExit('completed')}
        >
          Guardar entrada
        </Button>
      </div>
    </div>
  );
};
