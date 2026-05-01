import { describe, it, expect, beforeEach } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import { renderWithRouter } from './renderWithRouter';
import { AuthProvider } from '../providers/AuthProvider';
import { ProtectedRoute } from '../routes/ProtectedRoute';
import { Outlet } from 'react-router-dom';

function Shell() {
  return (
    <AuthProvider>
      <Outlet />
    </AuthProvider>
  );
}

describe('ProtectedRoute', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('redirects unauthenticated users to /login', async () => {
    renderWithRouter(
      [
        {
          element: <Shell />,
          children: [
            {
              element: <ProtectedRoute />,
              children: [
                { path: 'dashboard', element: <h1>Dashboard</h1> },
              ],
            },
            { path: 'login', element: <h1>Login page</h1> },
          ],
        },
      ],
      { initialEntries: ['/dashboard'] }
    );

    await waitFor(() => {
      expect(screen.getByText('Login page')).toBeInTheDocument();
    });
    expect(screen.queryByText('Dashboard')).not.toBeInTheDocument();
  });
});
