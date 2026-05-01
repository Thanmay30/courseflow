import { useState } from 'react';
import { useCourseContext } from './courseContext';
import { TextInput } from '../../components/forms/TextInput';

/**
 * Mock AI help page. Demonstrates a course-aware help interface without
 * needing a real LLM call. Useful as a placeholder for a future
 * "course-aware assistant" feature.
 */
export function CourseHelpPage() {
  const { course } = useCourseContext();
  const [question, setQuestion] = useState('');
  const [reply, setReply] = useState<string | null>(null);
  const [thinking, setThinking] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;
    setThinking(true);
    setReply(null);
    setTimeout(() => {
      setReply(
        `In ${course.code}, a useful starting point for "${question.trim()}" would be to review the relevant module's learning outcomes and try the practice questions. (This is a mock response — wire up a real LLM here to ship it.)`
      );
      setThinking(false);
    }, 700);
  };

  return (
    <section aria-labelledby="help-heading">
      <h2 id="help-heading">Course AI Help</h2>
      <p>
        Ask a question about <strong>{course.title}</strong>. This is a mock
        interface — a real implementation would forward your question along
        with the course's syllabus context.
      </p>

      <form onSubmit={handleSubmit} noValidate>
        <TextInput
          label="Your question"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="e.g. What is polymorphism?"
          help="Be specific — mention which module if you can."
        />
        <button type="submit" className="btn btn-primary" disabled={thinking}>
          {thinking ? 'Thinking…' : 'Ask'}
        </button>
      </form>

      {reply && (
        <div
          className="card"
          style={{ marginTop: 'var(--space-5)' }}
          role="region"
          aria-label="AI response"
        >
          <p className="card-meta">
            <span>Mock response</span>
          </p>
          <p style={{ marginBottom: 0 }}>{reply}</p>
        </div>
      )}
    </section>
  );
}
