import React from 'react';
import './Loader.css';

export default function Loader() {
  return (
    <div className="loader-wrap">
      <div className="loader-spinner" />
      <p className="loader-text">Loading...</p>
    </div>
  );
}
