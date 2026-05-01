export function AboutPage() {
  return (
    <main id="main-content" className="container page" role="main">
      <header className="page-header">
        <p className="eyebrow">About</p>
        <h1>What CourseFlow is for</h1>
        <p>
          CourseFlow is a focused demo of a small teaching-and-learning
          application. It is intentionally small so the architectural choices
          are easy to read.
        </p>
      </header>

      <div style={{ maxWidth: '65ch' }}>
        <h2>Why this exists</h2>
        <p>
          This project was built to match the UBCO Work Study posting for a
          web-based teaching and learning role. Rather than ship a generic
          React demo, the goal was to put React Router v7, protected routes,
          a REST-style data layer, and accessibility work into one repo a
          reviewer can read in fifteen minutes.
        </p>

        <h2>What is mocked</h2>
        <p>
          The course catalog, modules, and assignments are loaded from JSON
          files behind <code>async</code> functions that simulate a 300–600ms
          network delay and can throw <code>NotFoundError</code>. Module
          completion is persisted in <code>localStorage</code>. Auth is also
          mocked — pick "Student" or "Instructor" on the login page and the
          app behaves as if a real session was issued.
        </p>

        <h2>What is real</h2>
        <p>
          The routing tree, layouts, error boundaries, accessibility patterns,
          and component composition are all production-shaped. Swapping the
          mock API for a real backend is meant to be a one-file change inside{' '}
          <code>src/api</code>.
        </p>
      </div>
    </main>
  );
}
