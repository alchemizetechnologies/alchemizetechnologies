import React from "react";
import { Link } from "react-router-dom";

const SIGNUP = "/signup";

function PlatformIcon({ platform }) {
  return (
    <span className={`ca-platform-icon ca-${platform}`} aria-hidden="true">
      {platform === "facebook" ? (
        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 22v-9h3l.5-3.5H14V7.3c0-1 .3-1.7 1.8-1.7h1.9V2.5a23 23 0 0 0-2.8-.2c-2.8 0-4.7 1.7-4.7 4.8v2.4H7V13h3.2v9z" /></svg>
      ) : (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
      )}
    </span>
  );
}

const platforms = [
  { id: "facebook", name: "Facebook", subtitle: "Facebook Pages", description: "Bring your business Pages into one workspace and manage eligible publishing destinations without switching between tools.", items: ["Connect eligible business Pages", "Create and schedule supported posts", "Publish images and videos", "Manage multiple authorized Pages", "Review publishing history"], requirement: "You need sufficient access to manage the Facebook Page you want to connect." },
  { id: "instagram", name: "Instagram", subtitle: "Professional accounts", description: "Connect your brand's professional Instagram account to organize visual content and simplify your publishing workflow.", items: ["Connect eligible professional accounts", "Create and schedule supported media", "Publish eligible posts and reels", "Organize your visual content", "Review publishing history"], requirement: "Use an eligible professional account. A linked Facebook Page may be required depending on the authorization flow." },
];

const features = [
  ["01", "Content calendar", "Plan upcoming posts and schedule content for connected destinations."],
  ["02", "Multi-platform publishing", "Prepare content for Facebook and Instagram, subject to supported formats and permissions."],
  ["03", "Content library", "Upload and organize your own images and videos for future posts."],
  ["04", "Publishing history", "Review publishing results and track scheduled or failed posts."],
  ["05", "AI content studio", "Generate captions, images, videos and creative ideas.", true],
  ["06", "Campaign management", "Plan campaign schedules, budgets and objectives.", true],
  ["07", "Analytics & insights", "Explore reach, engagement and audience performance.", true],
  ["08", "Lead capture", "Organize potential customer leads from supported channels.", true],
  ["09", "Social monitoring & optimization", "Monitor activity and use insights to improve campaigns.", true],
];

const steps = [
  ["Create your workspace", "Get started with an Alchemize account and complete the required onboarding."],
  ["Choose a platform", "Open account settings and select Facebook or Instagram."],
  ["Authorize access", "Review the permissions on the official provider authorization screen."],
  ["Select your accounts", "Choose eligible Pages or professional accounts you are authorized to manage."],
  ["Start publishing", "Create and schedule supported content in your workspace."],
];

const questions = [
  ["Can I connect accounts without logging in?", "No. This overview is public, but actual account connections require an authenticated workspace."],
  ["Can I connect multiple accounts?", "Multiple eligible accounts can be managed subject to account limits, permissions and integration availability."],
  ["Do I need to share my social media password?", "No. Enter social media credentials only on the official provider authorization screen, not on this overview page."],
  ["Can I connect a personal Instagram account?", "The publishing integration is intended for eligible professional accounts. Personal accounts may need to be converted first."],
  ["Can I publish on Facebook and Instagram together?", "Supported content can be prepared for multiple eligible destinations. Format restrictions and granted permissions still apply."],
  ["What happens when an authorization expires?", "You may need to authorize the account again before publishing can continue."],
  ["Can I revoke access?", "You can revoke an app's authorization through the social platform's account settings. Workspace disconnect options depend on the implementation."],
];

function DashboardPreview() {
  return (
    <div className="ca-demo" aria-label="Illustrative connected accounts dashboard">
      <div className="ca-demo-top"><span><i/><i/><i/></span><span>Workspace preview</span><span className="ca-demo-label">DEMO</span></div>
      <div className="ca-demo-body">
        <aside className="ca-demo-sidebar" aria-hidden="true">
          <strong><span className="ca-brand-mark">A</span> Workspace</strong>
          {['Overview', 'Connected accounts', 'Content calendar', 'Media library', 'Publishing history'].map((item, i) => <span key={item} className={i === 1 ? 'ca-demo-selected' : ''}>{item}</span>)}
        </aside>
        <div className="ca-demo-main">
          <div className="ca-demo-heading"><div><small>WORKSPACE / INTEGRATIONS</small><h3>Connected accounts</h3><p>All your social channels in one place.</p></div><Link className="ca-mini-button" to={SIGNUP}>+ Add account</Link></div>
          <div className="ca-stats">{[['Total accounts', '3'], ['Active', '2'], ['Needs attention', '1']].map(([label, value]) => <div key={label}><small>{label}</small><strong>{value}</strong></div>)}</div>
          {[
            ['facebook', 'Demo Studio', 'Facebook Page', 'Connected'],
            ['instagram', '@demostudio', 'Professional account', 'Connected'],
            ['facebook', 'Demo Marketing', 'Facebook Page', 'Reconnect needed'],
          ].map(([platform, title, subtitle, status]) => (
            <div className="ca-demo-account" key={title}><PlatformIcon platform={platform}/><div><strong>{title}</strong><small>{subtitle}</small></div><span className={`ca-status ${status === 'Connected' ? '' : 'ca-status-warning'}`}>{status}</span></div>
          ))}
          <p className="ca-demo-note">Sample accounts and numbers only. No live account data.</p>
        </div>
      </div>
    </div>
  );
}

export default function ConnectAccount() {
  const [showLoginPopup, setShowLoginPopup] = React.useState(true);
  const [showLoginForm, setShowLoginForm] = React.useState(false);
  const [loginStatus, setLoginStatus] = React.useState("");

  function handleLogin(event) {
    event.preventDefault();
    setLoginStatus("Login is not connected yet. Your details have not been sent.");
  }

  return (
    <main className="ca-page">
      {showLoginPopup && (
        <div className="ca-login-overlay" role="presentation">
          <section className="ca-login-popup" role="dialog" aria-modal="true" aria-labelledby="ca-login-title">
            <button
              className="ca-login-close"
              type="button"
              aria-label="Close login popup"
              onClick={() => setShowLoginPopup(false)}
            >
              ×
            </button>
            <span className="ca-login-icon" aria-hidden="true">A</span>
            <p className="ca-login-kicker">SOCIAL ACCOUNT CONNECTION</p>
            <h2 id="ca-login-title">Login First</h2>
            {!showLoginForm ? (
              <>
                <p>Sign in to connect Facebook or Instagram and manage your social accounts.</p>
                <div className="ca-login-actions">
                  <button className="ca-button ca-primary" type="button" onClick={() => setShowLoginForm(true)}>Log in</button>
                  <button type="button" onClick={() => setShowLoginPopup(false)}>Continue exploring</button>
                </div>
              </>
            ) : (
              <form className="ca-login-form" onSubmit={handleLogin}>
                <label htmlFor="ca-login-email">Email</label>
                <input
                  id="ca-login-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="name@company.com"
                  required
                />
                <label htmlFor="ca-login-password">Password</label>
                <input
                  id="ca-login-password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                />
                <button className="ca-button ca-primary" type="submit">Continue</button>
                <button
                  className="ca-login-back"
                  type="button"
                  onClick={() => {
                    setShowLoginForm(false);
                    setLoginStatus("");
                  }}
                >
                  Back
                </button>
                {loginStatus && <p className="ca-login-status" role="status">{loginStatus}</p>}
              </form>
            )}
          </section>
        </div>
      )}

      <section className="ca-hero">
        <div className="ca-container ca-hero-grid">
          <div className="ca-hero-copy">
            <Link className="ca-back" to="/social-media-management">← Social media management</Link>
            <span className="ca-eyebrow"><span/> SOCIAL MEDIA INTEGRATIONS</span>
            <h1>Connect your accounts.<br/><em>Grow together.</em></h1>
            <p>Bring Facebook and Instagram into one powerful workspace. Create, schedule and manage your social content without switching between platforms.</p>
            <div className="ca-actions"><Link to={SIGNUP} className="ca-button ca-primary">Connect your accounts <span aria-hidden="true">→</span></Link><a href="#ca-platforms" className="ca-button ca-secondary">Explore integrations</a></div>
            <div className="ca-trust"><span>✓ Official authorization flow</span><span>✓ No password sharing</span></div>
          </div>
          <div className="ca-hero-visual">
            <span className="ca-visual-label">YOUR SOCIAL WORKSPACE</span>
            <div className="ca-network">
              <div className="ca-network-platform"><PlatformIcon platform="facebook"/><strong>Facebook</strong><small>Business Pages</small></div>
              <span className="ca-connector" aria-hidden="true"/>
              <div className="ca-network-center"><span className="ca-brand-mark">A</span><strong>Alchemize</strong><small>One workspace</small></div>
              <span className="ca-connector" aria-hidden="true"/>
              <div className="ca-network-platform"><PlatformIcon platform="instagram"/><strong>Instagram</strong><small>Professional</small></div>
            </div>
            <div className="ca-visual-bottom"><span className="ca-visual-check">✓</span><div><strong>All your channels, one place</strong><small>Connect eligible accounts after signing in.</small></div></div>
          </div>
        </div>
      </section>

      <section className="ca-section ca-container" id="ca-platforms">
        <header className="ca-section-heading"><span className="ca-kicker">SUPPORTED PLATFORMS</span><h2>Choose your social platform</h2><p>Connect the accounts that matter most to your business.</p></header>
        <div className="ca-platform-grid">
          {platforms.map(platform => <article className="ca-platform-card" key={platform.id}>
            <div className="ca-platform-heading"><PlatformIcon platform={platform.id}/><div><h3>{platform.name}</h3><span>{platform.subtitle}</span></div></div>
            <p>{platform.description}</p>
            <ul>{platform.items.map(item => <li key={item}><span aria-hidden="true">✓</span>{item}</li>)}</ul>
            <div className="ca-requirement"><strong>Before you connect</strong><p>{platform.requirement}</p></div>
            <Link className={`ca-button ca-connect-${platform.id}`} to={SIGNUP}>Connect {platform.name} <span aria-hidden="true">→</span></Link>
          </article>)}
        </div>
        <p className="ca-inline-note">Account connections require sign-in and the necessary platform permissions.</p>
      </section>

      <section className="ca-section ca-tinted" id="ca-preview"><div className="ca-container">
        <header className="ca-section-heading"><span className="ca-kicker">A LOOK INSIDE</span><h2>One dashboard. Every connected account.</h2><p>See how your accounts could appear after authorization.</p></header>
        <DashboardPreview/>
      </div></section>

      <section className="ca-section ca-container" id="ca-features">
        <header className="ca-section-heading"><span className="ca-kicker">BEYOND ACCOUNT LINKING</span><h2>Make every connection count</h2><p>Explore publishing tools and the wider social media product roadmap.</p></header>
        <div className="ca-feature-grid">{features.map(([number, title, description, planned]) => <article className="ca-feature-card" key={number}><div className="ca-feature-top"><span className="ca-feature-number">{number}</span>{planned && <span className="ca-planned">Planned</span>}</div><h3>{title}</h3><p>{description}</p></article>)}</div>
      </section>

      <section className="ca-section ca-tinted" id="ca-how"><div className="ca-container ca-how-grid">
        <header className="ca-section-heading ca-left-heading"><span className="ca-kicker">SIMPLE SETUP</span><h2>Get connected in five steps.</h2><p>From your first sign-in to your first scheduled post.</p><Link className="ca-button ca-primary" to={SIGNUP}>Get started →</Link></header>
        <ol className="ca-steps">{steps.map(([title, description], index) => <li key={title}><span className="ca-step-number">{String(index + 1).padStart(2, '0')}</span><div><h3>{title}</h3><p>{description}</p></div></li>)}</ol>
      </div></section>

      <section className="ca-section ca-container"><div className="ca-security">
        <div><span className="ca-kicker">SECURITY & PRIVACY</span><h2>Your accounts.<br/>Your control.</h2><p>Connections should use official provider authorization, with access limited to the permissions you approve.</p></div>
        <div className="ca-security-grid">{[['Official OAuth', 'Use the provider authorization screen.'], ['No password sharing', 'Never enter provider passwords into this page.'], ['Permission-based access', 'Review requested permissions before approving.'], ['Revoke access', 'Manage app authorization in provider settings.']].map(([title, description]) => <article key={title}><span aria-hidden="true">✓</span><h3>{title}</h3><p>{description}</p></article>)}</div>
      </div></section>

      <section className="ca-section ca-tinted"><div className="ca-container ca-faq-container">
        <header className="ca-section-heading"><span className="ca-kicker">NEED TO KNOW</span><h2>Frequently asked questions</h2><p>Everything you need to know before connecting your accounts.</p></header>
        <div className="ca-faq">{questions.map(([question, answer]) => <details key={question}><summary>{question}<span aria-hidden="true"/></summary><p>{answer}</p></details>)}</div>
      </div></section>

      <section className="ca-container ca-final-section"><div className="ca-final-cta"><span>YOUR NEXT STEP</span><h2>Ready to connect your social world?</h2><p>Bring your Facebook and Instagram accounts into your Alchemize Technologies workspace.</p><Link className="ca-button ca-white-button" to={SIGNUP}>Get started today →</Link></div></section>
      <footer className="ca-footer"><div className="ca-container"><span>© {new Date().getFullYear()} Alchemize Technologies</span><Link to="/contact-us">Contact us</Link><Link to="/social-media-management">Social media management</Link></div></footer>
    </main>
  );
}
