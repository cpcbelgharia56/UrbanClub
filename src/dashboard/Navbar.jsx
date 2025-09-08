import React from 'react'
import './Dashboard.css'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <>
    {/* Header */}
  <header className="header">
    <div className="nav-container">
      <div className="logo">
        <div className="logo-text">Urban Club</div>
      </div>
      <nav className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/services">Services</Link>
        <Link to="/about">About</Link>
        <Link to="/help">Help</Link>
         <Link to="/search">Search</Link>
        <Link to="/login/user" className="login-btn">USER</Link>
        <Link to="/login" className="login-btn">PROVIDER</Link>
      </nav>
    </div>
  </header>
    </>
  )
}

export default Navbar
