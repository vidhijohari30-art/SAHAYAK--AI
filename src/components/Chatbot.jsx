import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Bot,
  Send,
  Trash2,
  Languages,
  PhoneCall,
  AlertTriangle,
  CheckCircle2,
  ArrowRight,
  X,
  UserCheck,
  MapPin,
  LocateFixed,
  Building2
} from 'lucide-react';
import { CHATBOT_LANGUAGES } from '../data/chatbotData';
import { chatApi, escalationApi } from '../services/api';
import { getUrgencyClass } from './RequestCard';

const SUPPORTED_CHAT_LANGUAGES = [
  ...CHATBOT_LANGUAGES.slice(0, 2),
  {
    code: 'pa',
    name: 'Punjabi (ਪੰਜਾਬੀ)',
    welcome:
      'ਸਤ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਂ ਸਹਾਇਕ AI ਹਾਂ। ਆਪਣੀ ਸਮੱਸਿਆ ਸਾਂਝੀ ਕਰੋ — ਮੈਂ ਤੁਹਾਡੀ ਲੋੜ, ਜ਼ਰੂਰੀ ਪੱਧਰ ਅਤੇ ਢੁਕਵੀਂ ਸਹਾਇਤਾ ਲੱਭਣ ਵਿੱਚ ਮਦਦ ਕਰਾਂਗਾ।',
    placeholder: 'ਆਪਣੀ ਸਮੱਸਿਆ ਇੱਥੇ ਲਿਖੋ (ਜਿਵੇਂ: "ਪੰਜਾਬ ਵਿੱਚ ਰਾਸ਼ਨ ਜਾਂ ਡਾਕਟਰੀ ਮਦਦ ਚਾਹੀਦੀ ਹੈ")...',
    suggestions: [
      'ਮੈਨੂੰ ਪੰਜਾਬ ਵਿੱਚ ਪਰਿਵਾਰ ਲਈ ਰਾਸ਼ਨ ਅਤੇ ਭੋਜਨ ਸਹਾਇਤਾ ਚਾਹੀਦੀ ਹੈ',
      'ਤੇਜ਼ ਬੁਖਾਰ ਲਈ ਤੁਰੰਤ ਡਾਕਟਰੀ ਮਦਦ ਚਾਹੀਦੀ ਹੈ',
      'ਬੱਚੇ ਦੀ ਪੜ੍ਹਾਈ ਅਤੇ ਵਜ਼ੀਫ਼ੇ ਲਈ ਮਦਦ ਚਾਹੀਦੀ ਹੈ',
      'ਬਜ਼ੁਰਗਾਂ ਦੀ ਦੇਖਭਾਲ ਲਈ ਸਹਾਇਤਾ ਚਾਹੀਦੀ ਹੈ'
    ]
  },
  ...CHATBOT_LANGUAGES.slice(2)
];

export default function Chatbot() {
  const [languageCode, setLanguageCode] = useState('en');
  const currentLang =
    SUPPORTED_CHAT_LANGUAGES.find((l) => l.code === languageCode) || SUPPORTED_CHAT_LANGUAGES[0];

  const [messages, setMessages] = useState([
    {
      id: 'welcome-1',
      sender: 'ai',
      isAnalysis: false,
      text: 'Hello! I am Sahayak AI. Describe your situation in English, Hindi, Punjabi, or another supported language, and I will analyze the category, urgency, next steps, and matching support organizations.',
      timestamp: 'Now'
    }
  ]);
  const [input, setInput] = useState('');
  const [city, setCity] = useState('');
  const [coords, setCoords] = useState(null);
  const [locationStatus, setLocationStatus] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const [showHumanModal, setShowHumanModal] = useState(false);
  const [humanSubmitted, setHumanSubmitted] = useState(false);
  const [humanSubmitting, setHumanSubmitting] = useState(false);
  const [humanError, setHumanError] = useState('');
  const [callbackPhone, setCallbackPhone] = useState('');
  const [escalationReason, setEscalationReason] = useState('');

  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleLanguageChange = (nextCode) => {
    setLanguageCode(nextCode);
    const langObj =
      SUPPORTED_CHAT_LANGUAGES.find((l) => l.code === nextCode) || SUPPORTED_CHAT_LANGUAGES[0];
    setMessages((prev) => [
      ...prev,
      {
        id: `lang-${Date.now()}`,
        sender: 'ai',
        isAnalysis: false,
        text: langObj.welcome,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  const handleClearChat = () => {
    setIsTyping(false);
    setMessages([
      {
        id: `welcome-${Date.now()}`,
        sender: 'ai',
        isAnalysis: false,
        text: currentLang.welcome,
        timestamp: 'Now'
      }
    ]);
  };

  const handleRequestLocation = () => {
    if (!navigator.geolocation) {
      setLocationStatus('Geolocation is not supported in this browser. Please enter your city manually.');
      return;
    }
    setLocationStatus('Requesting location permission...');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({
          lat: Number(pos.coords.latitude.toFixed(5)),
          lng: Number(pos.coords.longitude.toFixed(5))
        });
        setLocationStatus('Location permission granted for nearby organization matching.');
      },
      () => {
        setLocationStatus('Location permission declined. Enter your city/state manually below.');
      }
    );
  };

  const sendMessage = async (textToSend) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isTyping) return;

    const userMsg = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: trimmed,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const historyForBackend = messages
      .filter((m) => !m.isError)
      .slice(-6)
      .map((m) => ({
        sender: m.sender,
        text: m.text || m.problemSummary || m.empatheticReply || ''
      }));

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    try {
      const data = await chatApi.sendMessage({
        message: trimmed,
        preferredLanguage: currentLang.name,
        city: city.trim(),
        coordinates: coords,
        history: historyForBackend
      });

      setMessages((prev) => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          sender: 'ai',
          isAnalysis: true,
          ...data,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } catch (err) {
      const safetyAlert = err.data?.safetyAlert || null;
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          sender: 'ai',
          isAnalysis: false,
          isError: true,
          text: err.message || 'Unable to connect to Gemini AI service right now.',
          safetyAlert,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleHumanCallback = async (e) => {
    e.preventDefault();
    if (!callbackPhone.trim() || !escalationReason.trim()) {
      setHumanError('Please provide both your phone number and a brief reason.');
      return;
    }
    setHumanSubmitting(true);
    setHumanError('');
    try {
      await escalationApi.create({
        escalationReason: escalationReason.trim(),
        urgencyLevel: 'High',
        callbackPhone: callbackPhone.trim(),
        preferredLanguage: currentLang.name
      });
      setHumanSubmitted(true);
    } catch (err) {
      setHumanError(err.message || 'Failed to log escalation request.');
    } finally {
      setHumanSubmitting(false);
    }
  };

  return (
    <>
      <div className="chatbot-container">
        <div className="chatbot-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '12px',
                background: 'rgba(255,255,255,0.16)',
                display: 'grid',
                placeItems: 'center'
              }}
            >
              <Bot size={22} />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '1rem' }}>
                Sahayak AI Assistant <span className="badge badge-teal" style={{ marginLeft: '0.35rem' }}>Gemini AI Backend</span>
              </div>
              <div style={{ fontSize: '0.78rem', opacity: 0.88 }}>
                Multilingual triage, urgency safety rules &amp; organization matching
              </div>
            </div>
          </div>

          <div className="chatbot-controls">
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.82rem' }}>
              <Languages size={15} />
              <select
                className="chatbot-select"
                value={languageCode}
                onChange={(e) => handleLanguageChange(e.target.value)}
                aria-label="Select chat language"
              >
                {SUPPORTED_CHAT_LANGUAGES.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.name}
                  </option>
                ))}
              </select>
            </label>

            <button
              type="button"
              className="btn btn-sm"
              style={{ background: 'rgba(255,255,255,0.16)', color: '#fff', border: '1px solid rgba(255,255,255,0.28)' }}
              onClick={() => {
                setHumanSubmitted(false);
                setHumanError('');
                setCallbackPhone('');
                setEscalationReason('');
                setShowHumanModal(true);
              }}
            >
              <PhoneCall size={15} />
              Talk to a Human
            </button>

            <button
              type="button"
              className="btn btn-sm"
              style={{ background: 'rgba(255,255,255,0.12)', color: '#fff', border: '1px solid rgba(255,255,255,0.2)' }}
              onClick={handleClearChat}
              title="Clear conversation"
            >
              <Trash2 size={15} />
              Clear
            </button>
          </div>
        </div>

        {/* Optional Location Context Bar */}
        <div
          style={{
            padding: '0.55rem 1.25rem',
            background: '#fff',
            borderBottom: '1px solid var(--slate-200)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: '0.6rem',
            fontSize: '0.82rem'
          }}
        >
          <MapPin size={15} color="#0d9488" />
          <input
            type="text"
            className="form-control"
            style={{ maxWidth: '220px', padding: '0.35rem 0.65rem', fontSize: '0.83rem' }}
            placeholder="Your City / State (optional)"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            aria-label="City or state for recommendations"
          />
          <button
            type="button"
            className="btn btn-sm btn-outline"
            style={{ padding: '0.32rem 0.7rem', fontSize: '0.78rem' }}
            onClick={handleRequestLocation}
          >
            <LocateFixed size={14} />
            Use My Location
          </button>
          {locationStatus && (
            <span style={{ color: 'var(--slate-500)' }}>{locationStatus}</span>
          )}
        </div>

        <div className="chatbot-messages">
          {messages.map((msg) => (
            <div key={msg.id} className={`chat-row ${msg.sender}`}>
              <div className={`chat-avatar ${msg.sender}`} aria-hidden="true">
                {msg.sender === 'ai' ? <Bot size={18} /> : 'You'}
              </div>

              <div className={`chat-bubble ${msg.sender}`}>
                {msg.isError ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    <div className="alert-box alert-warning" style={{ padding: '0.75rem' }}>
                      <AlertTriangle size={17} style={{ flexShrink: 0 }} />
                      <span>{msg.text}</span>
                    </div>
                    {msg.safetyAlert && (
                      <div style={{ background: 'var(--red-50)', border: '1px solid #fecaca', borderRadius: '10px', padding: '0.85rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem' }}>
                          <span className="badge urgency-emergency">Emergency Safety Alert</span>
                        </div>
                        <ul style={{ paddingLeft: '1.15rem', fontSize: '0.86rem', color: 'var(--slate-800)', marginBottom: '0.6rem' }}>
                          {msg.safetyAlert.emergencyGuidance?.map((g, idx) => (
                            <li key={idx}>{g}</li>
                          ))}
                        </ul>
                        {msg.safetyAlert.emergencyContacts?.contacts && (
                          <div style={{ fontSize: '0.83rem', color: 'var(--red-600)', fontWeight: 600 }}>
                            {msg.safetyAlert.emergencyContacts.contacts
                              .map((c) => `${c.label}: ${c.number}`)
                              .join(' • ')}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ) : !msg.isAnalysis ? (
                  <div>
                    <p>{msg.text}</p>
                    <div style={{ fontSize: '0.72rem', opacity: 0.65, marginTop: '0.4rem' }}>
                      {msg.timestamp}
                    </div>
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
                      <span className="badge badge-teal">
                        Language: {msg.detectedLanguage}
                      </span>
                      <span className={`badge ${getUrgencyClass(msg.urgencyLevel)}`}>
                        Urgency: {msg.urgencyLevel}
                      </span>
                    </div>

                    {msg.empatheticReply && (
                      <p style={{ fontSize: '0.93rem', color: 'var(--slate-800)' }}>{msg.empatheticReply}</p>
                    )}

                    {msg.emergencyContacts && (
                      <div style={{ background: 'var(--red-50)', border: '1px solid #fecaca', borderRadius: '10px', padding: '0.85rem' }}>
                        <div style={{ fontWeight: 700, fontSize: '0.85rem', color: 'var(--red-600)', marginBottom: '0.35rem' }}>
                          Emergency Guidance &amp; Official Contacts
                        </div>
                        <ul style={{ paddingLeft: '1.15rem', fontSize: '0.84rem', color: 'var(--slate-700)', marginBottom: '0.5rem' }}>
                          {msg.emergencyGuidance?.map((step, i) => (
                            <li key={i}>{step}</li>
                          ))}
                        </ul>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '0.4rem' }}>
                          {msg.emergencyContacts.contacts.map((c) => (
                            <span key={c.number} className="badge urgency-emergency">
                              {c.label}: {c.number}
                            </span>
                          ))}
                        </div>
                        <div style={{ fontSize: '0.76rem', color: 'var(--slate-600)' }}>
                          {msg.emergencyContacts.disclaimer}
                        </div>
                      </div>
                    )}

                    <div style={{ background: 'var(--slate-50)', border: '1px solid var(--slate-200)', borderRadius: '10px', padding: '0.8rem' }}>
                      <div style={{ fontSize: '0.78rem', color: 'var(--slate-500)', fontWeight: 700 }}>
                        PROBLEM SUMMARY
                      </div>
                      <div style={{ fontSize: '0.9rem', color: 'var(--slate-800)', marginBottom: '0.55rem' }}>
                        {msg.problemSummary}
                      </div>

                      <div style={{ fontSize: '0.78rem', color: 'var(--slate-500)', fontWeight: 700 }}>
                        ASSISTANCE CATEGORY
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginTop: '0.25rem' }}>
                        {(msg.recommendedSupportCategories || [msg.intentCategory]).map((cat) => (
                          <span key={cat} className="badge badge-blue">
                            {cat}
                          </span>
                        ))}
                      </div>
                    </div>

                    {msg.recommendedNextSteps?.length > 0 && (
                      <div>
                        <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--slate-700)', marginBottom: '0.35rem' }}>
                          Recommended Next Steps:
                        </div>
                        <ul style={{ paddingLeft: '1.15rem', fontSize: '0.88rem', color: 'var(--slate-600)', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                          {msg.recommendedNextSteps.map((step, i) => (
                            <li key={i}>{step}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {msg.recommendedOrganizations?.length > 0 && (
                      <div>
                        <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--slate-700)', marginBottom: '0.4rem' }}>
                          Recommended Organizations:
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                          {msg.recommendedOrganizations.map((org) => (
                            <div
                              key={org._id}
                              style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                gap: '0.5rem',
                                padding: '0.55rem 0.75rem',
                                borderRadius: '8px',
                                background: 'var(--blue-50)',
                                border: '1px solid var(--blue-100)',
                                fontSize: '0.82rem'
                              }}
                            >
                              <div>
                                <div style={{ fontWeight: 700, color: 'var(--blue-900)' }}>
                                  <Building2 size={13} style={{ verticalAlign: 'middle', marginRight: '0.3rem' }} />
                                  {org.name}
                                </div>
                                <div style={{ color: 'var(--slate-600)' }}>
                                  {org.city}, {org.state} • {org.contactNumber}
                                </div>
                              </div>
                              <span className={org.verificationStatus === 'Verified' ? 'badge badge-teal' : 'badge badge-demo'}>
                                {org.verificationStatus}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', paddingTop: '0.35rem' }}>
                      <Link
                        to={`/request?category=${encodeURIComponent(msg.intentCategory)}&urgency=${encodeURIComponent(msg.urgencyLevel)}`}
                        className="btn btn-sm btn-primary"
                      >
                        Submit Formal Request
                        <ArrowRight size={14} />
                      </Link>
                      <Link
                        to={`/directory?category=${encodeURIComponent(msg.intentCategory)}`}
                        className="btn btn-sm btn-secondary"
                      >
                        Browse Directory
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="chat-row ai">
              <div className="chat-avatar ai" aria-hidden="true">
                <Bot size={18} />
              </div>
              <div className="chat-bubble ai">
                <div className="typing-dots" aria-label="Sahayak AI is analyzing">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        <div className="chatbot-suggestions">
          <span style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--slate-500)', alignSelf: 'center', marginRight: '0.25rem' }}>
            Try asking:
          </span>
          {currentLang.suggestions.map((q) => (
            <button
              key={q}
              type="button"
              className="suggestion-chip"
              onClick={() => sendMessage(q)}
            >
              {q}
            </button>
          ))}
        </div>

        <form className="chatbot-input-bar" onSubmit={handleSubmit}>
          <input
            type="text"
            className="form-control"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={currentLang.placeholder}
            aria-label="Message Sahayak AI"
          />
          <button type="submit" className="btn btn-primary" disabled={!input.trim() || isTyping}>
            <Send size={17} />
            Send
          </button>
        </form>
      </div>

      {showHumanModal && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Talk to a Human">
          <div className="modal-panel">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                <UserCheck size={22} color="#0d9488" />
                <h3>Request Human Coordinator Support</h3>
              </div>
              <button
                type="button"
                className="btn btn-sm btn-outline"
                onClick={() => setShowHumanModal(false)}
                aria-label="Close modal"
              >
                <X size={16} />
              </button>
            </div>

            <div className="alert-box alert-info" style={{ marginBottom: '1rem' }}>
              <AlertTriangle size={18} style={{ flexShrink: 0 }} />
              <span>
                Submitting this form creates an escalation ticket for administrator review. For
                immediate life-threatening emergencies in India, call <strong>112</strong> directly.
              </span>
            </div>

            {humanError && (
              <div className="alert-box alert-warning" style={{ marginBottom: '1rem' }}>
                <span>{humanError}</span>
              </div>
            )}

            {humanSubmitted ? (
              <div className="alert-box alert-success" style={{ flexDirection: 'column', gap: '0.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700 }}>
                  <CheckCircle2 size={18} /> Escalation Ticket Logged
                </div>
                <p>
                  Your escalation request for <strong>{callbackPhone}</strong> ({currentLang.name})
                  has been saved to the coordinator queue. An administrator must review and assign
                  it before a human response occurs.
                </p>
                <button
                  type="button"
                  className="btn btn-sm btn-teal"
                  style={{ marginTop: '0.5rem' }}
                  onClick={() => setShowHumanModal(false)}
                >
                  Return to Chat
                </button>
              </div>
            ) : (
              <form onSubmit={handleHumanCallback} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label" htmlFor="callback-phone">
                    Phone Number
                  </label>
                  <input
                    id="callback-phone"
                    type="tel"
                    className="form-control"
                    placeholder="+91 90000-00000"
                    value={callbackPhone}
                    onChange={(e) => setCallbackPhone(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="escalation-reason">
                    Reason for Human Assistance
                  </label>
                  <textarea
                    id="escalation-reason"
                    rows={3}
                    className="form-control"
                    placeholder="Briefly explain what kind of human help you need..."
                    value={escalationReason}
                    onChange={(e) => setEscalationReason(e.target.value)}
                    required
                  />
                </div>
                <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() => setShowHumanModal(false)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary" disabled={humanSubmitting}>
                    {humanSubmitting ? 'Submitting...' : 'Submit Escalation'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
