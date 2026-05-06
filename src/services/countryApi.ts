import { Country } from '../types/country';
import localData from '../../data.json';

const API_URL = 'https://restcountries.com/v3.1';

export const countryApi = {
  getAllCountries: async (): Promise<Country[]> => {
    try {
      const response = await fetch(`${API_URL}/all`);
      if (!response.ok) {
        throw new Error('Failed to fetch countries');
      }
      const data = await response.json();
      return data;
    } catch (error) {
      console.warn('API failed, using local data:', error);
      // Fallback to local data
      return localData.map((country: any) => ({
        name: {
          common: country.name,
          official: country.name,
        },
        population: country.population,
        region: country.region as any,
        subregion: country.subregion || '',
        capital: country.capital ? [country.capital] : [],
        flags: country.flags,
        tld: country.topLevelDomain || [],
        currencies: country.currencies ? 
          country.currencies.reduce((acc: Record<string, { name: string; symbol: string }>, curr: any) => {
            acc[curr.code] = { name: curr.name, symbol: curr.symbol || '' };
            return acc;
          }, {}) : {},
        languages: country.languages ?
          country.languages.reduce((acc: Record<string, string>, lang: any) => {
            acc[lang.iso639_2] = lang.name;
            return acc;
          }, {}) : {},
        borders: country.borders || [],
        cca3: country.alpha3Code,
      }));
    }
  },

  getCountryByCode: async (code: string): Promise<Country[]> => {
    try {
      const response = await fetch(`${API_URL}/alpha?codes=${code}`);
      if (!response.ok) {
        throw new Error('Failed to fetch country');
      }
      const data = await response.json();
      return data;
    } catch (error) {
      console.warn('API failed, using local data:', error);
      // Fallback to local data
      const country = localData.find((c: any) => c.alpha3Code === code);
      if (!country) throw new Error('Country not found');
      
      return [{
        name: {
          common: country.name,
          official: country.name,
        },
        population: country.population,
        region: country.region as any,
        subregion: country.subregion || '',
        capital: country.capital ? [country.capital] : [],
        flags: country.flags,
        tld: country.topLevelDomain || [],
        currencies: country.currencies ? 
          country.currencies.reduce((acc: Record<string, { name: string; symbol: string }>, curr: any) => {
            acc[curr.code] = { name: curr.name, symbol: curr.symbol || '' };
            return acc;
          }, {}) : {},
        languages: country.languages ?
          country.languages.reduce((acc: Record<string, string>, lang: any) => {
            acc[lang.iso639_2] = lang.name;
            return acc;
          }, {}) : {},
        borders: country.borders || [],
        cca3: country.alpha3Code,
      }];
    }
  },

  getCountriesByCodes: async (codes: string[]): Promise<Country[]> => {
    try {
      const response = await fetch(`${API_URL}/alpha?codes=${codes.join(',')}`);
      if (!response.ok) {
        throw new Error('Failed to fetch countries');
      }
      const data = await response.json();
      return data;
    } catch (error) {
      console.warn('API failed, using local data:', error);
      // Fallback to local data
      const countries = localData.filter((c: any) => codes.includes(c.alpha3Code));
      return countries.map((country: any) => ({
        name: {
          common: country.name,
          official: country.name,
        },
        population: country.population,
        region: country.region as any,
        subregion: country.subregion || '',
        capital: country.capital ? [country.capital] : [],
        flags: country.flags,
        tld: country.topLevelDomain || [],
        currencies: country.currencies ? 
          country.currencies.reduce((acc: Record<string, { name: string; symbol: string }>, curr: any) => {
            acc[curr.code] = { name: curr.name, symbol: curr.symbol || '' };
            return acc;
          }, {}) : {},
        languages: country.languages ?
          country.languages.reduce((acc: Record<string, string>, lang: any) => {
            acc[lang.iso639_2] = lang.name;
            return acc;
          }, {}) : {},
        borders: country.borders || [],
        cca3: country.alpha3Code,
      }));
    }
  },
};
