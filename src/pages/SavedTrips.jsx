import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { downloadBudgetPlanner, formatINR, formatINRRange, formatTripRange, getTripDateRange, SAVED_TRIPS_KEY } from '../data/travelAdvisor';
import { readStorage, writeStorage } from '../utils/storage';

export default function SavedTrips() {
  const [trips, setTrips] = useState(() => readStorage(SAVED_TRIPS_KEY, []));
  const [editingId, setEditingId] = useState('');

  useEffect(() => writeStorage(SAVED_TRIPS_KEY, trips), [trips]);

  const updateTrip = (tripId, field, value) => {
    setTrips((currentTrips) => currentTrips.map((trip) => {
      if (trip.id !== tripId) return trip;

      const updatedTrip = { ...trip, [field]: value };
      if (field === 'fromDate' && updatedTrip.toDate && updatedTrip.toDate < value) {
        updatedTrip.toDate = value;
      }

      return { ...updatedTrip, days: getTripDateRange(updatedTrip).days };
    }));
  };

  const deleteTrip = (tripId) => {
    setTrips((currentTrips) => currentTrips.filter((trip) => trip.id !== tripId));
  };

  return (
    <div className="container-xxl">
      <section className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4">
        <div>
          <div className="section-kicker">Saved Trips</div>
          <h1 className="section-heading mb-2">Trips stored in local storage</h1>
          <p className="text-muted mb-0">Save, edit, and delete generated travel plans without a backend.</p>
        </div>
        <Link to="/recommendations" className="btn btn-primary">Find More Trips</Link>
      </section>

      {trips.length === 0 ? (
        <div className="glass-card p-4">
          <h2 className="h4">No saved trips yet</h2>
          <p className="text-muted mb-0">Generate recommendations and save a destination to see it here.</p>
        </div>
      ) : null}

      <div className="row g-4">
        {trips.map((trip) => (
          <div className="col-xl-6" key={trip.id}>
            <div className="glass-card p-4 h-100">
              {editingId === trip.id ? (
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Destination</label>
                    <input className="form-control" value={trip.destination} onChange={(event) => updateTrip(trip.id, 'destination', event.target.value)} />
                  </div>
                  <div className="col-md-3">
                    <label className="form-label fw-semibold">From</label>
                    <input type="date" className="form-control" value={trip.fromDate || getTripDateRange(trip).fromDate} onChange={(event) => updateTrip(trip.id, 'fromDate', event.target.value)} />
                  </div>
                  <div className="col-md-3">
                    <label className="form-label fw-semibold">To</label>
                    <input type="date" min={trip.fromDate || getTripDateRange(trip).fromDate} className="form-control" value={trip.toDate || getTripDateRange(trip).toDate} onChange={(event) => updateTrip(trip.id, 'toDate', event.target.value)} />
                  </div>
                  <div className="col-md-3">
                    <label className="form-label fw-semibold">Travelers</label>
                    <input type="number" className="form-control" value={trip.travelers} onChange={(event) => updateTrip(trip.id, 'travelers', Number(event.target.value))} />
                  </div>
                  <div className="col-12 d-flex gap-2">
                    <button className="btn btn-primary" onClick={() => setEditingId('')}>Done</button>
                    <button className="btn btn-outline-danger" onClick={() => deleteTrip(trip.id)}>Delete</button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="d-flex justify-content-between gap-3">
                    <div>
                      <div className="small text-uppercase fw-bold text-muted">{trip.country} - {trip.region}</div>
                      <h2 className="h3 mb-1">{trip.destination}</h2>
                      <div className="text-muted">{formatTripRange(trip)} - {getTripDateRange(trip).days} days - {trip.travelers} travelers - {trip.travelStyle}</div>
                    </div>
                    <span className="badge text-bg-success align-self-start">{trip.status}</span>
                  </div>
                  <div className="advisor-metric-grid mt-3">
                    <div><span>Budget</span><strong>{formatINR(trip.budget)}</strong></div>
                    <div><span>Expected</span><strong>{formatINRRange(trip.estimatedCost)}</strong></div>
                    <div><span>Score</span><strong>{trip.feasibilityScore}%</strong></div>
                    <div><span>Saved</span><strong>{new Date(trip.timestamp).toLocaleDateString()}</strong></div>
                  </div>
                  <div className="d-flex flex-wrap gap-2 mt-3">
                    <Link className="btn btn-primary" to={`/destination/${trip.destinationSlug}`}>Open Plan</Link>
                    <button className="btn btn-accent" onClick={() => downloadBudgetPlanner(trip)}>Download Budget Planner</button>
                    <button className="btn btn-outline-secondary" onClick={() => setEditingId(trip.id)}>Edit</button>
                    <button className="btn btn-outline-danger" onClick={() => deleteTrip(trip.id)}>Delete</button>
                  </div>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
