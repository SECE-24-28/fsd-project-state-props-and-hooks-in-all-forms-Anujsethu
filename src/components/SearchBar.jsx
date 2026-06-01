import React from 'react';
import { Search, X } from 'lucide-react';
import './SearchBar.css';

export default function SearchBar({ value, onChange, placeholder = 'Search...', onClear }) {
  return (
    <div className="searchbar">
      <Search size={16} className="searchbar-icon" />
      <input
        type="text"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className="searchbar-input"
      />
      {value && (
        <button className="searchbar-clear" onClick={() => { onChange(''); onClear?.(); }}>
          <X size={14} />
        </button>
      )}
    </div>
  );
}
