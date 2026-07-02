import { useEffect, useMemo, useState } from 'react';
import SectionHeader from '../components/SectionHeader';
import CurrencyConverter from '../components/CurrencyConverter';
import { currencyOptions, favoriteCurrencyPairs } from '../data/mockData';
import { convertCurrency, fetchCurrencies } from '../services/currencyService';
import { readStorage, writeStorage } from '../utils/storage';

const HISTORY_KEY = 'gta-currency-history';
const FAVORITES_KEY = 'gta-currency-favorite-pairs';

const flagMap = {
  USD: '🇺🇸',
  EUR: '🇪🇺',
  GBP: '🇬🇧',
  INR: '🇮🇳',
  AED: '🇦🇪',
  JPY: '🇯🇵',
  SGD: '🇸🇬',
  CAD: '🇨🇦',
  AUD: '🇦🇺',
  CHF: '🇨🇭'
};

const currencyDisplayNames = new Intl.DisplayNames(['en'], { type: 'currency' });

function formatCurrencyLabel(code) {
  const displayName = currencyDisplayNames.of(code);
  if (!displayName || displayName === code) {
    return code;
  }

  return displayName;
}

export default function Currency() {
  const [amount, setAmount] = useState('1');
  const [from, setFrom] = useState('USD');
  const [to, setTo] = useState('INR');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [supportedCurrencies, setSupportedCurrencies] = useState(currencyOptions);
  const [history, setHistory] = useState(() => readStorage(HISTORY_KEY, []));
  const [favoritePairs, setFavoritePairs] = useState(() => readStorage(FAVORITES_KEY, favoriteCurrencyPairs));

  useEffect(() => writeStorage(HISTORY_KEY, history), [history]);
  useEffect(() => writeStorage(FAVORITES_KEY, favoritePairs), [favoritePairs]);

  useEffect(() => {
    setHistory((currentHistory) =>
      currentHistory.filter((entry) => {
        const sameCurrency = entry.from === entry.to;
        const looksLikeFallback = Number(entry.rate) === 1 && Number(entry.converted) === Number(entry.amount);
        return sameCurrency || !looksLikeFallback;
      })
    );
  }, []);

  useEffect(() => {
    const loadCurrencies = async () => {
      try {
        const response = await fetchCurrencies();
        const liveCurrencies = Object.keys(response.rates ?? {}).map((code) => ({
          code,
          name: currencyOptions.find((currency) => currency.code === code)?.name ?? formatCurrencyLabel(code)
        }));
        if (liveCurrencies.length > 0) {
          setSupportedCurrencies(liveCurrencies);
        }
      } catch {
        setSupportedCurrencies(currencyOptions);
      }
    };

    loadCurrencies();
  }, []);

  const currencyCards = useMemo(
    () => ['USD', 'EUR', 'GBP', 'AED', 'INR', 'JPY', 'SGD', 'CAD'].map((code) => ({ code, flag: flagMap[code] ?? '🏳️' })),
    []
  );

  const handleConvert = async () => {
    setLoading(true);
    try {
      const conversion = await convertCurrency(from, to, Number(amount || 0));
      setResult(conversion);
      setHistory((currentHistory) => [conversion, ...currentHistory].slice(0, 8));
    } catch {
      setResult({ amount, from, to, rate: 1, converted: amount, date: new Date().toISOString().slice(0, 10) });
    } finally {
      setLoading(false);
    }
  };

  const swapCurrencies = () => {
    setFrom(to);
    setTo(from);
  };

  const saveFavoritePair = () => {
    const pair = { from, to };
    if (!favoritePairs.some((entry) => entry.from === pair.from && entry.to === pair.to)) {
      setFavoritePairs([pair, ...favoritePairs].slice(0, 6));
    }
  };

  return (
    <div className="container-xxl">
      <SectionHeader
        eyebrow="Currency Converter"
        title="Exchange money with travel-friendly clarity"
        description="Convert across popular currencies, save favorite pairs, and keep conversion history inside local storage."
      />

      <CurrencyConverter
        amount={amount}
        from={from}
        to={to}
        currencies={supportedCurrencies}
        onAmountChange={setAmount}
        onFromChange={setFrom}
        onToChange={setTo}
        onSwap={swapCurrencies}
        onConvert={handleConvert}
        result={result}
        loading={loading}
      />

      <div className="d-flex flex-wrap gap-2 mt-3">
        <button type="button" className="btn btn-outline-primary" onClick={saveFavoritePair}>Save Favorite Pair</button>
        {favoritePairs.map((pair) => (
          <button key={`${pair.from}-${pair.to}`} type="button" className="btn btn-outline-secondary" onClick={() => { setFrom(pair.from); setTo(pair.to); }}>
            {pair.from} ↔ {pair.to}
          </button>
        ))}
      </div>

      <div className="page-section">
        <SectionHeader eyebrow="Country Flags" title="Most traded currency shortcuts" />
        <div className="row g-3">
          {currencyCards.map((currency) => (
            <div key={currency.code} className="col-6 col-md-3 col-xl-2">
              <button type="button" className="glass-card p-3 text-start w-100 card-hover border-0" onClick={() => setFrom(currency.code)}>
                <div className="display-6">{currency.flag}</div>
                <div className="fw-bold mt-2">{currency.code}</div>
                <div className="small text-muted">Tap to use</div>
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="page-section">
        <SectionHeader eyebrow="History" title="Recent conversions" />
        <div className="row g-3">
          {history.length === 0 ? <div className="col-12"><div className="alert alert-info mb-0">No conversions saved yet.</div></div> : null}
          {history.map((item, index) => (
            <div className="col-md-6 col-xl-4" key={`${item.from}-${item.to}-${index}`}>
              <div className="glass-card p-4 h-100">
                <div className="fw-bold">{item.amount} {item.from} → {item.to}</div>
                <div className="display-6 fw-bold my-2">{Number(item.converted).toFixed(2)}</div>
                <div className="text-muted small">Rate {Number(item.rate).toFixed(4)} • {item.date}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
