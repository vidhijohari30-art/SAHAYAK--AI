import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  MessageSquareHeart,
  Cpu,
  MapPinned,
  HandHelping,
  Languages,
  Activity,
  MapPin,
  ShieldCheck,
  Users,
  Sparkles,
  FileText
} from 'lucide-react';
import { ASSISTANCE_CATEGORIES } from '../data/services';
import ServiceCard from '../components/ServiceCard';

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Tell Us Your Problem',
    description:
      'Describe your situation naturally in your preferred language using our guided chat or request form.',
    icon: MessageSquareHeart
  },
  {
    step: '02',
    title: 'AI Understands Your Needs',
    description:
      'Smart triage identifies the right support category and detects urgency level (simulated in this demo).',
    icon: Cpu
  },
  {
    step: '03',
    title: 'Find the Right Support',
    description:
      'Discover relevant local support organizations filtered by assistance category and city.',
    icon: MapPinned
  },
  {
    step: '04',
    title: 'Get Assistance',
    description:
      'Submit a structured request, receive a tracking ID, or connect with a human coordinator.',
    icon: HandHelping
  }
];

const WHY_CHOOSE = [
  {
    title: 'Multilingual Assistance',
    description:
      'Communicate comfortably across English, Hindi, Tamil, Bengali, Marathi, and Telugu.',
    icon: Languages
  },
  {
    title: 'Smart Urgency Detection',
    description:
      'Automatic triage badges highlight Emergency, High, Medium, and Low priority situations.',
    icon: Activity
  },
  {
    title: 'Location-Based Support',
    description:
      'Filter support organizations by city and inspect interactive demo map pins quickly.',
    icon: MapPin
  },
  {
    title: 'Verified Organizations',
    description:
      'Built to showcase verified partner workflows (all listings in this build are clearly marked demo data).',
    icon: ShieldCheck
  },
  {
    title: 'Human Support Option',
    description:
      'Never feel stuck with automation—switch to a human support handoff workflow anytime.',
    icon: Users
  }
];

function HeroIllustration() {
  return (
    <div className="hero-visual-card" aria-label="Illustration of Sahayak AI social support network">
      <svg
        viewBox="0 0 520 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: '100%', height: 'auto', display: 'block' }}
      >
        <defs>
          <linearGradient id="bgGrad" x1="0" y1="0" x2="520" y2="400" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#EFF6FF" />
            <stop offset="100%" stopColor="#F0FDFA" />
          </linearGradient>
          <linearGradient id="accentGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#0D9488" />
          </linearGradient>
        </defs>

        <rect width="520" height="400" rx="24" fill="url(#bgGrad)" />
        <circle cx="260" cy="205" r="140" fill="#DBEAFE" opacity="0.55" />
        <circle cx="260" cy="205" r="100" fill="#CCFBF1" opacity="0.7" />

        {/* Connecting Network Lines */}
        <path d="M125 140 L260 195 L395 130" stroke="#93C5FD" strokeWidth="3" strokeDasharray="6 6" />
        <path d="M145 280 L260 195 L385 275" stroke="#5EEAD4" strokeWidth="3" strokeDasharray="6 6" />

        {/* Central Support Emblem */}
        <rect x="200" y="138" width="120" height="114" rx="24" fill="white" stroke="#BFDBFE" strokeWidth="2" />
        <circle cx="260" cy="182" r="24" fill="url(#accentGrad)" />
        <path
          d="M260 193 C260 193 247 185 247 177 C247 173 250 170 254 170 C256.5 170 258.8 171.5 260 173.5 C261.2 171.5 263.5 170 266 170 C270 170 273 173 273 177 C273 185 260 193 260 193 Z"
          fill="white"
        />
        <rect x="225" y="218" width="70" height="10" rx="5" fill="#1E3A8A" opacity="0.85" />
        <rect x="236" y="234" width="48" height="7" rx="3.5" fill="#0D9488" opacity="0.75" />

        {/* People & Helping Hands */}
        <g>
          <circle cx="115" cy="128" r="22" fill="#2563EB" />
          <circle cx="115" cy="121" r="7" fill="white" />
          <path d="M102 140 C102 132 128 132 128 140" fill="white" />
          <rect x="65" y="158" width="110" height="34" rx="12" fill="white" stroke="#BFDBFE" />
          <text x="80" y="179" fill="#1E3A8A" fontSize="11" fontWeight="700" fontFamily="Inter, sans-serif">
            Medical Care
          </text>
        </g>

        <g>
          <circle cx="402" cy="122" r="22" fill="#0D9488" />
          <circle cx="402" cy="115" r="7" fill="white" />
          <path d="M389 134 C389 126 415 126 415 134" fill="white" />
          <rect x="345" y="152" width="122" height="34" rx="12" fill="white" stroke="#99F6E4" />
          <text x="360" y="173" fill="#0F766E" fontSize="11" fontWeight="700" fontFamily="Inter, sans-serif">
            6+ Languages
          </text>
        </g>

        <g>
          <rect x="66" y="266" width="145" height="50" rx="14" fill="white" stroke="#BFDBFE" />
          <circle cx="92" cy="291" r="13" fill="#EFF6FF" />
          <text x="87" y="295" fill="#2563EB" fontSize="12" fontWeight="800" fontFamily="Inter, sans-serif">
            AI
          </text>
          <text x="114" y="287" fill="#0F172A" fontSize="11" fontWeight="700" fontFamily="Inter, sans-serif">
            Urgency Triage
          </text>
          <text x="114" y="303" fill="#0D9488" fontSize="10" fontWeight="600" fontFamily="Inter, sans-serif">
            Instant Demo Guide
          </text>
        </g>

        <g>
          <rect x="316" y="266" width="148" height="50" rx="14" fill="white" stroke="#99F6E4" />
          <circle cx="342" cy="291" r="13" fill="#F0FDFA" />
          <path d="M336 291 L340 295 L349 286" stroke="#0D9488" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <text x="362" y="287" fill="#0F172A" fontSize="11" fontWeight="700" fontFamily="Inter, sans-serif">
            Track Support
          </text>
          <text x="362" y="303" fill="#2563EB" fontSize="10" fontWeight="600" fontFamily="Inter, sans-serif">
            Live Status Steps
          </text>
        </g>

        {/* Top Language Bubble */}
        <rect x="194" y="42" width="132" height="34" rx="17" fill="#1E3A8A" />
        <text x="214" y="63" fill="white" fontSize="11.5" fontWeight="700" fontFamily="Inter, sans-serif">
          नमस्ते • Hello • வணக்கம்
        </text>
      </svg>
    </div>
  );
}

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container hero-grid">
          <div>
            <span className="badge badge-teal">
              <Sparkles size={14} />
              Multilingual Social Assistance Platform (Frontend Demo)
            </span>

            <h1 className="hero-title">
              Everyone Deserves Help. <span>Everyone Deserves Support.</span>
            </h1>

            <p className="hero-desc">
              Sahayak AI connects people with the right support services through intelligent
              assistance, multilingual communication, and trusted organizations.
            </p>

            <div className="hero-cta">
              <Link to="/assistance" className="btn btn-lg btn-primary">
                Get Help Now
                <ArrowRight size={18} />
              </Link>
              <a href="#assistance-categories" className="btn btn-lg btn-secondary">
                Explore Services
              </a>
              <Link to="/request" className="btn btn-lg btn-outline">
                <FileText size={18} />
                Submit Request
              </Link>
            </div>

            <div className="hero-trust-row">
              <span className="hero-trust-item">
                <Languages size={17} color="#0d9488" /> 6 Language Modes
              </span>
              <span className="hero-trust-item">
                <ShieldCheck size={17} color="#2563eb" /> 10 Support Categories
              </span>
              <span className="hero-trust-item">
                <Users size={17} color="#0d9488" /> Human Handoff Option
              </span>
            </div>
          </div>

          <HeroIllustration />
        </div>
      </section>

      {/* A. How It Works */}
      <section className="section section-white">
        <div className="container">
          <div className="section-header">
            <span className="section-kicker">Simple 4-Step Flow</span>
            <h2 className="section-title">How Sahayak AI Works</h2>
            <p className="section-subtitle">
              Designed so anyone—even during stressful moments—can find relevant support in minutes.
            </p>
          </div>

          <div className="grid-4">
            {HOW_IT_WORKS.map((item) => {
              const IconComp = item.icon;
              return (
                <div key={item.step} className="card card-hover" style={{ position: 'relative' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <div className="service-icon-box" aria-hidden="true">
                      <IconComp size={24} />
                    </div>
                    <span style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--blue-100)' }}>
                      {item.step}
                    </span>
                  </div>
                  <h3 style={{ fontSize: '1.08rem', marginBottom: '0.45rem' }}>{item.title}</h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--slate-600)' }}>{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* B. Assistance Categories */}
      <section id="assistance-categories" className="section section-soft">
        <div className="container">
          <div className="section-header">
            <span className="section-kicker">Support Pillars</span>
            <h2 className="section-title">Assistance Categories</h2>
            <p className="section-subtitle">
              Explore specialized support areas—from urgent medical care and shelter to education and elderly care.
            </p>
          </div>

          <div className="grid-services">
            {ASSISTANCE_CATEGORIES.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* C. Why Choose Sahayak AI? */}
      <section className="section section-white">
        <div className="container">
          <div className="section-header">
            <span className="section-kicker">Built With Empathy</span>
            <h2 className="section-title">Why Choose Sahayak AI?</h2>
            <p className="section-subtitle">
              Thoughtful accessibility, clear urgency triage, and human-first care coordination.
            </p>
          </div>

          <div className="grid-3">
            {WHY_CHOOSE.map((feature) => {
              const IconComp = feature.icon;
              return (
                <div key={feature.title} className="card card-hover" style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <div className="service-icon-box" style={{ flexShrink: 0 }} aria-hidden="true">
                    <IconComp size={22} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.06rem', marginBottom: '0.35rem' }}>{feature.title}</h3>
                    <p style={{ fontSize: '0.9rem', color: 'var(--slate-600)' }}>{feature.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* D. Call-to-Action Section */}
      <section className="section" style={{ paddingTop: '1rem', paddingBottom: '4.5rem' }}>
        <div className="container">
          <div
            style={{
              background: 'linear-gradient(135deg, var(--blue-900) 0%, var(--blue-700) 55%, var(--teal-600) 100%)',
              color: '#fff',
              borderRadius: '24px',
              padding: '3.25rem 2rem',
              textAlign: 'center',
              boxShadow: 'var(--shadow-lg)'
            }}
          >
            <h2 style={{ color: '#fff', fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', marginBottom: '0.85rem' }}>
              Need Help? We Are Here For You.
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.88)', maxWidth: '600px', margin: '0 auto 1.85rem', fontSize: '1.02rem' }}>
              Start an interactive demo chat in your language, browse fictional sample support
              organizations, or submit a demo assistance request right away.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
              <Link to="/assistance" className="btn btn-lg" style={{ background: '#fff', color: 'var(--blue-900)' }}>
                Get Started
                <ArrowRight size={18} />
              </Link>
              <Link
                to="/track"
                className="btn btn-lg"
                style={{ background: 'rgba(255,255,255,0.14)', color: '#fff', border: '1px solid rgba(255,255,255,0.35)' }}
              >
                Track Existing Request
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
