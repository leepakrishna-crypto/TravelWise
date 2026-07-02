export default function LoadingState({ label = 'Loading data...' }) {
  return (
    <div className="d-flex align-items-center gap-3 py-4 text-muted">
      <div className="spinner-border text-primary" role="status" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}
