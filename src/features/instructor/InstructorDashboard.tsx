import { Link } from 'react-router-dom';
import { useAsync } from '../../app/useAsync';
import { getCourses } from '../../api/coursesApi';
import { LoadingState } from '../../components/feedback/LoadingState';
import { ErrorState } from '../../components/feedback/ErrorState';

// Static engagement numbers — this is a mock dashboard.
const MOCK_ENGAGEMENT: Record<string, { learners: number; active: number }> = {
  'cosc-121': { learners: 142, active: 98 },
  'math-200': { learners: 87, active: 51 },
  'engl-153': { learners: 64, active: 40 },
  'psyo-111': { learners: 220, active: 173 },
};

export function InstructorDashboard() {
  const { data: courses, loading, error, reload } = useAsync(getCourses, []);

  return (
    <main id="main-content" className="container page" role="main">
      <header className="page-header">
        <p className="eyebrow">Instructor</p>
        <h1>Course engagement</h1>
        <p>
          A mock instructor view showing learner counts per course. Real
          implementations would pull this from an analytics API.
        </p>
      </header>

      {loading && <LoadingState label="Loading engagement data" />}

      {error && (
        <ErrorState
          message="We could not load instructor data."
          onRetry={reload}
        />
      )}

      {!loading && !error && courses && (
        <table className="table">
          <thead>
            <tr>
              <th scope="col">Course</th>
              <th scope="col">Title</th>
              <th scope="col">Enrolled</th>
              <th scope="col">Active this week</th>
              <th scope="col">Action</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((c) => {
              const eng = MOCK_ENGAGEMENT[c.id] ?? { learners: 0, active: 0 };
              return (
                <tr key={c.id}>
                  <td>
                    <strong>{c.code}</strong>
                  </td>
                  <td>{c.title}</td>
                  <td>{eng.learners}</td>
                  <td>{eng.active}</td>
                  <td>
                    <Link to={`/courses/${c.id}`}>View course</Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </main>
  );
}
