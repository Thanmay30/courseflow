import { Link } from 'react-router-dom';
import { useAuth } from '../../providers/AuthProvider';
import { useAsync } from '../../app/useAsync';
import { getCourses } from '../../api/coursesApi';
import { CourseCard } from '../../components/cards/CourseCard';
import { LoadingState } from '../../components/feedback/LoadingState';
import { ErrorState } from '../../components/feedback/ErrorState';

export function DashboardPage() {
  const { user } = useAuth();
  const { data: courses, loading, error, reload } = useAsync(getCourses, []);

  // For the demo, treat the first three courses as "enrolled".
  const enrolled = (courses ?? []).slice(0, 3);

  return (
    <main id="main-content" className="container page" role="main">
      <header className="page-header">
        <p className="eyebrow">Dashboard</p>
        <h1>Welcome back, {user?.name.split(' ')[0]}</h1>
        <p>Pick up where you left off, or browse the full catalog.</p>
      </header>

      <section aria-labelledby="enrolled-heading">
        <h2 id="enrolled-heading" style={{ fontSize: '1.25rem' }}>
          Your courses
        </h2>

        {loading && <LoadingState label="Loading your courses" />}

        {error && (
          <ErrorState
            message="We could not load your courses. Please try again."
            onRetry={reload}
          />
        )}

        {!loading && !error && (
          <div className="grid grid-2">
            {enrolled.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        )}

        <p style={{ marginTop: 'var(--space-5)' }}>
          <Link to="/courses" className="btn btn-secondary">
            Browse all courses
          </Link>
        </p>
      </section>
    </main>
  );
}
