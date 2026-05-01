import { useEffect, useState } from 'react';
import { useCourseContext } from './courseContext';
import { ModuleCard } from '../../components/cards/ModuleCard';
import { EmptyState } from '../../components/feedback/EmptyState';
import { getProgressForCourse } from '../../api/progressApi';

export function CourseDetailPage() {
  const { course, modules } = useCourseContext();
  const [completed, setCompleted] = useState<string[]>([]);

  useEffect(() => {
    let cancelled = false;
    getProgressForCourse(course.id).then((p) => {
      if (!cancelled) setCompleted(p.completedModuleIds);
    });
    return () => {
      cancelled = true;
    };
  }, [course.id]);

  const completedCount = modules.filter((m) =>
    completed.includes(m.id)
  ).length;
  const percent =
    modules.length === 0
      ? 0
      : Math.round((completedCount / modules.length) * 100);

  return (
    <section aria-labelledby="overview-heading">
      <h2 id="overview-heading">Overview</h2>
      <p>{course.description}</p>

      <div
        style={{
          marginTop: 'var(--space-5)',
          marginBottom: 'var(--space-5)',
        }}
      >
        <strong>Progress:</strong> {completedCount} of {modules.length} modules
        complete ({percent}%)
        <div
          className="progress"
          role="progressbar"
          aria-valuenow={percent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Course completion"
        >
          <div className="progress-fill" style={{ width: `${percent}%` }} />
        </div>
      </div>

      <h3 style={{ marginTop: 'var(--space-6)' }}>Modules</h3>

      {modules.length === 0 ? (
        <EmptyState
          title="No modules yet"
          message="The instructor hasn't published any modules for this course."
        />
      ) : (
        <div className="grid grid-2" style={{ marginTop: 'var(--space-3)' }}>
          {modules.map((m) => (
            <ModuleCard
              key={m.id}
              module={m}
              completed={completed.includes(m.id)}
            />
          ))}
        </div>
      )}
    </section>
  );
}
