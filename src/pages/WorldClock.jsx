import { useEffect, useMemo, useState } from 'react';
import SectionHeader from '../components/SectionHeader';
import { worldClockCities } from '../data/mockData';

function formatClock(timezone, referenceDate = new Date()) {
  return new Intl.DateTimeFormat('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
    timeZone: timezone
  }).format(referenceDate);
}

function formatDate(timezone, referenceDate = new Date()) {
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    timeZone: timezone
  }).format(referenceDate);
}

export default function WorldClock() {
  const [now, setNow] = useState(new Date());
  const [customTimezone, setCustomTimezone] = useState('');
  const [customLabel, setCustomLabel] = useState('');
  const [zones, setZones] = useState(worldClockCities);

  useEffect(() => {
    const interval = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(interval);
  }, []);

  const cards = useMemo(
    () => zones.map((zone) => ({ ...zone, time: formatClock(zone.timezone, now), date: formatDate(zone.timezone, now) })),
    [now, zones]
  );

  const addTimezone = () => {
    if (!customTimezone.trim()) {
      return;
    }

    setZones((currentZones) => [
      ...currentZones,
      { label: customLabel.trim() || customTimezone.trim(), timezone: customTimezone.trim() }
    ]);
    setCustomLabel('');
    setCustomTimezone('');
  };

  return (
    <div className="container-xxl">
      <SectionHeader
        eyebrow="World Clock"
        title="Compare travel times across the globe"
        description="Monitor current time in key destinations and add custom time zones for flights, calls, and planning."
      />

      <div className="control-card p-4 mb-4">
        <div className="row g-3 align-items-end">
          <div className="col-md-5">
            <label className="form-label fw-semibold">Label</label>
            <input className="form-control" value={customLabel} onChange={(event) => setCustomLabel(event.target.value)} placeholder="Tokyo meeting" />
          </div>
          <div className="col-md-5">
            <label className="form-label fw-semibold">Timezone</label>
            <input className="form-control" value={customTimezone} onChange={(event) => setCustomTimezone(event.target.value)} placeholder="Asia/Tokyo" />
          </div>
          <div className="col-md-2 d-grid">
            <button className="btn btn-primary" onClick={addTimezone}>Add Zone</button>
          </div>
        </div>
      </div>

      <div className="row g-4">
        {cards.map((card) => (
          <div className="col-md-6 col-xl-4" key={`${card.label}-${card.timezone}`}>
            <div className="glass-card p-4 h-100 card-hover">
              <div className="d-flex justify-content-between align-items-start gap-3">
                <div>
                  <div className="text-muted small text-uppercase fw-bold">{card.label}</div>
                  <h3 className="mb-0">{card.timezone}</h3>
                </div>
                <span className="badge text-bg-light">Live</span>
              </div>
              <div className="display-4 fw-bold my-3">{card.time}</div>
              <div className="text-muted">{card.date}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
