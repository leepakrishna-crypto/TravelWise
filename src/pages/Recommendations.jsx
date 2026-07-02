import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  createSavedTrip,
  FAVORITES_KEY,
  formatINR,
  formatINRRange,
  formatTripRange,
  getTripDateRange,
  getNearbyRecommendations,
  getRecommendations,
  RECOMMENDATION_KEY,
  SAVED_TRIPS_KEY,
  TRIP_QUERY_KEY,
  defaultTripQuery
} from '../data/travelAdvisor';
import { readStorage, writeStorage } from '../utils/storage';

function statusClass(status) {
  if (status === 'Affordable') return 'text-bg-success';
  if (status === 'Almost Affordable') return 'text-bg-warning';
  if (status === 'Tight Budget') return 'text-bg-info';
  return 'text-bg-danger';
}

export default function Recommendations() {
  const [query] = useState(() => readStorage(TRIP_QUERY_KEY, defaultTripQuery));
  const [savedMessage, setSavedMessage] = useState('');
  const budgetAlternativeQuery = { ...query, destinationType: 'Anywhere', travelStyle: 'Budget' };
  const tripRange = getTripDateRange(query);

  const results = useMemo(() => {
    if (query.destinationType === 'Nearby') {
      const nearby = getNearbyRecommendations(query);
      return {
        recommended: nearby.filter((destination) => destination.feasibility.status !== 'Not Feasible'),
        excluded: nearby.filter((destination) => destination.feasibility.status === 'Not Feasible'),
        alternatives: [],
        advice: null
      };
    }

    return getRecommendations(query);
  }, [query]);

  useEffect(() => {
    writeStorage(RECOMMENDATION_KEY, results.recommended);
  }, [results]);

  const saveTrip = (destination) => {
    const trip = createSavedTrip(destination, query);
    const savedTrips = readStorage(SAVED_TRIPS_KEY, []);
    writeStorage(SAVED_TRIPS_KEY, [trip, ...savedTrips.filter((item) => item.destinationSlug !== trip.destinationSlug)]);
    setSavedMessage(`${destination.city} saved to trips.`);
  };

  const favoriteTrip = (destination) => {
    const favorites = readStorage(FAVORITES_KEY, { destinations: [], regions: [] });
    writeStorage(FAVORITES_KEY, {
      destinations: Array.from(new Set([`${destination.city}, ${destination.country}`, ...(favorites.destinations || [])])),
      regions: Array.from(new Set([destination.region, ...(favorites.regions || [])]))
    });
    setSavedMessage(`${destination.city} added to favorites.`);
  };

  return (
    <div className="container-xxl">
      <section className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4">
        <div>
          <div className="section-kicker">Recommendations</div>
          <h1 className="section-heading mb-2">Destinations your budget can realistically support</h1>
          <p className="text-muted mb-0">
            {formatINR(query.budget)} total budget - {formatTripRange(query)} ({tripRange.days} days) - {query.travelers} travelers - {query.travelStyle} - {query.destinationType}
          </p>
        </div>
        <Link className="btn btn-outline-secondary" to="/">Edit Inputs</Link>
      </section>

      {savedMessage ? <div className="alert alert-success">{savedMessage}</div> : null}

      {query.destinationType === 'Nearby' ? (
        <div className="alert alert-info">
          Nearby mode uses browser geolocation when permission is available. If the city cannot be resolved in the browser, Bangalore-area examples are shown.
        </div>
      ) : null}

      <div className="row g-4">
        {results.recommended.length === 0 ? (
          <div className="col-12">
            <div className="glass-card p-4">
              <h2 className="h4">{results.advice?.title || 'No realistic recommendations yet'}</h2>
              <p className="text-muted mb-0">{results.advice?.message || 'Increase budget, reduce days, reduce travelers, or change travel style to see feasible trips.'}</p>
            </div>
          </div>
        ) : null}

        {results.recommended.map((destination) => (
          <div className="col-lg-6 col-xl-4" key={destination.slug}>
            <div className="glass-card card-hover h-100 overflow-hidden">
              <img src={destination.image} alt={destination.city} className="destination-image w-100" />
              <div className="p-4">
                <div className="d-flex justify-content-between gap-3 align-items-start">
                  <div>
                    <div className="small text-uppercase fw-bold text-muted">{destination.country}</div>
                    <h2 className="h4 mb-1">{destination.city}</h2>
                  </div>
                  <span className={`badge ${statusClass(destination.feasibility.status)}`}>{destination.feasibility.status}</span>
                </div>
                <p className="text-muted small mt-2 mb-0">{destination.description}</p>

                <div className="advisor-metric-grid my-3">
                  <div><span>Estimated Cost</span><strong>{formatINRRange(destination.breakdown.total)}</strong></div>
                  <div><span>Budget Match</span><strong>{destination.budgetMatch}%</strong></div>
                  <div><span>Weather</span><strong>{destination.weather}</strong></div>
                  <div><span>Score</span><strong>{destination.feasibility.score}%</strong></div>
                </div>

                {query.travelStyle === 'Luxury' && destination.supportedStyle !== 'Luxury' ? (
                  <div className="reality-check p-3 mb-3">
                    <strong>Travel Reality Check</strong>
                    <div className="small mt-1">Selected Style: Luxury</div>
                    <div className="small">Supported Style: {destination.supportedStyle}</div>
                    <div className="small text-muted mt-1">Current budget is insufficient for a luxury experience.</div>
                  </div>
                ) : null}

                <div className="d-flex flex-wrap gap-2">
                  <Link className="btn btn-primary" to={`/destination/${destination.slug}`}>View Trip Plan</Link>
                  <button className="btn btn-outline-secondary" onClick={() => saveTrip(destination)}>Save</button>
                  <button className="btn btn-outline-secondary" onClick={() => favoriteTrip(destination)}>Favorite</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {results.recommended.length === 0 && results.alternatives?.length ? (
        <section className="page-section">
          <div className="section-kicker">Within Your Budget</div>
          <h2 className="section-heading h1 mb-3">Lower-cost alternatives to consider</h2>
          <div className="row g-3">
            {results.alternatives.map((destination) => (
              <div className="col-md-6 col-xl-3" key={destination.slug}>
                <div className="glass-card p-4 h-100">
                  <div className="small text-uppercase fw-bold text-muted">{destination.region}</div>
                  <h3 className="h5 mt-1">{destination.city}</h3>
                  <p className="text-muted small">{destination.description}</p>
                  <div className="fw-bold">{formatINRRange(destination.breakdown.total)}</div>
                  <Link className="btn btn-primary btn-sm mt-3" to={`/destination/${destination.slug}`} onClick={() => writeStorage(TRIP_QUERY_KEY, budgetAlternativeQuery)}>View Plan</Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {results.excluded.length ? (
        <section className="page-section">
          <div className="section-kicker">Not Recommended</div>
          <h2 className="section-heading h1 mb-3">Destinations outside this budget</h2>
          <div className="row g-3">
            {results.excluded.slice(0, 4).map((destination) => (
              <div className="col-md-6" key={destination.slug}>
                <div className="glass-card p-4 h-100">
                  <div className="d-flex justify-content-between gap-3">
                    <div>
                      <h3 className="h5 mb-1">{destination.city}, {destination.country}</h3>
                      <p className="text-muted mb-0">Additional Budget Required: {formatINRRange(destination.feasibility.additional, 0.08)}</p>
                    </div>
                    <span className="badge text-bg-danger align-self-start">Not Feasible</span>
                  </div>
                  <div className="advisor-metric-grid mt-3">
                    <div><span>Minimum</span><strong>{formatINRRange(destination.budgetRanges.minimum, 0.08)}</strong></div>
                    <div><span>Comfortable</span><strong>{formatINRRange(destination.budgetRanges.comfortable, 0.08)}</strong></div>
                    <div><span>Ideal</span><strong>{formatINRRange(destination.budgetRanges.ideal, 0.08)}</strong></div>
                    <div><span>Required</span><strong>{formatINRRange(destination.breakdown.total)}</strong></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
