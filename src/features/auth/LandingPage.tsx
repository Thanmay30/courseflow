import { Link } from 'react-router-dom';

export function LandingPage() {
  return (
    <main id="main-content" role="main">
      <section className="hero">
        <div className="container">
          <p className="hero-eyebrow">A teaching-and-learning sandbox</p>
          <h1>
            Course tools that <em>respect</em> the people using them.
          </h1>
          <p>
            CourseFlow is a small education dashboard built to demonstrate
            React Router v7, protected routes, mock REST APIs, and accessible
            UI patterns. Sign in as a student or instructor to explore.
          </p>
          <div className="hero-actions">
            <Link to="/login" className="btn btn-primary">
              Try the demo
            </Link>
            <Link to="/courses" className="btn btn-secondary">
              Browse courses
            </Link>
          </div>
        </div>
      </section>

      <section className="container page">
        <div className="grid grid-3">
          <article className="card">
            <div className="card-meta">
              <span>01</span>
              <span className="dot">Routing</span>
            </div>
            <h3>Nested layouts</h3>
            <p>
              Course shells, module viewers, and instructor tools are wired up
              with React Router v7 so each route owns its own loading and
              error story.
            </p>
          </article>
          <article className="card">
            <div className="card-meta">
              <span>02</span>
              <span className="dot">Auth</span>
            </div>
            <h3>Protected routes</h3>
            <p>
              Students and instructors see different things. Logged-out users
              are redirected to <code>/login</code> and bounced back where they
              started after signing in.
            </p>
          </article>
          <article className="card">
            <div className="card-meta">
              <span>03</span>
              <span className="dot">A11y</span>
            </div>
            <h3>Accessible by default</h3>
            <p>
              Skip link, semantic landmarks, real labels, visible focus, and
              keyboard-friendly navigation. The details are documented in{' '}
              <Link to="/about">ACCESSIBILITY.md</Link>.
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}
