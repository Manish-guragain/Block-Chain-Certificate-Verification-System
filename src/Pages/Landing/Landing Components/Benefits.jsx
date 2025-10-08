import React from 'react'
import './Benefits.css'

const Benefits = () => {
  const benefits = [
    {
      title: 'For Educational Institutions',
      items: [
        'Reduce administrative overhead',
        'Eliminate certificate fraud',
        'Enhance institutional reputation',
        'Streamline verification processes',
        'Global recognition and trust'
      ],
      icon: '🏛️'
    },
    {
      title: 'For Employers',
      items: [
        'Instant credential verification',
        'Reduce hiring risks',
        'Save time and resources',
        'Ensure candidate authenticity',
        'Compliance with regulations'
      ],
      icon: '💼'
    },
    {
      title: 'For Students & Professionals',
      items: [
        'Portable digital credentials',
        'Protection against fraud',
        'Easy sharing and verification',
        'Lifetime access to certificates',
        'Global recognition'
      ],
      icon: '🎓'
    }
  ]

  return (
    <section id="benefits" className="benefits">
      <div className="benefits-container">
        <div className="benefits-header">
          <h2 className="benefits-title">Benefits for Everyone</h2>
          <p className="benefits-subtitle">
            Our blockchain certificate verification system creates value for all stakeholders 
            in the education and professional ecosystem.
          </p>
        </div>
        
        <div className="benefits-grid">
          {benefits.map((benefit, index) => (
            <div key={index} className="benefit-card">
              <div className="benefit-icon">{benefit.icon}</div>
              <h3 className="benefit-title">{benefit.title}</h3>
              <ul className="benefit-list">
                {benefit.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="benefit-item">
                    <span className="checkmark">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        <div className="benefits-cta">
          <h3>Ready to Transform Certificate Verification?</h3>
          <p>Join thousands of institutions and organizations already using BlockCert</p>
          <div className="cta-buttons">
            <button className="btn-primary btn-large">Get Started Today</button>
            <button className="btn-outline btn-large">Schedule Demo</button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Benefits
