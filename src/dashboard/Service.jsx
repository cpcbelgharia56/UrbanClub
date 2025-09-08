import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Search from './Search.jsx';

const Service = () => {
  const [allservices, setAllServices] = useState([]);
  const [searchTerm, setSearchTerm] = useState(""); // 🔹 search state
  const navigate = useNavigate();

  const getAllServices = async () => {
    try {
      const response = await fetch('http://localhost:4000/api/services/pid');
      const data = await response.json();
      setAllServices(data);
      console.log("Fetched Services:", data);
    } catch (error) {
      console.error("Error fetching providers:", error);
    }
  };

  useEffect(() => {
    getAllServices();
  }, []);

  const handleBookService = (serviceId) => {
    navigate(`/book/${serviceId}`);
  };

  // 🔹 Filter services based on search input
  const filteredServices = allservices.filter((service) =>
    service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    service.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      {/* Pass state to Search */}
      <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      {/* Services Section */}
      <section className="services-section">
        <div className="container">
          <h2 className="section-title">Services Offered</h2>

          <div className="services-grid">
            {filteredServices.length > 0 ? (
              filteredServices.map((service) => (
                <div key={service._id || service.id} className="service-card fade-in">
                  <div className="service-content">
                    <h3>{service.name}</h3>
                    <p>{service.description}</p>
                    <button
                      className="book-btn"
                      onClick={() => handleBookService(service._id || service.id)}
                    >
                      Book Service
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <p>No services found.</p>
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export default Service;
