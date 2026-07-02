import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import LoadingState from '../components/LoadingState';
import SectionHeader from '../components/SectionHeader';
import StatCard from '../components/StatCard';
import WeatherCard from '../components/WeatherCard';
import { LineChart } from '../components/TravelChart';
import { fetchWeather } from '../services/weatherService';
import { writeStorage } from '../utils/storage';

const WEATHER_KEY = 'gta-weather-cache';

export default function Weather() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCity = searchParams.get('city') ?? 'Paris';
  const [city, setCity] = useState(initialCity);
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const queryCity = searchParams.get('city');
    if (queryCity) {
      setCity(queryCity);
    }
  }, [searchParams]);

  const loadWeather = async (targetCity) => {
    setLoading(true);
    setError('');
    try {
      const result = await fetchWeather(targetCity);
      setWeather(result);
      writeStorage(WEATHER_KEY, result);
      setSearchParams({ city: targetCity });
    } catch (requestError) {
      setError(requestError.message || 'Unable to load weather data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadWeather(initialCity);
  }, []);

  const chartData = useMemo(() => ({
    labels: weather?.hourly?.map((item) => new Date(item.time).getHours().toString().padStart(2, '0') + ':00') ?? [],
    tempData: weather?.hourly?.map((item) => item.temperature) ?? [],
    humidityData: weather?.hourly?.map((item) => item.humidity) ?? []
  }), [weather]);

  return (
    <div className="container-xxl">
      <SectionHeader
        eyebrow="Weather Dashboard"
        title="Check travel weather before you fly"
        description="Search any city, view current conditions, and inspect a short forecast with chart-based trends."
      />
      <div className="control-card p-4 mb-4">
        <div className="row g-3 align-items-end">
          <div className="col-md-8">
            <label className="form-label fw-semibold">Search city</label>
            <input className="form-control form-control-lg" value={city} onChange={(event) => setCity(event.target.value)} placeholder="Enter city name" />
          </div>
          <div className="col-md-4 d-grid">
            <button className="btn btn-primary btn-lg" onClick={() => loadWeather(city)} disabled={loading || !city.trim()}>{loading ? 'Loading...' : 'Search Weather'}</button>
          </div>
        </div>
      </div>

      {loading ? <LoadingState label="Fetching live weather data..." /> : null}
      {error ? <div className="alert alert-danger">{error}</div> : null}

      {weather ? (
        <div className="row g-4">
          <div className="col-xl-7">
            <WeatherCard weather={weather.current} />
          </div>
          <div className="col-xl-5 d-grid gap-4">
            <div className="row g-3">
              <div className="col-6"><StatCard label="City" value={weather.location.name} hint={`${weather.location.country} • ${weather.location.admin1 ?? 'Local area'}`} icon="📍" /></div>
              <div className="col-6"><StatCard label="Forecast days" value={weather.dailyForecast.length} hint="5-day planning window" icon="🗓️" /></div>
            </div>
            <div className="chart-card p-4">
              <LineChart labels={chartData.labels} tempData={chartData.tempData} humidityData={chartData.humidityData} title="Temperature and humidity trends" />
            </div>
          </div>
          <div className="col-12">
            <SectionHeader eyebrow="Forecast" title="Five-day outlook" />
            <div className="row g-3">
              {weather.dailyForecast.slice(0, 5).map((day) => (
                <div key={day.date} className="col-md-6 col-xl-2">
                  <div className="glass-card p-3 text-center h-100 card-hover">
                    <div className="text-muted small fw-bold">{new Date(day.date).toLocaleDateString([], { weekday: 'short' })}</div>
                    <div className="display-6 my-2">{day.icon}</div>
                    <div className="fw-bold">{day.max}° / {day.min}°</div>
                    <div className="small text-muted">{day.condition}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
