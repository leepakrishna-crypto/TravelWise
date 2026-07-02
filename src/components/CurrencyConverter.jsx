export default function CurrencyConverter({
  amount,
  from,
  to,
  currencies,
  onAmountChange,
  onFromChange,
  onToChange,
  onSwap,
  onConvert,
  result,
  loading
}) {
  return (
    <div className="glass-card p-4">
      <div className="row g-3 align-items-end">
        <div className="col-md-3">
          <label className="form-label fw-semibold">Amount</label>
          <input type="number" min="0" className="form-control" value={amount} onChange={(event) => onAmountChange(event.target.value)} />
        </div>
        <div className="col-md-3">
          <label className="form-label fw-semibold">From</label>
          <select className="form-select" value={from} onChange={(event) => onFromChange(event.target.value)}>
            {currencies.map((currency) => <option key={currency.code} value={currency.code}>{currency.code} - {currency.name}</option>)}
          </select>
        </div>
        <div className="col-md-2 d-flex justify-content-center">
          <button type="button" className="btn btn-outline-secondary w-100" onClick={onSwap}>Swap</button>
        </div>
        <div className="col-md-3">
          <label className="form-label fw-semibold">To</label>
          <select className="form-select" value={to} onChange={(event) => onToChange(event.target.value)}>
            {currencies.map((currency) => <option key={currency.code} value={currency.code}>{currency.code} - {currency.name}</option>)}
          </select>
        </div>
        <div className="col-md-1 d-grid">
          <button type="button" className="btn btn-primary" onClick={onConvert} disabled={loading}>{loading ? '...' : 'Go'}</button>
        </div>
      </div>
      {result ? (
        <div className="mt-4 surface-soft rounded-4 p-4">
          <div className="text-muted small text-uppercase fw-bold">Current Exchange Rate</div>
          <div className="display-6 fw-bold my-2">1 {result.from} = {Number(result.rate).toFixed(4)} {result.to}</div>
          <div className="fs-5">{result.amount} {result.from} = <span className="fw-bold">{Number(result.converted).toFixed(2)} {result.to}</span></div>
          <div className="text-muted small mt-2">Last updated: {result.date}</div>
        </div>
      ) : null}
    </div>
  );
}
