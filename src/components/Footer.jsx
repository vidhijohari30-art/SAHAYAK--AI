import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  HandHeart,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  Mail,
  Phone,
  X,
  Shield
} from 'lucide-react';

export default function Footer() {
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);

  return (
    <>
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', marginBottom: '0.9rem' }}>
                <div className="brand-mark" aria-hidden="true">
                  <HandHeart size={20} />
                </div>
                <div>
                  <div style={{ fontWeight: 800, fontSize: '1.1rem', color: '#fff' }}>
                    SAHAYAK AI
                  </div>
                  <div style={{ fontSize: '0.75rem', color: '#5eead4' }}>
                    The Right Help, At The Right Time.
                  </div>
                </div>
              </div>
              <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.78)', maxWidth: '330px' }}>
                A multilingual social assistance platform connecting people with the right
                support services, Google Gemini AI triage, and community organizations.
              </p>
              <div className="social-row">
                <a href="#facebook" onClick={(e) => e.preventDefault()} className="social-icon-btn" aria-label="Facebook">
                  <Facebook size={18} />
                </a>
                <a href="#twitter" onClick={(e) => e.preventDefault()} className="social-icon-btn" aria-label="Twitter">
                  <Twitter size={18} />
                </a>
                <a href="#linkedin" onClick={(e) => e.preventDefault()} className="social-icon-btn" aria-label="LinkedIn">
                  <Linkedin size={18} />
                </a>
                <a href="#instagram" onClick={(e) => e.preventDefault()} className="social-icon-btn" aria-label="Instagram">
                  <Instagram size={18} />
                </a>
              </div>
            </div>

            <div>
              <h4>About</h4>
              <ul className="footer-links">
                <li><Link to="/about">About Sahayak AI</Link></li>
                <li><Link to="/dashboard">User Dashboard</Link></li>
                <li><Link to="/track">Track Your Request</Link></li>
                <li>
                  <button
                    type="button"
                    onClick={() => setShowPrivacyModal(true)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: 'inherit',
                      cursor: 'pointer',
                      padding: 0,
                      fontSize: 'inherit'
                    }}
                  >
                    Privacy Policy
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4>Services</h4>
              <ul className="footer-links">
                <li><Link to="/assistance">AI Assistance Chatbot</Link></li>
                <li><Link to="/request">Request Assistance</Link></li>
                <li><Link to="/directory">Support Directory</Link></li>
                <li><Link to="/directory?category=Medical+Assistance">Medical &amp; Crisis Aid</Link></li>
              </ul>
            </div>

            <div>
              <h4>Contact</h4>
              <ul className="footer-links">
                <li><Link to="/contact">Contact Us</Link></li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                  <Mail size={15} /> support@sahayak-ai.example
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                  <Phone size={15} /> Emergency (India): 112
                </li>
                <li><Link to="/login">Login</Link> / <Link to="/signup">Sign Up</Link></li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} Sahayak AI — The Right Help, At The Right Time.</span>
            <span>Powered by Node.js, Express, MongoDB &amp; Google Gemini API.</span>
          </div>
        </div>
      </footer>

      {showPrivacyModal && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Privacy Policy">
          <div className="modal-panel">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Shield size={20} color="#0d9488" />
                <h3>Privacy &amp; Safety Policy</h3>
              </div>
              <button
                type="button"
                className="btn btn-sm btn-outline"
                onClick={() => setShowPrivacyModal(false)}
                aria-label="Close privacy policy"
              >
                <X size={16} />
              </button>
            </div>
            <p style={{ color: 'var(--slate-600)', marginBottom: '0.85rem', fontSize: '0.94rem' }}>
              Sahayak AI protects sensitive user data using bcrypt password hashing, JWT session
              tokens, and tracking-token privacy controls so public request ID lookups do not expose
              private contact information.
            </p>
            <p style={{ color: 'var(--slate-600)', marginBottom: '1.25rem', fontSize: '0.94rem' }}>
              Device location is accessed only when you explicitly grant browser geolocation
              permission. You can always type your city or state manually instead.
            </p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => setShowPrivacyModal(false)}
            >
              Got It
            </button>
          </div>
        </div>
      )}
    </>
  );
}
