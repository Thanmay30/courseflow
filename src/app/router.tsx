import { createBrowserRouter } from 'react-router-dom';
import { AppLayout } from '../components/layout/AppLayout';
import { LandingPage } from '../features/auth/LandingPage';
import { LoginPage } from '../features/auth/LoginPage';
import { AboutPage } from '../features/auth/AboutPage';
import { CoursesPage } from '../features/courses/CoursesPage';
import { CourseLayout } from '../features/courses/CourseLayout';
import { CourseDetailPage } from '../features/courses/CourseDetailPage';
import { ModulePage } from '../features/courses/ModulePage';
import { AssignmentsPage } from '../features/courses/AssignmentsPage';
import { CourseHelpPage } from '../features/courses/CourseHelpPage';
import { DashboardPage } from '../features/dashboard/DashboardPage';
import { InstructorDashboard } from '../features/instructor/InstructorDashboard';
import { ProfilePage } from '../features/profile/ProfilePage';
import { ProtectedRoute } from '../routes/ProtectedRoute';
import { RoleRoute } from '../routes/RoleRoute';
import { RouteErrorBoundary } from '../routes/RouteErrorBoundary';
import { NotFoundPage } from '../routes/NotFoundPage';

export const router = createBrowserRouter([
  {
    element: <AppLayout />,
    errorElement: <RouteErrorBoundary />,
    children: [
      // ---------- Public ----------
      { index: true, element: <LandingPage /> },
      { path: 'login', element: <LoginPage /> },
      { path: 'about', element: <AboutPage /> },
      { path: 'courses', element: <CoursesPage /> },

      // ---------- Protected (any logged-in user) ----------
      {
        element: <ProtectedRoute />,
        children: [
          { path: 'dashboard', element: <DashboardPage /> },
          { path: 'profile', element: <ProfilePage /> },
          {
            path: 'courses/:courseId',
            element: <CourseLayout />,
            children: [
              { index: true, element: <CourseDetailPage /> },
              { path: 'modules/:moduleId', element: <ModulePage /> },
              { path: 'assignments', element: <AssignmentsPage /> },
              { path: 'help', element: <CourseHelpPage /> },
            ],
          },

          // ---------- Instructor-only ----------
          {
            element: <RoleRoute allow="instructor" />,
            children: [
              { path: 'instructor', element: <InstructorDashboard /> },
            ],
          },
        ],
      },

      // ---------- 404 ----------
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);
