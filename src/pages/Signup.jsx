import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus, AlertTriangle, HandHeart, Loader2 } from 'lucide-react';
import { LANGUAGES } from '../data/services';
import { authApi } from '../services/api';
import { useAppContext } from '../context/AppContext';

export default function Signup() {
  const navigate = useNavigate();
  const { setAuthenticatedSession } = useAppContext();

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    preferredLanguage: 'English',
    password: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const next = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!/^[+\d\s()-]{7,18}$/.test(form.phone.trim())) {
      next.phone = 'Please enter a valid phone number.';
    }
    if (!form.password || form.password.length < 6) {
      next.password = 'Password must be at least 6 characters.';
    }
    if (form.confirmPassword !== form.password) {
      next.confirmPassword = 'Passwords do not match.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    setServerError('');
    try {
      const data = await authApi.register({
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        phoneNumber: form.phone.trim(),
        preferredLanguage: form.preferredLanguage,
        password: form.password,
        confirmPassword: form.confirmPassword
      });
      setAuthenticatedSession(data.token, data.user);
      navigate('/dashboard');
    } catch (err) {
      setServerError(err.message || 'Registration failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="section section-soft" style={{ minHeight: '80vh', display: 'grid', placeItems: 'center' }}>
      <div className="container" style={{ maxWidth: '520px' }}>
        <div className="card" style={{ padding: '2rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
            <div className="brand-mark" style={{ margin: '0 auto 0.85rem' }}>
              <HandHeart size={22} />
            </div>
            <h1 style={{ fontSize: '1.6rem', marginBottom: '0.3rem' }}>Create Account</h1>
            <p style={{ fontSize: '0.9rem', color: 'var(--slate-600)' }}>
              Join Sahayak AI to manage and track your assistance requests
            </p>
          </div>

          {serverError && (
            <div className="alert-box alert-warning" style={{ marginBottom: '1.25rem', fontSize: '0.86rem' }}>
              <AlertTriangle size={17} style={{ flexShrink: 0 }} />
              <span>{serverError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '0.95rem' }}>
            <div className="form-group">
              <label className="form-label" htmlFor="signup-name">
                Full Name
              </label>
              <input
                id="signup-name"
                type="text"
                className={`form-control${errors.fullName ? ' is-invalid' : ''}`}
                placeholder="e.g. Ananya Roy"
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              />
              {errors.fullName && <span className="form-error">{errors.fullName}</span>}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="signup-email">
                Email
              </label>
              <input
                id="signup-email"
                type="email"
                className={`form-control${errors.email ? ' is-invalid' : ''}`}
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
              {errors.email && <span className="form-error">{errors.email}</span>}
            </div>

            <div className="form-grid">
              <div className="form-group">
                <label className="form-label" htmlFor="signup-phone">
                  Phone Number
                </label>
                <input
                  id="signup-phone"
                  type="tel"
                  className={`form-control${errors.phone ? ' is-invalid' : ''}`}
                  placeholder="+91 90000-00000"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
                {errors.phone && <span className="form-error">{errors.phone}</span>}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="signup-lang">
                  Preferred Language
                </label>
                <select
                  id="signup-lang"
                  className="form-control"
                  value={form.preferredLanguage}
                  onChange={(e) => setForm({ ...form, preferredLanguage: e.target.value })}
                >
                  {LANGUAGES.map((lang) => (
                    <option key={lang.code} value={lang.label}>
                      {lang.label} ({lang.nativeLabel})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-grid">
              <div className="form-group">
                <label className="form-label" htmlFor="signup-password">
                  Password
                </label>
                <input
                  id="signup-password"
                  type="password"
                  className={`form-control${errors.password ? ' is-invalid' : ''}`}
                  placeholder="Min 6 characters"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                />
                {errors.password && <span className="form-error">{errors.password}</span>}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="signup-confirm">
                  Confirm Password
                </label>
                <input
                  id="signup-confirm"
                  type="password"
                  className={`form-control${errors.confirmPassword ? ' is-invalid' : ''}`}
                  placeholder="Re-enter password"
                  value={form.confirmPassword}
                  onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                />
                {errors.confirmPassword && <span className="form-error">{errors.confirmPassword}</span>}
              </div>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '0.35rem' }} disabled={submitting}>
              {submitting ? <Loader2 size={17} /> : <UserPlus size={17} />}
              {submitting ? 'Creating Account...' : 'Sign Up'}
            </button>
          </form>

          <p style={{ textAlign: 'center', fontSize: '0.88rem', color: 'var(--slate-600)', marginTop: '1.25rem' }}>
            Already have an account?{' '}
            <Link to="/login" style={{ color: 'var(--blue-700)', fontWeight: 600 }}>
              Login
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
