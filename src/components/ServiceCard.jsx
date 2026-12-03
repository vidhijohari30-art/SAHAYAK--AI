import React from 'react';
import { Link } from 'react-router-dom';
import {
  HeartPulse,
  Utensils,
  GraduationCap,
  Wallet,
  ShieldCheck,
  Baby,
  Brain,
  HeartHandshake,
  Home,
  CloudLightning,
  ArrowRight
} from 'lucide-react';

const ICON_MAP = {
  HeartPulse,
  Utensils,
  GraduationCap,
  Wallet,
  ShieldCheck,
  Baby,
  BrainHeart: Brain,
  HeartHandshake,
  Home,
  CloudLightning
};

export default function ServiceCard({ service }) {
  const IconComponent = ICON_MAP[service.icon] || HeartHandshake;

  return (
    <article className="card card-hover service-card">
      <div>
        <div className="service-icon-box" aria-hidden="true">
          <IconComponent size={26} />
        </div>
        <h3 style={{ marginTop: '1rem' }}>{service.title}</h3>
        <p>{service.shortDescription}</p>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '0.5rem' }}>
        <span className="badge badge-teal" style={{ fontSize: '0.72rem' }}>
          {service.typicalUrgency}
        </span>
        <Link
          to={`/directory?category=${encodeURIComponent(service.title)}`}
          className="btn btn-sm btn-secondary"
        >
          Explore
          <ArrowRight size={15} />
        </Link>
      </div>
    </article>
  );
}
