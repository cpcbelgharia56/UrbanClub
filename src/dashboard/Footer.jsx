import React from 'react'
import './Dashboard.css'
const Footer = () => {
  return (
    <>
    {/* Footer */}
  <footer className="footer">
    <div className="container">
      <div className="footer-content">
        <div className="footer-section">
          <h3>Company</h3>
          <ul>
            <li><a href="#">About us</a></li>
            <li><a href="#">Terms &amp; conditions</a></li>
            <li><a href="#">Privacy policy</a></li>
            <li><a href="#">Anti-discrimination policy</a></li>
          </ul>
        </div>
        <div className="footer-section">
          <h3>For customers</h3>
          <ul>
            <li><a href="#">UC reviews</a></li>
            <li><a href="#">Categories near you</a></li>
            <li><a href="#">Blog</a></li>
            <li><a href="#">Contact us</a></li>
          </ul>
        </div>
        <div className="footer-section">
          <h3>For partners</h3>
          <ul>
            <li><a href="#">Register as a professional</a></li>
            <li><a href="#">Jobs</a></li>
            <li><a href="#">Support</a></li>
          </ul>
        </div>
        <div className="footer-section">
          <h3>Social links</h3>
          <ul>
            <li><a href="#">Twitter</a></li>
            <li><a href="#">Facebook</a></li>
            <li><a href="#">Instagram</a></li>
            <li><a href="#">LinkedIn</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2025 Urban Company. All rights reserved.</p>
      </div>
    </div>
  </footer> 
    </>
  )
}

export default Footer
