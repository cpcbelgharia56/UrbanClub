import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

const DisplaySearchedService = () => {
  const location = useLocation();
  const [query, setQuery] = useState('');
  const [services, setServices] = useState([]);
  const [filteredServices, setFilteredServices] = useState([]);

  // Fetch all services from backend
  const getAllServices = async () => {
    try {
      const response = await fetch('http://localhost:4000/api/services/services');
      const data = await response.json();
      setServices(data);
      console.log("Fetched Services:", data);
    } catch (error) {
      console.error("Error fetching services:", error);
    }
  };

  // When component mounts, fetch services
  useEffect(() => {
    getAllServices();
  }, []);

  // When query or services change → filter results
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const q = params.get('query') || '';
    setQuery(q);

    if (q && services.length > 0) {
      const filtered = services.filter((s) =>
        s.name.toLowerCase().includes(q.toLowerCase())
      );
      setFilteredServices(filtered);
    } else {
      setFilteredServices(services); // show all if no search
    }
  }, [location.search, services]);

  return (
    <div>
      <h2>Search Results for: {query}</h2>
      {filteredServices.length > 0 ? (
        <ul>
          {filteredServices.map((service) => (
            <li key={service._id || service.id}>
              {service.name}
            </li>
          ))}
        </ul>
      ) : (
        <p>No services found.</p>
      )}
    </div>
  );
};

export default DisplaySearchedService;
