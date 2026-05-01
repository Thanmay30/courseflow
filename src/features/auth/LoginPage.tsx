import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../providers/AuthProvider';
import type { Role } from '../../api/types';

type LocationState = { from?: { pathname?: string } } | null;

export function LoginPage() {
  const { loginAs } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as LocationState;
  const redirectTo = state?.from?.pathname ?? '/dashboard';

  const handleLogin = (role: Role) => {
    loginAs(role);
    navigate(redirectTo, { replace: true });
  };

  return (
    <main id="main-content" className="container page" role="main">
      <header className="page-header">
        <p className="eyebrow">Sign in</p>
        <h1>Choose a demo role</h1>
        <p>
          CourseFlow uses mock authentication. Pick a role to explore the app
          — your choice is stored locally in your browser and you can log out
          at any time.
        </p>
      </header>

      <section className="card login-card" aria-label="Demo login">
        <h2 style={{ fontSize: '1.15rem' }}>Continue as…</h2>
        <p>
          Students see the catalog, dashboard, and module viewer. Instructors
          additionally get the <code>/instructor</code> dashboard.
        </p>
        <div className="role-buttons">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => handleLogin('student')}
          >
            Log in as student
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => handleLogin('instructor')}
          >
            Log in as instructor
          </button>
        </div>
      </section>
    </main>
  );
}
