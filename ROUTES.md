# Routes

Every route in CourseFlow, what it does, who can see it, and what it shows while loading or on error.

## Public routes

| Path       | Component        | Loading        | Error         | Notes                                  |
| ---------- | ---------------- | -------------- | ------------- | -------------------------------------- |
| `/`        | `LandingPage`    | None (static)  | Router boundary | Hero + three feature cards         |
| `/login`   | `LoginPage`      | None (static)  | Router boundary | Two-button mock auth                |
| `/about`   | `AboutPage`      | None (static)  | Router boundary | Plain content page                  |
| `/courses` | `CoursesPage`    | `LoadingState` | `ErrorState` with retry | Live search by title/code/tag |
| `*`        | `NotFoundPage`   | n/a            | n/a           | Final catch-all                        |

## Protected routes (any authenticated user)

| Path                  | Component        | Loading        | Error                         |
| --------------------- | ---------------- | -------------- | ----------------------------- |
| `/dashboard`          | `DashboardPage`  | `LoadingState` | `ErrorState` with retry       |
| `/profile`            | `ProfilePage`    | None           | Router boundary               |
| `/courses/:courseId`  | `CourseLayout` → `CourseDetailPage` | `LoadingState` (in layout) | `ErrorState` with retry, plus a dedicated `Course not found` view for 404 |
| `/courses/:courseId/modules/:moduleId` | `CourseLayout` → `ModulePage` | `LoadingState` | `Module not found` for 404, otherwise `ErrorState` with retry |
| `/courses/:courseId/assignments`       | `CourseLayout` → `AssignmentsPage` | `LoadingState` | `ErrorState` with retry |
| `/courses/:courseId/help`              | `CourseLayout` → `CourseHelpPage` | None | Inline mock |

Logged-out users hitting any of these are redirected to `/login`. The original location is preserved in `location.state.from`, so on successful login the user lands back on the page they originally requested.

## Instructor-only routes

| Path           | Component             | Loading        | Error                    |
| -------------- | --------------------- | -------------- | ------------------------ |
| `/instructor`  | `InstructorDashboard` | `LoadingState` | `ErrorState` with retry  |

A logged-in **student** who navigates to `/instructor` is redirected to `/dashboard` — they don't see an error, just a bounce. This matches what most apps do when role mismatch happens, since the user did nothing wrong.

## Loading and error pattern

The repo uses the same three-state pattern everywhere:

```tsx
if (loading) return <LoadingState label="…" />;
if (error instanceof NotFoundError) return <ErrorState title="Not found" … />;
if (error) return <ErrorState message="…" onRetry={reload} />;
// success
```

`LoadingState` is announced via `role="status"` + `aria-live="polite"`, so screen readers hear the loading transition without it being noisy.

`ErrorState` uses `role="alert"` so screen readers announce errors immediately.

The router itself has a top-level `errorElement` (`RouteErrorBoundary`) that catches anything thrown during rendering or by router data loaders. It distinguishes 404s from generic errors and always offers a link back home.

## Route data flow

```
AppLayout (provides AuthProvider, header, footer)
└── ProtectedRoute (redirects if no user)
    └── CourseLayout (loads course + modules once)
        ├── CourseDetailPage   (reads from outlet context)
        ├── ModulePage         (reads from outlet context + fetches one module)
        ├── AssignmentsPage    (fetches its own data)
        └── CourseHelpPage     (reads from outlet context)
```

Course-shared data (the `Course` object, module list) is loaded **once** in `CourseLayout` and passed down via `useOutletContext`. Each child page only fetches what's specific to it. This avoids a load-spinner-per-tab when navigating within the course shell.
