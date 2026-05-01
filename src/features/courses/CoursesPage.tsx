import { useState } from 'react';
import { getCourses } from '../../api/coursesApi';
import { useAsync } from '../../app/useAsync';
import { CourseCard } from '../../components/cards/CourseCard';
import { EmptyState } from '../../components/feedback/EmptyState';
import { ErrorState } from '../../components/feedback/ErrorState';
import { LoadingState } from '../../components/feedback/LoadingState';
import { TextInput } from '../../components/forms/TextInput';

export function CoursesPage() {
  const { data: courses, loading, error, reload } = useAsync(getCourses, []);
  const [query, setQuery] = useState('');

  const filtered = (courses ?? []).filter((c) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      c.title.toLowerCase().includes(q) ||
      c.code.toLowerCase().includes(q) ||
      c.tags.some((t) => t.toLowerCase().includes(q))
    );
  });

  return (
    <main id="main-content" className="container page" role="main">
      <header className="page-header">
        <p className="eyebrow">Catalog</p>
        <h1>Courses</h1>
        <p>
          Browse the full course catalog. Open a course to see its modules and
          assignments.
        </p>
      </header>

      <div style={{ maxWidth: 420, marginBottom: 'var(--space-5)' }}>
        <TextInput
          label="Search courses"
          help="Match by title, course code, or tag."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="e.g. calculus, COSC 121"
        />
      </div>

      {loading && <LoadingState label="Loading courses" />}

      {error && (
        <ErrorState
          message="We could not load the course catalog. Please try again."
          onRetry={reload}
        />
      )}

      {!loading && !error && filtered.length === 0 && (
        <EmptyState
          title="No courses match your search"
          message="Try a different keyword, or clear the search to see everything."
        />
      )}

      {!loading && !error && filtered.length > 0 && (
        <div className="grid grid-2">
          {filtered.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      )}
    </main>
  );
}
