import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Clock, ArrowRight } from 'lucide-react';

export function getUrgencyClass(urgency) {
  switch ((urgency || '').toLowerCase()) {
    case 'emergency':
      return 'urgency-emergency';
    case 'high':
      return 'urgency-high';
    case 'low':
      return 'urgency-low';
    default:
      return 'urgency-medium';
  }
}

export default function RequestCard({ request }) {
  const code = request.requestId || request.id;
  const category = request.assistanceCategory || request.category;
  const urgency = request.urgencyLevel || request.urgency;
  const description = request.problemDescription || request.description;
  const locationText =
    typeof request.location === 'string'
      ? request.location
      : [request.location?.city, request.location?.state].filter(Boolean).join(', ');
  const updatedLabel = request.updatedAt
    ? new Date(request.updatedAt).toLocaleString([], {
        month: 'short',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
      })
    : '';

  return (
    <article className="card card-hover" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
        <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, color: 'var(--blue-800)', fontSize: '0.96rem' }}>
          {code}
        </span>
        <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
          <span className={`badge ${getUrgencyClass(urgency)}`}>{urgency}</span>
          <span className="badge badge-blue">{request.status}</span>
        </div>
      </div>

      <div>
        <h4 style={{ fontSize: '1.02rem', marginBottom: '0.3rem' }}>{category}</h4>
        <p style={{ fontSize: '0.88rem', color: 'var(--slate-600)' }}>{description}</p>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.6rem', paddingTop: '0.5rem', borderTop: '1px solid var(--slate-100)', fontSize: '0.82rem', color: 'var(--slate-500)' }}>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
            <MapPin size={14} /> {locationText || 'Not specified'}
          </span>
          {updatedLabel && (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
              <Clock size={14} /> {updatedLabel}
            </span>
          )}
        </div>

        <Link to={`/track?id=${encodeURIComponent(code)}`} className="btn btn-sm btn-secondary">
          Track Status
          <ArrowRight size={14} />
        </Link>
      </div>
    </article>
  );
}
