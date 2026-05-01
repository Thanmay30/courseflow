import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { Role, User } from '../api/types';

type AuthContextValue = {
  user: User | null;
  loading: boolean;
  loginAs: (role: Role) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const STORAGE_KEY = 'courseflow:user';

const DEMO_USERS: Record<Role, User> = {
  student: {
    id: 'u-student-1',
    name: 'Alex Morgan',
    email: 'alex.morgan@example.edu',
    role: 'student',
  },
  instructor: {
    id: 'u-instructor-1',
    name: 'Dr. R. Lawrence',
    email: 'r.lawrence@example.edu',
    role: 'instructor',
  },
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Simulate "checking auth state" on mount, like a real Auth SDK would.
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        setUser(JSON.parse(raw) as User);
      }
    } catch {
      // ignore — treat as logged out
    }
    setLoading(false);
  }, []);

  const loginAs = useCallback((role: Role) => {
    const next = DEMO_USERS[role];
    setUser(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  }, []);

  const value = useMemo(
    () => ({ user, loading, loginAs, logout }),
    [user, loading, loginAs, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
