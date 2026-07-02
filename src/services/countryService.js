import axios from 'axios';

const COUNTRIES_NOW_URL = 'https://countriesnow.space/api/v0.1/countries/info';

export async function fetchCountryOptions() {
  const response = await axios.get(COUNTRIES_NOW_URL, {
    params: {
      returns: 'unicodeFlag,currency,capital'
    }
  });

  return (response.data?.data ?? [])
    .map((entry) => entry.name)
    .filter(Boolean)
    .sort((firstCountry, secondCountry) => firstCountry.localeCompare(secondCountry));
}

export async function searchCountry(country) {
  const normalizedCountry = country.trim().toLowerCase();
  const response = await axios.get(COUNTRIES_NOW_URL, {
    params: {
      country,
      returns: 'unicodeFlag,currency,image,capital,region,subregion,flag,languages,timezones,population,area,callingCode,map'
    }
  });

  const info = response.data?.data?.find((entry) => entry.name?.toLowerCase() === normalizedCountry);

  if (!info) {
    throw new Error('Country not found');
  }

  return {
    name: info.name,
    officialName: info.name,
    flag: info.flag ?? `https://flagcdn.com/w320/${info.name?.slice(0, 2).toLowerCase()}.png`,
    capital: info.capital ?? 'N/A',
    population: 'N/A',
    region: info.region ?? 'N/A',
    subregion: info.subregion ?? 'N/A',
    currency: info.currency ? `${info.currency}` : 'N/A',
    languages: Array.isArray(info.languages) ? info.languages.join(', ') : (info.languages ?? 'N/A'),
    timezones: Array.isArray(info.timezones) ? info.timezones.join(', ') : (info.timezones ?? 'N/A'),
    map: info.flag ?? info.image ?? null,
    callingCode: info.callingCode ?? 'N/A',
    area: info.area ? String(info.area) : 'N/A',
    continent: info.region ?? 'N/A',
    coordinates: info.coordinates ?? null,
    borders: info.borders ?? []
  };
}
