import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function WhyIntegrate() {
  const [notice, setNotice] = useState("");
  const [dialog, setDialog] = useState("");
  const [analytics, setAnalytics] = useState(false);
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <div className="wyi-page">
      <header className="wyi-header"><Link className="wyi-brand" to="/">Alchemize Technologies</Link></header>
      <main className="wyi-main">
        <section className="wyi-card">
          <h1>Sign in</h1>
          <p>or <button className="wyi-link" onClick={() => setDialog("Create an account")}>create an account</button></p>
          <div className="wyi-alert"><strong>Your authentication has expired</strong><p>Please log in again to continue.</p></div>
          <p className="wyi-preview">Frontend preview of the supplied sign-in screen. No real authentication or email submission is enabled.</p>
          <form onSubmit={e => { e.preventDefault(); setNotice("Authentication is not connected. No email was sent or saved."); }}>
            <label htmlFor="wyi-email">Email</label>
            <input id="wyi-email" type="email" placeholder="name@example.com" required autoComplete="off" />
            <button className="wyi-primary" type="submit">Continue</button>
            {notice && <p role="status" className="wyi-preview">{notice}</p>}
          </form>
          <div className="wyi-demo"><h2>See how Alchemize Technologies can help you achieve your growth goals.</h2><button className="wyi-link" onClick={() => window.location.assign("/demo")}>Get a demo</button></div>
          <Link className="wyi-back" to="/cloudstoragedata">← Back to Cloud Data Storage Integrations</Link>
        </section>
      </main>
      <footer className="wyi-footer"><p>©2026 Alchemize Technologies. All Rights Reserved.</p><button className="wyi-link" onClick={() => setDialog("Privacy Policy")}>Privacy Policy</button><button className="wyi-link" onClick={() => setDialog("Manage Cookies")}>Manage Cookies</button></footer>
      {dialog && <div className="wyi-overlay" onClick={() => setDialog("")}><section className="wyi-dialog" role="dialog" aria-modal="true" aria-label={dialog} onClick={e => e.stopPropagation()}><h2>{dialog}</h2>{dialog === "Manage Cookies" ? <><label><input type="checkbox" checked disabled /> Essential cookies</label><label><input type="checkbox" checked={analytics} onChange={e => setAnalytics(e.target.checked)} /> Analytics preference (local preview)</label><button className="wyi-primary" onClick={() => { try { localStorage.setItem("wyi-analytics", String(analytics)); } catch {} setDialog(""); }}>Save preferences</button></> : <p>This service is not connected yet.</p>}<button className="wyi-link" onClick={() => setDialog("")}>Close</button></section></div>}
    </div>
  );
}
