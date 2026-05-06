import React from 'react';
import { Link } from 'react-router-dom';
import { Country } from '../types/country';
import './CountryCard.css';

interface CountryCardProps {
  country: Country;
}

const CountryCard: React.FC<CountryCardProps> = ({ country }) => {
  const formatPopulation = (population: number): string => {
    return new Intl.NumberFormat('en-US').format(population);
  };

  return (
    <Link to={`/country/${country.cca3}`} className="country-card">
      <div className="country-card__image">
        <img
          src={country.flags.svg}
          alt={`Flag of ${country.name.common}`}
          loading="lazy"
        />
      </div>
      <div className="country-card__info">
        <h2 className="country-card__name">{country.name.common}</h2>
        <div className="country-card__details">
          <p><span className="label">Population:</span> {formatPopulation(country.population)}</p>
          <p><span className="label">Region:</span> {country.region}</p>
          <p><span className="label">Capital:</span> {country.capital?.[0] || 'N/A'}</p>
        </div>
      </div>
    </Link>
  );
};

export default CountryCard;
