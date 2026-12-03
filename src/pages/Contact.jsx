import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertTriangle } from 'lucide-react';

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) next.subject = 'Please enter a subject.';
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Message must be at least 10 characters.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSent(true);
  };

  return (
    <div>
      <section className="page-banner">
        <div className="container">
          <span className="badge badge-teal" style={{ marginBottom: '0.75rem' }}>
            Get In Touch
          </span>
          <h1>Contact Sahayak AI</h1>
          <p>
            Have questions about the platform, partnerships, or feedback? Send us a message using
            the frontend demo contact form below.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: '2.5rem' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: '1.75rem', alignItems: 'start' }} className="contact-grid">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
              <div className="card">
                <h3 style={{ fontSize: '1.15rem', marginBottom: '1rem' }}>Demo Contact Details</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem', fontSize: '0.92rem', color: 'var(--slate-700)' }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.7rem' }}>
                    <Mail size={18} color="#2563eb" style={{ marginTop: '0.15rem' }} />
                    <div>
                      <strong>Email (Demo)</strong>
                      <div style={{ color: 'var(--slate-600)' }}>support-demo@sahayak-example.org</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.7rem' }}>
                    <Phone size={18} color="#0d9488" style={{ marginTop: '0.15rem' }} />
                    <div>
                      <strong>Helpline Desk (Demo)</strong>
                      <div style={{ color: 'var(--slate-600)' }}>+91 0000-000-112 (Sample Number)</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.7rem' }}>
                    <MapPin size={18} color="#2563eb" style={{ marginTop: '0.15rem' }} />
                    <div>
                      <strong>Coordination Hub (Demo)</strong>
                      <div style={{ color: 'var(--slate-600)' }}>Civic Innovation Center, New Delhi (Sample)</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="alert-box alert-warning">
                <AlertTriangle size={18} style={{ flexShrink: 0 }} />
                <span style={{ fontSize: '0.85rem' }}>
                  This contact form validates inputs on the frontend and displays a demo confirmation without sending emails.
                </span>
              </div>
            </div>

            <div className="card">
              {sent ? (
                <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
                  <CheckCircle2 size={46} color="#0d9488" style={{ margin: '0 auto 0.85rem' }} />
                  <h2 style={{ marginBottom: '0.5rem' }}>Demo Message Received!</h2>
                  <p style={{ color: 'var(--slate-600)', marginBottom: '1.5rem' }}>
                    Thank you, <strong>{form.name}</strong>. This frontend demo has validated your
                    inquiry about &ldquo;{form.subject}&rdquo;. No real email was dispatched.
                  </p>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => {
                      setSent(false);
                      setForm({ name: '', email: '', subject: '', message: '' });
                    }}
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <h2 style={{ fontSize: '1.3rem', marginBottom: '1.25rem' }}>Send Us a Message</h2>
                  <div className="form-grid">
                    <div className="form-group">
                      <label className="form-label" htmlFor="contact-name">
                        Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        className={`form-control${errors.name ? ' is-invalid' : ''}`}
                        placeholder="Your full name"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                      />
                      {errors.name && <span className="form-error">{errors.name}</span>}
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="contact-email">
                        Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        className={`form-control${errors.email ? ' is-invalid' : ''}`}
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                      />
                      {errors.email && <span className="form-error">{errors.email}</span>}
                    </div>

                    <div className="form-group full-width">
                      <label className="form-label" htmlFor="contact-subject">
                        Subject *
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        className={`form-control${errors.subject ? ' is-invalid' : ''}`}
                        placeholder="How can we help?"
                        value={form.subject}
                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      />
                      {errors.subject && <span className="form-error">{errors.subject}</span>}
                    </div>

                    <div className="form-group full-width">
                      <label className="form-label" htmlFor="contact-message">
                        Message *
                      </label>
                      <textarea
                        id="contact-message"
                        rows={5}
                        className={`form-control${errors.message ? ' is-invalid' : ''}`}
                        placeholder="Write your message here..."
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                      />
                      {errors.message && <span className="form-error">{errors.message}</span>}
                    </div>
                  </div>

                  <div style={{ marginTop: '1.25rem', display: 'flex', justifyContent: 'flex-end' }}>
                    <button type="submit" className="btn btn-primary">
                      <Send size={16} />
                      Submit Message
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 820px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
