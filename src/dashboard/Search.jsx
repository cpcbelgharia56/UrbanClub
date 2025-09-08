import React from 'react';
import './Dashboard.css';

const Search = ({ searchTerm, setSearchTerm }) => {
  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-container">
          <h1>Quality home services, on demand</h1>
          <p>
            Experienced, hand-picked Professionals to serve you at your doorstep
          </p>
          <div className="location-search">
            <input
              type="text"
              placeholder="What service are you looking for?"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)} // 🔹 updates instantly 
            />
            {/* Button kept for UX, but not needed for search */}
            <button disabled>Search</button>
          </div>
        </div>
      </section>
    </>
  );
};

export default Search;
