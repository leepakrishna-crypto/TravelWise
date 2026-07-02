export default function WeatherCard({ weather }) {
  if (!weather) {
    return null;
  }

  return (
    <div className="glass-card p-4 h-100">
      <div className="d-flex flex-wrap justify-content-between align-items-start gap-3">
        <div>
          <div className="text-uppercase small text-muted fw-bold">Current Conditions</div>
          <h3 className="mb-1">{weather.icon} {weather.condition}</h3>
          <div className="text-muted">Feels like {weather.feelsLike}&deg;C</div>
        </div>
        <div className="display-5 fw-bold">{weather.temperature}&deg;C</div>
      </div>
      <div className="row g-3 mt-3">
        <div className="col-6 col-lg-3"><div className="surface-soft rounded-4 p-3 h-100"><div className="small text-muted">Humidity</div><div className="fw-bold fs-5">{weather.humidity}%</div></div></div>
        <div className="col-6 col-lg-3"><div className="surface-soft rounded-4 p-3 h-100"><div className="small text-muted">Wind</div><div className="fw-bold fs-5">{weather.windSpeed} km/h</div></div></div>
        <div className="col-6 col-lg-3"><div className="surface-soft rounded-4 p-3 h-100"><div className="small text-muted">Sunrise</div><div className="fw-bold fs-6">{weather.sunrise ? new Date(weather.sunrise).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'N/A'}</div></div></div>
        <div className="col-6 col-lg-3"><div className="surface-soft rounded-4 p-3 h-100"><div className="small text-muted">Sunset</div><div className="fw-bold fs-6">{weather.sunset ? new Date(weather.sunset).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'N/A'}</div></div></div>
      </div>
    </div>
  );
}
