import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import CountryCard from '../components/CountryCard';
import CountryInsights from '../components/CountryInsights';
import LoadingState from '../components/LoadingState';
import SectionHeader from '../components/SectionHeader';
import { fetchCountryOptions, searchCountry } from '../services/countryService';
import { readStorage, writeStorage } from '../utils/storage';

const LAST_COUNTRY_KEY = 'gta-last-country';

export default function CountryInfo() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCountry = searchParams.get('q') ?? readStorage(LAST_COUNTRY_KEY, 'Japan');
  const [country, setCountry] = useState(initialCountry);
  const [details, setDetails] = useState(null);
  const [countryOptions, setCountryOptions] = useState([]);
  const [optionsLoading, setOptionsLoading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const normalizedQuery = country.trim().toLowerCase();
  const filteredOptions = normalizedQuery
    ? countryOptions.filter((option) => option.toLowerCase().startsWith(normalizedQuery)).slice(0, 10)
    : countryOptions.slice(0, 10);

  const loadCountry = async (targetCountry) => {
    const trimmedCountry = targetCountry.trim();
    const exactOption = countryOptions.find((option) => option.toLowerCase() === trimmedCountry.toLowerCase());

    if (!trimmedCountry) {
      setDetails(null);
      setError('Choose a country from the dropdown list.');
      return;
    }

    if (countryOptions.length > 0 && !exactOption) {
      setDetails(null);
      setError('Choose a valid country from the dropdown list.');
      return;
    }

    setLoading(true);
    setError('');
    try {
      const info = await searchCountry(exactOption ?? trimmedCountry);
      setDetails(info);
      setCountry(info.name);
      writeStorage(LAST_COUNTRY_KEY, info.name);
      setSearchParams({ q: info.name });
    } catch (requestError) {
      setDetails(null);
      setError(requestError.message || 'Unable to load country information.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCountry(initialCountry);
  }, []);

  useEffect(() => {
    const loadCountryOptions = async () => {
      setOptionsLoading(true);
      try {
        const options = await fetchCountryOptions();
        setCountryOptions(options);
      } catch {
        setCountryOptions([]);
      } finally {
        setOptionsLoading(false);
      }
    };

    loadCountryOptions();
  }, []);

  return (
    <div className="container-xxl">
      <SectionHeader
        eyebrow="Country Information"
        title="Research a destination before you travel"
        description="Pull essential country details, maps, flags, language, currency, and time zones in one place."
      />

      <div className="control-card p-4 mb-4">
        <div className="row g-3 align-items-end">
          <div className="col-md-8">
            <label className="form-label fw-semibold">Search country</label>
            <input
              className="form-control form-control-lg country-search-input"
              value={country}
              onChange={(event) => setCountry(event.target.value)}
              placeholder={optionsLoading ? 'Loading countries...' : 'Type or pick a country'}
              autoComplete="off"
            />
            <div className="country-picker mt-2">
              <div className="country-picker-header d-flex justify-content-between align-items-center">
                <span>{optionsLoading ? 'Loading countries...' : 'Country list'}</span>
                <span>{countryOptions.length ? `${filteredOptions.length} shown` : 'No options'}</span>
              </div>
              <div className="country-picker-list">
                {filteredOptions.map((option) => (
                  <button
                    key={option}
                    type="button"
                    className={`country-picker-item ${option === country ? 'is-active' : ''}`}
                    onClick={() => {
                      setCountry(option);
                      loadCountry(option);
                    }}
                    disabled={loading}
                  >
                    {option}
                  </button>
                ))}
                {!optionsLoading && countryOptions.length > 0 && filteredOptions.length === 0 ? (
                  <div className="country-picker-empty">No matching countries.</div>
                ) : null}
              </div>
            </div>
          </div>
          <div className="col-md-4 d-grid">
            <button className="btn btn-primary btn-lg" onClick={() => loadCountry(country)} disabled={loading || !country.trim()}>{loading ? 'Loading...' : 'Search Country'}</button>
          </div>
        </div>
      </div>

      {loading ? <LoadingState label="Fetching country information..." /> : null}
      {error ? <div className="alert alert-danger">{error}</div> : null}
      {details ? <CountryCard country={details} /> : null}
      {details ? <CountryInsights country={details} /> : null}
    </div>
  );
}
