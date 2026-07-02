import axios from 'axios';
const OPEN_ER_BASE_URL = 'https://open.er-api.com/v6';
export async function fetchCurrencies(base = 'USD') {
  const response = await axios.get(`${OPEN_ER_BASE_URL}/latest/${base}`);
  return {
    base,
    date: response.data?.time_last_update_utc ?? response.data?.time_next_update_utc ?? new Date().toISOString(),
    rates: response.data?.rates ?? {}
  };
}
export async function convertCurrency(from, to, amount) {
  const response = await axios.get(`${OPEN_ER_BASE_URL}/latest/${from}`);
  const exchangeRate = response.data?.rates?.[to];
  const convertedAmount = Number(amount || 0) * Number(exchangeRate || 1);
  return {
    amount,
    from,
    to,
    rate: exchangeRate ?? 1,
    converted: convertedAmount,
    date: response.data?.time_last_update_utc ?? response.data?.time_next_update_utc ?? new Date().toISOString()
  };
}
