export default function ItineraryCard({ trip, onToggleActivity, onDeleteActivity, onDeleteTrip }) {
  return (
    <div className="glass-card p-4 h-100">
      <div className="d-flex justify-content-between align-items-start gap-3 mb-3">
        <div>
          <div className="text-muted small text-uppercase fw-bold">Trip</div>
          <h4 className="mb-0">{trip.title}</h4>
        </div>
        <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => onDeleteTrip(trip.id)}>Delete Trip</button>
      </div>
      <div className="d-grid gap-3">
        {trip.days.map((day) => (
          <div key={day.id} className="surface-soft rounded-4 p-3">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <strong>{day.label}</strong>
              <button type="button" className="btn btn-sm btn-outline-secondary" onClick={() => onDeleteActivity(trip.id, day.id)}>Delete Day</button>
            </div>
            <ul className="list-unstyled mb-0 d-grid gap-2">
              {day.activities.map((activity) => (
                <li key={activity.id} className="d-flex justify-content-between align-items-center gap-2">
                  <label className="d-flex align-items-center gap-2 mb-0">
                    <input type="checkbox" checked={activity.completed} onChange={() => onToggleActivity(trip.id, day.id, activity.id)} />
                    <span style={{ textDecoration: activity.completed ? 'line-through' : 'none' }}>{activity.text}</span>
                  </label>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
