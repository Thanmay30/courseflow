import { useEffect, useState } from 'react';
import { useAuth } from '../../providers/AuthProvider';

const PREF_KEY = 'courseflow:prefs';

type Prefs = {
  reduceMotion: boolean;
  largerText: boolean;
};

const DEFAULT_PREFS: Prefs = {
  reduceMotion: false,
  largerText: false,
};

function readPrefs(): Prefs {
  try {
    const raw = localStorage.getItem(PREF_KEY);
    if (raw) return { ...DEFAULT_PREFS, ...JSON.parse(raw) };
  } catch {
    // ignore
  }
  return DEFAULT_PREFS;
}

function writePrefs(p: Prefs) {
  try {
    localStorage.setItem(PREF_KEY, JSON.stringify(p));
  } catch {
    // ignore
  }
}

export function ProfilePage() {
  const { user } = useAuth();
  const [prefs, setPrefs] = useState<Prefs>(DEFAULT_PREFS);

  useEffect(() => {
    setPrefs(readPrefs());
  }, []);

  // Apply prefs to the document body so the changes are visible.
  useEffect(() => {
    document.body.style.fontSize = prefs.largerText ? '17px' : '';
  }, [prefs.largerText]);

  const update = (patch: Partial<Prefs>) => {
    const next = { ...prefs, ...patch };
    setPrefs(next);
    writePrefs(next);
  };

  if (!user) return null;

  return (
    <main id="main-content" className="container page" role="main">
      <header className="page-header">
        <p className="eyebrow">Profile</p>
        <h1>Your settings</h1>
        <p>Your account details and accessibility preferences.</p>
      </header>

      <section
        className="card"
        style={{ marginBottom: 'var(--space-5)' }}
        aria-labelledby="account-heading"
      >
        <h2 id="account-heading" style={{ fontSize: '1.1rem' }}>
          Account
        </h2>
        <dl
          style={{
            display: 'grid',
            gridTemplateColumns: 'auto 1fr',
            gap: 'var(--space-2) var(--space-5)',
            margin: 0,
          }}
        >
          <dt>
            <strong>Name</strong>
          </dt>
          <dd style={{ margin: 0 }}>{user.name}</dd>
          <dt>
            <strong>Email</strong>
          </dt>
          <dd style={{ margin: 0 }}>{user.email}</dd>
          <dt>
            <strong>Role</strong>
          </dt>
          <dd style={{ margin: 0, textTransform: 'capitalize' }}>
            {user.role}
          </dd>
        </dl>
      </section>

      <section className="card" aria-labelledby="prefs-heading">
        <h2 id="prefs-heading" style={{ fontSize: '1.1rem' }}>
          Accessibility preferences
        </h2>

        <div style={{ marginTop: 'var(--space-3)' }}>
          <label
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 'var(--space-3)',
              marginBottom: 'var(--space-3)',
            }}
          >
            <input
              type="checkbox"
              checked={prefs.largerText}
              onChange={(e) => update({ largerText: e.target.checked })}
            />
            <span>
              <strong>Larger text</strong>
              <br />
              <span style={{ color: 'var(--color-muted)', fontSize: '0.9rem' }}>
                Increase the base font size across the app.
              </span>
            </span>
          </label>

          <label
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 'var(--space-3)',
            }}
          >
            <input
              type="checkbox"
              checked={prefs.reduceMotion}
              onChange={(e) => update({ reduceMotion: e.target.checked })}
            />
            <span>
              <strong>Reduce motion</strong>
              <br />
              <span style={{ color: 'var(--color-muted)', fontSize: '0.9rem' }}>
                Hint to the app that animations should be minimised. (Demo
                preference — wire this into CSS variables to take effect.)
              </span>
            </span>
          </label>
        </div>
      </section>
    </main>
  );
}
