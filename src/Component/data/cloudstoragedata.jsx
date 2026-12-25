import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const brand = "Alchemize Technologies";
const assets = "/CloudStorageData/";

const benefits = [
  `Connect Snowflake, Google BigQuery, or Amazon AWS S3 to ${brand} without complex setup`,
  "Sync customer data easily and automatically in both directions",
  "Turn scattered data into unified customer insights your teams can trust"
];

const sections = [
  {
    title: "Connect without complexity.",
    text: `Stop juggling multiple tools and complex integrations to move data between systems. Connect your cloud data platform directly to ${brand} with a few clicks, eliminating the technical overhead and maintenance that usually comes with data connections. Your teams get unified customer data, without the engineering headaches.`,
    image: "configure-connection.webp",
    alt: "Configure Connection"
  },
  {
    title: "Sync data automatically.",
    text: `Keep your customer data up-to-date across ${brand} and the cloud without manual exports or imports. Changes flow automatically between systems, so your marketing campaigns use the latest engagement data while your cloud analytics include insights from your Smart CRM. No more outdated records or broken customer experiences.`,
    image: "auto-sync.webp",
    alt: "Auto Sync"
  },
  {
    title: "Unite scattered data.",
    text: `Break down the silos between your front-office customer data and back-office analytics. When ${brand} and your warehouse work together, you get complete customer profiles that fuel better targeting, smarter business decisions, and amazing customer experiences. Act on insights instead of hunting for data.`,
    image: "connected-data-sources.webp",
    alt: "Connected Data Sources"
  }
];

const resources = [
  ["Data Hub Training", "Watch how Data Hub combines and enhances your data to make it more actionable.", "Start the Data Hub lesson", "training.webp", "/datatraining"],
  ["How to Set Up Data Sharing", `Learn how to set up data sharing between your cloud storage platform and ${brand}.`, "Read the data sharing documentation", "data-sharing.webp", "/datasharing"],
  ["Why Integrate?", `Watch how you can connect your cloud storage with ${brand} and easily share customer data across your tech stack.`, "Watch the integration video", "integration-video.webp", "/whyintegrate"]
];

const faqs = [
  [`Which data warehouse integrations does ${brand} offer?`, "The reference lists Snowflake, Google BigQuery and Amazon AWS S3 as supported cloud data platforms."],
  [`What ${brand} subscription do I need for data warehouse integrations?`, "The supplied reference does not specify subscription requirements. Check the Data Hub plans before choosing a subscription."],
  ["Is my data secure during the sync process?", "The reference describes secure data connections. Actual encryption, permissions and security controls depend on the implemented integration."],
  [`What data can I sync between ${brand} and my data warehouse?`, "The described integrations exchange customer data between CRM and cloud systems. Available records and fields depend on the connector."],
  ["Can I use my warehouse data in data studio?", "The reference describes using external data in Data Studio to create unified datasets for reports, segmentation and automation."],
  ["How often does data sync between systems?", "The reference describes automatic bidirectional syncing, but does not specify an exact synchronization interval."]
];

const features = [
  ["Data Quality Software", "Keep data clean with data quality software that does the heavy lifting for you."],
  ["Datasets", "Curate data into collections to save your ops team time and enable easy reporting."],
  ["Programmable Automation", "Create custom programmable automation using JavaScript for every business process."]
];

const footerGroups = {
  "Popular Features": ["All Products and Features", `${brand} AEO`, "Free Meeting Scheduler App", "Email Tracking Software", "AI Content Writer", "AI Website Generator", "Email Marketing Software", "Lead Management Software", "AI Prospecting Agent", "Free Website Builder", "Free Landing Page Builder", "Free Online Form Builder", "Free Chatbot Builder", "Free Live Chat Software", "Marketing Analytics", "Breeze Assistant", "Free Web Hosting"],
  "Free Tools": ["See All Free Business Tools", "AI Search Grader", "AI Search Sensor", "Make My Persona", "Email Signature Generator", "Free Business Templates", "Software Comparisons Library", "Website Templates", "Connector for Claude"],
  "Company": ["About Us", "Careers", "Management Team", "Board of Directors", "Investor Relations", "Blog", "Sustainability", "Contact Us"],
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
  "Marketing Analytics": "/marketing-analytics"
};

function Picture({ file, alt, onZoom }) {
  const [failed, setFailed] = useState(false);
  const picture = failed ? (
    <div className="csd-placeholder" role="img" aria-label={alt}>
      <b>▥</b><span>{alt}</span>
    </div>
  ) : (
    <img src={assets + file} alt={alt} loading="lazy" onError={() => setFailed(true)} />
  );
  return (
    <figure className="csd-picture">
      {onZoom && !failed ? (
        <button type="button" onClick={() => onZoom({ file, alt })}>
          {picture}<small>Click to enlarge</small>
        </button>
      ) : picture}
    </figure>
  );
}

export default function CloudStorageData() {
  const [contrast, setContrast] = useState(false);
  const [zoom, setZoom] = useState(null);
  const [slide, setSlide] = useState(0);
  const [modal, setModal] = useState("");
  const [analytics, setAnalytics] = useState(() => {
    try { return !!JSON.parse(localStorage.getItem("csd-cookies") || "{}").analytics; }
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
  const trial = <button className="csd-btn csd-primary" onClick={() => window.location.assign("/14daytrial")}>Start 14-day free trial</button>;

  return (
    <div className={`csd-page ${contrast ? "csd-contrast" : ""}`}>
      <a href="#csd-main" className="csd-skip">Skip to content</a>
      <header className="csd-header">
        <div className="csd-container csd-top">
          <select aria-label="Select a language"><option>English</option></select>
          <button aria-pressed={contrast} onClick={() => setContrast(v => !v)}>High Contrast</button>
          {["Customer Support", "Contact Sales", "Log in"].map(name => <button key={name} onClick={() => open(name)}>{name}</button>)}
        </div>
        <nav className="csd-container csd-nav" aria-label="Main navigation">
          <Link className="csd-brand" to="/">{brand}</Link>
          <button onClick={() => open("About")}>About</button>
          <details>
            <summary>Products</summary>
            <div className="csd-dropdown">
              {[["Data Hub", "/data"], ["Content Hub", "/content"], ["Marketing Hub", "/marketing"], ["Sales Hub", "/sales"], ["Service Hub", "/service"], ["Smart CRM", "/smartcrm"]].map(([name, path]) => <Link key={path} to={path}>{name}</Link>)}
            </div>
          </details>
          <Link to="/smallbuisness">Solutions</Link>
          <Link to="/data">Pricing</Link>
          <a href="#csd-resources">Resources</a>
          {trial}
        </nav>
      </header>

      <main id="csd-main">
        <section className="csd-hero">
          <div className="csd-container">
            <div className="csd-breadcrumb"><Link to="/data">Data Hub</Link> › Cloud Data Storage Integrations</div>
            <div className="csd-split">
              <div>
                <h1>Cloud Data Storage Integrations</h1>
                <p>Connect your {brand} data to your cloud data warehouse or data storage platform quickly, easily, and securely, to save time, reduce costs, and get better insights from across your tech stack.</p>
                {trial}
              </div>
              <Picture file="snowflake-connection.webp" alt="Snowflake Connection" onZoom={setZoom} />
            </div>
            <div className="csd-benefits">
              {benefits.map(text => <div key={text}><b aria-hidden="true">✓</b><p>{text}</p></div>)}
            </div>
          </div>
        </section>

        <section className="csd-container csd-section csd-center csd-intro">
          <h2>Connect {brand} with your cloud data.</h2>
          <p>As you scale, customer data spreads across more systems. Marketing data lives in one place, engagement data in another, and financial data somewhere else entirely. Your data warehouse or cloud data storage platform already brings together data from across your business.</p>
          <p>Now you can connect it directly with {brand} to create a complete view of every customer relationship. With bidirectional integrations, you can sync customer data between {brand} and your cloud storage automatically.</p>
          <p>Bring external data into {brand} to power better segmentation and personalization. Send {brand} data to the cloud to enrich existing analytics and workflows. The result? Your teams — and your AI — in {brand} get the complete customer context they need, while your data warehouse stays up to date.</p>
        </section>

        <div className="csd-container">
          {sections.map((item, index) => (
            <section key={item.title} className={`csd-section csd-split ${index % 2 === 0 ? "csd-reverse" : ""}`}>
              <div><h2>{item.title}</h2><p>{item.text}</p></div>
              <Picture file={item.image} alt={item.alt} onZoom={setZoom} />
            </section>
          ))}
        </div>

        <section className="csd-call">
          <div className="csd-container">
            <h2>Have questions? Give us a call and we'll walk you through it.</h2>
            <button className="csd-btn csd-outline" onClick={() => open("Contact Sales")}>Contact Sales</button>
            <p className="csd-note">Reference provider phone: +1 888 482 7768 (not verified as an Alchemize contact).</p>
          </div>
        </section>

        <section id="csd-resources" className="csd-container csd-section csd-center">
          <h2>Related Resources</h2>
          <p>If you’re interested in cloud data storage integrations, these related resources may help.</p>
          <div className="csd-grid">
            {resources.map(([title, text, action, file, path]) => {
              const body = <><Picture file={file} alt={title} /><div><h3>{title}</h3><p>{text}</p><strong>{action} →</strong></div></>;
              return <Link className="csd-card csd-resource" key={title} to={path}>{body}</Link>;
            })}
          </div>
        </section>

        <section className="csd-faq">
          <div className="csd-container csd-section">
            <h2>Frequently Asked Questions</h2>
            <div className="csd-faq-list">
              {faqs.map(([question, answer]) => <details key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>)}
            </div>
          </div>
        </section>

        <section className="csd-container csd-section csd-center">
          <h2>Popular Features in Data Hub</h2>
          <p>Data warehouse integrations are available in Data Hub. Explore additional Data Hub features below.</p>
          <div className="csd-controls">
            <button onClick={() => setSlide(v => (v + features.length - 1) % features.length)}>‹ Previous</button>
            <button onClick={() => setSlide(v => (v + 1) % features.length)}>Next ›</button>
          </div>
          <div className="csd-grid" aria-live="polite">
            {features.map((_, index) => {
              const [title, text] = features[(slide + index) % features.length];
              return <article className="csd-card csd-feature" key={title}><span aria-hidden="true">▥</span><h3>{title}</h3><p>{text}</p></article>;
            })}
          </div>
        </section>
      </main>

      <footer className="csd-footer">
        <div className="csd-container">
          <div className="csd-footer-grid">
            {Object.entries(footerGroups).map(([title, items]) => (
              <div key={title}><h3>{title}</h3>{items.map(name => footerRoutes[name] ? <Link key={name} to={footerRoutes[name]}>{name}</Link> : <span key={name}>{name}</span>)}</div>
            ))}
          </div>
          <div className="csd-social">{["Facebook", "Instagram", "YouTube", "Twitter", "LinkedIn", "Reddit", "TikTok"].map(name => <span key={name}>{name}</span>)}</div>
          <div className="csd-legal">
            <Link className="csd-brand" to="/">{brand}</Link>
            <p>Copyright © 2026 {brand}.</p>
            <div>{["Legal Center", "Privacy Policy", "Security", "Website Accessibility", "Manage Cookies"].map(name => <button key={name} onClick={() => open(name)}>{name}</button>)}</div>
          </div>
        </div>
      </footer>

      {zoom && <div className="csd-overlay" role="dialog" aria-modal="true" aria-label={zoom.alt} onClick={() => setZoom(null)}>
        <button className="csd-close" autoFocus aria-label="Close image" onClick={() => setZoom(null)}>×</button>
        <img src={assets + zoom.file} alt={zoom.alt} onClick={event => event.stopPropagation()} />
      </div>}

      {modal && <div className="csd-overlay" onClick={() => setModal("")}>
        <section className="csd-dialog" role="dialog" aria-modal="true" aria-label={modal} onClick={event => event.stopPropagation()}>
          <button className="csd-close" autoFocus aria-label="Close" onClick={() => setModal("")}>×</button>
          <h2>{modal}</h2>
          {modal === "Manage Cookies" ? <>
            <label><input type="checkbox" checked disabled /> Essential cookies</label>
            <label><input type="checkbox" checked={analytics} onChange={event => setAnalytics(event.target.checked)} /> Analytics preference</label>
            <button className="csd-btn csd-primary" onClick={() => { try { localStorage.setItem("csd-cookies", JSON.stringify({ analytics })); } catch {} setModal(""); }}>Save preferences</button>
          </> : <p>This service is not connected yet.</p>}
          <button className="csd-btn csd-outline" onClick={() => setModal("")}>Close</button>
        </section>
      </div>}
    </div>
  );
}
