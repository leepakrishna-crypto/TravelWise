import SectionHeader from './SectionHeader';
import StatCard from './StatCard';
import { LineChart } from './TravelChart';
import { getCountryInsight } from '../data/travelInsights';

export default function CountryInsights({ country }) {
  const insight = getCountryInsight(country?.name);

  if (!insight) {
    return null;
  }

  const labels = insight.yearlyVisitors.map((item) => item.year);
  const values = insight.yearlyVisitors.map((item) => item.visitors);
  const peakYear = insight.yearlyVisitors.reduce((currentPeak, item) => (item.visitors > currentPeak.visitors ? item : currentPeak), insight.yearlyVisitors[0]);
  const latestYear = insight.yearlyVisitors[insight.yearlyVisitors.length - 1];

  return (
    <div className="page-section">
      <SectionHeader
        eyebrow="Travel Analytics"
        title={insight.title}
        description={insight.note}
      />

      <div className="row g-3 mb-4">
        <div className="col-md-6 col-xl-4">
          <StatCard label="Peak year" value={peakYear.year} hint={`${peakYear.visitors}M visitors`} icon="📈" />
        </div>
        <div className="col-md-6 col-xl-4">
          <StatCard label="Latest year" value={latestYear.year} hint={`${latestYear.visitors}M visitors`} icon="🧭" />
        </div>
        <div className="col-md-6 col-xl-4">
          <StatCard label="Top city pair" value={insight.topCityPair} hint={insight.fallback ? 'Generated travel route idea' : 'Best combined sightseeing route'} icon="🗾" />
        </div>
      </div>

      <div className="chart-card p-4 mb-4">
        <LineChart labels={labels} tempData={values} title={`${insight.title.replace(' Travel Analytics', '')} yearly travel trend`} primaryLabel="International visitors (millions)" />
      </div>

      <SectionHeader
        eyebrow="Top Attractions"
        title={`Places people usually add to a ${insight.title.replace(' Travel Analytics', '')} itinerary`}
        description={insight.fallback ? 'Generated from the country search so you still get a useful planning view.' : 'A quick shortlist of major sights for first-time visitors and return trips.'}
      />

      <div className="row g-3">
        {insight.attractions.map((attraction) => (
          <div className="col-md-6 col-xl-4" key={attraction.name}>
            <div className="glass-card p-4 card-hover h-100">
              <div className="small text-uppercase fw-bold text-muted">{attraction.city}</div>
              <h4 className="mt-2 mb-2">{attraction.name}</h4>
              <p className="text-muted mb-0">{attraction.description}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="page-section">
        <SectionHeader eyebrow="Travel Tips" title="Useful planning notes" />
        <div className="row g-3">
          {insight.travelTips.map((tip) => (
            <div className="col-md-6 col-xl-4" key={tip}>
              <div className="glass-card p-4 h-100">
                <div className="fw-semibold">{tip}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}