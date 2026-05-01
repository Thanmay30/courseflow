import { NavLink, Outlet, useParams } from 'react-router-dom';
import { useAsync } from '../../app/useAsync';
import { getCourseById, getModulesByCourse } from '../../api/coursesApi';
import { LoadingState } from '../../components/feedback/LoadingState';
import { ErrorState } from '../../components/feedback/ErrorState';
import { NotFoundError } from '../../api/client';

/**
 * Layout for everything under /courses/:courseId. Loads the course
 * metadata once and renders a shared sidebar of modules + nav links.
 * Child routes render into the <Outlet />.
 */
export function CourseLayout() {
  const { courseId = '' } = useParams();

  const courseQ = useAsync(() => getCourseById(courseId), [courseId]);
  const modulesQ = useAsync(() => getModulesByCourse(courseId), [courseId]);

  const loading = courseQ.loading || modulesQ.loading;
  const error = courseQ.error || modulesQ.error;
  const notFound =
    courseQ.error instanceof NotFoundError ||
    modulesQ.error instanceof NotFoundError;

  if (loading) {
    return (
      <main id="main-content" className="container page" role="main">
        <LoadingState label="Loading course" />
      </main>
    );
  }

  if (notFound) {
    return (
      <main id="main-content" className="container page" role="main">
        <ErrorState
          title="Course not found"
          message={`We could not find a course with id "${courseId}".`}
        />
      </main>
    );
  }

  if (error) {
    return (
      <main id="main-content" className="container page" role="main">
        <ErrorState
          message="We could not load this course. Please try again."
          onRetry={() => {
            courseQ.reload();
            modulesQ.reload();
          }}
        />
      </main>
    );
  }

  const course = courseQ.data!;
  const modules = modulesQ.data ?? [];

  return (
    <main id="main-content" className="container page" role="main">
      <header className="page-header">
        <p className="eyebrow">{course.code}</p>
        <h1>{course.title}</h1>
        <p>
          Taught by {course.instructor} · {course.level}
        </p>
      </header>

      <div className="course-shell">
        <aside className="course-sidebar" aria-label="Course navigation">
          <h2>Sections</h2>
          <ul>
            <li>
              <NavLink to={`/courses/${course.id}`} end>
                Overview
              </NavLink>
            </li>
            <li>
              <NavLink to={`/courses/${course.id}/assignments`}>
                Assignments
              </NavLink>
            </li>
            <li>
              <NavLink to={`/courses/${course.id}/help`}>AI Help</NavLink>
            </li>
          </ul>

          <h2 style={{ marginTop: 'var(--space-5)' }}>Modules</h2>
          <ul>
            {modules.map((m) => (
              <li key={m.id}>
                <NavLink to={`/courses/${course.id}/modules/${m.id}`}>
                  {m.order}. {m.title}
                </NavLink>
              </li>
            ))}
          </ul>
        </aside>

        <div>
          <Outlet context={{ course, modules }} />
        </div>
      </div>
    </main>
  );
}
