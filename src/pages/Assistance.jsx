import React from 'react';
import { Link } from 'react-router-dom';
import { FileText, Search, ShieldAlert, Sparkles } from 'lucide-react';
import Chatbot from '../components/Chatbot';

export default function Assistance() {
  return (
    <div>
      <section className="page-banner">
        <div className="container">
          <span className="badge badge-teal" style={{ marginBottom: '0.75rem' }}>
            Powered by Google Gemini API + Safety Triage
          </span>
          <h1>AI Assistance &amp; Triage Guide</h1>
          <p>
            Describe what you need in English, Hindi, Punjabi, or another supported language.
            Sahayak AI classifies urgency, suggests next steps, and recommends matching organizations.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: '2.5rem' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 2.2fr) minmax(260px, 1fr)', gap: '1.5rem', alignItems: 'start' }} className="assistance-layout">
            <Chatbot />

            <aside style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div className="card">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                  <Sparkles size={19} color="#2563eb" />
                  <h3 style={{ fontSize: '1.05rem' }}>Urgency Levels Explained</h3>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.86rem', color: 'var(--slate-600)' }}>
                  <div>
                    <span className="badge urgency-emergency" style={{ marginBottom: '0.25rem' }}>Emergency</span>
                    <p>Immediate threat to life, health, safety, shelter, or disaster response.</p>
                  </div>
                  <div>
                    <span className="badge urgency-high" style={{ marginBottom: '0.25rem' }}>High</span>
                    <p>Urgent needs such as high fever, sudden food shortage, or eviction risk.</p>
                  </div>
                  <div>
                    <span className="badge urgency-medium" style={{ marginBottom: '0.25rem' }}>Medium</span>
                    <p>Time-sensitive financial, elder care, or community aid referrals.</p>
                  </div>
                  <div>
                    <span className="badge urgency-low" style={{ marginBottom: '0.25rem' }}>Low</span>
                    <p>Informational inquiries, scholarships, or general documentation help.</p>
                  </div>
                </div>
              </div>

              <div className="card" style={{ background: 'linear-gradient(180deg, var(--blue-50), #fff)' }}>
                <h3 style={{ fontSize: '1.05rem', marginBottom: '0.5rem' }}>Need to Log a Formal Request?</h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--slate-600)', marginBottom: '1rem' }}>
                  Submit an assistance request stored securely in MongoDB and receive a trackable Request ID.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  <Link to="/request" className="btn btn-primary">
                    <FileText size={16} />
                    Open Request Form
                  </Link>
                  <Link to="/directory" className="btn btn-secondary">
                    <Search size={16} />
                    Browse Support Directory
                  </Link>
                </div>
              </div>

              <div className="alert-box alert-warning">
                <ShieldAlert size={20} style={{ flexShrink: 0 }} />
                <span style={{ fontSize: '0.83rem' }}>
                  <strong>Emergency Disclaimer:</strong> Sahayak AI does not automatically dial or
                  dispatch emergency services. In India, call <strong>112</strong> directly for
                  immediate danger.
                </span>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 960px) {
          .assistance-layout {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
