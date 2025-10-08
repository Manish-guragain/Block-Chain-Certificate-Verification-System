import React from 'react'
import './Testimonials.css'

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Dr. Sarah Johnson',
      role: 'Registrar, Tech University',
      content: 'BlockCert has revolutionized how we handle certificate verification. The blockchain technology ensures our certificates are tamper-proof and instantly verifiable worldwide.',
      avatar: '👩‍💼'
    },
    {
      name: 'Michael Chen',
      role: 'HR Director, Global Corp',
      content: 'We\'ve reduced our credential verification time by 90% using BlockCert. The instant verification feature has streamlined our hiring process significantly.',
      avatar: '👨‍💼'
    },
    {
      name: 'Emily Rodriguez',
      role: 'Recent Graduate',
      content: 'Having my degree verified on blockchain gives me confidence when applying for jobs. Employers can instantly verify my credentials without any delays.',
      avatar: '👩‍🎓'
    },
    {
      name: 'Prof. David Kim',
      role: 'Dean, Business School',
      content: 'The integration was seamless and our students love the digital certificates. BlockCert has enhanced our institution\'s credibility and global reach.',
      avatar: '👨‍🏫'
    },
    {
      name: 'Lisa Thompson',
      role: 'Recruitment Manager',
      content: 'BlockCert eliminates the risk of fake certificates in our hiring process. We can now verify any credential in seconds with complete confidence.',
      avatar: '👩‍💻'
    },
    {
      name: 'James Wilson',
      role: 'IT Director, State University',
      content: 'The security and transparency of blockchain technology make BlockCert the perfect solution for our certificate management needs.',
      avatar: '👨‍🔧'
    }
  ]

  return (
    <section id="testimonials" className="testimonials">
      <div className="testimonials-container">
        <div className="testimonials-header">
          <h2 className="testimonials-title">What Our Users Say</h2>
          <p className="testimonials-subtitle">
            Trusted by educational institutions, employers, and professionals worldwide
          </p>
        </div>
        
        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="testimonial-card">
              <div className="testimonial-content">
                <div className="quote-icon">"</div>
                <p className="testimonial-text">{testimonial.content}</p>
              </div>
              <div className="testimonial-author">
                <div className="author-avatar">{testimonial.avatar}</div>
                <div className="author-info">
                  <h4 className="author-name">{testimonial.name}</h4>
                  <p className="author-role">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="testimonials-stats">
          <div className="stat-item">
            <h3>500+</h3>
            <p>Institutions</p>
          </div>
          <div className="stat-item">
            <h3>50K+</h3>
            <p>Certificates Issued</p>
          </div>
          <div className="stat-item">
            <h3>99.9%</h3>
            <p>Verification Accuracy</p>
          </div>
          <div className="stat-item">
            <h3>24/7</h3>
            <p>Support Available</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
