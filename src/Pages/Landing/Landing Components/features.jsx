import React from 'react'
import './Features.css'

const Features = () => {
  const features = [
    {
      icon: '🔒',
      title: 'Tamper-Proof Security',
      description: 'Certificates are stored on blockchain with cryptographic hashing, making them impossible to forge or alter.'
    },
    {
      icon: '⚡',
      title: 'Instant Verification',
      description: 'Verify any certificate in seconds with our lightning-fast blockchain verification system.'
    },
    {
      icon: '🌐',
      title: 'Global Access',
      description: 'Access and verify certificates from anywhere in the world with our decentralized network.'
    },
    {
      icon: '📱',
      title: 'Mobile Friendly',
      description: 'Verify certificates on any device with our responsive web application and mobile app.'
    },
    {
      icon: '🏛️',
      title: 'Institution Integration',
      description: 'Easy integration with educational institutions and organizations for seamless certificate issuance.'
    },
    {
      icon: '📊',
      title: 'Analytics Dashboard',
      description: 'Track verification statistics and get insights into certificate usage and authenticity.'
    }
  ]

  return (
    <section id="features" className="features">
      <div className="features-container">
        <div className="features-header">
          <h2 className="features-title">Why Choose BlockCert?</h2>
          <p className="features-subtitle">
            Our blockchain-based certificate verification system provides unmatched security, 
            transparency, and reliability for all your credential verification needs.
          </p>
        </div>
        
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features
