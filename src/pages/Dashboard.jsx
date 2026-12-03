import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ClipboardList,
  Clock,
  CheckCircle2,
  Bot,
  FilePlus2,
  Search,
  MapPin,
  LogIn,
  AlertTriangle,
  ShieldAlert
} from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { requestApi, escalationApi } from '../services/api';
import RequestCard, { getUrgencyClass } from '../components/RequestCard';

export default function Dashboard() {
  const { user, authLoading, isAdmin } = useAppContext();
  const [requests, setRequests] = useState([]);
  const [escalations, setEscalations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [filterTab, setFilterTab] = useState('All');

  useEffect(() => {
    if (!user) {
      setRequests([]);
      setEscalations([]);
      return;
    }

    let cancelled = false;
    async function loadDashboard() {
      setLoading(true);
      setErrorMsg('');
      try {
        const [reqData, escData] = await Promise.all([
          requestApi.getMyRequests(),
          escalationApi.getMyEscalations()
        ]);
        if (!cancelled) {
          setRequests(reqData.requests || []);
          setEscalations(escData.escalations || []);
        }
      } catch (err) {
        if (!cancelled) {
          setErrorMsg(err.message || 'Failed to load your requests.');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadDashboard();
    return () => {
      cancelled = true;
    };
  }, [user]);

  const stats = useMemo(() => {
    const total = requests.length;
    const resolved = requests.filter((r) => r.status === 'Resolved').length;
    const active = total - resolved;
    return { total, active, resolved };
  }, [requests]);

  const visibleRequests = useMemo(() => {
    if (filterTab === 'Active') {
      return requests.filter((r) => r.status !== 'Resolved');
    }
    if (filterTab === 'Resolved') {
      return requests.filter((r) => r.status === 'Resolved');
    }
    return requests;
  }, [requests, filterTab]);

  if (authLoading) {
    return (
      <section className="section" style={{ textAlign: 'center' }}>
        <div className="container">Loading your session...</div>
      </section>
    );
  }

  if (!user) {
    return (
      <div>
        <section className="page-banner">
          <div className="container">
            <h1>User Dashboard</h1>
            <p>Sign in to view your submitted assistance requests, escalation tickets, and tracking updates.</p>
          </div>
        </section>

        <section className="section">
          <div className="container" style={{ maxWidth: '620px' }}>
            <div className="card" style={{ textAlign: 'center', padding: '2.5rem 1.5rem' }}>
              <h2 style={{ marginBottom: '0.6rem' }}>Sign In Required</h2>
              <p style={{ color: 'var(--slate-600)', marginBottom: '1.5rem' }}>
                Your personal assistance history is protected with JWT authentication. Log in to view
                your requests, or track a guest request using its Request ID.
              </p>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                <Link to="/login" className="btn btn-primary">
                  <LogIn size={16} />
                  Login
                </Link>
                <Link to="/signup" className="btn btn-secondary">
                  Create Account
                </Link>
                <Link to="/track" className="btn btn-outline">
                  Track by Request ID
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div>
      <section className="page-banner">
        <div className="container">
          <span className="badge badge-teal" style={{ marginBottom: '0.75rem' }}>
            {user.preferredLanguage || 'English'} • {user.role === 'admin' ? 'Administrator' : 'Member'}
          </span>
          <h1>Welcome, {user.fullName}</h1>
          <p>
            Manage your assistance requests, monitor escalation status, and access support tools.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: '2.25rem' }}>
        <div className="container">
          {errorMsg && (
            <div className="alert-box alert-warning" style={{ marginBottom: '1.5rem' }}>
              <AlertTriangle size={18} style={{ flexShrink: 0 }} />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Summary Stats */}
          <div className="grid-3" style={{ marginBottom: '2rem' }}>
            <div className="card card-hover" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div className="service-icon-box">
                <ClipboardList size={24} />
              </div>
              <div>
                <div style={{ fontSize: '0.84rem', color: 'var(--slate-500)', fontWeight: 600 }}>
                  Total Requests
                </div>
                <div style={{ fontSize: '1.85rem', fontWeight: 800, color: 'var(--blue-900)' }}>
                  {stats.total}
                </div>
              </div>
            </div>

            <div className="card card-hover" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div className="service-icon-box" style={{ color: 'var(--blue-600)' }}>
                <Clock size={24} />
              </div>
              <div>
                <div style={{ fontSize: '0.84rem', color: 'var(--slate-500)', fontWeight: 600 }}>
                  Active Requests
                </div>
                <div style={{ fontSize: '1.85rem', fontWeight: 800, color: 'var(--blue-700)' }}>
                  {stats.active}
                </div>
              </div>
            </div>

            <div className="card card-hover" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div className="service-icon-box" style={{ color: 'var(--teal-600)' }}>
                <CheckCircle2 size={24} />
              </div>
              <div>
                <div style={{ fontSize: '0.84rem', color: 'var(--slate-500)', fontWeight: 600 }}>
                  Resolved Requests
                </div>
                <div style={{ fontSize: '1.85rem', fontWeight: 800, color: 'var(--teal-700)' }}>
                  {stats.resolved}
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="card" style={{ marginBottom: '2rem', background: 'linear-gradient(135deg, var(--blue-50), var(--teal-50))' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
              <div>
                <h2 style={{ fontSize: '1.2rem', marginBottom: '0.2rem' }}>Quick Actions</h2>
                <p style={{ fontSize: '0.88rem', color: 'var(--slate-600)' }}>
                  Start a new request, chat with Gemini AI, or browse support centers.
                </p>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
                {isAdmin && (
                  <Link to="/admin" className="btn btn-teal">
                    <ShieldAlert size={16} />
                    Open Admin Panel
                  </Link>
                )}
                <Link to="/assistance" className="btn btn-primary">
                  <Bot size={16} />
                  AI Assistant
                </Link>
                <Link to="/request" className="btn btn-teal">
                  <FilePlus2 size={16} />
                  New Request
                </Link>
                <Link to="/directory" className="btn btn-secondary">
                  <MapPin size={16} />
                  Directory
                </Link>
                <Link to="/track" className="btn btn-outline" style={{ background: '#fff' }}>
                  <Search size={16} />
                  Track ID
                </Link>
              </div>
            </div>
          </div>

          {/* Recent Assistance Requests */}
          <div style={{ marginBottom: '2.5rem' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', marginBottom: '1.25rem' }}>
              <h2 style={{ fontSize: '1.35rem' }}>Your Assistance Requests</h2>
              <div style={{ display: 'flex', gap: '0.45rem' }}>
                {['All', 'Active', 'Resolved'].map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    className={`btn btn-sm ${filterTab === tab ? 'btn-primary' : 'btn-outline'}`}
                    onClick={() => setFilterTab(tab)}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            {loading ? (
              <div className="card">Loading your requests...</div>
            ) : visibleRequests.length === 0 ? (
              <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
                <p style={{ color: 'var(--slate-600)', marginBottom: '1rem' }}>
                  No assistance requests found in this view yet.
                </p>
                <Link to="/request" className="btn btn-primary">
                  Submit Your First Request
                </Link>
              </div>
            ) : (
              <div className="grid-2">
                {visibleRequests.map((req) => (
                  <RequestCard key={req._id || req.requestId} request={req} />
                ))}
              </div>
            )}
          </div>

          {/* Human Escalations */}
          {escalations.length > 0 && (
            <div>
              <h2 style={{ fontSize: '1.3rem', marginBottom: '1rem' }}>Human Escalation Tickets</h2>
              <div className="grid-2">
                {escalations.map((esc) => (
                  <div key={esc._id} className="card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', gap: '0.5rem' }}>
                      <span className={`badge ${getUrgencyClass(esc.urgencyLevel)}`}>{esc.urgencyLevel}</span>
                      <span className="badge badge-blue">{esc.escalationStatus}</span>
                    </div>
                    <p style={{ fontSize: '0.92rem', color: 'var(--slate-700)', marginBottom: '0.45rem' }}>
                      {esc.escalationReason}
                    </p>
                    <div style={{ fontSize: '0.8rem', color: 'var(--slate-500)' }}>
                      Logged {new Date(esc.createdAt).toLocaleString()}
                      {esc.requestIdCode ? ` • Request: ${esc.requestIdCode}` : ''}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
