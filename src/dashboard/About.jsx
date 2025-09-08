import React from 'react'
import './Dashboard.css'

const About = () => {
  return (
    <>
        
            {/* Why Section */}
        <section className="why-section">
            <div className="container">
            <h2 className="section-title">About Urban Club</h2>
            <div className="features-grid">
                <div className="feature-card fade-in">
                <div className="feature-icon">💰</div>
                <h3>Transparent pricing</h3>
                <p>See fixed prices before you book. No hidden charges.</p>
                </div>
                <div className="feature-card fade-in">
                <div className="feature-icon">⭐</div>
                <h3>Experts only</h3>
                <p>Our professionals are well trained and have on-job expertise.</p>
                </div>
                <div className="feature-card fade-in">
                <div className="feature-icon">🛠️</div>
                <h3>Fully equipped</h3>
                <p>We bring everything needed to get the job done well.</p>
                </div>
                <div className="feature-card fade-in">
                <div className="feature-icon">✅</div>
                <h3>100% Quality Assured</h3>
                <p>If you don't love our service, we will make it right.</p>
                </div>
            </div>
            </div>
        </section>
    </>
  )
}

export default About
