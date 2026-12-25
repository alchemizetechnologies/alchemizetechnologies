
import React, { useState } from "react";


export default function SalesMethodologyScoring() {
  const [chatOpen, setChatOpen] = useState(false);
  const [cookieOpen, setCookieOpen] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const saveCookies = (acceptAll = false) => {
    localStorage.setItem(
      "cookiePreferences",
      JSON.stringify({
        necessary: true,
        analytics: acceptAll || analytics,
        marketing: acceptAll || marketing,
      })
    );
    setCookieOpen(false);
  };

  const sendMessage = (e) => {
    e.preventDefault();

    if (!message.trim()) return;

    setMessages((previous) => [
      ...previous,
      { type: "user", text: message },
      {
        type: "bot",
        text: "Thanks for your message! How can we help you get started?",
      },
    ]);

    setMessage("");
  };

  return (
    <div className="sms-page">

      {/* Header */}
      <header className="sms-header">
        <a href="/" className="sms-logo">
          Alchemize<span>✦</span>
        </a>

        <div className="sms-login">
          Already have an account?
          <a href="/login"> Sign in</a>
        </div>
      </header>

      {/* Main Section */}
      <main className="sms-main">

        {/* Left Section */}
        <section className="sms-content">
          <span className="sms-tag">
            SMART SALES SOFTWARE
          </span>

          <h1>
            Turn better insights into
            <span> better sales.</span>
          </h1>

          <p className="sms-description">
            Streamline your sales process, qualify opportunities,
            and build stronger customer relationships with
            intelligent sales methodology scoring.
          </p>

          <div className="sms-benefits">
            {[
              "Identify and prioritize high-quality leads",
              "Measure and improve sales performance",
              "Manage your entire sales pipeline",
              "Get actionable insights in one place",
            ].map((item) => (
              <div className="sms-benefit" key={item}>
                <span>✓</span>
                {item}
              </div>
            ))}
          </div>

          {/* Preview Dashboard */}
          <div className="sms-preview">
            <div className="sms-preview-header">
              <div>
                <small>SALES OVERVIEW</small>
                <h3>Methodology Score</h3>
              </div>
              <span className="sms-growth">↗ 12.8%</span>
            </div>

            <div className="sms-score">
              86<span>/100</span>
            </div>

            {[
              ["Lead qualification", 92],
              ["Customer engagement", 85],
              ["Deal readiness", 78],
            ].map(([name, value]) => (
              <div className="sms-metric" key={name}>
                <div className="sms-metric-label">
                  <span>{name}</span>
                  <strong>{value}%</strong>
                </div>
                <div className="sms-progress">
                  <div style={{ width: `${value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Signup Form */}
        <section className="sms-signup">
          {!submitted ? (
            <>
              <span className="sms-form-tag">
                GET STARTED FOR FREE
              </span>

              <h2>Create your free account</h2>

              <p className="sms-form-description">
                No credit card required. Get started in minutes.
              </p>

              <form onSubmit={handleSubmit}>

                <div className="sms-form-row">
                  <div className="sms-field">
                    <label htmlFor="sms-first-name">
                      First name *
                    </label>
                    <input
                      id="sms-first-name"
                      name="firstName"
                      placeholder="First name"
                      value={form.firstName}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="sms-field">
                    <label htmlFor="sms-last-name">
                      Last name *
                    </label>
                    <input
                      id="sms-last-name"
                      name="lastName"
                      placeholder="Last name"
                      value={form.lastName}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="sms-field">
                  <label htmlFor="sms-email">
                    Email address *
                  </label>
                  <input
                    id="sms-email"
                    type="email"
                    name="email"
                    placeholder="you@company.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <button className="sms-primary" type="button" onClick={() => window.location.assign("/signup")}>
                  Get started free →
                </button>
              </form>

              <div className="sms-separator">
                <span></span>
                <p>Already registered?</p>
                <span></span>
              </div>

              <a className="sms-signin-button" href="/login">
                Sign in to your account
              </a>

              <p className="sms-terms">
                By continuing, you agree to our{" "}
                <a href="/terms">Terms of Service</a> and{" "}
                <a href="/privacy">Privacy Policy.</a>
              </p>

              <div className="sms-secure">
                🔒 Your information is secure.
              </div>
            </>
          ) : (
            <div className="sms-success">
              <div className="sms-success-icon">✓</div>
              <h2>Welcome, {form.firstName}!</h2>
              <p>Your signup form has been completed.</p>
              <p>Account creation requires backend integration.</p>

              <button
                className="sms-primary"
                onClick={() => setSubmitted(false)}
              >
                Back to signup
              </button>
            </div>
          )}
        </section>
      </main>

      {/* Footer */}
      <footer className="sms-footer">
        <p>
          © {new Date().getFullYear()} Alchemize Technologies.
          All rights reserved.
        </p>

        <div>
          <a href="/privacy">Privacy Policy</a>
          <button onClick={() => setCookieOpen(true)}>
            Manage Cookies
          </button>
        </div>
      </footer>

      {/* Cookie Modal */}
      {cookieOpen && (
        <div
          className="sms-overlay"
          onClick={() => setCookieOpen(false)}
        >
          <div
            className="sms-cookie-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="sms-close"
              onClick={() => setCookieOpen(false)}
              aria-label="Close cookie settings"
            >
              ×
            </button>

            <h2>Cookie preferences</h2>
            <p>
              Choose how we use cookies to improve your experience.
            </p>

            <div className="sms-cookie-option">
              <div>
                <strong>Necessary cookies</strong>
                <p>Required for website functionality.</p>
              </div>
              <input type="checkbox" checked disabled />
            </div>

            <div className="sms-cookie-option">
              <div>
                <strong>Analytics cookies</strong>
                <p>Help us understand website performance.</p>
              </div>
              <input
                type="checkbox"
                checked={analytics}
                onChange={(e) => setAnalytics(e.target.checked)}
              />
            </div>

            <div className="sms-cookie-option">
              <div>
                <strong>Marketing cookies</strong>
                <p>Personalize content and recommendations.</p>
              </div>
              <input
                type="checkbox"
                checked={marketing}
                onChange={(e) => setMarketing(e.target.checked)}
              />
            </div>

            <button
              className="sms-primary"
              onClick={() => saveCookies(true)}
            >
              Accept all cookies
            </button>

            <button
              className="sms-secondary"
              onClick={() => saveCookies()}
            >
              Save preferences
            </button>
          </div>
        </div>
      )}

      {/* Floating Chat Widget */}
      {chatOpen && (
        <aside className="sms-chat-panel">
          <div className="sms-chat-header">
            <div className="sms-chat-avatar">✦</div>
            <div>
              <strong>Alchemize Assistant</strong>
              <small>Here to help you</small>
            </div>

            <button
              onClick={() => setChatOpen(false)}
              aria-label="Close chat"
            >
              ×
            </button>
          </div>

          <div className="sms-chat-body">
            <div className="sms-message bot">
              Hi there! 👋 Welcome to Alchemize.
              How can we help you today?
            </div>

            {messages.map((item, index) => (
              <div
                className={`sms-message ${item.type}`}
                key={index}
              >
                {item.text}
              </div>
            ))}
          </div>

          <form className="sms-chat-input" onSubmit={sendMessage}>
            <input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write a message..."
            />
            <button type="submit" aria-label="Send message">
              ➤
            </button>
          </form>

          <div className="sms-chat-footer">
            Powered by Alchemize
          </div>
        </aside>
      )}

      <button
        className="sms-chat-toggle"
        onClick={() => setChatOpen(!chatOpen)}
        aria-label="Toggle chat"
      >
        {chatOpen ? "×" : (
          <svg
            width="27"
            height="27"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H4l2-4A8.5 8.5 0 1 1 21 11.5Z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <circle cx="9" cy="11" r="1" fill="currentColor" />
            <circle cx="13" cy="11" r="1" fill="currentColor" />
            <circle cx="17" cy="11" r="1" fill="currentColor" />
          </svg>
        )}
      </button>
    </div>
  );
}
