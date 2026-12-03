import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogIn, AlertTriangle, HandHeart, Loader2 } from 'lucide-react';
import { authApi } from '../services/api';
import { useAppContext } from '../context/AppContext';

export default function Login() {
  const navigate = useNavigate();
  const { setAuthenticatedSession } = useAppContext();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const next = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!password || password.length < 6) {
      next.password = 'Password must be at least 6 characters.';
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
      const data = await authApi.login({ email: email.trim(), password });
      setAuthenticatedSession(data.token, data.user);
      if (data.user?.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/dashboard');
      }
    } catch (err) {
      setServerError(err.message || 'Login failed. Please check your credentials.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="section section-soft" style={{ minHeight: '78vh', display: 'grid', placeItems: 'center' }}>
      <div className="container" style={{ maxWidth: '460px' }}>
        <div className="card" style={{ padding: '2rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
            <div className="brand-mark" style={{ margin: '0 auto 0.85rem' }}>
              <HandHeart size={22} />
            </div>
            <h1 style={{ fontSize: '1.6rem', marginBottom: '0.3rem' }}>Welcome Back</h1>
            <p style={{ fontSize: '0.9rem', color: 'var(--slate-600)' }}>
              Sign in to access your Sahayak AI requests and dashboard
            </p>
          </div>

          {serverError && (
            <div className="alert-box alert-warning" style={{ marginBottom: '1.25rem', fontSize: '0.86rem' }}>
              <AlertTriangle size={17} style={{ flexShrink: 0 }} />
              <span>{serverError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label" htmlFor="login-email">
                Email
              </label>
              <input
                id="login-email"
                type="email"
                className={`form-control${errors.email ? ' is-invalid' : ''}`}
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              {errors.email && <span className="form-error">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="login-password">
                Password
              </label>
              <input
                id="login-password"
                type="password"
                className={`form-control${errors.password ? ' is-invalid' : ''}`}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              {errors.password && <span className="form-error">{errors.password}</span>}
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '0.25rem' }} disabled={submitting}>
              {submitting ? <Loader2 size={17} /> : <LogIn size={17} />}
              {submitting ? 'Signing In...' : 'Login'}
            </button>
          </form>

          <p style={{ textAlign: 'center', fontSize: '0.88rem', color: 'var(--slate-600)', marginTop: '1.25rem' }}>
            Don&apos;t have an account?{' '}
            <Link to="/signup" style={{ color: 'var(--blue-700)', fontWeight: 600 }}>
              Sign Up
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
