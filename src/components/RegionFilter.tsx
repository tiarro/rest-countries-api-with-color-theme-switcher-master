import React from 'react';
import { Region } from '../types/country';
import './RegionFilter.css';

interface RegionFilterProps {
  value: Region | '';
  onChange: (value: Region | '') => void;
}

const RegionFilter: React.FC<RegionFilterProps> = ({ value, onChange }) => {
  return (
    <div className="region-filter">
      <select
        className="region-filter__select"
        value={value}
        onChange={(e) => onChange(e.target.value as Region | '')}
        aria-label="Filter by region"
      >
        <option value="">Filter by Region</option>
        <option value="Africa">Africa</option>
        <option value="Americas">Americas</option>
        <option value="Asia">Asia</option>
        <option value="Europe">Europe</option>
        <option value="Oceania">Oceania</option>
      </select>
    </div>
  );
};

export default RegionFilter;
