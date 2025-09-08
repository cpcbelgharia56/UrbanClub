import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom'; // For navigation

const Help = () => {
  const [allproviders, setAllProviders] = useState([]);
  const navigate = useNavigate();

  const getAllProviders = async () => {
    try {
      const response = await fetch('http://localhost:4000/api/provider/providers');
      const data = await response.json();
      setAllProviders(data);
    } catch (error) {
      console.error("Error fetching providers:", error);
    }
  };

  const handleEdit = (id) => {
    navigate('/edit', {state: {"id": id}});
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this provider?")) {
      try {
        const response = await fetch(`http://localhost:4000/api/provider/delete/${id}`, {
          method: 'DELETE'
        });

        if (response.ok) {
          alert("Provider deleted successfully.");
          getAllProviders(); // Refresh the list
        } else {
          alert("Failed to delete provider.");
        }
      } catch (error) {
        alert("Something went wrong.");
      }
    }
  };



  useEffect(() => {
    getAllProviders();
  }, []);

  return (
    <div style={{ marginTop: '100px', marginBottom: '50px' }}>
      <h1>List of All Providers</h1>
      <table border="1" cellPadding="8" style={{ borderCollapse: 'collapse', width: '80%' }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Contact</th>
            <th>Role</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {allproviders.map((provider) => (
            <tr key={provider._id}>
              <td>{provider._id}</td>
              <td>{provider.name}</td>
               <td>{provider.email}</td>
                <td>{provider.contact}</td>
              <td>{provider.role}</td>
              <td>
                <button 
                  style={{ marginRight: '10px', backgroundColor: '#4a90e2', color: 'white', border: 'none', padding: '5px 10px', cursor: 'pointer' }}
                  onClick={() => handleEdit(provider._id)}
                >
                  Edit
                </button>
                <button 
                  style={{ backgroundColor: 'red', color: 'white', border: 'none', padding: '5px 10px', cursor: 'pointer' }}
                  onClick={() => handleDelete(provider._id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Help;
