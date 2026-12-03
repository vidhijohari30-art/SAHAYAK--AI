import React from 'react';
import { Link } from 'react-router-dom';
import {
  Target,
  Eye,
  HeartHandshake,
  Languages,
  Activity,
  MapPin,
  Cpu,
  Database,
  ShieldCheck,
  ArrowRight
} from 'lucide-react';

const INNOVATIVE_FEATURES = [
  {
    title: 'Multilingual Triage Interface',
    description:
      'Breaks language barriers across regional languages so citizens can ask for help in the language they speak at home.',
    icon: Languages
  },
  {
    title: 'Urgency-Aware Routing',
    description:
      'Distinguishes life-critical Emergency needs from High, Medium, and Low priority support inquiries.',
    icon: Activity
  },
  {
    title: 'Unified Support Directory',
    description:
      'Centralizes healthcare, food, women safety, child protection, housing, and disaster relief resources in one searchable hub.',
    icon: MapPin
  },
  {
    title: 'Transparent Request Tracking',
    description:
      'Gives applicants clear visibility from initial submission to review, assignment, progress, and resolution.',
    icon: ShieldCheck
  }
];

const TECH_STACK = [
  {
    layer: 'Current Frontend Prototype',
    items: 'React.js, React Router, HTML5, CSS3, Lucide Icons, Local Demo State',
    icon: Cpu
  },
  {
    layer: 'Planned AI Engine',
    items: 'Gemini API integration for multilingual intent & urgency classification',
    icon: HeartHandshake
  },
  {
    layer: 'Planned Backend & Database',
    items: 'Node.js, Express, MongoDB, and secure authentication server',
    icon: Database
  }
];

export default function About() {
  return (
    <div>
      <section className="page-banner">
        <div className="container">
          <span className="badge badge-teal" style={{ marginBottom: '0.75rem' }}>
            About Sahayak AI
          </span>
          <h1>Technology Built for Human Dignity</h1>
          <p>
            Sahayak AI (“Helper”) is designed to ensure that no person is left behind due to
            language barriers, scattered helplines, or complex assistance processes.
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="section section-white">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center', gap: '2.5rem' }}>
            <div>
              <span className="section-kicker">Project Introduction</span>
              <h2 className="section-title" style={{ marginBottom: '1rem' }}>
                Bridging Communities &amp; Essential Support Services
              </h2>
              <p style={{ color: 'var(--slate-600)', marginBottom: '1rem' }}>
                During medical emergencies, food shortages, housing crises, or safety threats,
                finding the right organization quickly is often harder than it should be. Information
                is fragmented across portals and rarely accessible in local languages.
              </p>
              <p style={{ color: 'var(--slate-600)' }}>
                Sahayak AI unifies AI-assisted problem understanding, a searchable support directory,
                structured assistance requests, and transparent request tracking into one calm,
                accessible web interface.
              </p>
            </div>

            <div className="grid-2" style={{ gap: '1.15rem' }}>
              <div className="card" style={{ background: 'var(--blue-50)', borderColor: 'var(--blue-100)' }}>
                <Target size={26} color="#1d4ed8" style={{ marginBottom: '0.75rem' }} />
                <h3 style={{ fontSize: '1.1rem', marginBottom: '0.4rem' }}>Our Mission</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--slate-700)' }}>
                  Deliver the right help at the right time by removing language, navigation, and
                  discovery barriers to social support.
                </p>
              </div>
              <div className="card" style={{ background: 'var(--teal-50)', borderColor: 'var(--teal-100)' }}>
                <Eye size={26} color="#0f766e" style={{ marginBottom: '0.75rem' }} />
                <h3 style={{ fontSize: '1.1rem', marginBottom: '0.4rem' }}>Our Vision</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--slate-700)' }}>
                  A connected safety net where every citizen can reach verified medical, food,
                  safety, and welfare help within minutes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How Sahayak AI Helps Society */}
      <section className="section section-soft">
        <div className="container">
          <div className="section-header">
            <span className="section-kicker">Social Impact</span>
            <h2 className="section-title">How Sahayak AI Helps Society</h2>
            <p className="section-subtitle">
              Empowering individuals, families, volunteers, and community organizations with clarity
              and speed.
            </p>
          </div>

          <div className="grid-2">
            {INNOVATIVE_FEATURES.map((feat) => {
              const IconComp = feat.icon;
              return (
                <div key={feat.title} className="card card-hover" style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <div className="service-icon-box" style={{ flexShrink: 0 }}>
                    <IconComp size={22} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.08rem', marginBottom: '0.35rem' }}>{feat.title}</h3>
                    <p style={{ fontSize: '0.92rem', color: 'var(--slate-600)' }}>{feat.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Technology Overview */}
      <section className="section section-white">
        <div className="container">
          <div className="section-header">
            <span className="section-kicker">Architecture Roadmap</span>
            <h2 className="section-title">Technology Overview</h2>
            <p className="section-subtitle">
              This stage delivers the complete frontend experience, structured cleanly for seamless
              full-stack integration next.
            </p>
          </div>

          <div className="grid-3">
            {TECH_STACK.map((item) => {
              const IconComp = item.icon;
              return (
                <div key={item.layer} className="card card-hover">
                  <div className="service-icon-box" style={{ marginBottom: '1rem' }}>
                    <IconComp size={22} />
                  </div>
                  <h3 style={{ fontSize: '1.08rem', marginBottom: '0.45rem' }}>{item.layer}</h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--slate-600)' }}>{item.items}</p>
                </div>
              );
            })}
          </div>

          <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
            <Link to="/assistance" className="btn btn-lg btn-primary">
              Try the Interactive Demo
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
