import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { FAVORITES_KEY } from '../data/travelAdvisor';
import { readStorage, writeStorage } from '../utils/storage';

const emptyFavorites = { destinations: [], regions: [] };

export default function Favorites() {
  const [favorites, setFavorites] = useState(() => readStorage(FAVORITES_KEY, emptyFavorites));
  const [search, setSearch] = useState('');

  useEffect(() => writeStorage(FAVORITES_KEY, favorites), [favorites]);

  const destinations = useMemo(
    () => (favorites.destinations || []).filter((item) => item.toLowerCase().includes(search.toLowerCase())),
    [favorites.destinations, search]
  );

  const removeItem = (field, value) => {
    setFavorites((current) => ({
      ...current,
      [field]: (current[field] || []).filter((item) => item !== value)
    }));
  };

  return (
    <div className="container-xxl">
      <section className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4">
        <div>
          <div className="section-kicker">Favorites</div>
          <h1 className="section-heading mb-2">Shortlisted destinations and regions</h1>
          <p className="text-muted mb-0">Favorites are stored locally and stay focused on travel recommendations.</p>
        </div>
        <Link className="btn btn-primary" to="/recommendations">View Recommendations</Link>
      </section>

      <input className="form-control form-control-lg mb-4" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search favorite destinations" />

      <div className="row g-4">
        <div className="col-lg-7">
          <div className="glass-card p-4 h-100">
            <h2 className="h4 mb-3">Favorite Destinations</h2>
            <div className="d-grid gap-2">
              {destinations.length === 0 ? <div className="text-muted">No favorite destinations saved.</div> : null}
              {destinations.map((item) => (
                <div key={item} className="surface-soft rounded-3 p-3 d-flex justify-content-between align-items-center gap-2">
                  <strong>{item}</strong>
                  <button className="btn btn-sm btn-outline-danger" onClick={() => removeItem('destinations', item)}>Remove</button>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="col-lg-5">
          <div className="glass-card p-4 h-100">
            <h2 className="h4 mb-3">Favorite Regions</h2>
            <div className="d-flex flex-wrap gap-2">
              {(favorites.regions || []).length === 0 ? <div className="text-muted">No regions saved.</div> : null}
              {(favorites.regions || []).map((region) => (
                <button key={region} className="btn btn-outline-secondary" onClick={() => removeItem('regions', region)}>{region}</button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
