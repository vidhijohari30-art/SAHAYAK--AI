import React from 'react';
import { MapPin, Phone, Info, Map, AlertCircle, CheckCircle2 } from 'lucide-react';

function getInitials(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');
}

function getVerificationBadge(status) {
  if (status === 'Verified') {
    return {
      className: 'badge badge-teal',
      label: 'Verified by Admin',
      icon: CheckCircle2
    };
  }
  if (status === 'Demo' || (status || '').toLowerCase().includes('demo')) {
    return {
      className: 'badge badge-demo',
      label: 'Demo Sample Listing (Unverified)',
      icon: AlertCircle
    };
  }
  return {
    className: 'badge badge-blue',
    label: status || 'Pending Verification',
    icon: AlertCircle
  };
}

export default function OrganizationCard({ organization, onViewDetails, onViewMap }) {
  const categories = organization.assistanceCategories || (organization.category ? [organization.category] : []);
  const locationLabel = organization.city
    ? `${organization.city}${organization.state ? `, ${organization.state}` : ''}`
    : organization.location || '';
  const description = organization.description || organization.shortDescription || '';
  const initials = organization.initials || getInitials(organization.name);
  const badgeColor = organization.badgeColor || (organization.verificationStatus === 'Verified' ? '#0D9488' : '#2563EB');
  const verBadge = getVerificationBadge(organization.verificationStatus);
  const BadgeIcon = verBadge.icon;

  return (
    <article className="card card-hover" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1rem', height: '100%' }}>
      <div>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '0.85rem', marginBottom: '0.9rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            <div
              style={{
                width: '50px',
                height: '50px',
                borderRadius: '14px',
                background: badgeColor,
                color: '#fff',
                display: 'grid',
                placeItems: 'center',
                fontWeight: 800,
                fontSize: '1.05rem',
                flexShrink: 0
              }}
              aria-hidden="true"
            >
              {initials}
            </div>
            <div>
              <h3 style={{ fontSize: '1.05rem', marginBottom: '0.3rem' }}>{organization.name}</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                {categories.map((cat) => (
                  <span key={cat} className="badge badge-blue">
                    {cat}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div style={{ marginBottom: '0.85rem', display: 'flex', flexWrap: 'wrap', gap: '0.4rem', alignItems: 'center' }}>
          <span className={verBadge.className}>
            <BadgeIcon size={13} />
            {verBadge.label}
          </span>
          {typeof organization.distanceKm === 'number' && (
            <span className="badge badge-teal">{organization.distanceKm} km away</span>
          )}
        </div>

        <p style={{ fontSize: '0.9rem', color: 'var(--slate-600)', marginBottom: '1rem' }}>
          {description}
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.86rem', color: 'var(--slate-700)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <MapPin size={15} color="#0d9488" />
            <span>{locationLabel}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <Phone size={15} color="#2563eb" />
            <span>{organization.contactNumber}</span>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.6rem', paddingTop: '0.65rem', borderTop: '1px solid var(--slate-100)' }}>
        <button
          type="button"
          className="btn btn-sm btn-secondary"
          onClick={() => onViewDetails(organization)}
        >
          <Info size={15} />
          View Details
        </button>
        <button
          type="button"
          className="btn btn-sm btn-teal"
          onClick={() => onViewMap(organization)}
        >
          <Map size={15} />
          View on Map
        </button>
      </div>
    </article>
  );
}
