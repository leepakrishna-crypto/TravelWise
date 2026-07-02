import { useEffect, useState } from 'react';
import SectionHeader from '../components/SectionHeader';
import { destinations, formatTripDate, formatTripRange, getTripDateRange } from '../data/travelAdvisor';
import { getCountryInsight } from '../data/travelInsights';
import { fetchWeather } from '../services/weatherService';
import { readStorage, writeStorage } from '../utils/storage';

const ITINERARY_KEY = 'gta-itineraries';

function createTrip(title, options = {}) {
  const range = getTripDateRange(options);

  return {
    id: crypto.randomUUID(),
    title,
    destination: options.destination || title,
    fromDate: range.fromDate,
    toDate: range.toDate,
    days: Array.from({ length: range.days }, (_, index) => ({
      id: crypto.randomUUID(),
      date: new Date(new Date(`${range.fromDate}T00:00:00`).getTime() + index * 86400000).toISOString().slice(0, 10),
      label: `Day ${index + 1}`,
      activities: []
    })),
    weatherForecast: []
  };
}

function findDestinationByName(destinationName = '') {
  const normalized = destinationName.trim().toLowerCase();
  if (!normalized) return null;

  return destinations.find((destination) =>
    [destination.city, destination.country, `${destination.city}, ${destination.country}`]
      .some((value) => value.toLowerCase() === normalized)
  ) || destinations.find((destination) =>
    `${destination.city} ${destination.country}`.toLowerCase().includes(normalized) ||
    normalized.includes(destination.city.toLowerCase())
  );
}

function getSightseeingPlaces(destinationName = '') {
  const destination = findDestinationByName(destinationName);

  if (destination?.attractions?.length) {
    return destination.attractions.map((attraction) => ({
      name: attraction.name,
      detail: `${attraction.visitTime} - ${attraction.distance} away - ${attraction.rating} rating`
    }));
  }

  return getCountryInsight(destinationName).attractions.slice(0, 5).map((attraction) => ({
    name: attraction.name,
    detail: `${attraction.city} - ${attraction.description}`
  }));
}

export default function TravelPlanner() {
  const [trips, setTrips] = useState(() => readStorage(ITINERARY_KEY, [createTrip('Paris getaway')]));
  const [tripTitle, setTripTitle] = useState('');
  const [destinationName, setDestinationName] = useState('');
  const [fromDate, setFromDate] = useState(new Date().toISOString().slice(0, 10));
  const [toDate, setToDate] = useState(new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10));
  const [activityText, setActivityText] = useState('');
  const [selectedTripId, setSelectedTripId] = useState(trips[0]?.id ?? '');
  const [selectedDayId, setSelectedDayId] = useState(trips[0]?.days[0]?.id ?? '');
  const [weatherStatus, setWeatherStatus] = useState('');

  useEffect(() => writeStorage(ITINERARY_KEY, trips), [trips]);

  useEffect(() => {
    if (!selectedTripId && trips[0]) {
      setSelectedTripId(trips[0].id);
      setSelectedDayId(trips[0].days[0]?.id ?? '');
    }
  }, [trips, selectedTripId]);

  const activeTrip = trips.find((trip) => trip.id === selectedTripId) ?? trips[0];
  const activeDay = activeTrip?.days.find((day) => day.id === selectedDayId) ?? activeTrip?.days[0];
  const tripRange = getTripDateRange({ fromDate, toDate });

  const loadTripWeather = async (trip) => {
    if (!trip?.destination) {
      return;
    }

    setWeatherStatus(`Fetching weather for ${trip.destination}...`);

    try {
      const weather = await fetchWeather(trip.destination, { startDate: trip.fromDate, endDate: trip.toDate });
      setTrips((currentTrips) => currentTrips.map((item) => (
        item.id === trip.id ? { ...item, weatherForecast: weather.dailyForecast || [] } : item
      )));
      setWeatherStatus(`Weather added for ${trip.destination}.`);
    } catch (error) {
      setWeatherStatus('Weather is unavailable for this destination or date range right now.');
    }
  };

  const addTrip = () => {
    const destination = destinationName.trim() || tripTitle.trim();
    if (!tripTitle.trim() || !destination) {
      return;
    }

    const newTrip = createTrip(tripTitle.trim(), { destination, fromDate, toDate });
    setTrips([newTrip, ...trips]);
    setSelectedTripId(newTrip.id);
    setSelectedDayId(newTrip.days[0].id);
    setTripTitle('');
    setDestinationName('');
    loadTripWeather(newTrip);
  };

  const handleFromDateChange = (value) => {
    setFromDate(value);
    if (toDate < value) {
      setToDate(value);
    }
  };

  const addActivity = () => {
    if (!activeTrip || !activeDay || !activityText.trim()) {
      return;
    }

    const updatedTrip = {
      ...activeTrip,
      days: activeTrip.days.map((day) =>
        day.id === activeDay.id
          ? { ...day, activities: [...day.activities, { id: crypto.randomUUID(), text: activityText.trim(), completed: false }] }
          : day
      )
    };

    setTrips(trips.map((trip) => (trip.id === activeTrip.id ? updatedTrip : trip)));
    setActivityText('');
  };

  const toggleActivity = (tripId, dayId, activityId) => {
    setTrips(
      trips.map((trip) =>
        trip.id !== tripId
          ? trip
          : {
              ...trip,
              days: trip.days.map((day) =>
                day.id !== dayId
                  ? day
                  : {
                      ...day,
                      activities: day.activities.map((activity) =>
                        activity.id === activityId ? { ...activity, completed: !activity.completed } : activity
                      )
                    }
              )
            }
      )
    );
  };

  const editActivity = (tripId, dayId, activityId) => {
    const updatedText = window.prompt('Edit activity', trips.find((trip) => trip.id === tripId)?.days.find((day) => day.id === dayId)?.activities.find((activity) => activity.id === activityId)?.text ?? '');
    if (!updatedText?.trim()) {
      return;
    }

    setTrips(
      trips.map((trip) =>
        trip.id !== tripId
          ? trip
          : {
              ...trip,
              days: trip.days.map((day) =>
                day.id !== dayId
                  ? day
                  : {
                      ...day,
                      activities: day.activities.map((activity) => (activity.id === activityId ? { ...activity, text: updatedText.trim() } : activity))
                    }
              )
            }
      )
    );
  };

  const deleteActivity = (tripId, dayId, activityId) => {
    setTrips(
      trips.map((trip) =>
        trip.id !== tripId
          ? trip
          : {
              ...trip,
              days: trip.days.map((day) =>
                day.id !== dayId
                  ? day
                  : { ...day, activities: day.activities.filter((activity) => activity.id !== activityId) }
              )
            }
      )
    );
  };

  const deleteDay = (tripId, dayId) => {
    setTrips(
      trips.map((trip) =>
        trip.id === tripId ? { ...trip, days: trip.days.filter((day) => day.id !== dayId) } : trip
      )
    );
  };

  const deleteTrip = (tripId) => {
    const nextTrips = trips.filter((trip) => trip.id !== tripId);
    const fallbackTrip = createTrip('New trip');
    const nextTrip = nextTrips[0] ?? fallbackTrip;
    setTrips(nextTrips.length ? nextTrips : [fallbackTrip]);
    setSelectedTripId(nextTrip.id);
    setSelectedDayId(nextTrip.days[0].id);
  };

  return (
    <div className="container-xxl">
      <SectionHeader
        eyebrow="Travel Planner"
        title="Build date-based itineraries"
        description="Create trips by destination and calendar range, then organize activities with weather and sightseeing context."
      />

      <div className="control-card p-4 mb-4">
        <div className="row g-3 align-items-end">
          <div className="col-md-4">
            <label className="form-label fw-semibold">Trip name</label>
            <input className="form-control" value={tripTitle} onChange={(event) => setTripTitle(event.target.value)} placeholder="Weekend in Paris" />
          </div>
          <div className="col-md-4">
            <label className="form-label fw-semibold">Destination</label>
            <input className="form-control" value={destinationName} onChange={(event) => setDestinationName(event.target.value)} placeholder="Paris" />
          </div>
          <div className="col-md-2">
            <label className="form-label fw-semibold">From</label>
            <input type="date" className="form-control" value={fromDate} onChange={(event) => handleFromDateChange(event.target.value)} />
          </div>
          <div className="col-md-2">
            <label className="form-label fw-semibold">To</label>
            <input type="date" min={fromDate} className="form-control" value={toDate} onChange={(event) => setToDate(event.target.value)} />
            <div className="small text-muted mt-1">{tripRange.days} days</div>
          </div>
          <div className="col-md-3">
            <label className="form-label fw-semibold">Add activity</label>
            <input className="form-control" value={activityText} onChange={(event) => setActivityText(event.target.value)} placeholder="Visit Eiffel Tower" />
          </div>
          <div className="col-md-3 d-grid d-md-flex gap-2">
            <button className="btn btn-outline-primary flex-fill" onClick={addTrip}>Add Trip</button>
            <button className="btn btn-primary flex-fill" onClick={addActivity}>Add Activity</button>
          </div>
        </div>
        {weatherStatus ? <div className="small text-muted mt-3">{weatherStatus}</div> : null}
        <div className="row g-3 mt-2">
          <div className="col-md-6">
            <label className="form-label fw-semibold">Select trip</label>
            <select className="form-select" value={selectedTripId} onChange={(event) => {
              const trip = trips.find((item) => item.id === event.target.value);
              setSelectedTripId(event.target.value);
              setSelectedDayId(trip?.days[0]?.id ?? '');
            }}>
              {trips.map((trip) => <option key={trip.id} value={trip.id}>{trip.title}</option>)}
            </select>
          </div>
          <div className="col-md-6">
            <label className="form-label fw-semibold">Select day</label>
            <select className="form-select" value={selectedDayId} onChange={(event) => setSelectedDayId(event.target.value)}>
              {activeTrip?.days.map((day) => <option key={day.id} value={day.id}>{day.label}</option>)}
            </select>
          </div>
        </div>
      </div>

      <div className="row g-4">
        {trips.map((trip) => (
          <div className="col-xl-6" key={trip.id}>
            <div className="glass-card h-100">
              <div className="p-4 pb-0 d-flex justify-content-between align-items-center">
                <div>
                  <div className="text-muted small text-uppercase fw-bold">Trip</div>
                  <h3 className="mb-0">{trip.title}</h3>
                  <div className="text-muted small">{trip.destination} - {formatTripRange(trip)}</div>
                </div>
                <button className="btn btn-sm btn-outline-danger" onClick={() => deleteTrip(trip.id)}>Delete Trip</button>
              </div>
              <div className="p-4">
                <div className="surface-soft rounded-4 p-3 mb-3">
                  <div className="fw-bold mb-2">Sightseeing in {trip.destination}</div>
                  <div className="row g-2">
                    {getSightseeingPlaces(trip.destination).slice(0, 4).map((place) => (
                      <div className="col-md-6" key={place.name}>
                        <div className="glass-card p-3 h-100">
                          <div className="fw-semibold">{place.name}</div>
                          <div className="small text-muted">{place.detail}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                {trip.days.map((day) => (
                  <div key={day.id} className="surface-soft rounded-4 p-3 mb-3">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <div>
                        <strong>{day.label} - {formatTripDate(day.date)}</strong>
                        {trip.weatherForecast?.find((forecast) => forecast.date === day.date) ? (
                          <div className="small text-muted">
                            {(() => {
                              const forecast = trip.weatherForecast.find((item) => item.date === day.date);
                              return `${forecast.icon} ${forecast.condition} - ${forecast.min}°C to ${forecast.max}°C`;
                            })()}
                          </div>
                        ) : null}
                      </div>
                      <button className="btn btn-sm btn-outline-danger" onClick={() => deleteDay(trip.id, day.id)}>Delete Day</button>
                    </div>
                    <ul className="list-unstyled d-grid gap-2 mb-0">
                      {day.activities.length === 0 ? <li className="text-muted small">No activities yet.</li> : null}
                      {day.activities.map((activity) => (
                        <li key={activity.id} className="d-flex justify-content-between align-items-center gap-2">
                          <label className="d-flex align-items-center gap-2 mb-0">
                            <input type="checkbox" checked={activity.completed} onChange={() => toggleActivity(trip.id, day.id, activity.id)} />
                            <span style={{ textDecoration: activity.completed ? 'line-through' : 'none' }}>{activity.text}</span>
                          </label>
                          <div className="d-flex gap-2">
                            <button className="btn btn-sm btn-outline-secondary" onClick={() => editActivity(trip.id, day.id, activity.id)}>Edit</button>
                            <button className="btn btn-sm btn-outline-danger" onClick={() => deleteActivity(trip.id, day.id, activity.id)}>Delete</button>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
