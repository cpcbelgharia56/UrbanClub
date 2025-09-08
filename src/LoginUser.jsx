import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';


const LoginUser = () => {
     const [email, setEmail] = useState('');
      const [password, setPassword] = useState('');
      const [showForm, setShowForm] = useState(false);
      useEffect(() => {
        setTimeout(() => setShowForm(true), 100);
      }, []);
    
      const login = async () => {
        const credentials = { email: email, password: password };
        console.log(15, credentials)
        console.log("Login attempt:", credentials);
    
        try {
          const response = await fetch('http://localhost:4000/api/user/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(credentials)
          });
    
          const data = await response.json();
          console.log(26, data)
      if (data.message === 'success') {
        alert('Login Successful');
        localStorage.setItem('userid', data.user._id);
        localStorage.setItem('role', 'user'); // Assuming 'role' is part of the user object        
        window.location.href = "/Dashboard/Dashboard";
        
      } else {
        alert('Invalid Email or Password');
      }
    } catch (error) {
      alert('Something went wrong. Please try again.');
    }
  };
  return (
    <>
    <style>{`
            .page-container {
              font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
              background: linear-gradient(to bottom right, #4a90e2, #50c9c3);
              height: 100vh;
              display: flex;
              justify-content: center;
              align-items: center;
            }
            .form-container {
              background: white;
              padding: 25px;
              border-radius: 12px;
              box-shadow: 0 8px 25px rgba(0,0,0,0.2);
              width: 90%;
              max-width: 400px;
              opacity: 0;
              transform: translateY(50px);
              transition: all 0.6s ease;
            }
            .form-container.show {
              opacity: 1;
              transform: translateY(0);
            }
            .form-container h2 {
              text-align: center;
              margin-bottom: 20px;
              color: #333;
            }
            .form-group {
              margin-bottom: 15px;
            }
            .form-group label {
              font-weight: 600;
              display: block;
              margin-bottom: 5px;
            }
            .form-group input {
              width: 100%;
              padding: 10px;
              border: 1px solid #bbb;
              border-radius: 6px;
              outline: none;
              transition: border-color 0.3s, box-shadow 0.3s;
            }
            .form-group input:focus {
              border-color: #4a90e2;
              box-shadow: 0 0 6px rgba(74,144,226,0.4);
            }
            .submit-btn {
              width: 100%;
              padding: 12px;
              background: #4a90e2;
              border: none;
              color: white;
              font-weight: bold;
              border-radius: 6px;
              cursor: pointer;
              transition: background 0.3s, transform 0.2s;
            }
            .submit-btn:hover {
              background: #357abd;
              transform: scale(1.02);
            }
            .register-link {
              margin-top: 15px;
              display: block;
              text-align: center;
              font-size: 14px;
              color: #4a90e2;
              text-decoration: none;
              transition: color 0.3s;
            }
            .register-link:hover {
              color: #357abd;
            }
            @media (max-width: 480px) {
              .form-container {
                padding: 20px;
              }
            }
          `}</style>
    
        <div className="page-container">
            <div className={`form-container ${showForm ? 'show' : ''}`}>
              <h2>Login</h2>
    
              <div className="form-group">
                <label>Email</label>
                <input type="email" onChange={(e) => setEmail(e.target.value)} />
              </div>
    
              <div className="form-group">
                <label>Password</label>
                <input type="password" onChange={(e) => setPassword(e.target.value)} />
              </div>
    
              <button className="submit-btn" onClick={login}>
                Login
              </button>
    
              <Link to="/register/user" className="register-link">
                Don’t have an account? Register here
              </Link>
    
            </div>
          </div>
    
    </>
  )
}

export default LoginUser
