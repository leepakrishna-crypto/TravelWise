import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import BudgetCalculator from '../components/BudgetCalculator';
import SectionHeader from '../components/SectionHeader';
import StatCard from '../components/StatCard';
import { formatTripRange, getTripDateRange } from '../data/travelAdvisor';
import { writeStorage, readStorage } from '../utils/storage';
import { travelRecommendations } from '../data/mockData';

const BUDGET_KEY = 'gta-budget-history';
const SAVED_TRIPS_KEY = 'gta-saved-trips';

const initialForm = {
  budget: '50000',
  fromDate: new Date().toISOString().slice(0, 10),
  toDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10),
  persons: '1',
  travelStyle: 'Budget',
  travelType: 'Solo',
  preferredRegion: 'Asia'
};

const initialSavedTrips = [
  { title: 'Bangkok Trip', destination: 'Bangkok', dateRange: 'Sample 5-day plan', days: 5, persons: 1, total: 42000, flag: '🇹🇭' },
  { title: 'Bali Trip', destination: 'Bali', dateRange: 'Sample 7-day plan', days: 7, persons: 2, total: 48000, flag: '🇮🇩' },
  { title: 'Dubai Trip', destination: 'Dubai', dateRange: 'Sample 4-day plan', days: 4, persons: 2, total: 68000, flag: '🇦🇪' }
];

const styleMultiplier = { Budget: 1, Standard: 1.2, Luxury: 1.55 };
const typeMultiplier = { Solo: 0.95, Couple: 1.08, Family: 1.2, Friends: 1.1 };
const regionMultiplier = { Asia: 0.95, Europe: 1.08, 'Middle East': 1.15, Anywhere: 1 };

function toCurrency(amount) {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

function buildItinerary(destination, days) {
  return Array.from({ length: days }, (_, index) => {
    const dayNumber = index + 1;
    const activities = destination.itinerary?.[dayNumber] ?? destination.itinerary?.[((dayNumber - 1) % 3) + 1] ?? ['Explore the city'];
    return {
      day: dayNumber,
      activities,
      focus: destination.itineraryFocus?.[dayNumber] ?? destination.itineraryFocus?.[((dayNumber - 1) % 3) + 1] ?? 'Balanced sightseeing',
      note: destination.itineraryNote?.[dayNumber] ?? destination.itineraryNote?.[((dayNumber - 1) % 3) + 1] ?? 'Kept light enough for a relaxed pace.'
    };
  });
}

function scoreDestination(values, destination) {
  const days = getTripDateRange(values).days;
  const persons = Math.max(1, Number(values.persons || 1));
  const budget = Number(values.budget || 0);
  const partyMultiplier = persons * (values.travelType === 'Family' ? 1.12 : values.travelType === 'Couple' ? 0.95 : values.travelType === 'Friends' ? 1.05 : 1);
  const cost = destination.dailyCost * days * partyMultiplier * (styleMultiplier[values.travelStyle] ?? 1) * (typeMultiplier[values.travelType] ?? 1) * (regionMultiplier[values.preferredRegion] ?? 1);
  const budgetRatio = budget > 0 ? Math.min(1.5, cost / budget) : 1.5;
  const budgetScore = budgetRatio <= 1 ? 74 + Math.round((1 - budgetRatio) * 22) : Math.max(26, Math.round(74 - (budgetRatio - 1) * 82));
  const styleScore = destination.styles.includes(values.travelStyle) ? 12 : 5;
  const typeScore = destination.travelTypes.includes(values.travelType) ? 10 : 4;
  const regionScore = values.preferredRegion === 'Anywhere' || values.preferredRegion === destination.region ? 6 : 2;
  const daysScore = days <= 5 ? 4 : 3;
  const personsScore = persons <= 2 && destination.travelTypes.includes(values.travelType) ? 3 : 2;
  const score = Math.min(99, budgetScore + styleScore + typeScore + regionScore + daysScore + personsScore);

  return {
    ...destination,
    estimatedCost: cost,
    score,
    itineraryPreview: buildItinerary(destination, Math.min(days, 3))
  };
}

export default function BudgetPlanner() {
  const [searchParams] = useSearchParams();
  const [values, setValues] = useState(initialForm);
  const [budgetRuns, setBudgetRuns] = useState(() => readStorage(BUDGET_KEY, []));
  const [savedTrips, setSavedTrips] = useState(() => readStorage(SAVED_TRIPS_KEY, initialSavedTrips));
  const [recommendations, setRecommendations] = useState([]);
  const [selectedRecommendation, setSelectedRecommendation] = useState(null);
  const searchHint = (searchParams.get('q') ?? '').trim().toLowerCase();

  useEffect(() => writeStorage(BUDGET_KEY, budgetRuns), [budgetRuns]);
  useEffect(() => writeStorage(SAVED_TRIPS_KEY, savedTrips), [savedTrips]);

  const handleChange = (field, value) => setValues((currentValues) => {
    if (field === 'fromDate' && currentValues.toDate && currentValues.toDate < value) {
      return { ...currentValues, fromDate: value, toDate: value };
    }

    return { ...currentValues, [field]: value };
  });

  useEffect(() => {
    if (!searchHint) {
      return;
    }

    const nextValues = { ...initialForm };

    if (searchHint.includes('luxury')) nextValues.travelStyle = 'Luxury';
    else if (searchHint.includes('standard')) nextValues.travelStyle = 'Standard';
    else if (searchHint.includes('budget')) nextValues.travelStyle = 'Budget';

    if (searchHint.includes('family')) nextValues.travelType = 'Family';
    else if (searchHint.includes('couple')) nextValues.travelType = 'Couple';
    else if (searchHint.includes('friends')) nextValues.travelType = 'Friends';
    else if (searchHint.includes('solo')) nextValues.travelType = 'Solo';

    const personMatch = searchHint.match(/(\d+)\s*(person|people|traveler|travelers|guest|guests)/);
    if (personMatch?.[1]) nextValues.persons = personMatch[1];

    if (searchHint.includes('europe')) nextValues.preferredRegion = 'Europe';
    else if (searchHint.includes('asia')) nextValues.preferredRegion = 'Asia';
    else if (searchHint.includes('middle east') || searchHint.includes('dubai') || searchHint.includes('uae')) nextValues.preferredRegion = 'Middle East';
    else if (searchHint.includes('anywhere')) nextValues.preferredRegion = 'Anywhere';

    setValues((currentValues) => ({
      ...currentValues,
      ...nextValues,
      budget: currentValues.budget || nextValues.budget,
      fromDate: currentValues.fromDate || nextValues.fromDate,
      toDate: currentValues.toDate || nextValues.toDate
    }));
  }, [searchHint]);

  const handleCalculate = () => {
    const nextRecommendations = travelRecommendations
      .map((destination) => scoreDestination(values, destination))
      .sort((firstDestination, secondDestination) => secondDestination.score - firstDestination.score)
      .slice(0, 3);

    const queryMatch = searchHint
      ? nextRecommendations.find((destination) => `${destination.city} ${destination.country}`.toLowerCase().includes(searchHint))
      : null;
    const topRecommendation = queryMatch ?? nextRecommendations[0];

    setRecommendations(nextRecommendations);
    setSelectedRecommendation(topRecommendation ?? null);

    if (topRecommendation) {
      const total = topRecommendation.estimatedCost;
      const accommodation = total * 0.45;
      const food = total * 0.25;
      const transport = total * 0.15;
      const miscellaneous = total * 0.15;

      setBudgetRuns((currentRuns) => [
        {
          destination: topRecommendation.city,
          dateRange: formatTripRange(values),
          days: getTripDateRange(values).days,
          persons: Number(values.persons || 1),
          accommodation,
          food,
          transport,
          miscellaneous,
          total,
          date: new Date().toISOString().slice(0, 10)
        },
        ...currentRuns
      ].slice(0, 6));
    }
  };

  const whyRecommended = useMemo(
    () => selectedRecommendation?.why ?? [],
    [selectedRecommendation]
  );

  const saveSelectedTrip = () => {
    if (!selectedRecommendation) {
      return;
    }

    const trip = {
      title: `${selectedRecommendation.city} Trip`,
      destination: selectedRecommendation.city,
      dateRange: formatTripRange(values),
      days: getTripDateRange(values).days,
      persons: Number(values.persons || 1),
      total: selectedRecommendation.estimatedCost,
      flag: selectedRecommendation.flag
    };

    setSavedTrips((currentTrips) => {
      const nextTrips = [trip, ...currentTrips.filter((entry) => entry.destination !== trip.destination)];
      return nextTrips.slice(0, 6);
    });
  };

  useEffect(() => {
    handleCalculate();
  }, []);

  return (
    <div className="container-xxl">
      <SectionHeader
        eyebrow="Budget Planner"
        title="Budget-based travel recommendation and itinerary generator"
        description="Tell us your budget, trip length, travel style, and region. We’ll suggest destinations that fit, then show a quick itinerary and trip details."
      />

      <div className="row g-4">
        <div className="col-xl-7">
          <BudgetCalculator values={values} onChange={handleChange} onCalculate={handleCalculate} />
        </div>
        <div className="col-xl-5 d-grid gap-3">
          <div className="row g-3">
            <div className="col-6">
              <StatCard
                label="Recommended Destination"
                value={selectedRecommendation ? `${selectedRecommendation.city} ${selectedRecommendation.flag}` : 'Ready'}
                hint={selectedRecommendation ? `Budget Match ${selectedRecommendation.score}% - ${formatTripRange(values)}` : 'Find your trip first'}
                icon="✦"
              />
            </div>
            <div className="col-6">
              <StatCard
                label="Estimated Trip Cost"
                value={selectedRecommendation ? toCurrency(selectedRecommendation.estimatedCost) : '₹0'}
                hint={selectedRecommendation ? `${selectedRecommendation.region} - ${values.persons} ${Number(values.persons) === 1 ? 'person' : 'people'}` : 'No estimate yet'}
                icon="💰"
              />
            </div>
          </div>

          <div className="glass-card p-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h3 className="h5 mb-0">Top Recommendations</h3>
              <span className="text-muted small">{recommendations.length ? `${recommendations.length} shown` : 'Ready to calculate'}</span>
            </div>
            <div className="d-grid gap-2">
              {recommendations.map((destination, index) => (
                <button
                  key={destination.city}
                  type="button"
                  className={`glass-card p-3 text-start border-0 ${selectedRecommendation?.city === destination.city ? 'country-picker-item is-active' : ''}`}
                  onClick={() => setSelectedRecommendation(destination)}
                >
                  <div className="d-flex justify-content-between gap-3">
                    <div>
                      <div className="fw-bold">{index + 1}. {destination.city} {destination.flag}</div>
                      <div className="text-muted small">Cost: {toCurrency(destination.estimatedCost)}</div>
                    </div>
                    <div className="fw-bold text-primary">{destination.score}%</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {selectedRecommendation ? (
        <>
          <div className="page-section">
            <SectionHeader eyebrow="Why Recommended?" title={`Why ${selectedRecommendation.city} works for this trip`} />
            <div className="row g-3">
              {whyRecommended.map((reason) => (
                <div className="col-md-6 col-xl-3" key={reason}>
                  <div className="glass-card p-4 h-100">
                    <div className="fw-semibold">✓ {reason}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="page-section">
            <SectionHeader eyebrow="Destination Insights" title="Destination details at a glance" />
            <div className="row g-3">
              {[
                ['Weather', selectedRecommendation.weather],
                ['Currency', selectedRecommendation.currency],
                ['Language', selectedRecommendation.language],
                ['Local Time', selectedRecommendation.localTime],
                ['Average Daily Cost', toCurrency(selectedRecommendation.dailyCost)]
              ].map(([label, value]) => (
                <div className="col-md-6 col-xl-4" key={label}>
                  <div className="glass-card p-4 h-100">
                    <div className="text-muted small fw-bold text-uppercase">{label}</div>
                    <div className="display-6 fw-bold mt-2">{value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="page-section">
            <SectionHeader eyebrow="Generated Itinerary" title={`Sample itinerary preview for ${selectedRecommendation.city}`} />
            <div className="row g-3">
              {selectedRecommendation.itineraryPreview.map((day) => (
                <div className="col-md-6 col-xl-4" key={day.day}>
                <div className="glass-card p-4 h-100">
                    <div className="text-muted small fw-bold text-uppercase">Day {day.day}</div>
                    <div className="fw-semibold mt-2">{day.focus}</div>
                    <div className="text-muted small mt-1">{day.note}</div>
                    <div className="d-grid gap-2 mt-3">
                      {day.activities.map((activity) => (
                        <div key={activity} className="surface-soft rounded-4 p-3 fw-semibold">{activity}</div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="d-flex flex-wrap gap-2 mt-3">
              <button type="button" className="btn btn-primary" onClick={saveSelectedTrip}>Save Trip</button>
            </div>
          </div>
        </>
      ) : null}

      <div className="page-section">
        <SectionHeader eyebrow="Saved" title="Saved Trips" />
        <div className="row g-3">
          {savedTrips.length === 0 ? <div className="col-12"><div className="alert alert-info mb-0">No saved trips yet.</div></div> : null}
          {savedTrips.map((trip) => (
            <div className="col-md-6 col-xl-4" key={`${trip.title}-${trip.destination}`}>
              <div className="glass-card p-4 h-100">
                <div className="fw-bold">{trip.title}</div>
                <div className="text-muted small">{trip.dateRange || `${trip.days} day plan`} - {trip.persons} {trip.persons === 1 ? 'person' : 'people'}</div>
                <div className="display-6 fw-bold mt-3">{trip.flag} {toCurrency(trip.total)}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
