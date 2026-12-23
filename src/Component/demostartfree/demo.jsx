import { useState } from "react";

const privacyUrl = "https://legal.hubspot.com/privacy-policy";

export default function Demo() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="dsf-page">
      <header className="dsf-header">
        <a className="dsf-wordmark" href="https://www.hubspot.com/" aria-label="Alchemize Technologies">
          <span className="dsf-mark" aria-hidden="true">◉</span>
          Alchemize Technologies
        </a>
        <a className="dsf-phone" href="tel:+18884827768">+1 888 482 7768</a>
      </header>

      <main className="dsf-demo-main">
        <section className="dsf-demo-card">
          <h1>Let&apos;s book your free Alchemize Technologies demo!</h1>
          <p>Tell us where to send your demo details</p>
          <form onSubmit={handleSubmit}>
            <label htmlFor="dsf-demo-email">Email</label>
            <input
              id="dsf-demo-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="name@company.com"
              required
            />
            <p className="dsf-privacy-copy">
              <a href={privacyUrl} target="_blank" rel="noreferrer">Privacy Policy</a>
            </p>
            <button type="submit">Next</button>
            {submitted && (
              <p className="dsf-form-status" role="status">
                Demo requests are not connected yet. Your email has not been sent.
              </p>
            )}
          </form>
        </section>
      </main>

      <footer className="dsf-footer">
        <p>Copyright © 2026 Alchemize Technologies.</p>
        <nav aria-label="Legal">
          <a href="https://legal.hubspot.com/legal-center">Legal Center</a>
          <a href={privacyUrl}>Privacy Policy</a>
          <a href="https://legal.hubspot.com/security">Security</a>
          <a href="https://legal.hubspot.com/website-accessibility">Website Accessibility</a>
          <a href="https://offers.hubspot.com/crm-platform-demo">Manage Cookies</a>
        </nav>
      </footer>
    </div>
  );
}