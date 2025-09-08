import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom'
import {useLocation} from 'react-router-dom';

const Edit = () => {
    
  const [pid, setPid] = useState('')
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [contact, setContact] = useState('');
  const [role, setRole] = useState('');
  const [showForm, setShowForm] = useState(false);
  const location = useLocation();

  const update = async () => {
    const newUser = { name, email, password, contact, role };
    console.log("New User:", newUser);

    try {
      const response = await fetch(`http://localhost:4000/api/provider/update/${pid}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newUser)
      });

      const data = await response.json();
6
      if (data.data._id != null) {
        alert("Update Success");
        window.location.href = "/help"
        
      } else {
        alert("Update Failed");
      }
      
    } catch (error) {
      alert("Something went wrong. Please try again.");
    }
  };

    const getProvider = async (id) => {
        try {
        const response = await fetch(`http://localhost:4000/api/provider/getprovider/${id}`);
        const data = await response.json();
        console.log(44, data)
        setName(data.name)
        setEmail(data.email)
        setPassword(data.password)
        setContact(data.contact)
        setRole(data.role)
        } catch (error) {
        console.error("Error fetching providers:", error);
        }
    };

  useEffect(() =>{
    const id = location.state.id
    setPid(id)
    getProvider(id)
  }, [])

  return (
    <>
      

      <div className="page-container" style={{marginTop:'100px'}}>
        <div className={`form-container ${showForm ? 'show' : ''}`}>
          <h2>Provider Registration</h2>

          <div className="form-group">
            <label>Name</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>

          <div className="form-group">
            <label>Contact</label>
            <input type="text"  value={contact} onChange={(e) => setContact(e.target.value)} />
          </div>

          <div className="form-group">
            <label>Role</label>
            <input type="text" value={role} onChange={(e) => setRole(e.target.value)} />
          </div>

          <button className="submit-btn" onClick={update}>
            Update
          </button>

         
        </div>
      </div>
    </>
  );
};

export default Edit;