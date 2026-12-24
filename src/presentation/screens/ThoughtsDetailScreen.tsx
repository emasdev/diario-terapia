import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { isThoughtRecord, type ThoughtRecord } from '@domain/entities/ThoughtRecord';
import { recordRepository } from '@infrastructure/repositories/RecordRepository';
import { routes } from '@presentation/navigation/routes';
import { Button, Card, LoadingSpinner } from '@presentation/components/ui';
import { usePrivacy } from '@presentation/context/PrivacyContext';
import styles from './ThoughtsNewScreen.module.css';

export const ThoughtsDetailScreen = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { privacyMode, setPrivacyMode } = usePrivacy();

  const [record, setRecord] = useState<ThoughtRecord | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    let active = true;
    const load = async () => {
      try {
        setIsLoading(true);
        const found = await recordRepository.getById(id);
        if (!found || found.isDeleted || !isThoughtRecord(found)) {
          if (active) setError('No se encontró esta entrada.');
          return;
        }
        if (active) setRecord(found);
      } catch {
        if (active) setError('No se pudo cargar la entrada.');
      } finally {
        if (active) setIsLoading(false);
      }
    };
    load();
    return () => {
      active = false;
    };
  }, [id]);

  const handleDelete = async () => {
    if (!record) return;
    const confirmed = window.confirm('¿Eliminar esta entrada del diario?');
    if (!confirmed) return;
    try {
      await recordRepository.softDelete(record.id);
      navigate(routes.thoughts);
    } catch {
      setError('No se pudo eliminar la entrada.');
    }
  };

  if (isLoading) {
    return (
      <div className={styles.container}>
        <LoadingSpinner />
      </div>
    );
  }

  if (error || !record) {
    return (
      <div className={styles.container}>
        <div className={styles.errorBox}>{error || 'Entrada no encontrada.'}</div>
        <Link to={routes.thoughts}>
          <Button variant="secondary">Volver a Registro TCC</Button>
        </Link>
      </div>
    );
  }

  if (privacyMode) {
    return (
      <div className={styles.container}>
        <div className={styles.topBar}>
          <div>
            <h1 className={styles.title}>Entrada TCC</h1>
            <div className={styles.saveStatus}>
              {record.localDate} · {record.localTime}
            </div>
          </div>
          <Link to={routes.thoughts}>
            <Button variant="ghost">Volver</Button>
          </Link>
        </div>
        <Card>
          <p className={styles.detailText}>
            El contenido está oculto porque el modo privado está activo.
          </p>
          <div style={{ marginTop: 12 }}>
            <Button onClick={() => setPrivacyMode(false)}>Mostrar texto</Button>
          </div>
        </Card>
      </div>
    );
  }

  const hasContrast = Object.values(record.contrast || {}).some(v => v.trim());
  const hasLearning = Object.values(record.learning || {}).some(v => v.trim());

  return (
    <div className={styles.container}>
      <div className={styles.topBar}>
        <div>
          <h1 className={styles.title}>Entrada TCC</h1>
          <div className={styles.saveStatus}>
            {record.localDate} · {record.localTime}
          </div>
        </div>
        <Link to={routes.thoughts}>
          <Button variant="ghost">Volver</Button>
        </Link>
      </div>

      {record.situation.trim() && (
        <Card>
          <h2 className={styles.sectionTitle}>A. Situación</h2>
          <p className={styles.detailText}>{record.situation}</p>
        </Card>
      )}

      {record.thoughts.some(t => t.content.trim()) && (
        <Card>
          <h2 className={styles.sectionTitle}>B. Mis pensamientos</h2>
          <div className={styles.fieldGroup}>
            {record.thoughts
              .filter(t => t.content.trim())
              .map(thought => (
                <div key={thought.id} className={styles.itemCard}>
                  <p className={styles.detailText}>{thought.content}</p>
                  <div className={styles.saveStatus}>Convicción: {thought.belief}%</div>
                </div>
              ))}
          </div>
        </Card>
      )}

      {record.emotions.length > 0 && (
        <Card>
          <h2 className={styles.sectionTitle}>C. Mis emociones</h2>
          <div className={styles.chipGrid}>
            {record.emotions.map(emotion => (
              <span key={emotion.id} className={styles.emotionChip}>
                {emotion.name} · {emotion.intensity}%
              </span>
            ))}
          </div>
        </Card>
      )}

      {record.actualOutcome.trim() && (
        <Card>
          <h2 className={styles.sectionTitle}>D. Lo que ocurrió realmente</h2>
          <p className={styles.detailText}>{record.actualOutcome}</p>
        </Card>
      )}

      {hasContrast && (
        <Card className={styles.sectionHighlight}>
          <h2 className={styles.sectionTitle}>E. Contraste con la realidad</h2>
          <div className={styles.fieldGroup}>
            {record.contrast.expectedOutcome.trim() && (
              <div>
                <p className={styles.detailSubLabel}>¿Qué pensé que iba a suceder?</p>
                <p className={styles.detailText}>{record.contrast.expectedOutcome}</p>
              </div>
            )}
            {record.contrast.actualOutcome.trim() && (
              <div>
                <p className={styles.detailSubLabel}>¿Qué sucedió en realidad?</p>
                <p className={styles.detailText}>{record.contrast.actualOutcome}</p>
              </div>
            )}
            {record.contrast.matchesFacts.trim() && (
              <div>
                <p className={styles.detailSubLabel}>¿En qué coincidieron con los hechos?</p>
                <p className={styles.detailText}>{record.contrast.matchesFacts}</p>
              </div>
            )}
            {record.contrast.exaggeratedOrWrong.trim() && (
              <div>
                <p className={styles.detailSubLabel}>¿En qué se equivocaron o exageraron?</p>
                <p className={styles.detailText}>{record.contrast.exaggeratedOrWrong}</p>
              </div>
            )}
            {record.contrast.ignoredEvidence.trim() && (
              <div>
                <p className={styles.detailSubLabel}>Evidencia que no había considerado</p>
                <p className={styles.detailText}>{record.contrast.ignoredEvidence}</p>
              </div>
            )}
            {record.contrast.balancedAlternative.trim() && (
              <div>
                <p className={styles.detailSubLabel}>Pensamiento más equilibrado</p>
                <p className={styles.detailText}>{record.contrast.balancedAlternative}</p>
              </div>
            )}
          </div>
        </Card>
      )}

      {hasLearning && (
        <Card>
          <h2 className={styles.sectionTitle}>F. Aprendizaje</h2>
          <div className={styles.fieldGroup}>
            {record.learning.takeaway.trim() && (
              <div>
                <p className={styles.detailSubLabel}>¿Qué me llevo?</p>
                <p className={styles.detailText}>{record.learning.takeaway}</p>
              </div>
            )}
            {record.learning.aboutMyself.trim() && (
              <div>
                <p className={styles.detailSubLabel}>¿Qué aprendí sobre mí?</p>
                <p className={styles.detailText}>{record.learning.aboutMyself}</p>
              </div>
            )}
            {record.learning.nextTimeAction.trim() && (
              <div>
                <p className={styles.detailSubLabel}>¿Qué quiero intentar la próxima vez?</p>
                <p className={styles.detailText}>{record.learning.nextTimeAction}</p>
              </div>
            )}
          </div>
        </Card>
      )}

      <div className={styles.actionsBar}>
        <Button variant="ghost" onClick={() => void handleDelete()}>
          Eliminar
        </Button>
        <Link to={routes.thoughtsEdit(record.id)}>
          <Button size="lg">Editar entrada</Button>
        </Link>
      </div>
    </div>
  );
};
