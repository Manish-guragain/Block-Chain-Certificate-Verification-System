import React from 'react'
import './CTA.css'

const CTA = () => {
  return (
    <section className="cta">
      <div className="cta-container">
        <div className="cta-content">
          <h2 className="cta-title">
            Ready to Secure Your Certificates with Blockchain?
          </h2>
          <p className="cta-description">
            Join thousands of institutions and organizations already using BlockCert 
            to verify credentials securely and efficiently.
          </p>
          <div className="cta-actions">
            <button className="btn-primary btn-large">Start Free Trial</button>
            <button className="btn-outline btn-large">Contact Sales</button>
          </div>
          <div className="cta-features">
            <div className="cta-feature">
              <span className="feature-icon">✓</span>
              <span>Free 30-day trial</span>
            </div>
            <div className="cta-feature">
              <span className="feature-icon">✓</span>
              <span>No setup fees</span>
            </div>
            <div className="cta-feature">
              <span className="feature-icon">✓</span>
              <span>24/7 support</span>
            </div>
          </div>
        </div>
        <div className="cta-visual">
          <div className="cta-card">
            <div className="card-header">
              <h3>Get Started Today</h3>
            </div>
            <div className="card-body">
              <div className="form-group">
                <label>Institution Name</label>
                <input type="text" placeholder="Enter your institution name" />
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <input type="email" placeholder="Enter your email" />
              </div>
              <div className="form-group">
                <label>Phone Number</label>
                <input type="tel" placeholder="Enter your phone number" />
              </div>
              <button className="btn-primary btn-full">Request Demo</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CTA
