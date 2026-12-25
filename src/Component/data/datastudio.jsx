import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const brand = "Alchemize Technologies";
const asset = "/DataStudio/";
const benefits = [
  "Stop wasting time on manual data work",
  "Combine and enhance customer data for better AI performance",
  "Give every team direct access to the insights they need"
];
const sections = [
  {
    title: "Connect directly to your data sources.",
    text: "Gone are the days of manual exports and imports. Data studio connects to Google Sheets, Excel files, and data warehouses like Snowflake — keeping everything current automatically. Build unified datasets from multiple sources. Enhance data quality with AI assistance. Then activate that data instantly in targeted lists, personalized campaigns, and intelligent automation.",
    image: "external-data-source.webp", alt: "Add External Data Source"
  },
  {
    title: "Make AI work better with better data.",
    text: "Your AI is only as smart as the data it works with. Data studio helps combine and enhance customer data from across your business, creating the foundation for more intelligent automation and insights. Transform millions of records seamlessly while maintaining the familiar spreadsheet experience. No coding required — just clean, enhanced data flowing directly into your Alchemize Technologies Smart CRM.",
    image: "smart-column.webp", alt: "Smart Column"
  },
  {
    title: "Activate insights across your entire platform.",
    text: "With data studio, curated datasets flow seamlessly into segments, reports, and workflows throughout Alchemize Technologies’ software. Create targeted segments based on unified data. Build personalized campaigns using complete customer context. Measure true business impact with comprehensive reporting. Every team gets direct access to the insights they need, exactly when they need them.",
    image: "sync-to-crm.webp", alt: "Sync to CRM"
  }
];
const resources = [
  ["What is Data Sync?", "Learn more about setting up data sync in Alchemize Technologies.", "Read the data sync article", "/whatdatasync", "data-sync.webp"],
  ["Integrations Library", "Check out our complete library of data sync integrations.", "View the integrations library", "/app-marketplace", "integrations.webp"],
  ["Data Hub Training", "Watch how Data Hub combines and enhances your data to make it more actionable.", "Start the Data Hub lesson", "/datatraining", "training.webp"]
];
const faqs = [
  ["What is data studio?", "Data studio combines scattered data into unified datasets using a spreadsheet-style interface and AI assistance."],
  ["What's included with data studio?", "The reference describes external data connections, dataset creation, data enhancement and activation in segments, reports and workflows."],
  ["How much does data studio cost?", "The supplied reference does not specify Data Studio pricing. Review the available Data Hub plans."],
  ["How is Data Hub different from the Smart CRM?", "Data Hub focuses on connecting, cleaning and transforming data, while Smart CRM organizes customer records and relationships."],
  ["How does data studio handle large volumes of data?", "The reference describes transforming millions of records through a familiar spreadsheet-style interface. Actual limits depend on the implementation and plan."],
  ["What types of data sources can I connect to data studio?", "The reference lists Google Sheets, Excel files and data warehouses such as Snowflake."]
];
const features = [
  ["Data Quality Software", "Keep data clean with data quality software that does the heavy lifting for you."],
  ["Datasets", "Curate data into collections to save your ops team time and enable easy reporting."],
  ["Programmable Automation", "Create custom programmable automation using JavaScript for every business process."]
];
const footerGroups = [
  ["Popular Features", ["All Products and Features", `${brand} AEO`, "Free Meeting Scheduler App", "Email Tracking Software", "AI Content Writer", "AI Website Generator", "Email Marketing Software", "Lead Management Software", "AI Prospecting Agent", "Free Website Builder", "Free Landing Page Builder", "Free Online Form Builder", "Free Chatbot Builder", "Free Live Chat Software", "Marketing Analytics", "Breeze Assistant", "Free Web Hosting"]],
  ["Free Tools", ["See All Free Business Tools", "AI Search Grader", "AI Search Sensor", "Make My Persona", "Email Signature Generator", "Free Business Templates", "Software Comparisons Library", "Website Templates", "Connector for Claude"]],
  ["Company", ["About Us", "Careers", "Management Team", "Board of Directors", "Investor Relations", "Blog", "Sustainability", "Contact Us"]],
  ["Customers", ["Customer Support", "Join a Local User Group"]],
  ["Partners", ["All Partner Programs", "Solutions Partner Program", "Technology Partner Program", `${brand} for Startups`, "Affiliate Program"]]
];
const footerRoutes = {
  "All Products and Features": "/customerplatform", [`${brand} AEO`]: "/aeo",
  "Free Meeting Scheduler App": "/free-meeting-scheduler", "Email Tracking Software": "/free-email-tracking",
  "AI Content Writer": "/aicontentwriter", "Lead Management Software": "/lead-management",
  "AI Prospecting Agent": "/prospecting-agent", "Free Website Builder": "/scalablecms",
  "Free Landing Page Builder": "/landingpages", "Free Chatbot Builder": "/chatbotbuilder",
  "Free Live Chat Software": "/livechat", "Marketing Analytics": "/marketing-analytics", "Breeze Assistant": "/breeze-assistant"
};
function Picture({ file, alt, onZoom }) {
  const [failed, setFailed] = useState(false);
  const image = failed ? <div className="dst-placeholder" role="img" aria-label={alt}>▤<span>{alt}</span></div> : <img src={asset + file} alt={alt} loading="lazy" onError={() => setFailed(true)} />;
  return <figure className="dst-picture">{onZoom && !failed ? <button type="button" onClick={() => onZoom({ file, alt })}>{image}<small>Click to enlarge</small></button> : image}</figure>;
}
export default function DataStudio() {
  const [contrast, setContrast] = useState(false);
  const [zoom, setZoom] = useState(null);
  const [slide, setSlide] = useState(0);
  const [modal, setModal] = useState("");
  const [analytics, setAnalytics] = useState(() => { try { return !!JSON.parse(localStorage.getItem("dst-cookies") || "{}").analytics; } catch { return false; } });
  useEffect(() => {
    window.scrollTo(0, 0);
    const close = (e) => { if (e.key === "Escape") { setZoom(null); setModal(""); } };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);
  const actions = <div className="dst-actions"><button className="dst-btn dst-primary" onClick={() => window.location.assign("/demo")}>Get a demo</button><button className="dst-btn dst-outline" onClick={() => window.location.assign("/14daytrial")}>Start 14-day free trial</button></div>;
  return (
    <div className={`dst-page ${contrast ? "dst-contrast" : ""}`}>
      <a className="dst-skip" href="#dst-main">Skip to content</a>
      <header className="dst-header">
        <div className="dst-container dst-top">
          <select aria-label="Select a language"><option>English</option></select>
          <button aria-pressed={contrast} onClick={() => setContrast(!contrast)}>High Contrast</button>
          {["Customer Support", "Contact Sales", "Log in"].map(label => <button key={label} onClick={() => setModal(label)}>{label}</button>)}
        </div>
        <nav className="dst-container dst-nav" aria-label="Main navigation">
          <Link className="dst-brand" to="/">{brand}</Link>
          <button onClick={() => setModal("About")}>About</button>
          <details><summary>Products</summary><div className="dst-dropdown">{[["Data Hub", "/data"], ["Content Hub", "/content"], ["Marketing Hub", "/marketing"], ["Sales Hub", "/sales"], ["Service Hub", "/service"], ["Smart CRM", "/smartcrm"]].map(([label, url]) => <Link key={url} to={url}>{label}</Link>)}</div></details>
          <Link to="/smallbuisness">Solutions</Link><Link to="/data">Pricing</Link><a href="#dst-resources">Resources</a>
          {actions}
        </nav>
      </header>
      <main id="dst-main">
        <section className="dst-hero"><div className="dst-container">
          <div className="dst-breadcrumb"><Link to="/">Home</Link> › <Link to="/data">Data Hub</Link> › Data Studio</div>
          <div className="dst-split"><div><h1>Data Studio</h1><p>Transform scattered data into unified insights with AI-powered datasets and simplify complex data management.</p>{actions}</div><Picture file="hero.webp" alt="Data Studio" onZoom={setZoom} /></div>
          <div className="dst-benefits">{benefits.map(text => <div key={text}><b aria-hidden="true">✓</b><p>{text}</p></div>)}</div>
        </div></section>
        <section className="dst-container dst-section dst-center dst-intro"><h2>Turn data chaos into customer clarity.</h2><p>As your business scales, data multiplies across systems. Spreadsheets disconnect from reality. Teams wait for technical help. Critical insights stay trapped in silos.</p><p>Data studio changes everything. With AI-powered assistance and a familiar spreadsheet-style interface, you can easily transform scattered data into unified datasets. Get the complete, accurate customer information your business needs to grow.</p></section>
        <div className="dst-container">{sections.map((item, i) => <section className={`dst-section dst-split ${i % 2 === 0 ? "dst-reverse" : ""}`} key={item.title}><div><h2>{item.title}</h2><p>{item.text}</p></div><Picture file={item.image} alt={item.alt} onZoom={setZoom} /></section>)}</div>
        <section className="dst-call"><div className="dst-container"><h2>Have questions? Give us a call and we'll walk you through it.</h2><button className="dst-btn dst-outline" onClick={() => setModal("Contact Sales")}>Contact Sales</button><p className="dst-note">Reference provider number: +1 888 482 7768 (not verified as an Alchemize contact).</p></div></section>
        <section className="dst-testimonial"><div className="dst-container dst-split"><div><blockquote>Data Studio has been a game-changer for how we handle data requests. I'm easily able to connect internal data with our CRM data and get updated information to my teammates quickly. Data studio eliminates our reliance on siloed spreadsheets and saves us significant time on data management tasks.</blockquote><strong>Laura Chan</strong><p>Director of Marketing Operations<br />Brivity</p><small>Adapted testimonial from the supplied reference; not an Alchemize customer claim.</small></div><Picture file="brivity.webp" alt="Brivity" /></div></section>
        <section className="dst-container dst-section dst-center" id="dst-resources"><h2>Related Resources</h2><p>If you’re interested in datasets, these related resources may help.</p><div className="dst-grid">{resources.map(([title, text, action, route, image]) => <Link className="dst-card dst-resource" to={route} key={title}><Picture file={image} alt={title} /><div><h3>{title}</h3><p>{text}</p><strong>{action} →</strong></div></Link>)}</div></section>
        <section className="dst-faq"><div className="dst-container dst-section"><h2>Frequently Asked Questions</h2><div className="dst-faq-list">{faqs.map(([q, a]) => <details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div></div></section>
        <section className="dst-container dst-section dst-center"><h2>Popular Features in Data Hub</h2><p>Data studio is available in Data Hub. Explore additional features below.</p><div className="dst-controls"><button onClick={() => setSlide((s) => (s + features.length - 1) % features.length)}>‹ Previous</button><button onClick={() => setSlide((s) => (s + 1) % features.length)}>Next ›</button></div><div className="dst-grid" aria-live="polite">{features.map((_, i) => { const [title, text] = features[(i + slide) % features.length]; return <article className="dst-card dst-feature" key={title}><span aria-hidden="true">▥</span><h3>{title}</h3><p>{text}</p></article>; })}</div></section>
      </main>
      <footer className="dst-footer"><div className="dst-container"><div className="dst-footer-grid">{footerGroups.map(([title, items]) => <div key={title}><h3>{title}</h3>{items.map(name => footerRoutes[name] ? <Link key={name} to={footerRoutes[name]}>{name}</Link> : <span key={name}>{name}</span>)}</div>)}</div><div className="dst-social">{["Facebook", "Instagram", "YouTube", "Twitter", "LinkedIn", "Reddit", "TikTok"].map(name => <span key={name}>{name}</span>)}</div><div className="dst-legal"><Link className="dst-brand" to="/">{brand}</Link><p>Copyright © 2026 {brand}.</p><div>{["Legal Center", "Privacy Policy", "Security", "Website Accessibility"].map(name => <button key={name} onClick={() => setModal(name)}>{name}</button>)}<button onClick={() => setModal("Manage Cookies")}>Manage Cookies</button></div></div></div></footer>
      {zoom && <div className="dst-overlay" role="dialog" aria-modal="true" aria-label={zoom.alt} onClick={() => setZoom(null)}><button className="dst-close" autoFocus aria-label="Close image" onClick={() => setZoom(null)}>×</button><img src={asset + zoom.file} alt={zoom.alt} onClick={e => e.stopPropagation()} /></div>}
      {modal && <div className="dst-overlay" onClick={() => setModal("")}><section className="dst-dialog" role="dialog" aria-modal="true" aria-label={modal} onClick={e => e.stopPropagation()}><button className="dst-close" autoFocus aria-label="Close" onClick={() => setModal("")}>×</button><h2>{modal}</h2>{modal === "Manage Cookies" ? <><label><input type="checkbox" checked disabled /> Essential cookies</label><label><input type="checkbox" checked={analytics} onChange={e => setAnalytics(e.target.checked)} /> Analytics preference</label><button className="dst-btn dst-primary" onClick={() => { try { localStorage.setItem("dst-cookies", JSON.stringify({ analytics })); } catch {} setModal(""); }}>Save preferences</button></> : <><p>This service is not connected yet.</p><button className="dst-btn dst-primary" onClick={() => setModal("")}>Close</button></>}</section></div>}
    </div>
  );
}
