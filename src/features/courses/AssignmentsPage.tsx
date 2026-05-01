import { useParams } from 'react-router-dom';
import { useAsync } from '../../app/useAsync';
import { getAssignmentsByCourse } from '../../api/coursesApi';
import { LoadingState } from '../../components/feedback/LoadingState';
import { ErrorState } from '../../components/feedback/ErrorState';
import { EmptyState } from '../../components/feedback/EmptyState';
import type { AssignmentStatus } from '../../api/types';

const STATUS_LABEL: Record<AssignmentStatus, string> = {
  'not-started': 'Not started',
  'in-progress': 'In progress',
  submitted: 'Submitted',
};

const STATUS_CLASS: Record<AssignmentStatus, string> = {
  'not-started': 'status status-not-started',
  'in-progress': 'status status-in-progress',
  submitted: 'status status-submitted',
};

function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function AssignmentsPage() {
  const { courseId = '' } = useParams();
  const {
    data: assignments,
    loading,
    error,
    reload,
  } = useAsync(() => getAssignmentsByCourse(courseId), [courseId]);

  return (
    <section aria-labelledby="assignments-heading">
      <h2 id="assignments-heading">Assignments</h2>

      {loading && <LoadingState label="Loading assignments" />}

      {error && (
        <ErrorState
          message="We could not load assignments for this course."
          onRetry={reload}
        />
      )}

      {!loading && !error && (assignments?.length ?? 0) === 0 && (
        <EmptyState
          title="No assignments yet"
          message="Nothing has been posted for this course."
        />
      )}

      {!loading && !error && (assignments?.length ?? 0) > 0 && (
        <table className="table">
          <thead>
            <tr>
              <th scope="col">Title</th>
              <th scope="col">Due</th>
              <th scope="col">Status</th>
            </tr>
          </thead>
          <tbody>
            {assignments!.map((a) => (
              <tr key={a.id}>
                <td>{a.title}</td>
                <td>{formatDate(a.dueDate)}</td>
                <td>
                  <span className={STATUS_CLASS[a.status]}>
                    {STATUS_LABEL[a.status]}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
