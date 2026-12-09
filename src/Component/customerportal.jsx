import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const benefits = [
  "Launch customer portals in hours without developer resources",
  "Connect your help desk, ticketing system, and shared inbox for three times faster issue resolution",
  "Make your knowledge base part of the customer portal to empower self-service",
];

const features = [
  {
    title: "Improve transparency and trust.",
    text: "Your customer portal provides customers with visibility into the status of their requests and allows them to interact with your support team easily. With a secure client portal where customers can track ticket progress, reply to your team, and search your knowledge base, you’ll build transparency, trust, and loyalty between them and your brand.",
    kind: "settings",
    image: "customer-portal-settings.webp",
    alt: "View of the customer portal general settings",
  },
  {
    title: "Minimize your service team’s repetitive tasks.",
    text: "The customer portal, which seamlessly integrates with Alchemize Technologies’s Smart CRM, helps your team shift your most common support inquiries to self-service. Share knowledge base articles that answer questions so your reps don’t have to and create workflows that handle predictable and repetitive inquiries. You can also manage customer portal access by assigning users to specific groups. Your customers will get the answers they need faster, while your team will be free to focus on complex challenges that require their expertise.",
    kind: "ticket",
    image: "customer-portal-ticket.webp",
    alt: "View of a ticket in Alchemize Technologies app",
  },
  {
    title: "Build your customer portal without using code.",
    text: "With Alchemize Technologies, you can easily build, customize, and maintain your customer portal without any coding. Automatically apply your brand’s colors, logo, font, and favicon to your customer service portal, so you can stay on brand without the help of a designer.",
    kind: "theme",
    image: "customer-portal-theme.webp",
    alt: "View of the customer Portal Theme editor",
  },
];

const resources = [
  { title: "How to Set Up a Customer Portal", text: "Learn how to build your customer portal so customers can independently track and manage their support tickets.", link: "Learn more", url: "/setupcustomerportal" },
  { title: "How customers access the customer Portal", text: "See how your customers can log in to the portal.", link: "Learn how to give access", url: "/accesscustomerportal" },
  { title: "How to Create Knowledge Base Articles", text: "Learn how to create and edit knowledge base articles so your customers can resolve issues on their own time.", link: "Learn more about knowledge base", url: "/knowledgebasearticles" },
];

const faqs = [
  ["What is a customer portal?", "A customer portal is a self-service website where customers can view support tickets, track their progress, communicate with support teams, and find answers in a knowledge base."],
  ["What languages can a customer portal support?", "Language availability depends on the portal configuration and supported product languages."],
  ["Do I need to use tickets to activate my customer portal?", "The ticketing system is the foundation of the ticket management experience in a customer portal."],
  ["Are customer portals available for everyone?", "Access depends on the subscription and on the permissions configured for individual customers."],
  ["How does the Alchemize Technologies ticketing system work with the customer portal?", "Customers can view eligible tickets and reply to conversations while support representatives manage requests in their connected workspace."],
  ["How can I use a customer feedback portal to improve service?", "Collect feedback, identify repeated problems, and use those insights to improve support processes and knowledge base content."],
  ["How secure are customer portals for sensitive information?", "Use authentication, appropriate access permissions, and careful ticket visibility settings. Review your organization's security requirements before sharing sensitive information."],
  ["How much can customer portals reduce support costs?", "Self-service can reduce repetitive inquiries and manual work. Actual savings depend on ticket volume, adoption, and the quality of self-service content."],
];

const popular = [
  ["Help Desk & Ticketing Software", "Centralize all customer requests in one place to help your team deliver a better customer experience.", "/helpdesk"],
  ["Customer Success Management", "Drive proactive customer value and empower reps to manage their entire book of business in one place.", "/customersuccessworkspace"],
  ["Knowledge Base Software", "Create a knowledge base that provides customers with the information they need to make decisions.", "/knowledgebasesoftware"],
];

const footer = [
  ["Popular Features", [["All Products and Features", "/"], ["Alchemize Technologies AEO", "/aeo"], ["Free Meeting Scheduler App", "/free-meeting-scheduler"], ["Email Tracking Software", "/free-email-tracking"], ["AI Content Writer", "/aicontentwriter"], ["AI Website Generator", "/content"], ["Email Marketing Software", "/marketing"], ["Lead Management Software", "/lead-management"], ["AI Prospecting Agent", "/prospecting-agent"], ["Free Website Builder", "/content"], ["Free Landing Page Builder", "/marketing"], ["Free Online Form Builder", "/marketing"], ["Free Chatbot Builder", "/chatbotbuilder"], ["Free Live Chat Software", "/livechat"], ["Marketing Analytics", "/marketing-analytics"], ["Breeze Assistant", "/alchemize-assistant"], ["Free Web Hosting", "/content"]]],
  ["Free Tools", [["See All Free Business Tools", "/"], ["AI Search Grader", "/aeo"], ["AI Search Sensor", "/aeo"], ["Make My Persona", "/"], ["Email Signature Generator", "/"], ["Free Business Templates", "/"], ["Software Comparisons Library", "/"], ["Website Templates", "/content"], ["Connector for Claude", "/"]]],
  ["Company", ["About Us", "Careers", "Management Team", "Board of Directors", "Investor Relations", "Blog", "Sustainability", "AI Instructions", "Contact Us"].map(name => [name, "/"])],
  ["Customers", [["Customer Support", "/service"], ["Join a Local User Group", "/"]]],
  ["Partners", ["All Partner Programs", "Solutions Partner Program", "Technology Partner Program", "Alchemize Technologies for Startups", "Affiliate Program"].map(name => [name, "/"])],
];

function Buttons() {
  return <div className="cp-buttons">
    <Link className="cp-btn cp-primary" to="/service">Get a demo</Link>
    <Link className="cp-btn cp-outline" to="/service">Start 14-day free trial</Link>
  </div>;
}

// Illustrative UI, used automatically when an optional screenshot is missing.
function PortalMockup({ kind = "hero" }) {
  const titles = { hero: "Customer portal", settings: "Customer portal settings", ticket: "Ticket #1042", theme: "Edit portal theme" };
  return <div className={`cp-mock cp-mock-${kind}`}>
    <div className="cp-mock-top"><span>● ● ●</span><b> {titles[kind]}</b><span>⋯</span></div>
    <div className="cp-mock-body">
      <aside><b>Service</b>{["Overview", "Tickets", "Knowledge base", "Settings"].map(item => <span key={item}>{item}</span>)}</aside>
      <div className="cp-mock-main">
        <strong>{kind === "settings" ? "General settings" : kind === "theme" ? "Brand settings" : "Your support tickets"}</strong>
        {kind === "settings" || kind === "theme" ? <>
          <div className="cp-mock-field">{kind === "theme" ? "Brand colors" : "Portal name"}</div>
          <div className="cp-mock-input">{kind === "theme" ? "●   ●   ●" : "Customer support portal"}</div>
          <div className="cp-mock-field">{kind === "theme" ? "Typography" : "Customer access"}</div>
          <div className="cp-mock-input">{kind === "theme" ? "Heading and body font" : "Registered customers"}</div>
          <span className="cp-mock-action">Save changes</span>
        </> : <>
          <div className="cp-mock-ticket"><b>#1042 · Account assistance</b><span>In progress</span></div>
          <div className="cp-mock-message">Hi! I need help with my account settings.</div>
          <div className="cp-mock-message cp-mock-reply">Thanks for reaching out. We are looking into this.</div>
          <div className="cp-mock-input">Write a reply...</div>
        </>}
      </div>
    </div>
    <small className="cp-mock-caption">Illustrative product preview</small>
  </div>;
}

function Preview({ kind, image, alt, onZoom, zoomed = false }) {
  const [failed, setFailed] = useState(false);
  const content = failed ? <PortalMockup kind={kind} /> : <img src={`/Service%20hub/${image}`} alt={alt} onError={() => setFailed(true)} />;
  return zoomed || !onZoom ? <div className="cp-preview">{content}</div> : <button type="button" className="cp-preview cp-zoom-button" onClick={onZoom} aria-label={`Enlarge ${alt}`}>
    {content}<span className="cp-enlarge">Click to enlarge ↗</span>
  </button>;
}

export default function CustomerPortal() {
  const [zoom, setZoom] = useState(null);
  const [active, setActive] = useState(0);
  const [contrast, setContrast] = useState(false);
  const [language, setLanguage] = useState(false);
  useEffect(() => { window.scrollTo(0, 0); }, []);
  useEffect(() => {
    const close = event => { if (event.key === "Escape") { setZoom(null); } };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);
  const change = delta => setActive(index => (index + delta + popular.length) % popular.length);

  return <div className={`cp-page${contrast ? " cp-contrast" : ""}`}>
    <a className="cp-skip" href="#cp-main">Skip to content</a>
    <header className="cp-header">
      <div className="cp-wrap cp-topbar">
        <button type="button" className="cp-text-btn" onClick={() => setLanguage(!language)} aria-expanded={language}>◎ English ▾</button>
        {language && <span className="cp-language">Select a language: English</span>}
        <label className="cp-contrast-control"><input type="checkbox" checked={contrast} onChange={e => setContrast(e.target.checked)} /> High Contrast</label>
        <div className="cp-toplinks"><Link to="/service">Customer Support</Link><Link to="/sales">Contact Sales</Link><Link to="/">Log in</Link><Link to="/">About</Link></div>
      </div>
      <nav className="cp-wrap cp-nav" aria-label="Main navigation">
        <Link className="cp-logo" to="/">Alchemize Technologies<span>●</span></Link>
        <div className="cp-navlinks"><Link to="/">Products ▾</Link><Link to="/service">Solutions ▾</Link><Link to="/service#pricing">Pricing</Link><Link to="/knowledgebasesoftware">Resources ▾</Link></div>
        <Buttons />
      </nav>
    </header>
    <main id="cp-main">
      <div className="cp-wrap cp-breadcrumb"><Link to="/service">Service Hub</Link><span>›</span><span>Customer Portal</span></div>
      <section className="cp-hero">
        <div className="cp-wrap cp-hero-grid">
          <Preview kind="hero" image="customer-portal-hero.webp" alt="View of a customer portal ticket conversation" />
          <div><h1>Customer Portal</h1><p className="cp-lead">Reduce support calls with a customer service portal where customers can access support tickets and knowledge base.</p><Buttons /></div>
        </div>
      </section>
      <section className="cp-wrap cp-benefits" aria-label="Customer portal benefits">
        {benefits.map(text => <div key={text}><span aria-hidden="true">✓</span><p>{text}</p></div>)}
      </section>
      <section className="cp-intro"><div className="cp-narrow">
        <h2>Give customers ownership over their service experience.</h2>
        <p>Your customers expect efficient and transparent support — that’s why it’s important to give them some ownership over their experience with a robust customer web portal.</p>
        <p>With Service Hub’s customer portal software, your team can provide customers with complete visibility into the status of their support tickets. Customers reply to ticket updates and view progress in the portal while your reps keep conversations flowing efficiently through a shared inbox. The customer portal also provides access to your knowledge base, where customers can self-serve and find answers to commonly asked questions. Your customers get the support they need immediately while your team focuses on solving the more complex issues.</p>
      </div></section>
      <section className="cp-wrap cp-features">
        {features.map((item, i) => <article className={`cp-feature${i % 2 ? " cp-reverse" : ""}`} key={item.kind}>
          <div className="cp-feature-copy"><h2>{item.title}</h2><p>{item.text}</p></div>
          <Preview {...item} onZoom={() => setZoom(item)} />
        </article>)}
      </section>
      <section className="cp-call"><div className="cp-wrap cp-call-inner"><h2>Have questions? Give us a call and we'll walk you through it.</h2><a href="tel:+18884827768">☎ &nbsp;+1 888 482 7768</a></div></section>
      <section className="cp-wrap cp-section"><div className="cp-heading"><h2>Related Resources</h2><p>If you’re interested in customer portal software, these related resources may help.</p></div>
        <div className="cp-resource-grid">{resources.map((item, i) => <article className="cp-card" key={item.title}><div className="cp-resource-icon" aria-hidden="true">{["▤", "♙", "▧"][i]}</div><h3>{item.title}</h3><p>{item.text}</p><Link to={item.url}>{item.link} →</Link></article>)}</div>
      </section>
      <section className="cp-faq"><div className="cp-narrow cp-section"><div className="cp-heading"><h2>Frequently Asked Questions</h2><p>Get answers to common questions about Alchemize Technologies’s customer portal software.</p></div><div>{faqs.map(([q, a]) => <details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div></div></section>
      <section className="cp-wrap cp-section"><div className="cp-heading"><h2>Popular Features in Service Hub</h2><p>Knowledge base software is available in Service Hub. Explore additional Service Hub features below.</p></div>
        <div className="cp-carousel-nav"><button type="button" onClick={() => change(-1)} aria-label="Previous feature">← Previous</button><button type="button" onClick={() => change(1)} aria-label="Next feature">Next →</button></div>
        <div className="cp-popular-grid" aria-live="polite">{popular.map((_, i) => popular[(active + i) % popular.length]).map(([title, text, url]) => <Link className="cp-card cp-popular-card" to={url} key={title}><h3>{title}</h3><p>{text}</p><span>Learn more →</span></Link>)}</div>
      </section>
    </main>
    <footer className="cp-footer"><div className="cp-wrap"><div className="cp-footer-grid">{footer.map(([title, links]) => <div key={title}><h3>{title}</h3><ul>{links.map(([name, url]) => <li key={name}><Link to={url}>{name}</Link></li>)}</ul></div>)}</div>
      <div className="cp-social">{[["Facebook", "f"], ["Instagram", "◎"], ["Youtube", "▶"], ["Twitter", "𝕏"], ["Linkedin", "in"], ["Reddit", "◉"], ["Tiktok", "♪"]].map(([name, symbol]) => <Link key={name} to="/" title={name} aria-label={name}>{symbol}</Link>)}</div>
      <div className="cp-footer-bottom"><Link className="cp-logo" to="/">Alchemize Technologies</Link><p>Copyright © 2026 Alchemize Technologies.</p><div>{["Legal Center", "Privacy Policy", "Security", "Website Accessibility", "Manage Cookies"].map(name => <Link key={name} to="/">{name}</Link>)}</div></div>
    </div></footer>
    {zoom && <div className="cp-overlay" onClick={() => { setZoom(null); }}><section className="cp-dialog" role="dialog" aria-modal="true" aria-label={zoom.alt} onClick={e => e.stopPropagation()}><button autoFocus type="button" className="cp-close" onClick={() => { setZoom(null); }} aria-label="Close dialog">×</button><Preview {...zoom} zoomed /></section></div>}
  </div>;
}
