import { Link, isRouteErrorResponse, useRouteError } from 'react-router-dom';
import { NotFoundError } from '../api/client';

/**
 * Default error element for the router. Distinguishes 404s from generic
 * crashes so users see a useful message instead of a blank screen.
 */
export function RouteErrorBoundary() {
  const error = useRouteError();

  let title = 'Something went wrong';
  let message = 'We hit an unexpected error rendering this page.';

  if (isRouteErrorResponse(error)) {
    if (error.status === 404) {
      title = 'Page not found';
      message = 'The page you were looking for does not exist.';
    } else {
      title = `Error ${error.status}`;
      message = error.statusText || message;
    }
  } else if (error instanceof NotFoundError) {
    title = 'Not found';
    message = error.message;
  } else if (error instanceof Error) {
    message = error.message;
  }

  return (
    <main id="main-content" className="container page" role="main">
      <div className="state state-error" role="alert">
        <h2>{title}</h2>
        <p>{message}</p>
        <p>
          <Link to="/">Return home</Link>
        </p>
      </div>
    </main>
  );
}
