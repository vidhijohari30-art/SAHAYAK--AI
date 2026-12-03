import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  CheckCircle2,
  AlertTriangle,
  Send,
  ArrowRight,
  Copy,
  Check,
  Loader2,
  LocateFixed,
  Building2
} from 'lucide-react';
import { ASSISTANCE_CATEGORIES, LANGUAGES } from '../data/services';
import { requestApi, saveTrackingToken } from '../services/api';
import { useAppContext } from '../context/AppContext';

export default function RequestAssistance() {
  const [searchParams] = useSearchParams();
  const { user } = useAppContext();

  const [form, setForm] = useState({
    fullName: user?.fullName || '',
    email: user?.email || '',
    phone: user?.phoneNumber || '',
    category: searchParams.get('category') || ASSISTANCE_CATEGORIES[0].title,
    language: user?.preferredLanguage || 'English',
    city: searchParams.get('location') || '',
    state: '',
    addressText: '',
    coordinates: null,
    description: '',
    urgency: searchParams.get('urgency') || 'Medium'
  });

  useEffect(() => {
    if (user) {
      setForm((prev) => ({
        ...prev,
        fullName: prev.fullName || user.fullName || '',
        email: prev.email || user.email || '',
        phone: prev.phone || user.phoneNumber || '',
        language: prev.language || user.preferredLanguage || 'English'
      }));
    }
  }, [user]);

  useEffect(() => {
    const catParam = searchParams.get('category');
    const urgParam = searchParams.get('urgency');
    const locParam = searchParams.get('location');
    setForm((prev) => ({
      ...prev,
      category: catParam || prev.category,
      urgency: urgParam || prev.urgency,
      city: locParam || prev.city
    }));
  }, [searchParams]);

  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [geoStatus, setGeoStatus] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState(null);
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!/^[+\d\s()-]{7,18}$/.test(form.phone.trim())) {
      nextErrors.phone = 'Please enter a valid phone number (7–18 digits).';
    }
    if (!form.city.trim()) {
      nextErrors.city = 'Please provide your city.';
    }
    if (!form.description.trim() || form.description.trim().length < 10) {
      nextErrors.description = 'Please describe your problem in at least 10 characters.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      setGeoStatus('Geolocation unavailable. Please enter your city and state manually.');
      return;
    }
    setGeoStatus('Requesting location permission...');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        handleChange('coordinates', {
          lat: Number(pos.coords.latitude.toFixed(5)),
          lng: Number(pos.coords.longitude.toFixed(5))
        });
        setGeoStatus('Coordinates attached for organization matching.');
      },
      () => {
        setGeoStatus('Permission declined. Manual city/state entry works fine.');
      }
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    setServerError('');
    try {
      const data = await requestApi.create({
        name: form.fullName.trim(),
        email: form.email.trim(),
        phoneNumber: form.phone.trim(),
        assistanceCategory: form.category,
        preferredLanguage: form.language,
        urgencyLevel: form.urgency,
        problemDescription: form.description.trim(),
        location: {
          city: form.city.trim(),
          state: form.state.trim(),
          addressText: form.addressText.trim(),
          coordinates: form.coordinates
        }
      });

      if (data.request?.requestId && data.request?.trackingToken) {
        saveTrackingToken(data.request.requestId, data.request.trackingToken);
      }

      setSubmissionResult(data);
    } catch (err) {
      setServerError(err.message || 'Failed to submit assistance request.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyId = () => {
    const id = submissionResult?.request?.requestId;
    if (!id) return;
    navigator.clipboard?.writeText(id);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div>
      <section className="page-banner">
        <div className="container">
          <span className="badge badge-teal" style={{ marginBottom: '0.75rem' }}>
            Secure MongoDB Request Intake
          </span>
          <h1>Request Assistance</h1>
          <p>
            Submit your assistance request to generate a unique tracking ID, receive recommended
            organizations, and trigger emergency escalation checks when urgent.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: '2.5rem' }}>
        <div className="container" style={{ maxWidth: '860px' }}>
          {serverError && (
            <div className="alert-box alert-warning" style={{ marginBottom: '1.5rem' }}>
              <AlertTriangle size={20} style={{ flexShrink: 0 }} />
              <span>{serverError}</span>
            </div>
          )}

          {submissionResult ? (
            <div className="card" style={{ padding: '2.5rem 1.75rem' }}>
              <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
                <div
                  style={{
                    width: '68px',
                    height: '68px',
                    borderRadius: '50%',
                    background: 'var(--teal-50)',
                    color: 'var(--teal-600)',
                    display: 'grid',
                    placeItems: 'center',
                    margin: '0 auto 1.15rem'
                  }}
                >
                  <CheckCircle2 size={38} />
                </div>

                <h2 style={{ marginBottom: '0.5rem' }}>Assistance Request Submitted</h2>
                <p style={{ color: 'var(--slate-600)', maxWidth: '560px', margin: '0 auto 1.25rem' }}>
                  Your request has been saved with urgency level{' '}
                  <strong>{submissionResult.request?.urgencyLevel}</strong>. Keep your Request ID to
                  track updates anytime.
                </p>

                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    background: 'var(--blue-50)',
                    border: '1px solid var(--blue-100)',
                    borderRadius: '14px',
                    padding: '0.85rem 1.35rem'
                  }}
                >
                  <div style={{ textAlign: 'left' }}>
                    <div style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--slate-500)', textTransform: 'uppercase' }}>
                      Request ID
                    </div>
                    <div style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--blue-900)' }}>
                      {submissionResult.request?.requestId}
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn btn-sm btn-secondary"
                    onClick={handleCopyId}
                    aria-label="Copy request ID"
                  >
                    {copied ? <Check size={15} /> : <Copy size={15} />}
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                </div>
              </div>

              {submissionResult.emergencyContacts && (
                <div className="alert-box alert-warning" style={{ flexDirection: 'column', marginBottom: '1.25rem', background: 'var(--red-50)', borderColor: '#fecaca', color: 'var(--slate-800)' }}>
                  <div style={{ fontWeight: 700, color: 'var(--red-600)' }}>
                    Emergency Guidance &amp; Official Contacts
                  </div>
                  <ul style={{ paddingLeft: '1.2rem', fontSize: '0.88rem' }}>
                    {submissionResult.emergencyGuidance?.map((g, i) => (
                      <li key={i}>{g}</li>
                    ))}
                  </ul>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                    {submissionResult.emergencyContacts.contacts.map((c) => (
                      <span key={c.number} className="badge urgency-emergency">
                        {c.label}: {c.number}
                      </span>
                    ))}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--slate-600)' }}>
                    {submissionResult.emergencyContacts.disclaimer}
                  </div>
                </div>
              )}

              {submissionResult.recommendedOrganizations?.length > 0 && (
                <div style={{ marginBottom: '1.5rem' }}>
                  <h3 style={{ fontSize: '1.05rem', marginBottom: '0.75rem' }}>
                    Recommended Support Organizations
                  </h3>
                  <div className="grid-2" style={{ gap: '0.85rem' }}>
                    {submissionResult.recommendedOrganizations.map((org) => (
                      <div key={org._id} className="card" style={{ padding: '1rem', boxShadow: 'none' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
                          <strong style={{ fontSize: '0.94rem' }}>
                            <Building2 size={14} style={{ verticalAlign: 'middle', marginRight: '0.3rem' }} />
                            {org.name}
                          </strong>
                          <span className={org.verificationStatus === 'Verified' ? 'badge badge-teal' : 'badge badge-demo'}>
                            {org.verificationStatus}
                          </span>
                        </div>
                        <div style={{ fontSize: '0.84rem', color: 'var(--slate-600)' }}>
                          {org.city}, {org.state} • {org.contactNumber}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'center', gap: '0.85rem', flexWrap: 'wrap' }}>
                <Link
                  to={`/track?id=${encodeURIComponent(submissionResult.request?.requestId)}`}
                  className="btn btn-primary"
                >
                  Track This Request
                  <ArrowRight size={16} />
                </Link>
                {user && (
                  <Link to="/dashboard" className="btn btn-secondary">
                    Go to Dashboard
                  </Link>
                )}
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => {
                    setSubmissionResult(null);
                    setForm((prev) => ({ ...prev, description: '' }));
                  }}
                >
                  Submit Another Request
                </button>
              </div>
            </div>
          ) : (
            <form className="card" onSubmit={handleSubmit} noValidate>
              <h2 style={{ fontSize: '1.35rem', marginBottom: '0.35rem' }}>Assistance Details</h2>
              <p style={{ fontSize: '0.9rem', color: 'var(--slate-600)', marginBottom: '1.5rem' }}>
                Both registered users and guests can submit assistance requests.
              </p>

              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label" htmlFor="req-name">
                    Full Name *
                  </label>
                  <input
                    id="req-name"
                    type="text"
                    className={`form-control${errors.fullName ? ' is-invalid' : ''}`}
                    placeholder="e.g. Priya Verma"
                    value={form.fullName}
                    onChange={(e) => handleChange('fullName', e.target.value)}
                  />
                  {errors.fullName && <span className="form-error">{errors.fullName}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="req-email">
                    Email *
                  </label>
                  <input
                    id="req-email"
                    type="email"
                    className={`form-control${errors.email ? ' is-invalid' : ''}`}
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                  />
                  {errors.email && <span className="form-error">{errors.email}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="req-phone">
                    Phone Number *
                  </label>
                  <input
                    id="req-phone"
                    type="tel"
                    className={`form-control${errors.phone ? ' is-invalid' : ''}`}
                    placeholder="+91 90000-00000"
                    value={form.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                  />
                  {errors.phone && <span className="form-error">{errors.phone}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="req-category">
                    Assistance Category *
                  </label>
                  <select
                    id="req-category"
                    className="form-control"
                    value={form.category}
                    onChange={(e) => handleChange('category', e.target.value)}
                  >
                    {ASSISTANCE_CATEGORIES.map((cat) => (
                      <option key={cat.id} value={cat.title}>
                        {cat.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="req-language">
                    Preferred Language *
                  </label>
                  <select
                    id="req-language"
                    className="form-control"
                    value={form.language}
                    onChange={(e) => handleChange('language', e.target.value)}
                  >
                    {LANGUAGES.map((lang) => (
                      <option key={lang.code} value={lang.label}>
                        {lang.label} ({lang.nativeLabel})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="req-city">
                    City *
                  </label>
                  <input
                    id="req-city"
                    type="text"
                    className={`form-control${errors.city ? ' is-invalid' : ''}`}
                    placeholder="e.g. Ludhiana, New Delhi, Mumbai"
                    value={form.city}
                    onChange={(e) => handleChange('city', e.target.value)}
                  />
                  {errors.city && <span className="form-error">{errors.city}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="req-state">
                    State (Optional)
                  </label>
                  <input
                    id="req-state"
                    type="text"
                    className="form-control"
                    placeholder="e.g. Punjab, Delhi, Maharashtra"
                    value={form.state}
                    onChange={(e) => handleChange('state', e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="req-urgency">
                    Urgency Level *
                  </label>
                  <select
                    id="req-urgency"
                    className="form-control"
                    value={form.urgency}
                    onChange={(e) => handleChange('urgency', e.target.value)}
                  >
                    <option value="Emergency">Emergency — Immediate life/safety/shelter need</option>
                    <option value="High">High — Urgent within hours</option>
                    <option value="Medium">Medium — Support needed within 1–3 days</option>
                    <option value="Low">Low — Information or planned assistance</option>
                  </select>
                </div>

                <div className="form-group full-width">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                    <label className="form-label" htmlFor="req-address">
                      Landmark / Area (Optional)
                    </label>
                    <button type="button" className="btn btn-sm btn-outline" onClick={handleGetLocation}>
                      <LocateFixed size={14} />
                      Share Current GPS Coordinates
                    </button>
                  </div>
                  <input
                    id="req-address"
                    type="text"
                    className="form-control"
                    placeholder="Street, neighborhood, or landmark"
                    value={form.addressText}
                    onChange={(e) => handleChange('addressText', e.target.value)}
                  />
                  {geoStatus && <span style={{ fontSize: '0.8rem', color: 'var(--teal-700)' }}>{geoStatus}</span>}
                </div>

                <div className="form-group full-width">
                  <label className="form-label" htmlFor="req-description">
                    Describe Your Problem *
                  </label>
                  <textarea
                    id="req-description"
                    rows={4}
                    className={`form-control${errors.description ? ' is-invalid' : ''}`}
                    placeholder="Describe who needs help, what kind of support is required, and any helpful context..."
                    value={form.description}
                    onChange={(e) => handleChange('description', e.target.value)}
                  />
                  {errors.description && <span className="form-error">{errors.description}</span>}
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.5rem', flexWrap: 'wrap', gap: '0.75rem' }}>
                <Link to="/assistance" className="btn btn-outline">
                  Need guidance? Talk to Sahayak AI
                </Link>
                <button type="submit" className="btn btn-lg btn-primary" disabled={submitting}>
                  {submitting ? (
                    <>
                      <Loader2 size={18} />
                      Submitting Request...
                    </>
                  ) : (
                    <>
                      <Send size={17} />
                      Submit Request
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
