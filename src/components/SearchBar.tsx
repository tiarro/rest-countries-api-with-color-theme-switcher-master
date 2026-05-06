import React from 'react';
import './SearchBar.css';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ value, onChange }) => {
  return (
    <div className="search-bar">
      <span className="search-bar__icon">🔍</span>
      <input
        type="text"
        className="search-bar__input"
        placeholder="Search for a country..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Search for a country"
      />
    </div>
  );
};

export default SearchBar;
