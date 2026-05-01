# Architecture

This document explains how CourseFlow is organised and why. The goal is for another developer to be able to open this repo and find their way around in five minutes.

## Folder structure

```
courseflow/
├── public/                  Static assets served as-is (favicon)
├── src/
│   ├── main.tsx             App entry; mounts <RouterProvider />
│   ├── app/
│   │   ├── router.tsx       Single source of truth for the route tree
│   │   └── useAsync.ts      Tiny data-fetching hook
│   ├── api/
│   │   ├── client.ts        delay() helper, NotFoundError, ApiError
│   │   ├── coursesApi.ts    getCourses, getCourseById, getModules…
│   │   ├── progressApi.ts   localStorage-backed progress tracking
│   │   └── types.ts         Shared TypeScript types
│   ├── providers/
│   │   └── AuthProvider.tsx Auth context + useAuth() hook
│   ├── routes/
│   │   ├── ProtectedRoute.tsx     Redirects logged-out users to /login
│   │   ├── RoleRoute.tsx          Restricts subtree by user role
│   │   ├── RouteErrorBoundary.tsx Default error element for the router
│   │   └── NotFoundPage.tsx       Catch-all 404
│   ├── components/
│   │   ├── layout/AppLayout.tsx   Header + nav + footer + <Outlet />
│   │   ├── navigation/MainNav.tsx
│   │   ├── navigation/SkipLink.tsx
│   │   ├── feedback/LoadingState.tsx
│   │   ├── feedback/ErrorState.tsx
│   │   ├── feedback/EmptyState.tsx
│   │   ├── cards/CourseCard.tsx
│   │   ├── cards/ModuleCard.tsx
│   │   └── forms/TextInput.tsx
│   ├── features/            One folder per feature area
│   │   ├── auth/            Landing, Login, About
│   │   ├── dashboard/       Student dashboard
│   │   ├── courses/         Catalog, course shell, module, assignments, help
│   │   ├── instructor/      Instructor dashboard
│   │   └── profile/         Profile + accessibility prefs
│   ├── data/                JSON fixtures used by the mock API
│   ├── styles/global.css    Design tokens + every component style
│   └── test/                Vitest setup + tests + helpers
├── README.md
├── ARCHITECTURE.md
├── ROUTES.md
├── ACCESSIBILITY.md
├── package.json
├── tsconfig*.json
└── vite.config.ts
```

The repo uses a **feature-based layout** rather than a strict by-type layout. `src/components/` holds genuinely shared UI primitives; anything tied to a single feature lives under `src/features/<feature>`. This keeps related code physically close and makes deletions cheap.

## Routing decisions

Routes are declared as a data array passed to `createBrowserRouter` in `src/app/router.tsx`. There are no scattered `<Route>` elements anywhere else in the app.

The shape is intentionally three-layered:

1. **Root layout** (`AppLayout`) — wraps the whole app in `<AuthProvider>` and renders the header, nav, footer, and skip link. Owns the router-level `errorElement`, so any uncaught error during rendering or data loading falls through to `RouteErrorBoundary`.
2. **Protected wrapper** (`ProtectedRoute`) — a layout route with no UI of its own. It checks auth state and either renders `<Outlet />` or redirects to `/login` while preserving the intended destination via location state.
3. **Role wrapper** (`RoleRoute`) — same pattern as `ProtectedRoute` but checks `user.role`. Used to gate `/instructor`.

The course routes (`/courses/:courseId/*`) use `CourseLayout` as a layout route. It loads the course + module list once and passes them down via `useOutletContext`, so child routes (overview, module viewer, assignments, help) don't each refetch the same data.

This layered approach means: every protected page automatically inherits the auth check, every course sub-page automatically inherits the course data, and there is exactly one place to update when the rules change.

## Auth flow

Auth is mocked but shaped like a real auth integration so the swap is mechanical:

1. On mount, `AuthProvider` reads `courseflow:user` from `localStorage` and sets a `loading` flag while it does. This mirrors how a real Auth SDK has an async "is the user signed in?" check.
2. `loginAs(role)` sets the user object in state and `localStorage`. `logout()` clears both.
3. `ProtectedRoute` reads `{ user, loading }` from `useAuth()`. While `loading` is true it renders a spinner instead of redirecting, which prevents a flicker through `/login` on a hard refresh of a protected page.
4. `RoleRoute` is a separate concern — it assumes auth has already been checked and only enforces role.

To swap to Firebase Auth or any real provider, replace the contents of `AuthProvider.tsx` and keep the same shape: `{ user, loading, loginAs, logout }`. Nothing else has to change.

## API layer

All data fetching goes through `src/api/`. Pages never import JSON files directly. This boundary exists for one reason: to make the eventual switch from mock data to a real backend a one-folder change.

The mock API is shaped like a real one:

- Every function is `async` and returns a `Promise`.
- Every function calls `delay(300, 600)` to simulate latency, so loading states are exercised.
- Functions that look up a single resource throw `NotFoundError` on miss instead of returning `null`. Pages translate that into a useful UI state.

`useAsync` is a small hook that wraps these promise-returning functions and gives components `{ data, loading, error, reload }`. It cancels stale state updates when dependencies change, which prevents flicker when navigating between courses quickly.

## Where to add future features

| Want to add…                  | Put it here                                              |
| ----------------------------- | -------------------------------------------------------- |
| A new public page             | New file in `src/features/<area>` + entry in `router.tsx`|
| A new protected page          | Same, but as a child of the `ProtectedRoute` block       |
| A new instructor-only page    | Same, but as a child of the `RoleRoute` block            |
| A new course sub-page         | New file in `src/features/courses/` + child of `CourseLayout` |
| A new API endpoint            | New function in the relevant `*Api.ts` file              |
| A new shared component        | `src/components/<category>/`                             |
| A real backend                | Replace the bodies of `src/api/*Api.ts` — keep the signatures |
| Real auth                     | Replace the body of `AuthProvider.tsx` — keep the shape  |
| A new design token            | `src/styles/global.css` under `:root`                    |

## What was deliberately kept simple

- **No state management library.** Auth state lives in a context; per-page data lives in `useAsync`. Adding Redux / Zustand / etc. is unnecessary at this scale and would make the code harder to read for a reviewer.
- **No CSS framework.** A small set of design tokens plus hand-written CSS keeps the visual design intentional rather than templated.
- **No backend.** The mock API is good enough to exercise loading, error, and empty states. Adding `json-server` would not change anything visible to a reviewer.
- **Minimal tests.** Two focused tests prove the most important behaviours (protected routes redirect, the catalog renders). More are easy to add following the same pattern in `src/test/`.
