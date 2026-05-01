import { describe, it, expect } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import { renderWithRouter } from './renderWithRouter';
import { CoursesPage } from '../features/courses/CoursesPage';

describe('CoursesPage', () => {
  it('renders the course catalog after the mock API resolves', async () => {
    renderWithRouter([{ path: '/', element: <CoursesPage /> }]);

    // Loading state shows first.
    expect(screen.getByRole('status')).toBeInTheDocument();

    // After the mock delay, the catalog appears.
    await waitFor(
      () => {
        expect(
          screen.getByText(/Computer Programming II/i)
        ).toBeInTheDocument();
      },
      { timeout: 2000 }
    );

    expect(screen.getByText(/Calculus IV/i)).toBeInTheDocument();
  });
});
