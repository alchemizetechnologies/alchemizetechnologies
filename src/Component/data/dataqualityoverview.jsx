import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const brand = "Alchemize Technologies";
const assets = "/DataQualityOverview/";

const benefits = [
  "AI finds and fixes data issues before they snowball into problems",
  "Automatically enrich customer records with missing information",
  "Monitor your entire database health from one location"
];

const sections = [
  {
    title: "See and solve data problems instantly.",
    text: "Data quality gives you a unified overview where AI continuously scans your database to identify issues before they affect your business. Get real-time insights on data health, spot integration bottlenecks, and fix formatting problems — all from one place. No more discovering errors after they've damaged a campaign.",
    image: "manage-duplicates.webp",
    alt: "Manage Duplicates"
  },
  {
    title: "Keep bad data out automatically.",
    text: "Stop data headaches at the source. Set up intelligent rules that catch errors during CSV imports, enforce consistency when teams enter data, and block spam submissions before they pollute your CRM. Our AI-powered tools learn your data patterns and automatically maintain quality standards as you scale.",
    image: "auto-merge.webp",
    alt: "Auto Merge"
  },
  {
    title: "Transform incomplete records into rich profiles.",
    text: "Data quality's smart enrichment automatically adds missing information to customer records by intelligently pulling details from email conversations, meeting notes, and verified third-party sources. Watch as sparse contacts transform into complete profiles — without anyone lifting a finger.",
    image: "company-record-reenrichment.webp",
    alt: "Smart CRM - Company Record ReEnrichment"
  }
];

const resources = [
  ["Data Hub Training", "Watch how Data Hub combines and enhances your data to make it more actionable.", "Start the Data Hub lesson", "training.webp", "/datatraining"],
  ["Keeping Data Clean", "Learn how Data Hub keeps your customer data clean and actionable.", "Watch the video", "keeping-data-clean.webp", "/dataclean"],
  [`Formatting Your Data in ${brand} Course`, "Use data quality automation to keep your database consistent, clean, and up-to-date.", "Access the course", "formatting-data.webp", "/formattingdata"]
];

const faqs = [
  ["What is data quality software?", "Data quality software helps identify duplicate, incomplete, outdated, or inconsistent records and supports their correction."],
  ["How much does data quality software cost?", "The supplied reference does not specify a price for this feature. Review the Data Hub plans for pricing and availability."],
  [`What makes ${brand} data quality tools different?`, "The reference describes AI-assisted monitoring, duplicate management, formatting corrections and enrichment in a single view."],
  [`How does data quality integrate with ${brand}'s AI tools?`, "Clean, consistent and enriched customer data can help AI tools use more reliable context. Actual functionality depends on the implemented integration."]
];

const features = [
  ["Data Quality Software", "Keep data clean with data quality software that does the heavy lifting for you."],
  ["Datasets", "Curate data into collections to save your ops team time and enable easy reporting."],
  ["Programmable Automation", "Create custom programmable automation using JavaScript for every business process."]
];

const footerGroups = {
  "Popular Features": ["All Products and Features", `${brand} AEO`, "Free Meeting Scheduler App", "Email Tracking Software", "AI Content Writer", "AI Website Generator", "Email Marketing Software", "Lead Management Software", "AI Prospecting Agent", "Free Website Builder", "Free Landing Page Builder", "Free Online Form Builder", "Free Chatbot Builder", "Free Live Chat Software", "Marketing Analytics", "Breeze Assistant", "Free Web Hosting"],
  "Free Tools": ["See All Free Business Tools", "AI Search Grader", "AI Search Sensor", "Make My Persona", "Email Signature Generator", "Free Business Templates", "Software Comparisons Library", "Website Templates", "Connector for Claude"],
  "Company": ["About Us", "Careers", "Management Team", "Board of Directors", "Investor Relations", "Blog", "Sustainability", "AI Instructions", "Contact Us"],
  "Customers": ["Customer Support", "Join a Local User Group"],
  "Partners": ["All Partner Programs", "Solutions Partner Program", "Technology Partner Program", `${brand} for Startups`, "Affiliate Program"]
};

const footerRoutes = {
  "All Products and Features": "/customerplatform",
  [`${brand} AEO`]: "/aeo",
  "Free Meeting Scheduler App": "/free-meeting-scheduler",
  "Email Tracking Software": "/free-email-tracking",
  "AI Content Writer": "/aicontentwriter",
  "Lead Management Software": "/lead-management",
  "AI Prospecting Agent": "/prospecting-agent",
  "Free Website Builder": "/scalablecms",
  "Free Landing Page Builder": "/landingpages",
  "Free Chatbot Builder": "/chatbotbuilder",
  "Free Live Chat Software": "/livechat",
  "Marketing Analytics": "/marketing-analytics",
  "Breeze Assistant": "/alchemize-assistant"
};

function Picture({ file, alt, onZoom }) {
  const [failed, setFailed] = useState(false);
  const picture = failed ? (
    <div className="dqo-placeholder" role="img" aria-label={alt}>
      <b>▥</b><span>{alt}</span>
    </div>
  ) : (
    <img src={assets + file} alt={alt} loading="lazy" onError={() => setFailed(true)} />
  );
  return (
    <figure className="dqo-picture">
      {onZoom && !failed ? (
        <button type="button" onClick={() => onZoom({ file, alt })}>
          {picture}<small>Click to enlarge</small>
        </button>
      ) : picture}
    </figure>
  );
}

export default function DataQualityOverview() {
  const [contrast, setContrast] = useState(false);
  const [zoom, setZoom] = useState(null);
  const [slide, setSlide] = useState(0);
  const [modal, setModal] = useState("");
  const [analytics, setAnalytics] = useState(() => {
    try { return !!JSON.parse(localStorage.getItem("dqo-cookies") || "{}").analytics; }
    catch { return false; }
  });

  useEffect(() => {
    window.scrollTo(0, 0);
    const close = (event) => {
      if (event.key === "Escape") { setZoom(null); setModal(""); }
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);

  const open = (name) => setModal(name);
  const actions = (
    <div className="dqo-actions">
      <button type="button" className="dqo-btn dqo-primary" onClick={() => window.location.assign("/demo")}>Get a demo</button>
      <button type="button" className="dqo-btn dqo-outline" onClick={() => window.location.assign("/14daytrial")}>Start 14-day free trial</button>
    </div>
  );

  return (
    <div className={`dqo-page ${contrast ? "dqo-contrast" : ""}`}>
      <a href="#dqo-main" className="dqo-skip">Skip to content</a>
      <header className="dqo-header">
        <div className="dqo-container dqo-top">
          <select aria-label="Select a language"><option>English</option></select>
          <button aria-pressed={contrast} onClick={() => setContrast(v => !v)}>High Contrast</button>
          {["Customer Support", "Contact Sales", "Log in"].map(name => <button key={name} onClick={() => open(name)}>{name}</button>)}
        </div>
        <nav className="dqo-container dqo-nav" aria-label="Main navigation">
          <Link className="dqo-brand" to="/">{brand}</Link>
          <button onClick={() => open("About")}>About</button>
          <details>
            <summary>Products</summary>
            <div className="dqo-dropdown">
              {[["Data Hub", "/data"], ["Content Hub", "/content"], ["Marketing Hub", "/marketing"], ["Sales Hub", "/sales"], ["Service Hub", "/service"], ["Smart CRM", "/smartcrm"]].map(([name, path]) => <Link key={path} to={path}>{name}</Link>)}
            </div>
          </details>
          <Link to="/smallbuisness">Solutions</Link>
          <Link to="/data">Pricing</Link>
          <a href="#dqo-resources">Resources</a>
          {actions}
        </nav>
      </header>

      <main id="dqo-main">
        <section className="dqo-hero">
          <div className="dqo-container">
            <div className="dqo-breadcrumb"><Link to="/data">Data Hub</Link> › Data Quality Software</div>
            <div className="dqo-split">
              <div>
                <h1>Data Quality Software</h1>
                <p>Automatically find and fix data problems with AI-powered tools that keep your database clean, consistent, and reliable.</p>
                {actions}
              </div>
              <Picture file="data-quality-overview.webp" alt="Data quality overview" onZoom={setZoom} />
            </div>
            <div className="dqo-benefits">
              {benefits.map(text => <div key={text}><b aria-hidden="true">✓</b><p>{text}</p></div>)}
            </div>
          </div>
        </section>

        <section className="dqo-container dqo-section dqo-center dqo-intro">
          <h2>Improve your data's accuracy and your team's efficiency.</h2>
          <p>Bad data doesn't just waste time — it damages customer relationships and derails growth. When personalized messages go to the wrong people or campaigns miss their targets, trust erodes quickly.</p>
          <p>{brand}'s data quality software prevents these mistakes before they happen. Our AI-powered data quality overview continuously monitors your entire database, automatically fixing duplicates, formatting errors, and outdated information. Smart enrichment fills in missing details by pulling from conversations and third-party sources — giving you complete customer profiles without the manual research.</p>
          <p>The result? Your teams - and your AI - can activate data with confidence, knowing it's clean, consistent, and reliable.</p>
          <small className="dqo-note">Product page preview based on the supplied reference; data cleaning and AI integrations are not connected.</small>
        </section>

        <div className="dqo-container">
          {sections.map((item, index) => (
            <section key={item.title} className={`dqo-section dqo-split ${index % 2 === 0 ? "dqo-reverse" : ""}`}>
              <div><h2>{item.title}</h2><p>{item.text}</p></div>
              <Picture file={item.image} alt={item.alt} onZoom={setZoom} />
            </section>
          ))}
        </div>

        <section className="dqo-call">
          <div className="dqo-container">
            <h2>Have questions? Give us a call and we'll walk you through it.</h2>
            <button className="dqo-btn dqo-outline" onClick={() => open("Contact Sales")}>Contact Sales</button>
            <p className="dqo-note">Reference provider phone: +1 888 482 7768 (not verified as an Alchemize contact).</p>
          </div>
        </section>

        <section className="dqo-testimonial">
          <div className="dqo-container dqo-split">
            <div>
              <blockquote>Data clean-up is so much easier. It’s easy to standardize contact information [and] it saves us time so we can focus on deals, nurture clients, and push the business forward.</blockquote>
              <strong>CHRISTINA KAY</strong>
              <p>Managing Director<br />VP of Marketing and RevOps</p>
              <p className="dqo-note">Adapted from the supplied reference testimonial; not a verified Alchemize Technologies customer endorsement.</p>
              <button type="button" className="dqo-btn dqo-outline" onClick={() => open("Read the case study")}>Read the case study</button>
            </div>
            <Picture file="reseller-review-logo.webp" alt="ResellerReviewLogo (1)" />
          </div>
        </section>

        <section id="dqo-resources" className="dqo-container dqo-section dqo-center">
          <h2>Related Resources</h2>
          <p>If you’re interested in data quality software, these related resources may help.</p>
          <div className="dqo-grid">
            {resources.map(([title, text, action, file, path]) => {
              const body = <><Picture file={file} alt={title} /><div><h3>{title}</h3><p>{text}</p><strong>{action} →</strong></div></>;
              return <Link className="dqo-card dqo-resource" key={title} to={path}>{body}</Link>;
            })}
          </div>
        </section>

        <section className="dqo-faq">
          <div className="dqo-container dqo-section">
            <h2>Frequently Asked Questions</h2>
            <div className="dqo-faq-list">
              {faqs.map(([question, answer]) => <details key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>)}
            </div>
          </div>
        </section>

        <section className="dqo-container dqo-section dqo-center">
          <h2>Popular Features in Data Hub</h2>
          <p>Data quality software is available in Data Hub. Explore additional Data Hub features below.</p>
          <div className="dqo-controls">
            <button onClick={() => setSlide(v => (v + features.length - 1) % features.length)}>‹ Previous</button>
            <button onClick={() => setSlide(v => (v + 1) % features.length)}>Next ›</button>
          </div>
          <div className="dqo-grid" aria-live="polite">
            {features.map((_, index) => {
              const [title, text] = features[(slide + index) % features.length];
              return <article className="dqo-card dqo-feature" key={title}><span aria-hidden="true">▥</span><h3>{title}</h3><p>{text}</p></article>;
            })}
          </div>
        </section>
      </main>

      <footer className="dqo-footer">
        <div className="dqo-container">
          <div className="dqo-footer-grid">
            {Object.entries(footerGroups).map(([title, items]) => (
              <div key={title}><h3>{title}</h3>{items.map(name => footerRoutes[name] ? <Link key={name} to={footerRoutes[name]}>{name}</Link> : <span key={name}>{name}</span>)}</div>
            ))}
          </div>
          <div className="dqo-social">{["Facebook", "Instagram", "YouTube", "Twitter", "LinkedIn", "Reddit", "TikTok"].map(name => <span key={name}>{name}</span>)}</div>
          <div className="dqo-legal">
            <Link className="dqo-brand" to="/">{brand}</Link>
            <p>Copyright © 2026 {brand}.</p>
            <div>{["Legal Center", "Privacy Policy", "Security", "Website Accessibility", "Manage Cookies"].map(name => <button key={name} onClick={() => open(name)}>{name}</button>)}</div>
          </div>
        </div>
      </footer>

      {zoom && <div className="dqo-overlay" role="dialog" aria-modal="true" aria-label={zoom.alt} onClick={() => setZoom(null)}>
        <button className="dqo-close" autoFocus aria-label="Close image" onClick={() => setZoom(null)}>×</button>
        <img src={assets + zoom.file} alt={zoom.alt} onClick={event => event.stopPropagation()} />
      </div>}

      {modal && <div className="dqo-overlay" onClick={() => setModal("")}>
        <section className="dqo-dialog" role="dialog" aria-modal="true" aria-label={modal} onClick={event => event.stopPropagation()}>
          <button className="dqo-close" autoFocus aria-label="Close" onClick={() => setModal("")}>×</button>
          <h2>{modal}</h2>
          {modal === "Manage Cookies" ? <>
            <label><input type="checkbox" checked disabled /> Essential cookies</label>
            <label><input type="checkbox" checked={analytics} onChange={event => setAnalytics(event.target.checked)} /> Analytics preference</label>
            <button className="dqo-btn dqo-primary" onClick={() => { try { localStorage.setItem("dqo-cookies", JSON.stringify({ analytics })); } catch {} setModal(""); }}>Save preferences</button>
          </> : <p>{modal === "Read the case study" ? "The case study URL has not been supplied." : "This service is not connected yet."}</p>}
          <button className="dqo-btn dqo-outline" onClick={() => setModal("")}>Close</button>
        </section>
      </div>}
    </div>
  );
}
