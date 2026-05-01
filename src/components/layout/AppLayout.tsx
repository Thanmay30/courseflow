import { Link, Outlet } from 'react-router-dom';
import { AuthProvider } from '../../providers/AuthProvider';
import { MainNav } from '../navigation/MainNav';
import { SkipLink } from '../navigation/SkipLink';

export function AppLayout() {
  return (
    <AuthProvider>
      <div className="app-shell">
        <SkipLink />
        <header className="site-header">
          <div className="container">
            <Link to="/" className="brand" aria-label="CourseFlow home">
              CourseFlow
            </Link>
            <MainNav />
          </div>
        </header>

        <Outlet />

        <footer className="site-footer">
          <div className="container">
            <span>CourseFlow · Demo project for the UBCO Work Study role</span>
            <span>
              Built with React Router v7 ·{' '}
              <a
                href="https://github.com/Thanmay30/courseflow"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
            </span>
          </div>
        </footer>
      </div>
    </AuthProvider>
  );
}
