import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  Search,
  Check,
  Clock,
  MapPin,
  Building2,
  AlertCircle,
  FilePlus2,
  Lock,
  History
} from 'lucide-react';
import { REQUEST_STATUS_STEPS } from '../data/demoRequests';
import { requestApi, getSavedTrackingToken } from '../services/api';
import { getUrgencyClass } from '../components/RequestCard';

export default function TrackRequest() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialId = searchParams.get('id') || '';

  const [queryId, setQueryId] = useState(initialId);
  const [tokenInput, setTokenInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [requestData, setRequestData] = useState(null);
  const [historyList, setHistoryList] = useState([]);

  const fetchTracking = useCallback(async (idToFetch, customToken = '') => {
    const cleaned = String(idToFetch || '').trim().toUpperCase();
    if (!cleaned) return;

    setLoading(true);
    setErrorMsg('');
    try {
      const savedToken = customToken.trim() || getSavedTrackingToken(cleaned);
      const [reqRes, histRes] = await Promise.all([
        requestApi.getById(cleaned, savedToken),
        requestApi.getHistory(cleaned)
      ]);
      setRequestData(reqRes.request);
      setHistoryList(histRes.history || []);
    } catch (err) {
      setRequestData(null);
      setHistoryList([]);
      setErrorMsg(err.message || `Could not find request ${cleaned}.`);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const paramId = searchParams.get('id');
    if (paramId) {
      setQueryId(paramId);
      fetchTracking(paramId);
    }
  }, [searchParams, fetchTracking]);

  const handleTrackSubmit = (e) => {
    e.preventDefault();
    const cleaned = queryId.trim().toUpperCase();
    if (!cleaned) return;
    setSearchParams({ id: cleaned });
    fetchTracking(cleaned, tokenInput);
  };

  const currentStepIdx = requestData
    ? REQUEST_STATUS_STEPS.indexOf(requestData.status)
    : -1;

  return (
    <div>
      <section className="page-banner">
        <div className="container">
          <span className="badge badge-teal" style={{ marginBottom: '0.75rem' }}>
            Live Status &amp; History Tracking
          </span>
          <h1>Track Assistance Request</h1>
          <p>
            Enter your unique Request ID (e.g. SAH-2026-...) to inspect current progress and status
            history. Private contact details require authentication or your tracking token.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: '2.5rem' }}>
        <div className="container" style={{ maxWidth: '920px' }}>
          {/* Search Form */}
          <div className="card" style={{ marginBottom: '1.75rem' }}>
            <form onSubmit={handleTrackSubmit} style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr auto', gap: '0.75rem' }} className="track-form-grid">
              <div style={{ position: 'relative' }}>
                <Search
                  size={17}
                  color="#64748b"
                  style={{ position: 'absolute', left: '0.9rem', top: '50%', transform: 'translateY(-50%)' }}
                />
                <input
                  type="text"
                  className="form-control"
                  style={{ paddingLeft: '2.45rem' }}
                  placeholder="Enter Request ID (e.g. SAH-2026-A1B2C3)"
                  value={queryId}
                  onChange={(e) => setQueryId(e.target.value)}
                  aria-label="Request ID"
                />
              </div>

              <input
                type="text"
                className="form-control"
                placeholder="Tracking Token (optional, for private details)"
                value={tokenInput}
                onChange={(e) => setTokenInput(e.target.value)}
                aria-label="Tracking token"
              />

              <button type="submit" className="btn btn-primary" disabled={loading || !queryId.trim()}>
                {loading ? 'Searching...' : 'Track Request'}
              </button>
            </form>
          </div>

          {errorMsg && (
            <div className="card" style={{ textAlign: 'center', padding: '2.5rem 1.5rem' }}>
              <AlertCircle size={38} color="#ea580c" style={{ margin: '0 auto 0.75rem' }} />
              <h3 style={{ marginBottom: '0.45rem' }}>Request Not Found</h3>
              <p style={{ color: 'var(--slate-600)', marginBottom: '1.25rem' }}>{errorMsg}</p>
              <Link to="/request" className="btn btn-primary">
                <FilePlus2 size={17} />
                Submit New Assistance Request
              </Link>
            </div>
          )}

          {!requestData && !errorMsg && !loading && (
            <div className="card" style={{ textAlign: 'center', padding: '2.5rem 1.5rem' }}>
              <Search size={36} color="#2563eb" style={{ margin: '0 auto 0.75rem' }} />
              <h3 style={{ marginBottom: '0.45rem' }}>Enter a Request ID Above</h3>
              <p style={{ color: 'var(--slate-600)', marginBottom: '1.25rem' }}>
                If you are signed in, you can also view all your submitted requests from your{' '}
                <Link to="/dashboard" style={{ color: 'var(--blue-700)', fontWeight: 600 }}>
                  Dashboard
                </Link>
                .
              </p>
            </div>
          )}

          {requestData && (
            <div className="card">
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', paddingBottom: '1.25rem', borderBottom: '1px solid var(--slate-200)' }}>
                <div>
                  <span className="badge badge-blue" style={{ marginBottom: '0.45rem' }}>
                    Tracked Request
                  </span>
                  <h2 style={{ fontSize: '1.5rem' }}>{requestData.requestId}</h2>
                  <p style={{ color: 'var(--slate-600)', fontSize: '0.94rem' }}>
                    {requestData.assistanceCategory}
                    {requestData.name ? ` • Requested by ${requestData.name}` : ''}
                  </p>
                </div>

                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
                  <span className={`badge ${getUrgencyClass(requestData.urgencyLevel)}`}>
                    Urgency: {requestData.urgencyLevel}
                  </span>
                  <span className="badge badge-blue">Status: {requestData.status}</span>
                </div>
              </div>

              {requestData.isRestrictedView && (
                <div className="alert-box alert-info" style={{ marginTop: '1rem' }}>
                  <Lock size={18} style={{ flexShrink: 0 }} />
                  <span style={{ fontSize: '0.86rem' }}>
                    <strong>Privacy Protection Active:</strong> Personal contact details and full
                    problem description are hidden in public ID lookups. Sign in with the owner
                    account or enter your tracking token to view private details.
                  </span>
                </div>
              )}

              {/* 5-step progress indicator */}
              <div style={{ padding: '1rem 0' }}>
                <h3 style={{ fontSize: '1rem', marginBottom: '0.25rem' }}>Progress Status</h3>
                <div className="stepper" aria-label="Request progress steps">
                  {REQUEST_STATUS_STEPS.map((step, index) => {
                    const isCompleted = index < currentStepIdx;
                    const isCurrent = index === currentStepIdx;
                    const cls = isCompleted
                      ? 'step-node completed'
                      : isCurrent
                      ? 'step-node current'
                      : 'step-node';

                    return (
                      <div key={step} className={cls}>
                        <div className="step-circle">
                          {isCompleted ? <Check size={17} /> : index + 1}
                        </div>
                        <span className="step-label">{step}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Details Grid */}
              <div className="grid-2" style={{ background: 'var(--slate-50)', padding: '1.15rem', borderRadius: '14px', border: '1px solid var(--slate-200)', marginBottom: '1.25rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', fontSize: '0.9rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                    <MapPin size={16} color="#0d9488" />
                    <span>
                      <strong>Location:</strong>{' '}
                      {[requestData.location?.city, requestData.location?.state].filter(Boolean).join(', ')}
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                    <Building2 size={16} color="#2563eb" />
                    <span>
                      <strong>Assigned Org:</strong>{' '}
                      {requestData.assignedOrganization
                        ? `${requestData.assignedOrganization.name} (${requestData.assignedOrganization.city})`
                        : 'Pending Assignment'}
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                    <Clock size={16} color="#64748b" />
                    <span>
                      <strong>Last Updated:</strong>{' '}
                      {new Date(requestData.updatedAt).toLocaleString()}
                    </span>
                  </div>
                </div>

                <div style={{ fontSize: '0.9rem' }}>
                  <div style={{ fontWeight: 700, color: 'var(--slate-800)', marginBottom: '0.3rem' }}>
                    Request Details
                  </div>
                  {requestData.problemDescription ? (
                    <p style={{ color: 'var(--slate-600)' }}>{requestData.problemDescription}</p>
                  ) : (
                    <p style={{ color: 'var(--slate-500)', fontStyle: 'italic' }}>
                      Hidden for privacy until authenticated or verified with tracking token.
                    </p>
                  )}
                </div>
              </div>

              {/* Status History Timeline */}
              <div>
                <h3 style={{ fontSize: '1rem', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                  <History size={17} color="#2563eb" />
                  Status History
                </h3>
                {historyList.length === 0 ? (
                  <p style={{ fontSize: '0.88rem', color: 'var(--slate-500)' }}>No history entries recorded yet.</p>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                    {historyList.map((entry, idx) => (
                      <div
                        key={entry._id || idx}
                        style={{
                          padding: '0.8rem 1rem',
                          borderRadius: '10px',
                          background: 'var(--slate-50)',
                          border: '1px solid var(--slate-200)',
                          display: 'flex',
                          justifyContent: 'space-between',
                          flexWrap: 'wrap',
                          gap: '0.5rem',
                          fontSize: '0.87rem'
                        }}
                      >
                        <div>
                          <strong style={{ color: 'var(--blue-900)' }}>
                            {entry.previousStatus ? `${entry.previousStatus} → ${entry.newStatus}` : entry.newStatus}
                          </strong>
                          <div style={{ color: 'var(--slate-600)' }}>{entry.updateMessage}</div>
                        </div>
                        <span style={{ color: 'var(--slate-500)', fontSize: '0.8rem' }}>
                          {new Date(entry.timestamp).toLocaleString()}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      <style>{`
        @media (max-width: 780px) {
          .track-form-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
