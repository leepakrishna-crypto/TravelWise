import axios from 'axios';

const weatherCodeMap = {
  0: { label: 'Clear sky', icon: '\u2600\uFE0F' },
  1: { label: 'Mainly clear', icon: '\uD83C\uDF24\uFE0F' },
  2: { label: 'Partly cloudy', icon: '\u26C5' },
  3: { label: 'Overcast', icon: '\u2601\uFE0F' },
  45: { label: 'Fog', icon: '\uD83C\uDF2B\uFE0F' },
  48: { label: 'Depositing rime fog', icon: '\uD83C\uDF2B\uFE0F' },
  51: { label: 'Light drizzle', icon: '\uD83C\uDF26\uFE0F' },
  53: { label: 'Drizzle', icon: '\uD83C\uDF26\uFE0F' },
  55: { label: 'Dense drizzle', icon: '\uD83C\uDF26\uFE0F' },
  61: { label: 'Slight rain', icon: '\uD83C\uDF27\uFE0F' },
  63: { label: 'Rain', icon: '\uD83C\uDF27\uFE0F' },
  65: { label: 'Heavy rain', icon: '\uD83C\uDF27\uFE0F' },
  71: { label: 'Snow fall', icon: '\uD83C\uDF28\uFE0F' },
  80: { label: 'Rain showers', icon: '\uD83C\uDF26\uFE0F' },
  95: { label: 'Thunderstorm', icon: '\u26C8\uFE0F' }
};

function getWeatherMeta(code) {
  return weatherCodeMap[code] ?? { label: 'Variable conditions', icon: '\uD83C\uDF21\uFE0F' };
}

async function geocodeCity(city) {
  const response = await axios.get('https://geocoding-api.open-meteo.com/v1/search', {
    params: { name: city, count: 1, language: 'en', format: 'json' }
  });

  const result = response.data?.results?.[0];
  if (!result) {
    throw new Error('City not found');
  }

  return result;
}

export async function fetchWeather(city, dateRange = {}) {
  const location = await geocodeCity(city);
  const hasDateRange = dateRange.startDate && dateRange.endDate;
  const response = await axios.get('https://api.open-meteo.com/v1/forecast', {
    params: {
      latitude: location.latitude,
      longitude: location.longitude,
      timezone: 'auto',
      current: 'temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m',
      daily: 'weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset',
      hourly: 'temperature_2m,relative_humidity_2m',
      ...(hasDateRange
        ? { start_date: dateRange.startDate, end_date: dateRange.endDate }
        : { forecast_days: 7 })
    }
  });

  const weather = response.data;
  const currentMeta = getWeatherMeta(weather.current?.weather_code);

  return {
    location,
    current: {
      temperature: weather.current?.temperature_2m,
      feelsLike: weather.current?.apparent_temperature,
      humidity: weather.current?.relative_humidity_2m,
      windSpeed: weather.current?.wind_speed_10m,
      condition: currentMeta.label,
      icon: currentMeta.icon,
      sunrise: weather.daily?.sunrise?.[0],
      sunset: weather.daily?.sunset?.[0]
    },
    dailyForecast: (weather.daily?.time ?? []).map((date, index) => ({
      date,
      condition: getWeatherMeta(weather.daily?.weather_code?.[index]).label,
      icon: getWeatherMeta(weather.daily?.weather_code?.[index]).icon,
      max: weather.daily?.temperature_2m_max?.[index],
      min: weather.daily?.temperature_2m_min?.[index]
    })),
    hourly: (weather.hourly?.time ?? []).slice(0, 24).map((time, index) => ({
      time,
      temperature: weather.hourly?.temperature_2m?.[index],
      humidity: weather.hourly?.relative_humidity_2m?.[index]
    }))
  };
}
