import React from 'react'
import './HowItWorks.css'

const HowItWorks = () => {
  const steps = [
    {
      number: '01',
      title: 'Certificate Issuance',
      description: 'Educational institutions issue certificates and upload them to our blockchain network with unique cryptographic hashes.',
      icon: '📜'
    },
    {
      number: '02',
      title: 'Blockchain Storage',
      description: 'Certificates are permanently stored on the blockchain with immutable records ensuring tamper-proof security.',
      icon: '⛓️'
    },
    {
      number: '03',
      title: 'Verification Process',
      description: 'Anyone can verify a certificate by entering the certificate ID or scanning a QR code for instant verification.',
      icon: '🔍'
    },
    {
      number: '04',
      title: 'Result Display',
      description: 'Get instant verification results showing certificate authenticity, issuer details, and blockchain confirmation.',
      icon: '✅'
    }
  ]

  return (
    <section id="how-it-works" className="how-it-works">
      <div className="how-it-works-container">
        <div className="how-it-works-header">
          <h2 className="how-it-works-title">How It Works</h2>
          <p className="how-it-works-subtitle">
            Our simple 4-step process makes certificate verification secure, fast, and reliable.
          </p>
        </div>
        
        <div className="steps-container">
          {steps.map((step, index) => (
            <div key={index} className="step-card">
              <div className="step-number">{step.number}</div>
              <div className="step-icon">{step.icon}</div>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-description">{step.description}</p>
            </div>
          ))}
        </div>
        
        <div className="verification-demo">
          <h3>Try Our Verification System</h3>
          <div className="demo-input">
            <input 
              type="text" 
              placeholder="Enter Certificate ID or Scan QR Code"
              className="verification-input"
            />
            <button className="btn-primary">Verify Now</button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HowItWorks
