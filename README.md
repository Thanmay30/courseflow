# CourseFlow

A small React teaching-and-learning dashboard built to demonstrate React Router v7, protected routes, mock REST API integration, and accessible UI patterns. Designed as a portfolio project for the UBCO Work Study role focused on web-based teaching and learning tools.

## Tech Stack

- **React 18** + **TypeScript**
- **Vite** for the dev server and build
- **React Router v7** for routing, nested layouts, and route-level error handling
- **Plain CSS** with CSS custom properties (no UI library)
- **Vitest** + **React Testing Library** for tests
- **Mock REST-style API** backed by local JSON

## Features

- Public landing page, course catalog, and login
- Mock authentication for student and instructor roles
- Protected routes that redirect logged-out users to `/login`
- Role-based access control for the instructor dashboard
- Nested course layout with a shared sidebar across the course shell
- Mock REST API with simulated latency, not-found errors, and empty states
- Module progress tracking persisted in `localStorage`
- Accessible UI: skip link, semantic landmarks, real form labels, visible focus, keyboard-friendly navigation
- Comprehensive in-repo documentation

## Getting Started

```bash
npm install
npm run dev
```

Then open the URL Vite prints (default `http://localhost:5173`).

### Available scripts

| Script              | What it does                       |
| ------------------- | ---------------------------------- |
| `npm run dev`       | Starts the Vite dev server         |
| `npm run build`     | Type-checks and builds for prod    |
| `npm run preview`   | Serves the production build locally|
| `npm run test`      | Runs the Vitest test suite once    |
| `npm run test:watch`| Runs tests in watch mode           |

## Demo Login

There is no real password. On `/login`, click one of:

- **Log in as student** — Alex Morgan, role `student`
- **Log in as instructor** — Dr. R. Lawrence, role `instructor`

The chosen user is persisted to `localStorage` under `courseflow:user`, so refreshing the page keeps you logged in. Click **Log out** in the nav to clear it.

## Route Map

| Route                                         | Access       | Purpose                                           |
| --------------------------------------------- | ------------ | ------------------------------------------------- |
| `/`                                           | Public       | Landing page                                      |
| `/login`                                      | Public       | Demo login (student / instructor)                 |
| `/about`                                      | Public       | What CourseFlow is for                            |
| `/courses`                                    | Public       | Course catalog with search                        |
| `/dashboard`                                  | Protected    | Student dashboard                                 |
| `/profile`                                    | Protected    | Account info + accessibility preferences          |
| `/courses/:courseId`                          | Protected    | Course overview with progress and module list    |
| `/courses/:courseId/modules/:moduleId`        | Protected    | Module viewer                                     |
| `/courses/:courseId/assignments`              | Protected    | Assignment list with status pills                 |
| `/courses/:courseId/help`                     | Protected    | Mock course-aware AI help                         |
| `/instructor`                                 | Instructor   | Engagement dashboard                              |
| `*`                                           | Public       | 404 page                                          |

See [ROUTES.md](./ROUTES.md) for loading and error behaviour per route.

## Screenshots

_Add screenshots here once deployed:_

- Landing page
- Course catalog
- Course shell with sidebar
- Module viewer with progress
- Instructor dashboard

## How to add a new course

1. Add an entry to `src/data/courses.json` with a unique `id`, a `code`, `title`, `description`, `instructor`, `level`, `tags`, and a `moduleCount`.
2. Add modules for the new course to `src/data/modules.json`. Each module needs `id`, `courseId` (matching the new course), `title`, `content`, `estimatedMinutes`, `order`, and `learningOutcomes`.
3. Optionally add assignments to `src/data/assignments.json`.
4. The catalog and course shell pick the new course up automatically — no other code changes needed.

## Architecture

See [ARCHITECTURE.md](./ARCHITECTURE.md) for the folder structure, routing decisions, auth flow, and where to add future features.

## Accessibility

See [ACCESSIBILITY.md](./ACCESSIBILITY.md) for the accessibility decisions and what was checked.

## Known Limitations

- Auth is mocked. There is no real backend, no password verification, and no token refresh logic. `localStorage` is used as a stand-in for a session.
- Module progress persists per-browser, not per-user, since there is no real backend to scope it to.
- The instructor dashboard uses static engagement numbers.
- The "Course AI Help" page returns a hardcoded mock response. Wire up a real LLM call to ship.
- No deployment is included. Vercel or Netlify both work out of the box for a Vite project.

## Future Improvements

- Real backend (Express, Firebase, or similar)
- Real authentication (Firebase Auth, Auth0, etc.)
- Instructor course/module editor
- Course-aware AI assistant with a real LLM
- Route-level data caching
- Playwright smoke tests
- Automated accessibility audits with `axe-core`
- Improved responsive layout for narrow screens

## License

MIT — feel free to use this as a learning reference.
