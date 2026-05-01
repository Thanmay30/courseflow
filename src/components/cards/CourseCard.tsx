import { Link } from 'react-router-dom';
import type { Course } from '../../api/types';

type Props = {
  course: Course;
};

export function CourseCard({ course }: Props) {
  return (
    <Link
      to={`/courses/${course.id}`}
      className="card card-link"
      aria-label={`Open ${course.code}: ${course.title}`}
    >
      <div className="card-meta">
        <span>{course.code}</span>
        <span className="dot">{course.level}</span>
        <span className="dot">
          {course.moduleCount} module{course.moduleCount === 1 ? '' : 's'}
        </span>
      </div>
      <h3>{course.title}</h3>
      <p>{course.description}</p>
      <div className="tag-list">
        {course.tags.map((tag) => (
          <span key={tag} className="tag">
            {tag}
          </span>
        ))}
      </div>
    </Link>
  );
}
