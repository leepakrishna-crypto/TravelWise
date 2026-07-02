export default function BudgetCalculator({ values, onChange, onCalculate }) {
  const travelStyles = ['Budget', 'Standard', 'Luxury'];
  const travelTypes = ['Solo', 'Couple', 'Family', 'Friends'];
  const regions = ['Asia', 'Europe', 'Middle East', 'Anywhere'];
  const fromTime = new Date(`${values.fromDate}T00:00:00`).getTime();
  const toTime = new Date(`${values.toDate}T00:00:00`).getTime();
  const tripDays = Number.isNaN(fromTime) || Number.isNaN(toTime) ? 1 : Math.max(1, Math.round((toTime - fromTime) / 86400000) + 1);

  return (
    <div className="glass-card p-4">
      <div className="row g-3">
        <div className="col-md-6">
          <label className="form-label fw-semibold">Total budget</label>
          <input type="number" className="form-control" value={values.budget} onChange={(event) => onChange('budget', event.target.value)} min="0" />
        </div>
        <div className="col-md-6">
          <label className="form-label fw-semibold">From</label>
          <input type="date" className="form-control" value={values.fromDate} onChange={(event) => onChange('fromDate', event.target.value)} />
        </div>
        <div className="col-md-6">
          <label className="form-label fw-semibold">To</label>
          <input type="date" min={values.fromDate} className="form-control" value={values.toDate} onChange={(event) => onChange('toDate', event.target.value)} />
          <div className="small text-muted mt-1">{tripDays} days</div>
        </div>
        <div className="col-md-6">
          <label className="form-label fw-semibold">Number of persons</label>
          <input type="number" className="form-control" value={values.persons} onChange={(event) => onChange('persons', event.target.value)} min="1" />
        </div>
      </div>
      <div className="row g-3 mt-1">
        <div className="col-md-6">
          <label className="form-label fw-semibold">Travel Style</label>
          <div className="d-flex flex-wrap gap-2">
            {travelStyles.map((style) => (
              <label key={style} className={`btn btn-outline-secondary ${values.travelStyle === style ? 'active' : ''}`}>
                <input
                  type="radio"
                  className="btn-check"
                  name="travelStyle"
                  checked={values.travelStyle === style}
                  onChange={() => onChange('travelStyle', style)}
                />
                {style}
              </label>
            ))}
          </div>
        </div>
        <div className="col-md-6">
          <label className="form-label fw-semibold">Travel Type</label>
          <div className="d-flex flex-wrap gap-2">
            {travelTypes.map((type) => (
              <label key={type} className={`btn btn-outline-secondary ${values.travelType === type ? 'active' : ''}`}>
                <input
                  type="radio"
                  className="btn-check"
                  name="travelType"
                  checked={values.travelType === type}
                  onChange={() => onChange('travelType', type)}
                />
                {type}
              </label>
            ))}
          </div>
        </div>
        <div className="col-md-12">
          <label className="form-label fw-semibold">Preferred Region</label>
          <div className="d-flex flex-wrap gap-2">
            {regions.map((region) => (
              <label key={region} className={`btn btn-outline-secondary ${values.preferredRegion === region ? 'active' : ''}`}>
                <input
                  type="radio"
                  className="btn-check"
                  name="preferredRegion"
                  checked={values.preferredRegion === region}
                  onChange={() => onChange('preferredRegion', region)}
                />
                {region}
              </label>
            ))}
          </div>
        </div>
      </div>
      <div className="d-flex flex-wrap gap-2 mt-4">
        <button type="button" className="btn btn-primary" onClick={onCalculate}>Find My Trip</button>
      </div>
    </div>
  );
}
