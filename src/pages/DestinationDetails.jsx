import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { PieChart } from '../components/TravelChart';
import {
  createSavedTrip,
  destinations,
  downloadBudgetPlanner,
  findDestination,
  formatINR,
  formatINRRange,
  formatTripDate,
  formatTripRange,
  generateItinerary,
  getTripDateRange,
  getNearbyRecommendations,
  scoreDestination,
  SAVED_TRIPS_KEY,
  TRIP_QUERY_KEY,
  defaultTripQuery
} from '../data/travelAdvisor';
import { convertCurrency } from '../services/currencyService';
import { searchCountry } from '../services/countryService';
import { fetchWeather } from '../services/weatherService';
import { readStorage, writeStorage } from '../utils/storage';

function formatCurrency(amount, currency) {
  return `${Math.round(Number(amount || 0)).toLocaleString('en-IN')} ${currency}`;
}

export default function DestinationDetails() {
  const { slug } = useParams();
  const query = readStorage(TRIP_QUERY_KEY, defaultTripQuery);
  const tripRange = getTripDateRange(query);
  const baseDestination = useMemo(() => findDestination(slug) || destinations[0] || getNearbyRecommendations(query)[0], [slug]);
  const destination = useMemo(() => scoreDestination(baseDestination, query), [baseDestination, query]);
  const [weather, setWeather] = useState(null);
  const [country, setCountry] = useState(null);
  const [currency, setCurrency] = useState(null);
  const [apiError, setApiError] = useState('');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setApiError('');

    Promise.allSettled([
      fetchWeather(destination.city, { startDate: tripRange.fromDate, endDate: tripRange.toDate }),
      searchCountry(destination.country),
      destination.currency === 'INR' ? Promise.resolve({ rate: 1, converted: query.budget, to: 'INR' }) : convertCurrency('INR', destination.currency, query.budget)
    ]).then(([weatherResult, countryResult, currencyResult]) => {
      if (cancelled) return;
      if (weatherResult.status === 'fulfilled') setWeather(weatherResult.value);
      if (countryResult.status === 'fulfilled') setCountry(countryResult.value);
      if (currencyResult.status === 'fulfilled') setCurrency(currencyResult.value);
      if ([weatherResult, countryResult, currencyResult].some((result) => result.status === 'rejected')) {
        setApiError('Some live details are unavailable right now, so planner estimates are shown where needed.');
      }
    });

    return () => {
      cancelled = true;
    };
  }, [destination.city, destination.country, destination.currency, query.budget, tripRange.fromDate, tripRange.toDate]);

  const saveTrip = () => {
    const trip = { ...createSavedTrip(destination, query), itinerary: displayedItinerary };
    const savedTrips = readStorage(SAVED_TRIPS_KEY, []);
    writeStorage(SAVED_TRIPS_KEY, [trip, ...savedTrips.filter((item) => item.destinationSlug !== trip.destinationSlug)]);
    setSaved(true);
  };

  const chartLabels = ['Accommodation', 'Food', 'Transport', 'Activities', 'Misc', 'Buffer'];
  const chartValues = [
    destination.breakdown.accommodation,
    destination.breakdown.food,
    destination.breakdown.transport,
    destination.breakdown.activities,
    destination.breakdown.miscellaneous,
    destination.breakdown.buffer
  ];
  const displayedItinerary = useMemo(
    () => generateItinerary(destination, query, weather?.dailyForecast || []),
    [destination, query, weather]
  );

  return (
    <div className="container-xxl">
      <section className="details-hero overflow-hidden mb-4">
        <img src={destination.image} alt={destination.city} />
        <div className="details-hero-copy">
          <Link to="/recommendations" className="btn btn-light btn-sm mb-3">Back to Recommendations</Link>
          <h1>{destination.city}, {destination.country}</h1>
          <p>{formatTripRange(query)} - {destination.feasibility.status} - {destination.feasibility.score}% feasibility - {formatINRRange(destination.breakdown.total)} expected cost</p>
        </div>
      </section>

      {apiError ? <div className="alert alert-warning">{apiError}</div> : null}
      {saved ? <div className="alert alert-success">{destination.city} saved to trips.</div> : null}

      <div className="row g-4">
        <div className="col-xl-8">
          <div className="glass-card p-4 h-100">
            <div className="section-kicker">Destination Overview</div>
            <p className="text-muted mt-2">{destination.description}</p>
            <div className="row g-3 mt-1">
              {[
                ['Country', country?.name || destination.country],
                ['Capital', country?.capital || destination.capital],
                ['Currency', country?.currency || destination.currency],
                ['Language', country?.languages || destination.language],
                ['Population', country?.population || destination.population],
                ['Time Zone', country?.timezones || destination.timeZone]
              ].filter(([_, value]) => value && value !== 'N/A').map(([label, value]) => (
                <div className="col-md-6 col-lg-4" key={label}>
                  <div className="surface-soft p-3 rounded-3 h-100">
                    <div className="small text-muted fw-bold text-uppercase">{label}</div>
                    <div className="fw-bold mt-1">{value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="col-xl-4">
          <div className="glass-card p-4 h-100">
            <div className="section-kicker">Live Weather</div>
            <div className="display-5 fw-bold mt-2">{weather?.current?.temperature ?? destination.weather}</div>
            <div className="text-muted">{weather?.current?.condition || 'Estimated conditions'}</div>
            <div className="advisor-metric-grid mt-3">
              <div><span>Humidity</span><strong>{weather?.current?.humidity ?? '--'}%</strong></div>
              <div><span>Wind</span><strong>{weather?.current?.windSpeed ?? '--'} km/h</strong></div>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-4 page-section">
        <div className="col-xl-5">
          <div className="chart-card p-4 h-100">
            <PieChart labels={chartLabels} values={chartValues} colors={['#1f73b7', '#ff914d', '#20a67a', '#9b6cff', '#f4c542', '#d95050']} title="Budget Breakdown" />
          </div>
        </div>
        <div className="col-xl-7">
          <div className="glass-card p-4 h-100">
            <div className="section-kicker">Budget Analysis</div>
            <div className="advisor-metric-grid mt-3">
              <div><span>Minimum Budget</span><strong>{formatINRRange(destination.budgetRanges.minimum, 0.08)}</strong></div>
              <div><span>Expected Budget</span><strong>{formatINRRange(destination.budgetRanges.expected)}</strong></div>
              <div><span>Comfortable Budget</span><strong>{formatINRRange(destination.budgetRanges.comfortable, 0.08)}</strong></div>
              <div><span>Remaining</span><strong>{formatINRRange(destination.feasibility.remaining, 0.08)}</strong></div>
            </div>
            <hr className="soft-divider" />
            <div className="section-kicker">Currency Information</div>
            <p className="mb-1">1 INR = {currency?.rate ? Number(currency.rate).toFixed(4) : '1.0000'} {destination.currency}</p>
            <p className="mb-0">Trip Budget: {formatINR(query.budget)} = {formatCurrency(currency?.converted || query.budget, destination.currency)}</p>
          </div>
        </div>
      </div>

      <section className="page-section">
        <div className="section-kicker">Nearby Attractions</div>
        <h2 className="section-heading h1 mb-3">Practical places to include</h2>
        <div className="row g-3">
          {destination.attractions.map((attraction) => (
            <div className="col-md-4" key={attraction.name}>
              <div className="glass-card p-4 h-100">
                <h3 className="h5">{attraction.name}</h3>
                <div className="small text-muted">Distance: {attraction.distance}</div>
                <div className="small text-muted">Rating: {attraction.rating}</div>
                <div className="small text-muted">Entry Fee: {formatINR(attraction.entryFee)}</div>
                <div className="fw-semibold mt-2">{attraction.visitTime}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="page-section">
        <div className="section-kicker">Smart Itinerary Generator</div>
        <h2 className="section-heading h1 mb-3">A plan that stays inside the estimate</h2>
        <div className="row g-3">
          {displayedItinerary.map((day) => (
            <div className="col-md-6 col-xl-4" key={day.day}>
              <div className="glass-card p-4 h-100">
                <div className="small text-muted fw-bold text-uppercase">Day {day.day} - {formatTripDate(day.date)}</div>
                <h3 className="h5 mt-1">{day.title}</h3>
                {weather?.dailyForecast?.find((forecast) => forecast.date === day.date) ? (
                  <div className="surface-soft rounded-3 p-3 my-3">
                    {(() => {
                      const forecast = weather.dailyForecast.find((item) => item.date === day.date);
                      return <div className="fw-semibold">{forecast.icon} {forecast.condition} - {forecast.min}&deg;C to {forecast.max}&deg;C</div>;
                    })()}
                  </div>
                ) : null}
                <div className="advisor-metric-grid my-3">
                  <div><span>Area</span><strong>{day.area}</strong></div>
                  <div><span>Weather Plan</span><strong>{day.weatherMode}</strong></div>
                </div>
                <p className="text-muted small mb-0">{day.description}</p>
                <div className="d-grid gap-2 mt-3">
                  {day.activities.map((activity) => (
                    <div className="surface-soft rounded-3 p-3" key={typeof activity === 'string' ? activity : activity.name}>
                      {typeof activity === 'string' ? (
                        <div className="fw-semibold">{activity}</div>
                      ) : (
                        <>
                          <div className="fw-semibold">{activity.name}</div>
                          <div className="small text-muted">{activity.durationHours} hrs - {activity.area} - {formatINR(activity.estimatedCost)}</div>
                        </>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="page-section">
        <div className="row g-4 align-items-stretch">
          <div className="col-xl-8">
            <div className="glass-card p-4 h-100">
              <div className="section-kicker">Why Recommended</div>
              <div className="row g-3 mt-1">
                {destination.why.map((reason) => (
                  <div className="col-md-6" key={reason}><div className="surface-soft p-3 rounded-3 fw-semibold">{reason}</div></div>
                ))}
              </div>
            </div>
          </div>
          <div className="col-xl-4">
            <div className="glass-card p-4 h-100">
              <div className="section-kicker">Actions</div>
              <button className="btn btn-primary w-100 mt-3" onClick={saveTrip}>Save Trip</button>
              {saved ? <button className="btn btn-accent w-100 mt-2" onClick={() => downloadBudgetPlanner({ ...createSavedTrip(destination, query), itinerary: displayedItinerary })}>Download Budget Planner</button> : null}
              <Link className="btn btn-outline-secondary w-100 mt-2" to="/dashboard">Open Dashboard</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
