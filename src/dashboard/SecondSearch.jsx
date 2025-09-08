import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

const Search = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const handleSearch = () => {
    if (searchTerm.trim()) {
      // Redirect with query string
      navigate(`/display?query=${encodeURIComponent(searchTerm)}`);
    }
  };

  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-container">
          <h1>Quality home services, on demand</h1>
          <p>Experienced, hand-picked Professionals to serve you at your doorstep</p>
          <div className="location-search">
            <input
              type="text"
              placeholder="Where do you need a service?"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button onClick={handleSearch}>Search</button>
          </div>
        </div>
      </section>
    </>
  );
};

export default Search;
