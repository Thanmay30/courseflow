import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../providers/AuthProvider';

export function MainNav() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="main-nav" aria-label="Primary">
      <NavLink to="/" end>
        Home
      </NavLink>
      <NavLink to="/courses">Courses</NavLink>
      <NavLink to="/about">About</NavLink>

      {user ? (
        <>
          <NavLink to="/dashboard">Dashboard</NavLink>
          {user.role === 'instructor' && (
            <NavLink to="/instructor">Instructor</NavLink>
          )}
          <NavLink to="/profile">Profile</NavLink>
          <span className="nav-user">
            <span className="nav-user-name">{user.name}</span>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={handleLogout}
            >
              Log out
            </button>
          </span>
        </>
      ) : (
        <NavLink to="/login">Log in</NavLink>
      )}
    </nav>
  );
}
