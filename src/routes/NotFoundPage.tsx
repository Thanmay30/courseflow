import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <main id="main-content" className="container page" role="main">
      <header className="page-header">
        <p className="eyebrow">404</p>
        <h1>Page not found</h1>
        <p>
          The link you followed may be broken, or the page may have been moved.
        </p>
      </header>
      <p>
        <Link to="/" className="btn btn-secondary">
          Back to home
        </Link>
      </p>
    </main>
  );
}
