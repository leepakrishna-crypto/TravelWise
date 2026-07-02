import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { emptyTripQuery, destinations, formatTripRange, getTripDateRange, TRIP_QUERY_KEY } from '../data/travelAdvisor';
import { writeStorage } from '../utils/storage';

export default function Home() {
  const navigate = useNavigate();
  const [values, setValues] = useState(emptyTripQuery);
  const [geoStatus, setGeoStatus] = useState('');

  const handleChange = (field, value) => {
    setValues((current) => {
      if (field === 'fromDate' && current.toDate && current.toDate < value) {
        return { ...current, fromDate: value, toDate: value };
      }

      return { ...current, [field]: value };
    });
  };

  const handleNearby = () => {
    handleChange('destinationType', 'Nearby');
    setGeoStatus('Requesting your location for nearby ideas...');

    if (!navigator.geolocation) {
      setGeoStatus('Browser geolocation is unavailable, so nearby picks will use Bangalore examples.');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        writeStorage('stp-user-location', {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          city: 'Current location'
        });
        setGeoStatus('Location captured. Nearby recommendations are ready.');
      },
      () => setGeoStatus('Location permission was not granted. Nearby picks will use Bangalore examples.')
    );
  };

  const handleExplore = (event) => {
    event.preventDefault();
    writeStorage(TRIP_QUERY_KEY, { ...values, ...getTripDateRange(values) });
    navigate('/recommendations');
  };

  const tripRange = getTripDateRange(values);

  return (
    <div className="container-xxl">
      <section className="hero-panel planner-hero p-4 p-lg-5">
        <div className="hero-content py-3 py-lg-5">
          <div className="col-xl-8">
            <span className="badge badge-soft rounded-pill px-3 py-2 mb-3">Smart Travel Planner</span>
            <h1 className="hero-title mb-3">Plan a Trip You Can Actually Afford</h1>
            <p className="hero-lead fs-5 mb-0">Enter your budget and trip details. We'll recommend destinations, estimate real costs, and generate a travel plan.</p>
          </div>
        </div>
      </section>

      <section className="page-section">
        <form className="control-card p-4 p-lg-5" onSubmit={handleExplore}>
          <div className="row g-3">
            <div className="col-md-4">
              <label className="form-label fw-semibold">Total Trip Budget</label>
              <div className="input-group">
                <span className="input-group-text">Rs</span>
                <input type="number" min="0" className="form-control" value={values.budget} onChange={(event) => handleChange('budget', event.target.value)} />
              </div>
            </div>
            <div className="col-md-4">
              <label className="form-label fw-semibold">From</label>
              <input type="date" className="form-control" value={values.fromDate} onChange={(event) => handleChange('fromDate', event.target.value)} />
            </div>
            <div className="col-md-4">
              <label className="form-label fw-semibold">To</label>
              <input type="date" min={values.fromDate} className="form-control" value={values.toDate} onChange={(event) => handleChange('toDate', event.target.value)} />
              <div className="small text-muted mt-1">{formatTripRange(values)} - {tripRange.days} days</div>
            </div>
            <div className="col-md-4">
              <label className="form-label fw-semibold">Number of Travelers</label>
              <input type="number" min="1" className="form-control" value={values.travelers} onChange={(event) => handleChange('travelers', event.target.value)} />
            </div>
            <div className="col-lg-6">
              <label className="form-label fw-semibold">Travel Style</label>
              <div className="d-flex flex-wrap gap-2">
                {['Budget', 'Standard', 'Luxury'].map((style) => (
                  <button key={style} type="button" className={`btn btn-outline-secondary ${values.travelStyle === style ? 'active' : ''}`} onClick={() => handleChange('travelStyle', style)}>
                    {style}
                  </button>
                ))}
              </div>
            </div>
            <div className="col-lg-6">
              <label className="form-label fw-semibold">Preferred Destination Type</label>
              <div className="d-flex flex-wrap gap-2">
                {['Nearby', 'Domestic', 'Asia', 'Europe', 'Middle East', 'Anywhere'].map((type) => (
                  <button key={type} type="button" className={`btn btn-outline-secondary ${values.destinationType === type ? 'active' : ''}`} onClick={() => (type === 'Nearby' ? handleNearby() : handleChange('destinationType', type))}>
                    {type}
                  </button>
                ))}
              </div>
              {geoStatus ? <div className="small text-muted mt-2">{geoStatus}</div> : null}
            </div>
          </div>
          <div className="d-flex flex-wrap gap-2 mt-4">
            <button className="btn btn-primary btn-lg" type="submit">Find Realistic Trips</button>
            <button className="btn btn-outline-secondary btn-lg" type="button" onClick={() => navigate('/saved-trips')}>Saved Trips</button>
          </div>
        </form>
      </section>

      <section className="page-section">
        <div className="section-kicker">Advisor Signals</div>
        <h2 className="section-heading h1 mb-3">Built around trip feasibility</h2>
        <div className="row g-3">
          {[
            ['Real cost engine', 'Accommodation, food, transport, activities, miscellaneous, and emergency buffer are calculated for the whole group.'],
            ['Budget feasibility', 'Destinations are ranked by affordability and Not Feasible trips are separated instead of blindly recommended.'],
            ['Reality checks', 'Luxury searches with budget-level funding show the supported travel style and practical fixes.']
          ].map(([title, text]) => (
            <div className="col-md-4" key={title}>
              <div className="glass-card p-4 h-100">
                <div className="fw-bold fs-5">{title}</div>
                <p className="text-muted mb-0 mt-2">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="page-section">
        <div className="section-kicker">Destination Dataset</div>
        <h2 className="section-heading h1 mb-3">Current advisor coverage</h2>
        <div className="row g-3">
          {destinations.slice(0, 6).map((destination) => (
            <div className="col-md-6 col-xl-4" key={destination.slug}>
              <div className="glass-card card-hover h-100 overflow-hidden">
                <img src={destination.image} alt={destination.city} className="destination-image w-100" />
                <div className="p-4">
                  <div className="small text-uppercase fw-bold text-muted">{destination.region} - {destination.country}</div>
                  <h3 className="h4 mt-1">{destination.city}</h3>
                  <div className="d-flex justify-content-between mt-3">
                    <span className="text-muted">Best season</span>
                    <strong>{destination.bestSeason}</strong>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
