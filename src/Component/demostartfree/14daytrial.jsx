import { useState } from "react";

export default function FourteenDayTrial() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <main className="trial14-page">
      <section className="trial14-card">
        <a className="trial14-brand" href="/" aria-label="Alchemize Technologies">
          <span className="trial14-brand-mark" aria-hidden="true">A</span>
          <span>Alchemize Technologies</span>
        </a>

        <h1>Create your account</h1>
        <p className="trial14-subtitle">100% free. No credit card needed.</p>

        <div className="trial14-divider"><span>OR</span></div>

        <form className="trial14-form" onSubmit={handleSubmit}>
          <label htmlFor="trial14-email">Email</label>
          <input
            id="trial14-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="name@company.com"
            required
          />

          <label htmlFor="trial14-password">Password</label>
          <input
            id="trial14-password"
            name="password"
            type="password"
            autoComplete="new-password"
            required
          />

          <p className="trial14-legal">
            By continuing, you acknowledge Alchemize Technologies&apos;{" "}
            <a href="/privacy-policy">Privacy Policy</a> and agree to get occasional
            product updates and promotional emails.
          </p>

          <button type="submit">Continue</button>
          {submitted && (
            <p className="trial14-status" role="status">
              Account creation is not connected yet. Your information has not been sent.
            </p>
          )}
        </form>

        <p className="trial14-signin">
          Have an account? <a href="/login">Sign in</a>
        </p>
      </section>

      <footer className="trial14-footer">
        <a href="#cookie-settings">Manage Cookies</a>
      </footer>
    </main>
  );
}
