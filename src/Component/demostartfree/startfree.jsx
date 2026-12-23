import { useState } from "react";

const privacyUrl = "https://legal.hubspot.com/privacy-policy";

export default function StartFree() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <main className="sfs-page">
      <section className="sfs-card">
        <a className="sfs-logo" href="https://www.hubspot.com/" aria-label="Alchemize Technologies">
          Alchemize Technologies
        </a>
        <h1>Create your account</h1>
        <p className="sfs-subtitle">100% free. No credit card needed.</p>

        <div className="sfs-divider"><span>OR</span></div>

        <form onSubmit={handleSubmit}>
          <label htmlFor="sfs-email">Email</label>
          <input
            id="sfs-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="name@company.com"
            required
          />
          <label htmlFor="sfs-password">Password</label>
          <input
            id="sfs-password"
            name="password"
            type="password"
            autoComplete="new-password"
            required
          />
          <p className="sfs-legal">
            By continuing, you acknowledge Alchemize Technologies&apos;{" "}
            <a href={privacyUrl} target="_blank" rel="noreferrer">Privacy Policy</a>
            {" "}and agree to get occasional product updates and promotional emails.
          </p>
          <button type="submit">Continue</button>
          {submitted && (
            <p className="sfs-form-status" role="status">
              Account creation is not connected yet. Your information has not been sent.
            </p>
          )}
        </form>

        <p className="sfs-signin">
          Have an account? <a href="https://app.hubspot.com/login">Sign in</a>
        </p>
      </section>
      <footer className="sfs-footer">
        <a href="https://app.hubspot.com/signup-hubspot/crm?step=landing_page">Manage Cookies</a>
      </footer>
    </main>
  );
}