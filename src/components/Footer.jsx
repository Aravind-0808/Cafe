import React, { useState } from 'react';
import { Coffee, ArrowRight, Heart } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export default function Footer() {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    alert(`Thank you for subscribing! We have sent a gourmet welcome kit to: ${email}`);
    setEmail('');
  };

  return (
    <footer className="footer-section">
      <div className="container">
        
        <ScrollReveal animation="fade-up">
          <div className="footer-top">
            {/* Column 1: Brand Info */}
            <div className="footer-brand">
              <a href="#home" className="logo-link" style={{ fontSize: '1.8rem' }}>
                <Coffee className="logo-gold" size={32} />
                <span>Aroma <span className="logo-gold">& Co.</span></span>
              </a>
              <p className="footer-desc">
                Artisan roasts, ethically sourced single-origin coffee beans, and cozy, luxury roastery spaces designed to fuel your sensory inspiration.
              </p>
              <div className="footer-socials">
                <a href="#" className="social-circle-btn" aria-label="Instagram">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                </a>
                <a href="#" className="social-circle-btn" aria-label="Facebook">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
                </a>
                <a href="#" className="social-circle-btn" aria-label="Twitter">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
                </a>
              </div>
            </div>

            {/* Column 2: Operation Hours */}
            <div className="footer-col">
              <h3>Brewing Hours</h3>
              <ul className="footer-hours-list">
                <li>
                  <span className="hours-day">Monday - Friday</span>
                  <span className="hours-time">07:00 AM - 08:00 PM</span>
                </li>
                <li>
                  <span className="hours-day">Saturday</span>
                  <span className="hours-time">08:00 AM - 09:00 PM</span>
                </li>
                <li>
                  <span className="hours-day">Sunday</span>
                  <span className="hours-time">08:00 AM - 07:00 PM</span>
                </li>
              </ul>
            </div>

            {/* Column 3: Contact & Newsletter */}
            <div className="footer-col">
              <h3>Newsletter</h3>
              <div className="footer-newsletter">
                <p style={{ fontSize: '0.9rem', marginBottom: '8px' }}>
                  Join our coffee lovers club. Get exclusive access to limited-edition roasts, recipes, and discounts.
                </p>
                
                <form className="newsletter-form" onSubmit={handleSubscribe}>
                  <input 
                    type="email" 
                    className="newsletter-input" 
                    placeholder="Enter your email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required 
                  />
                  <button type="submit" className="newsletter-submit-btn" aria-label="Subscribe">
                    <ArrowRight size={18} />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Footer Bottom copyright and attribution */}
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Aroma & Co. Roastery. All rights reserved.</p>
          <div className="footer-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
          <p style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            Crafted with <Heart size={12} style={{ color: 'var(--accent)' }} /> for Coffee Enthusiasts.
          </p>
        </div>

      </div>
    </footer>
  );
}
