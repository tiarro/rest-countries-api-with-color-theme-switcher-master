import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { countryApi } from '../services/countryApi';
import { Country } from '../types/country';
import './CountryDetail.css';

const CountryDetail: React.FC = () => {
  const { countryCode } = useParams<{ countryCode: string }>();
  const navigate = useNavigate();
  const [country, setCountry] = useState<Country | null>(null);
  const [borderCountries, setBorderCountries] = useState<Country[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCountryData = async () => {
      if (!countryCode) return;

      try {
        setLoading(true);
        setError(null);

        const [countryData] = await countryApi.getCountryByCode(countryCode);
        setCountry(countryData);

        if (countryData.borders && countryData.borders.length > 0) {
          const borderData = await countryApi.getCountriesByCodes(countryData.borders);
          setBorderCountries(borderData);
        } else {
          setBorderCountries([]);
        }
      } catch (err) {
        setError('Failed to load country details. Please try again later.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchCountryData();
  }, [countryCode]);

  const formatPopulation = (population: number): string => {
    return new Intl.NumberFormat('en-US').format(population);
  };

  if (loading) {
    return <div className="loading">Loading country details...</div>;
  }

  if (error || !country) {
    return <div className="error">{error || 'Country not found.'}</div>;
  }

  const currencies = Object.values(country.currencies)
    .map(c => c.name)
    .join(', ');
  const languages = Object.values(country.languages).join(', ');

  return (
    <div className="country-detail">
      <button className="back-button" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div className="country-detail__content">
        <div className="country-detail__flag">
          <img src={country.flags.svg} alt={`Flag of ${country.name.common}`} />
        </div>

        <div className="country-detail__info">
          <h1 className="country-detail__name">{country.name.common}</h1>

          <div className="country-detail__stats">
            <div className="country-detail__stats-left">
              <p>
                <span className="label">Native Name:</span>{' '}
                {country.name.official}
              </p>
              <p>
                <span className="label">Population:</span>{' '}
                {formatPopulation(country.population)}
              </p>
              <p>
                <span className="label">Region:</span> {country.region}
              </p>
              <p>
                <span className="label">Sub Region:</span> {country.subregion}
              </p>
              <p>
                <span className="label">Capital:</span>{' '}
                {country.capital?.[0] || 'N/A'}
              </p>
            </div>

            <div className="country-detail__stats-right">
              <p>
                <span className="label">Top Level Domain:</span>{' '}
                {country.tld.join(', ')}
              </p>
              <p>
                <span className="label">Currencies:</span> {currencies || 'N/A'}
              </p>
              <p>
                <span className="label">Languages:</span> {languages}
              </p>
            </div>
          </div>

          {borderCountries.length > 0 && (
            <div className="country-detail__borders">
              <span className="label">Border Countries:</span>
              <div className="border-countries">
                {borderCountries.map(border => (
                  <Link
                    key={border.cca3}
                    to={`/country/${border.cca3}`}
                    className="border-country-button"
                  >
                    {border.name.common}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CountryDetail;
