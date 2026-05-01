type Props = {
  label?: string;
};

export function LoadingState({ label = 'Loading' }: Props) {
  return (
    <div className="state" role="status" aria-live="polite">
      <span className="spinner" aria-hidden="true" />
      <p style={{ marginTop: 'var(--space-3)', marginBottom: 0 }}>{label}…</p>
    </div>
  );
}
