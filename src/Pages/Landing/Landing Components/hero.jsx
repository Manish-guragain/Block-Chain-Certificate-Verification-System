import React from 'react'
import './Hero.css'

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            Secure Certificate Verification with
            <span className="gradient-text"> Blockchain Technology</span>
          </h1>
          <p className="hero-description">
            Verify academic certificates, professional credentials, and digital documents 
            with tamper-proof blockchain technology. Ensure authenticity and eliminate fraud.
          </p>
          <div className="hero-actions">
            <button className="btn-primary btn-large">Start Verifying</button>
            <button className="btn-outline btn-large">Watch Demo</button>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <h3>10K+</h3>
              <p>Certificates Verified</p>
            </div>
            <div className="stat">
              <h3>500+</h3>
              <p>Institutions</p>
            </div>
            <div className="stat">
              <h3>99.9%</h3>
              <p>Accuracy Rate</p>
            </div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="certificate-card">
            <div className="certificate-header">
              <h3>Certificate of Completion</h3>
              <div className="blockchain-badge">✓ Verified on Blockchain</div>
            </div>
            <div className="certificate-body">
              <p><strong>Name:</strong> Bibek Raut</p>
              <p><strong>Course:</strong> Secondary Education</p>
              <p><strong>Institution:</strong> Itahari Model Secondary School</p>
              <p><strong>Date:</strong> June 2024</p>
              <div className="certificate-hash">
                <small>Hash: 0x1a2b3c4d5e6f...</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
