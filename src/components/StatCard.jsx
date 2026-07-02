export default function StatCard({ label, value, hint, icon }) {
  return (
    <div className="stat-card card-hover h-100">
      <div className="d-flex justify-content-between align-items-start gap-3">
        <div>
          <div className="stat-label">{label}</div>
          <div className="stat-value mt-1">{value}</div>
          {hint ? <div className="text-muted small mt-2">{hint}</div> : null}
        </div>
        <div className="rounded-circle d-inline-flex align-items-center justify-content-center bg-primary text-white" style={{ width: 46, height: 46 }}>
          {icon}
        </div>
      </div>
    </div>
  );
}
