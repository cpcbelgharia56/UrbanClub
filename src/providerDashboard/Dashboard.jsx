// Dashboard.jsx
import React from 'react';
import './Dashboard.css'
const Dashboard = ({ onLogout }) => {
  return (
    <>
    <div className="dashboard">
      <aside className="sidebar">
        <h2>Provider Dashboard</h2>
        <nav>
          <a href="/dashboard">Dashboard</a>
          <a href="/bookings">Bookings</a>
          <a href="/earnings">Earnings</a>
          <a href="/profile">Profile</a>
        </nav>
        <button className="logout-button" onClick={onLogout}>
          Logout
        </button>
      </aside>
      <main className="main-content">
        <header className="top-bar">
          <h1>Welcome Back!</h1>
        </header>
        <section className="widgets">
          <div className="card">Today's Earnings: ₹5,200</div>
          <div className="card">Upcoming Bookings: 3</div>
          <div className="card">Availability: Available</div>
          <div className="card">Feedback: 4.8⭐</div>
        </section>
        <section className="charts">
          <div className="card">Bookings Trend Chart</div>
          <div className="card">Earnings Growth Chart</div>
        </section>
      </main>
    </div>
    </>
  );
};

export default Dashboard;
