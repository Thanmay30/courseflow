import { render } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import type { RouteObject } from 'react-router-dom';

type Options = {
  initialEntries?: string[];
};

/**
 * Render a route tree using a memory router so tests can assert against
 * navigation, redirects, and protected-route behaviour without a browser.
 */
export function renderWithRouter(
  routes: RouteObject[],
  { initialEntries = ['/'] }: Options = {}
) {
  const router = createMemoryRouter(routes, { initialEntries });
  return render(<RouterProvider router={router} />);
}
