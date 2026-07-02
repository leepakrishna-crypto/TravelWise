import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import StatCard from '../components/StatCard';
import { PieChart } from '../components/TravelChart';
import { FAVORITES_KEY, formatINR, formatINRRange, formatTripRange, getTripDateRange, SAVED_TRIPS_KEY } from '../data/travelAdvisor';
import { readStorage } from '../utils/storage';

function average(values) {
  if (!values.length) return 0;
  return values.reduce((sum, value) => sum + Number(value || 0), 0) / values.length;
}

export default function Dashboard() {
  const savedTrips = readStorage(SAVED_TRIPS_KEY, []);
  const favorites = readStorage(FAVORITES_KEY, { destinations: [], regions: [] });
  const latestTrip = savedTrips[0];

  const favoriteRegion = useMemo(() => {
    const counts = savedTrips.reduce((accumulator, trip) => {
      accumulator[trip.region] = (accumulator[trip.region] || 0) + 1;
      return accumulator;
    }, {});
    return Object.entries(counts).sort((first, second) => second[1] - first[1])[0]?.[0] || favorites.regions?.[0] || 'Not enough data';
  }, [savedTrips, favorites.regions]);

  const averageBudget = average(savedTrips.map((trip) => trip.budget));
  const chartSource = latestTrip?.breakdown;
  const chartLabels = ['Accommodation', 'Food', 'Transport', 'Activities', 'Misc', 'Buffer'];
  const chartValues = chartSource
    ? [chartSource.accommodation, chartSource.food, chartSource.transport, chartSource.activities, chartSource.miscellaneous, chartSource.buffer]
    : [30, 18, 16, 18, 10, 8];

  return (
    <div className="container-xxl">
      <section className="mb-4">
        <div className="section-kicker">Dashboard</div>
        <h1 className="section-heading mb-2">Your travel advisor snapshot</h1>
        <p className="text-muted mb-0">Saved trip analytics, favorite regions, and budget distribution from local storage.</p>
      </section>

      <div className="row g-3">
        <div className="col-md-6 col-xl-3"><StatCard label="Trips Planned" value={String(savedTrips.length)} hint="Saved trip plans" icon="ST" /></div>
        <div className="col-md-6 col-xl-3"><StatCard label="Average Budget" value={formatINR(averageBudget)} hint="Across saved trips" icon="Rs" /></div>
        <div className="col-md-6 col-xl-3"><StatCard label="Favorite Region" value={favoriteRegion} hint="Most saved or favorited" icon="RG" /></div>
        <div className="col-md-6 col-xl-3"><StatCard label="Favorites" value={String((favorites.destinations || []).length)} hint="Shortlisted destinations" icon="FV" /></div>
      </div>

      <div className="row g-4 page-section">
        <div className="col-xl-5">
          <div className="chart-card p-4 h-100">
            <PieChart labels={chartLabels} values={chartValues} colors={['#1f73b7', '#ff914d', '#20a67a', '#9b6cff', '#f4c542', '#d95050']} title="Budget Distribution" />
          </div>
        </div>
        <div className="col-xl-7">
          <div className="glass-card p-4 h-100">
            <div className="section-kicker">Saved Trips</div>
            <div className="d-grid gap-3 mt-3">
              {savedTrips.length === 0 ? <div className="text-muted">No saved trips yet. Generate recommendations to populate this dashboard.</div> : null}
              {savedTrips.slice(0, 4).map((trip) => (
                <Link to={`/destination/${trip.destinationSlug}`} className="surface-soft rounded-3 p-3 text-reset d-block" key={trip.id}>
                  <div className="d-flex justify-content-between gap-3">
                    <strong>{trip.destination}, {trip.country}</strong>
                    <span>{formatINRRange(trip.estimatedCost)}</span>
                  </div>
                  <div className="small text-muted">{formatTripRange(trip)} - {getTripDateRange(trip).days} days - {trip.travelers} travelers - {trip.status}</div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      <section className="page-section">
        <div className="row g-3">
          {[
            ['Find Recommendations', '/recommendations'],
            ['Saved Trips', '/saved-trips'],
            ['Favorites', '/favorites'],
            ['Home', '/']
          ].map(([label, to]) => (
            <div className="col-md-6 col-xl-3" key={label}>
              <Link to={to} className="glass-card p-4 d-block text-reset card-hover h-100">
                <div className="fw-bold fs-5">{label}</div>
                <div className="text-muted mt-2">Open section</div>
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
