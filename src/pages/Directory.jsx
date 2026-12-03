import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  Search,
  MapPin,
  Filter,
  X,
  Phone,
  Mail,
  Clock,
  Globe,
  AlertTriangle,
  Navigation,
  ArrowRight,
  LocateFixed,
  ExternalLink
} from 'lucide-react';
import { ASSISTANCE_CATEGORIES } from '../data/services';
import { orgApi } from '../services/api';
import OrganizationCard from '../components/OrganizationCard';

export default function Directory() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';

  const [organizations, setOrganizations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedLocation, setSelectedLocation] = useState('All');
  const [coords, setCoords] = useState(null);
  const [geoStatus, setGeoStatus] = useState('');

  const [activeDetailsOrg, setActiveDetailsOrg] = useState(null);
  const [activeMapOrg, setActiveMapOrg] = useState(null);

  useEffect(() => {
    const paramCat = searchParams.get('category');
    if (paramCat) setSelectedCategory(paramCat);
  }, [searchParams]);

  const fetchOrganizations = useCallback(async () => {
    setLoading(true);
    setErrorMsg('');
    try {
      if (coords) {
        const res = await orgApi.search({
          category: selectedCategory,
          city: selectedLocation !== 'All' ? selectedLocation : '',
          lat: coords.lat,
          lng: coords.lng,
          limit: 25
        });
        setOrganizations(res.organizations || []);
      } else {
        const res = await orgApi.list({
          category: selectedCategory,
          city: selectedLocation,
          search: searchQuery.trim()
        });
        setOrganizations(res.organizations || []);
      }
    } catch (err) {
      setErrorMsg(err.message || 'Unable to load support organizations from the backend.');
      setOrganizations([]);
    } finally {
      setLoading(false);
    }
  }, [selectedCategory, selectedLocation, searchQuery, coords]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchOrganizations();
    }, 220);
    return () => clearTimeout(timer);
  }, [fetchOrganizations]);

  const locations = useMemo(() => {
    const unique = Array.from(
      new Set(organizations.map((o) => o.city).filter(Boolean))
    ).sort();
    return ['All', ...unique];
  }, [organizations]);

  const displayedOrgs = useMemo(() => {
    if (!coords || !searchQuery.trim()) return organizations;
    const q = searchQuery.trim().toLowerCase();
    return organizations.filter(
      (o) =>
        o.name.toLowerCase().includes(q) ||
        (o.description || '').toLowerCase().includes(q) ||
        (o.city || '').toLowerCase().includes(q) ||
        (o.state || '').toLowerCase().includes(q)
    );
  }, [organizations, coords, searchQuery]);

  const handleUseMyLocation = () => {
    if (!navigator.geolocation) {
      setGeoStatus('Geolocation is unavailable in this browser. Select or type a city instead.');
      return;
    }
    setGeoStatus('Requesting location permission...');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({
          lat: Number(pos.coords.latitude.toFixed(5)),
          lng: Number(pos.coords.longitude.toFixed(5))
        });
        setGeoStatus('Sorting nearby organizations using your permitted coordinates.');
      },
      () => {
        setGeoStatus('Location permission denied. Use the Location dropdown or search bar instead.');
      }
    );
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedLocation('All');
    setCoords(null);
    setGeoStatus('');
    setSearchParams({});
  };

  return (
    <div>
      <section className="page-banner">
        <div className="container">
          <span className="badge badge-teal" style={{ marginBottom: '0.75rem' }}>
            Location-Based Support Directory
          </span>
          <h1>Support Organization Directory</h1>
          <p>
            Search organizations by name, category, city, state, or permitted coordinates. Demo
            seed entries are clearly marked separately from admin-verified organizations.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: '2.25rem' }}>
        <div className="container">
          {errorMsg && (
            <div className="alert-box alert-warning" style={{ marginBottom: '1.5rem' }}>
              <AlertTriangle size={20} style={{ flexShrink: 0 }} />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Search & Filters Bar */}
          <div className="card" style={{ marginBottom: '2rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1.2fr 1fr auto', gap: '0.9rem', alignItems: 'end' }} className="directory-filter-grid">
              <div className="form-group">
                <label className="form-label" htmlFor="dir-search">
                  Search by Name, City, State, or Service
                </label>
                <div style={{ position: 'relative' }}>
                  <Search
                    size={17}
                    color="#64748b"
                    style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)' }}
                  />
                  <input
                    id="dir-search"
                    type="text"
                    className="form-control"
                    style={{ paddingLeft: '2.4rem' }}
                    placeholder="Search organizations (e.g. Punjab, Delhi, food)..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="dir-category">
                  <Filter size={14} style={{ verticalAlign: 'middle', marginRight: '0.25rem' }} />
                  Category
                </label>
                <select
                  id="dir-category"
                  className="form-control"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                >
                  <option value="All">All Categories</option>
                  {ASSISTANCE_CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.title}>
                      {cat.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="dir-location">
                  <MapPin size={14} style={{ verticalAlign: 'middle', marginRight: '0.25rem' }} />
                  City
                </label>
                <select
                  id="dir-location"
                  className="form-control"
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                >
                  {locations.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc === 'All' ? 'All Cities' : loc}
                    </option>
                  ))}
                </select>
              </div>

              <button type="button" className="btn btn-outline" onClick={handleResetFilters}>
                Reset
              </button>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.75rem', marginTop: '1rem', paddingTop: '0.9rem', borderTop: '1px solid var(--slate-100)' }}>
              <button type="button" className="btn btn-sm btn-secondary" onClick={handleUseMyLocation}>
                <LocateFixed size={15} />
                Find Nearby (Request Location Permission)
              </button>
              {geoStatus && (
                <span style={{ fontSize: '0.84rem', color: 'var(--slate-600)' }}>{geoStatus}</span>
              )}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.5rem' }}>
            <p style={{ fontSize: '0.92rem', color: 'var(--slate-600)' }}>
              {loading ? (
                'Loading organizations...'
              ) : (
                <>
                  Showing <strong>{displayedOrgs.length}</strong> organization
                  {displayedOrgs.length === 1 ? '' : 's'}
                </>
              )}
            </p>
            <Link to="/request" className="btn btn-sm btn-primary">
              Submit Assistance Request
              <ArrowRight size={15} />
            </Link>
          </div>

          {!loading && displayedOrgs.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: '3rem 1.5rem' }}>
              <h3 style={{ marginBottom: '0.5rem' }}>No matching organizations found</h3>
              <p style={{ color: 'var(--slate-600)', marginBottom: '1.25rem' }}>
                Try clearing your filters, searching by state/city, or seeding sample organizations in the backend.
              </p>
              <button type="button" className="btn btn-primary" onClick={handleResetFilters}>
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid-3">
              {displayedOrgs.map((org) => (
                <OrganizationCard
                  key={org._id || org.id}
                  organization={org}
                  onViewDetails={setActiveDetailsOrg}
                  onViewMap={setActiveMapOrg}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Organization Details Modal */}
      {activeDetailsOrg && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Organization details">
          <div className="modal-panel">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', marginBottom: '1rem' }}>
              <div>
                <h3>{activeDetailsOrg.name}</h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginTop: '0.35rem' }}>
                  {(activeDetailsOrg.assistanceCategories || []).map((c) => (
                    <span key={c} className="badge badge-blue">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
              <button
                type="button"
                className="btn btn-sm btn-outline"
                onClick={() => setActiveDetailsOrg(null)}
                aria-label="Close organization details"
              >
                <X size={16} />
              </button>
            </div>

            <div className={activeDetailsOrg.verificationStatus === 'Verified' ? 'badge badge-teal' : 'badge badge-demo'} style={{ marginBottom: '1rem' }}>
              Status: {activeDetailsOrg.verificationStatus}
            </div>

            <p style={{ color: 'var(--slate-600)', fontSize: '0.94rem', marginBottom: '1.15rem' }}>
              {activeDetailsOrg.description}
            </p>

            <div style={{ background: 'var(--slate-50)', border: '1px solid var(--slate-200)', borderRadius: '12px', padding: '1rem', marginBottom: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.88rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <MapPin size={16} color="#0d9488" />
                <span>
                  {activeDetailsOrg.address}, {activeDetailsOrg.city}, {activeDetailsOrg.state}
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Phone size={16} color="#2563eb" />
                <span>{activeDetailsOrg.contactNumber}</span>
              </div>
              {activeDetailsOrg.email && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Mail size={16} color="#2563eb" />
                  <span>{activeDetailsOrg.email}</span>
                </div>
              )}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Clock size={16} color="#0d9488" />
                <span>{activeDetailsOrg.availability}</span>
              </div>
              {activeDetailsOrg.languagesSupported?.length > 0 && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Globe size={16} color="#2563eb" />
                  <span>Languages: {activeDetailsOrg.languagesSupported.join(', ')}</span>
                </div>
              )}
              {activeDetailsOrg.website && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <ExternalLink size={16} color="#0d9488" />
                  <span>{activeDetailsOrg.website}</span>
                </div>
              )}
            </div>

            {activeDetailsOrg.servicesOffered?.length > 0 && (
              <div style={{ marginBottom: '1.25rem' }}>
                <h4 style={{ fontSize: '0.92rem', marginBottom: '0.5rem' }}>Services Offered</h4>
                <ul style={{ paddingLeft: '1.2rem', color: 'var(--slate-600)', fontSize: '0.9rem', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                  {activeDetailsOrg.servicesOffered.map((svc) => (
                    <li key={svc}>{svc}</li>
                  ))}
                </ul>
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.65rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => setActiveDetailsOrg(null)}
              >
                Close
              </button>
              <Link
                to={`/request?category=${encodeURIComponent(activeDetailsOrg.assistanceCategories?.[0] || 'Medical Assistance')}&location=${encodeURIComponent(activeDetailsOrg.city || '')}`}
                className="btn btn-primary"
              >
                Request Support
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Map Modal */}
      {activeMapOrg && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Organization map preview">
          <div className="modal-panel">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                <Navigation size={20} color="#0d9488" />
                <h3>Organization Location</h3>
              </div>
              <button
                type="button"
                className="btn btn-sm btn-outline"
                onClick={() => setActiveMapOrg(null)}
                aria-label="Close map modal"
              >
                <X size={16} />
              </button>
            </div>

            <div
              style={{
                borderRadius: '16px',
                border: '1px solid var(--blue-100)',
                background: 'linear-gradient(135deg, #eff6ff 0%, #f0fdfa 100%)',
                padding: '1.5rem',
                marginBottom: '1rem'
              }}
            >
              <svg viewBox="0 0 460 220" style={{ width: '100%', height: 'auto', display: 'block', borderRadius: '12px', background: '#ffffff' }}>
                <defs>
                  <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse">
                    <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#E2E8F0" strokeWidth="1" />
                  </pattern>
                </defs>
                <rect width="460" height="220" fill="url(#grid)" />
                <path d="M 0 130 Q 150 95 290 140 T 460 110" stroke="#BAE6FD" strokeWidth="12" fill="none" />
                <path d="M 140 0 L 185 220" stroke="#CBD5E1" strokeWidth="6" />
                <path d="M 310 0 L 270 220" stroke="#CBD5E1" strokeWidth="5" />
                <circle cx="230" cy="108" r="36" fill="rgba(13, 148, 136, 0.14)" />
                <circle cx="230" cy="108" r="14" fill="#2563EB" stroke="#fff" strokeWidth="3" />
                <rect x="120" y="48" width="220" height="32" rx="8" fill="#0F294A" />
                <text x="230" y="68" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="Inter, sans-serif">
                  {activeMapOrg.city}, {activeMapOrg.state}
                </text>
              </svg>

              <div style={{ marginTop: '0.85rem', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--slate-700)' }}>
                <span><strong>{activeMapOrg.name}</strong></span>
                {activeMapOrg.coordinates?.lat != null && activeMapOrg.coordinates?.lng != null && (
                  <span>
                    Coordinates: {Number(activeMapOrg.coordinates.lat).toFixed(4)}, {Number(activeMapOrg.coordinates.lng).toFixed(4)}
                  </span>
                )}
              </div>
            </div>

            <p style={{ fontSize: '0.86rem', color: 'var(--slate-600)', marginBottom: '1rem' }}>
              Address: {activeMapOrg.address}, {activeMapOrg.city}, {activeMapOrg.state}.
            </p>

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button type="button" className="btn btn-primary" onClick={() => setActiveMapOrg(null)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 900px) {
          .directory-filter-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
