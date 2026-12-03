import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldAlert,
  ClipboardList,
  AlertTriangle,
  Building2,
  CheckCircle2,
  Trash2,
  Plus
} from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { adminApi, orgApi } from '../services/api';
import { ASSISTANCE_CATEGORIES } from '../data/services';
import { REQUEST_STATUS_STEPS } from '../data/demoRequests';
import { getUrgencyClass } from '../components/RequestCard';

export default function AdminDashboard() {
  const { user, isAdmin, authLoading } = useAppContext();
  const [activeTab, setActiveTab] = useState('requests');
  const [stats, setStats] = useState(null);
  const [requests, setRequests] = useState([]);
  const [escalations, setEscalations] = useState([]);
  const [organizations, setOrganizations] = useState([]);
  const [filterCategory, setFilterCategory] = useState('All');
  const [filterUrgency, setFilterUrgency] = useState('All');
  const [statusMessage, setStatusMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const [newOrg, setNewOrg] = useState({
    name: '',
    description: '',
    category: ASSISTANCE_CATEGORIES[0].title,
    address: '',
    city: '',
    state: '',
    contactNumber: '',
    email: ''
  });

  const loadAllAdminData = useCallback(async () => {
    if (!isAdmin) return;
    setErrorMsg('');
    try {
      const [dashRes, reqRes, escRes, orgRes] = await Promise.all([
        adminApi.getDashboard(),
        adminApi.getRequests({ category: filterCategory, urgency: filterUrgency }),
        adminApi.getEscalations(),
        orgApi.list()
      ]);
      setStats(dashRes.stats);
      setRequests(reqRes.requests || []);
      setEscalations(escRes.escalations || []);
      setOrganizations(orgRes.organizations || []);
    } catch (err) {
      setErrorMsg(err.message || 'Failed to load admin data.');
    }
  }, [isAdmin, filterCategory, filterUrgency]);

  useEffect(() => {
    loadAllAdminData();
  }, [loadAllAdminData]);

  const handleStatusChange = async (reqId, nextStatus) => {
    try {
      await adminApi.updateRequestStatus(reqId, { status: nextStatus });
      setStatusMessage(`Updated request status to ${nextStatus}.`);
      loadAllAdminData();
    } catch (err) {
      setErrorMsg(err.message);
    }
  };

  const handleAssignOrg = async (reqId, orgId) => {
    if (!orgId) return;
    try {
      await adminApi.assignOrganization(reqId, orgId);
      setStatusMessage('Organization assigned to request.');
      loadAllAdminData();
    } catch (err) {
      setErrorMsg(err.message);
    }
  };

  const handleUpdateEscalation = async (escId, escalationStatus) => {
    try {
      await adminApi.updateEscalation(escId, { escalationStatus });
      setStatusMessage(`Escalation marked ${escalationStatus}.`);
      loadAllAdminData();
    } catch (err) {
      setErrorMsg(err.message);
    }
  };

  const handleVerifyOrg = async (orgId, verificationStatus) => {
    try {
      await adminApi.verifyOrganization(orgId, verificationStatus);
      setStatusMessage(`Organization updated to ${verificationStatus}.`);
      loadAllAdminData();
    } catch (err) {
      setErrorMsg(err.message);
    }
  };

  const handleDeleteOrg = async (orgId) => {
    try {
      await adminApi.deleteOrganization(orgId);
      setStatusMessage('Organization deleted.');
      loadAllAdminData();
    } catch (err) {
      setErrorMsg(err.message);
    }
  };

  const handleAddOrg = async (e) => {
    e.preventDefault();
    try {
      await adminApi.createOrganization({
        name: newOrg.name,
        description: newOrg.description,
        assistanceCategories: [newOrg.category],
        address: newOrg.address,
        city: newOrg.city,
        state: newOrg.state,
        contactNumber: newOrg.contactNumber,
        email: newOrg.email,
        verificationStatus: 'Pending'
      });
      setNewOrg({
        name: '',
        description: '',
        category: ASSISTANCE_CATEGORIES[0].title,
        address: '',
        city: '',
        state: '',
        contactNumber: '',
        email: ''
      });
      setStatusMessage('New organization added.');
      loadAllAdminData();
    } catch (err) {
      setErrorMsg(err.message);
    }
  };

  if (authLoading) {
    return (
      <section className="section">
        <div className="container">Checking administrator permissions...</div>
      </section>
    );
  }

  if (!user || !isAdmin) {
    return (
      <section className="section">
        <div className="container" style={{ maxWidth: '580px' }}>
          <div className="card" style={{ textAlign: 'center', padding: '2.5rem' }}>
            <ShieldAlert size={42} color="#dc2626" style={{ margin: '0 auto 0.75rem' }} />
            <h2 style={{ marginBottom: '0.5rem' }}>Administrator Access Required</h2>
            <p style={{ color: 'var(--slate-600)', marginBottom: '1.5rem' }}>
              Only authenticated administrators can manage requests, escalations, and organization verification.
            </p>
            <Link to="/login" className="btn btn-primary">
              Sign In as Admin
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <div>
      <section className="page-banner">
        <div className="container">
          <span className="badge badge-teal" style={{ marginBottom: '0.75rem' }}>
            Protected Administrator Console
          </span>
          <h1>Sahayak AI Admin Dashboard</h1>
          <p>
            Monitor emergency requests, review escalations, update request statuses, and verify
            support organizations.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: '2.25rem' }}>
        <div className="container">
          {errorMsg && (
            <div className="alert-box alert-warning" style={{ marginBottom: '1rem' }}>
              <AlertTriangle size={18} />
              <span>{errorMsg}</span>
            </div>
          )}
          {statusMessage && (
            <div className="alert-box alert-success" style={{ marginBottom: '1rem' }}>
              <CheckCircle2 size={18} />
              <span>{statusMessage}</span>
            </div>
          )}

          {stats && (
            <div className="grid-4" style={{ marginBottom: '2rem' }}>
              <div className="card">
                <div style={{ fontSize: '0.82rem', color: 'var(--slate-500)', fontWeight: 600 }}>Total Requests</div>
                <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--blue-900)' }}>{stats.totalRequests}</div>
              </div>
              <div className="card">
                <div style={{ fontSize: '0.82rem', color: 'var(--slate-500)', fontWeight: 600 }}>Emergency / High</div>
                <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--red-600)' }}>
                  {stats.emergencyRequests} / {stats.highPriorityRequests}
                </div>
              </div>
              <div className="card">
                <div style={{ fontSize: '0.82rem', color: 'var(--slate-500)', fontWeight: 600 }}>Open Escalations</div>
                <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--orange-600)' }}>{stats.openEscalations}</div>
              </div>
              <div className="card">
                <div style={{ fontSize: '0.82rem', color: 'var(--slate-500)', fontWeight: 600 }}>Verified / Total Orgs</div>
                <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--teal-700)' }}>
                  {stats.verifiedOrganizations} / {stats.totalOrganizations}
                </div>
              </div>
            </div>
          )}

          <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
            <button
              type="button"
              className={`btn ${activeTab === 'requests' ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setActiveTab('requests')}
            >
              <ClipboardList size={16} />
              Requests ({requests.length})
            </button>
            <button
              type="button"
              className={`btn ${activeTab === 'escalations' ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setActiveTab('escalations')}
            >
              <AlertTriangle size={16} />
              Escalations ({escalations.length})
            </button>
            <button
              type="button"
              className={`btn ${activeTab === 'organizations' ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setActiveTab('organizations')}
            >
              <Building2 size={16} />
              Organizations ({organizations.length})
            </button>
          </div>

          {activeTab === 'requests' && (
            <div>
              <div className="card" style={{ marginBottom: '1.25rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <div className="form-group" style={{ minWidth: '220px' }}>
                  <label className="form-label">Filter Category</label>
                  <select className="form-control" value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
                    <option value="All">All Categories</option>
                    {ASSISTANCE_CATEGORIES.map((c) => (
                      <option key={c.id} value={c.title}>{c.title}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group" style={{ minWidth: '180px' }}>
                  <label className="form-label">Filter Urgency</label>
                  <select className="form-control" value={filterUrgency} onChange={(e) => setFilterUrgency(e.target.value)}>
                    <option value="All">All Urgencies</option>
                    <option value="Emergency">Emergency</option>
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {requests.map((req) => (
                  <div key={req._id} className="card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '0.65rem' }}>
                      <div>
                        <strong>{req.requestId}</strong> — {req.name} ({req.contactInfo?.phoneNumber})
                        <div style={{ fontSize: '0.86rem', color: 'var(--slate-600)' }}>
                          {req.assistanceCategory} • {req.location?.city} {req.location?.state}
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '0.45rem', alignItems: 'center' }}>
                        <span className={`badge ${getUrgencyClass(req.urgencyLevel)}`}>{req.urgencyLevel}</span>
                        <span className="badge badge-blue">{req.status}</span>
                      </div>
                    </div>

                    <p style={{ fontSize: '0.9rem', color: 'var(--slate-700)', marginBottom: '1rem' }}>
                      {req.problemDescription}
                    </p>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
                      <select
                        className="form-control"
                        style={{ maxWidth: '210px' }}
                        value={req.status}
                        onChange={(e) => handleStatusChange(req._id, e.target.value)}
                        aria-label={`Status for ${req.requestId}`}
                      >
                        {REQUEST_STATUS_STEPS.map((st) => (
                          <option key={st} value={st}>{st}</option>
                        ))}
                      </select>

                      <select
                        className="form-control"
                        style={{ maxWidth: '280px' }}
                        value={req.assignedOrganization?._id || ''}
                        onChange={(e) => handleAssignOrg(req._id, e.target.value)}
                        aria-label={`Assign organization for ${req.requestId}`}
                      >
                        <option value="">Assign Organization...</option>
                        {organizations.map((org) => (
                          <option key={org._id} value={org._id}>
                            {org.name} ({org.city})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'escalations' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {escalations.map((esc) => (
                <div key={esc._id} className="card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.5rem' }}>
                    <div>
                      <span className={`badge ${getUrgencyClass(esc.urgencyLevel)}`} style={{ marginRight: '0.5rem' }}>
                        {esc.urgencyLevel}
                      </span>
                      <span className="badge badge-blue">{esc.escalationStatus}</span>
                    </div>
                    <span style={{ fontSize: '0.82rem', color: 'var(--slate-500)' }}>
                      {new Date(esc.createdAt).toLocaleString()}
                    </span>
                  </div>
                  <p style={{ fontSize: '0.93rem', marginBottom: '0.65rem' }}>{esc.escalationReason}</p>
                  <div style={{ fontSize: '0.84rem', color: 'var(--slate-600)', marginBottom: '0.85rem' }}>
                    {esc.callbackPhone && <>Callback: {esc.callbackPhone} • </>}
                    {esc.requestIdCode && <>Linked Request: {esc.requestIdCode}</>}
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    {['Open', 'Under Review', 'Assigned', 'Resolved'].map((st) => (
                      <button
                        key={st}
                        type="button"
                        className={`btn btn-sm ${esc.escalationStatus === st ? 'btn-primary' : 'btn-outline'}`}
                        onClick={() => handleUpdateEscalation(esc._id, st)}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'organizations' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <form className="card" onSubmit={handleAddOrg}>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>
                  <Plus size={16} style={{ verticalAlign: 'middle', marginRight: '0.3rem' }} />
                  Add New Organization
                </h3>
                <div className="form-grid">
                  <input className="form-control" placeholder="Organization Name *" value={newOrg.name} onChange={(e) => setNewOrg({ ...newOrg, name: e.target.value })} required />
                  <select className="form-control" value={newOrg.category} onChange={(e) => setNewOrg({ ...newOrg, category: e.target.value })}>
                    {ASSISTANCE_CATEGORIES.map((c) => (
                      <option key={c.id} value={c.title}>{c.title}</option>
                    ))}
                  </select>
                  <input className="form-control" placeholder="Address *" value={newOrg.address} onChange={(e) => setNewOrg({ ...newOrg, address: e.target.value })} required />
                  <input className="form-control" placeholder="City *" value={newOrg.city} onChange={(e) => setNewOrg({ ...newOrg, city: e.target.value })} required />
                  <input className="form-control" placeholder="State *" value={newOrg.state} onChange={(e) => setNewOrg({ ...newOrg, state: e.target.value })} required />
                  <input className="form-control" placeholder="Contact Number *" value={newOrg.contactNumber} onChange={(e) => setNewOrg({ ...newOrg, contactNumber: e.target.value })} required />
                  <input className="form-control full-width" placeholder="Description *" value={newOrg.description} onChange={(e) => setNewOrg({ ...newOrg, description: e.target.value })} required />
                </div>
                <div style={{ marginTop: '1rem' }}>
                  <button type="submit" className="btn btn-primary">Add Organization</button>
                </div>
              </form>

              <div className="grid-2">
                {organizations.map((org) => (
                  <div key={org._id} className="card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem', marginBottom: '0.5rem' }}>
                      <h4>{org.name}</h4>
                      <span className={org.verificationStatus === 'Verified' ? 'badge badge-teal' : 'badge badge-demo'}>
                        {org.verificationStatus}
                      </span>
                    </div>
                    <p style={{ fontSize: '0.86rem', color: 'var(--slate-600)', marginBottom: '0.75rem' }}>
                      {org.city}, {org.state} • {org.contactNumber}
                    </p>
                    <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                      <button type="button" className="btn btn-sm btn-teal" onClick={() => handleVerifyOrg(org._id, 'Verified')}>
                        Mark Verified
                      </button>
                      <button type="button" className="btn btn-sm btn-outline" onClick={() => handleVerifyOrg(org._id, 'Pending')}>
                        Set Pending
                      </button>
                      <button type="button" className="btn btn-sm btn-outline" style={{ color: 'var(--red-600)' }} onClick={() => handleDeleteOrg(org._id)}>
                        <Trash2 size={14} /> Delete
                      </button>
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
