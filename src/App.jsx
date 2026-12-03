import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Link } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Assistance from './pages/Assistance';
import RequestAssistance from './pages/RequestAssistance';
import Directory from './pages/Directory';
import TrackRequest from './pages/TrackRequest';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import AdminDashboard from './pages/AdminDashboard';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function NotFound() {
  return (
    <section className="section" style={{ textAlign: 'center', minHeight: '60vh', display: 'grid', placeItems: 'center' }}>
      <div className="container">
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.6rem' }}>Page Not Found</h1>
        <p style={{ color: 'var(--slate-600)', marginBottom: '1.5rem' }}>
          The requested Sahayak AI page does not exist.
        </p>
        <Link to="/" className="btn btn-primary">
          Return Home
        </Link>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="app-shell">
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/assistance" element={<Assistance />} />
              <Route path="/request" element={<RequestAssistance />} />
              <Route path="/directory" element={<Directory />} />
              <Route path="/track" element={<TrackRequest />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </AppProvider>
  );
}
