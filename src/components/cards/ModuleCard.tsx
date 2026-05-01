import { Link } from 'react-router-dom';
import type { Module } from '../../api/types';

type Props = {
  module: Module;
  completed: boolean;
};

export function ModuleCard({ module, completed }: Props) {
  return (
    <Link
      to={`/courses/${module.courseId}/modules/${module.id}`}
      className="card card-link"
    >
      <div className="card-meta">
        <span>Module {module.order}</span>
        <span className="dot">{module.estimatedMinutes} min</span>
        {completed && (
          <span className="status status-submitted" aria-label="Completed">
            Done
          </span>
        )}
      </div>
      <h3>{module.title}</h3>
      <p>{module.content.slice(0, 110)}…</p>
    </Link>
  );
}
