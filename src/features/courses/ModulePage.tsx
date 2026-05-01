import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getModuleById } from '../../api/coursesApi';
import {
  getProgressForCourse,
  updateModuleProgress,
} from '../../api/progressApi';
import { useAsync } from '../../app/useAsync';
import { LoadingState } from '../../components/feedback/LoadingState';
import { ErrorState } from '../../components/feedback/ErrorState';
import { NotFoundError } from '../../api/client';
import { useCourseContext } from './courseContext';

export function ModulePage() {
  const { courseId = '', moduleId = '' } = useParams();
  const { modules } = useCourseContext();

  const moduleQ = useAsync(
    () => getModuleById(courseId, moduleId),
    [courseId, moduleId]
  );

  const [completedIds, setCompletedIds] = useState<string[]>([]);

  useEffect(() => {
    let cancelled = false;
    getProgressForCourse(courseId).then((p) => {
      if (!cancelled) setCompletedIds(p.completedModuleIds);
    });
    return () => {
      cancelled = true;
    };
  }, [courseId]);

  const isComplete = completedIds.includes(moduleId);

  const handleToggle = async () => {
    const updated = await updateModuleProgress(courseId, moduleId);
    setCompletedIds(updated.completedModuleIds);
  };

  if (moduleQ.loading) {
    return <LoadingState label="Loading module" />;
  }

  if (moduleQ.error instanceof NotFoundError) {
    return (
      <ErrorState
        title="Module not found"
        message="This module does not exist in this course."
      />
    );
  }

  if (moduleQ.error) {
    return (
      <ErrorState
        message="We could not load this module. Please try again."
        onRetry={moduleQ.reload}
      />
    );
  }

  const mod = moduleQ.data!;
  const ordered = [...modules].sort((a, b) => a.order - b.order);
  const idx = ordered.findIndex((m) => m.id === mod.id);
  const prev = idx > 0 ? ordered[idx - 1] : null;
  const next = idx < ordered.length - 1 ? ordered[idx + 1] : null;

  return (
    <article aria-labelledby="module-heading">
      <p
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.8rem',
          textTransform: 'uppercase',
          letterSpacing: '0.08em',
          color: 'var(--color-muted)',
        }}
      >
        Module {mod.order} · {mod.estimatedMinutes} min
      </p>
      <h2 id="module-heading">{mod.title}</h2>

      <div className="module-content">
        <p>{mod.content}</p>

        <h3>Learning outcomes</h3>
        <ul className="outcomes">
          {mod.learningOutcomes.map((o) => (
            <li key={o}>{o}</li>
          ))}
        </ul>
      </div>

      <div
        style={{
          display: 'flex',
          gap: 'var(--space-3)',
          marginTop: 'var(--space-6)',
          flexWrap: 'wrap',
        }}
      >
        <button
          type="button"
          className={isComplete ? 'btn btn-secondary' : 'btn btn-primary'}
          onClick={handleToggle}
          aria-pressed={isComplete}
        >
          {isComplete ? '✓ Marked complete' : 'Mark as complete'}
        </button>

        {prev && (
          <Link
            to={`/courses/${courseId}/modules/${prev.id}`}
            className="btn btn-ghost"
          >
            ← {prev.title}
          </Link>
        )}
        {next && (
          <Link
            to={`/courses/${courseId}/modules/${next.id}`}
            className="btn btn-ghost"
          >
            {next.title} →
          </Link>
        )}
      </div>
    </article>
  );
}
