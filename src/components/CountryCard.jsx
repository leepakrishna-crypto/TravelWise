export default function CountryCard({ country }) {
  if (!country) {
    return null;
  }

  const info = [
    ['Capital', country.capital],
    ['Population', country.population],
    ['Region', country.region],
    ['Subregion', country.subregion],
    ['Currency', country.currency],
    ['Languages', country.languages],
    ['Timezones', country.timezones],
    ['Calling Code', country.callingCode],
    ['Area', `${country.area} km\u00B2`]
  ].filter(([, value]) => value && value !== 'N/A' && value !== 'N/A km\u00B2');

  const hasMissingDetails = info.length < 9;

  return (
    <div className="glass-card p-4 h-100">
      <div className="d-flex align-items-center gap-3 mb-3">
        <img src={country.flag} alt={`${country.name} flag`} className="rounded-4 border" style={{ width: 72, height: 54, objectFit: 'cover' }} />
        <div>
          <div className="text-muted small fw-bold text-uppercase">{country.officialName}</div>
          <h3 className="mb-0">{country.name}</h3>
        </div>
      </div>
      <div className="row g-3">
        {info.map(([label, value]) => (
          <div key={label} className="col-md-6">
            <div className="surface-soft rounded-4 p-3 h-100">
              <div className="small text-muted">{label}</div>
              <div className="fw-semibold">{value ?? 'N/A'}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="d-flex flex-wrap gap-2 mt-4 align-items-center">
        {country.continent && country.continent !== 'N/A' ? <span className="badge text-bg-light">{country.continent}</span> : null}
        {hasMissingDetails ? <span className="badge text-bg-warning text-dark">Limited free-source data</span> : null}
      </div>
      {hasMissingDetails ? (
        <div className="alert alert-info mt-4 mb-0">
          Some detailed country fields are not available from the free API, so they are hidden instead of shown as N/A.
        </div>
      ) : null}
      <div className="d-flex flex-wrap gap-2 mt-3">
        {country.map ? <a className="btn btn-primary" href={country.map} target="_blank" rel="noreferrer">Open Source Image</a> : null}
      </div>
    </div>
  );
}
