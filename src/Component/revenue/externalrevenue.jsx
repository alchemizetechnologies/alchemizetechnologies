import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import MarketingFooter from "../shared/MarketingFooter";

const brand = "Alchemize Technologies";

// Listing information from the supplied marketplace reference.
// This frontend does not install or authorize any third-party apps.
const newArrivals = [
  ["Uniti AI", "Uniti AI", "30+", "Agentic AI for Scaling Real Estate Operators", "App", "U", "#142B65"],
  ["Zernio Social Media", "Zernio", "<10", "Let Breeze schedule social posts, read analytics and answer social DMs", "Connector", "Z", "#2458E6"],
  ["Spotlight | Portal Audit & Roadmap", "Pixcell", "<10", `See how much of what you pay for in ${brand} is in use, and get a 90-day plan for the rest. Free.`, "App", "S", "#142B65"],
  ["Howly Pulse", "Howly", "10+", `Audit a full ${brand} portal, track what changes, and deliver a client-ready plan.`, "App", "H", "#142B65"],
  ["ReplyBatch", "Versoq", "<10", "Draft customer replies from your CRM data, review a whole batch at once, and send only what you approve.", "App", "R", "#2458E6"],
  ["InboundSync - Simplify Your CRM Migration", "InboundSync", "10+", `Migrate CRM data to ${brand} with accurate mapping, zero data loss, and minimal downtime.`, "App", "I", "#142B65"],
  ["SAGE 100 Sync by CETDIGIT", "CETDIGIT", "<10", `Two-way Sage 100 and ${brand} sync for customers, orders, invoices, inventory, pricing and more`, "App", "S", "#142B65"],
];
const popularApps = [
  ["Gmail", brand, "519K", `Bring ${brand} to your inbox with the ${brand} integration for Gmail.`, "App", "M", "#142B65"],
  ["Google Calendar", brand, "341K", `Book meetings quickly and easily with ${brand} and Google Calendar.`, "App", "31", "#2458E6"],
  [`${brand} connector for Claude`, brand, "299K", `Get personalized insights from your ${brand} context and take action, right in Claude.`, "Connector", "✳", "#142B65"],
  ["Outlook", brand, "245K", `Bring ${brand} to your inbox with the ${brand} integration for Outlook.`, "App", "O", "#2458E6"],
  [`${brand} connector for ChatGPT`, brand, "168K", `Get AI-powered insights from your ${brand} context and take action, right in ChatGPT.`, "Connector", "AI", "#142B65"],
  ["Zapier", brand, "165K", `The easiest way to automate and connect ${brand} to 8,000+ apps`, "App", "✱", "#142B65"],
  [`${brand} for WordPress`, brand, "162K", `Integrate ${brand}'s lead capture and contact management with WordPress`, "App", "W", "#142B65"],
];
const trendingApps = [
  ["Create Notes in Workflows", "T&H Digital", "500+", "Create Notes Automatically in Workflows", "App", "N", "#142B65"],
  ["AI Text Parsing", "Growth Operations", "60+", "Use workflows to extract file contents into structured CRM fields.", "App", "AI", "#142B65"],
  ["Workflow Enrichment Actions", "Integration Glue", "100+", "Enrich record properties with user and activity data", "App", "↗", "#142B65"],
  ["Shippy by Dijy", "Dijy", "100+", `Native ${brand} shipping. No extra tabs required.`, "App", "S", "#142B65"],
  ["Workflow AI (ChatGPT) Actions", "Integration Glue", "300+", "Automate CRM Updates and Tasks with ChatGPT Integration", "App", "AI", "#142B65"],
  ["Quotivity", "Quotivity, Inc.", "400+", `Advanced CPQ built natively on ${brand}. For B2B manufacturers and companies with complex pricing, product configuration, and approval workflows.`, "App", "Q", "#142B65"],
  ["WhatsApp for Sales", "Rasayel, Inc.", "100+", `Integrate WhatsApp & ${brand} for better visibility and collaboration`, "App", "☎", "#142B65"],
];
const collection = ["Calendly", "Microsoft SharePoint & OneDrive", `${brand} connector for Gemini`, "TikTok Ads", "Snapchat Ads"];
const allApps = [...newArrivals, ...popularApps, ...trendingApps];
const categories = ["Home", "Apps", "Agents", "Workflows", "Templates", "Solutions Partners", "Build"];

function AppCard({ app, onSelect }) {
  const [name, publisher, installs, description, type, symbol, color] = app;
  return (
    <button type="button" className="er-app-card" onClick={() => onSelect(app)}>
      <span className="er-app-icon" style={{ backgroundColor: color }} aria-hidden="true">{symbol}</span>
      <span className="er-app-title">{name}</span>
      <span className="er-app-meta">By {publisher} · {installs} installs</span>
      <span className="er-app-description">{description}</span>
      <span className="er-app-type">{type}</span>
    </button>
  );
}

function AppSection({ title, apps, onSelect, id }) {
  return (
    <section className="er-section" id={id}>
      <div className="er-section-heading"><h2>{title}</h2></div>
      <div className="er-app-grid">
        {apps.map((app) => <AppCard key={app[0]} app={app} onSelect={onSelect} />)}
      </div>
    </section>
  );
}

export default function ExternalRevenue() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Home");
  const [selected, setSelected] = useState(null);
  const [showCollections, setShowCollections] = useState(false);
  const [showMuse, setShowMuse] = useState(false);
  const [notice, setNotice] = useState("");
  useEffect(() => { window.scrollTo(0, 0); }, []);
  useEffect(() => {
    if (!selected) return;
    const close = (event) => { if (event.key === "Escape") setSelected(null); };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [selected]);

  const term = query.trim().toLowerCase();
  const filtered = allApps.filter((app) => {
    const matches = app.slice(0, 5).join(" ").toLowerCase().includes(term);
    if (category === "Workflows") return matches && /workflow/i.test(app[0] + app[3]);
    if (category === "Agents") return matches && /agent/i.test(app[0] + app[3]);
    return matches;
  });
  const chooseCategory = (value) => {
    setCategory(value); setQuery(""); setNotice("");
    if (["Templates", "Solutions Partners", "Build"].includes(value)) {
      setNotice(`${value} listings are not included in this marketplace preview.`);
    }
  };
  const exploreApps = () => {
    chooseCategory("Apps");
    document.getElementById("er-marketplace-nav")?.scrollIntoView({ behavior: "smooth" });
  };
  const home = category === "Home" && !term;

  return (
    <>
      <div className="er-page">
        <a href="#er-main">Skip to content</a>
        <main id="er-main">
          <div className="er-marketplace" id="er-marketplace-nav">
            <div className="er-container er-marketplace-top">
              <Link to="/externalrevenue" onClick={() => chooseCategory("Home")} className="er-marketplace-title">Marketplace</Link>
              <label className="er-search"><span aria-hidden="true">⌕</span><input type="search" value={query} onChange={(event) => { setQuery(event.target.value); setNotice(""); }} placeholder="Search" aria-label="Search marketplace apps" /></label>
            </div>
            <nav className="er-container er-tabs" aria-label="Marketplace navigation">
              {categories.map((item) => <button type="button" key={item} onClick={() => chooseCategory(item)} className={category === item ? "er-active" : ""} aria-pressed={category === item}>{item}</button>)}
            </nav>
          </div>
          <div className="er-container er-content">
            <p className="er-reference-note">Marketplace design preview · Listing names, descriptions and install counts are from the supplied reference. Integrations are not installed or verified for {brand}.</p>
            {notice && <p className="er-notice" role="status">{notice} <button type="button" onClick={() => setNotice("")}>Dismiss</button></p>}
            {home ? <>
              <section className="er-hero">
                <div><span className="er-kicker">FEATURED CONNECTOR</span><h1>{brand} Connector for Muse from Meta: Content that resonates with your customers</h1>
                  <p>Small businesses are short on hours, not ideas. Connect {brand} to Muse from Meta to draft social posts and emails from your customer data and see which campaigns brought in customers.</p>
                  <button type="button" className="er-button" onClick={() => setShowMuse(!showMuse)} aria-expanded={showMuse}>Learn more</button>
                  {showMuse && <p className="er-muse-note">This featured connector is displayed for reference. Connecting CRM data requires a supported integration and account authorization.</p>}
                </div>
                <div className="er-hero-visual" aria-label="Illustrative connector preview">
                  <div className="er-connection"><span>AT</span><b>↔</b><span>∞</span></div>
                  <div className="er-preview-card"><small>CONTENT WORKSPACE · EXAMPLE</small><strong>Customer insights → campaign ideas</strong><div className="er-preview-lines"><i/><i/><i/></div><span>Social posts · Emails · Campaign results</span></div>
                </div>
              </section>
              <AppSection title="New arrivals" apps={newArrivals} onSelect={setSelected} id="er-new" />
              <section className="er-section" id="er-collections">
                <div className="er-section-heading"><h2>Explore collections to help you get started</h2><button type="button" className="er-text-button" onClick={() => setShowCollections(!showCollections)} aria-expanded={showCollections}>View all collections →</button></div>
                <article className="er-collection"><div><h3>Recently Updated {brand} Apps</h3><p>Browse 21+ fresh app updates and discover what’s new in the {brand} Marketplace. Plus, check out the full list of new apps.</p><button type="button" className="er-button er-outline" onClick={() => setShowCollections(!showCollections)}>View collection</button></div>
                  <div className="er-collection-icons">{collection.map((item, i) => <div key={item}><span style={{ backgroundColor: ["#2458E6", "#142B65", "#2458E6", "var(--text)", "#DCE6F5"][i] }}>{["C", "S", "G", "♪", "S"][i]}</span><small>{item}</small></div>)}<strong>+17 more</strong></div>
                </article>
                {showCollections && <div className="er-collection-expanded"><h3>Recently updated apps — reference collection</h3><ul>{collection.map((name) => <li key={name}>{name}</li>)}</ul><p>The remaining collection entries were not included in the reference.</p><button className="er-text-button" type="button" onClick={() => setShowCollections(false)}>Close collection</button></div>}
              </section>
              <AppSection title="Most popular" apps={popularApps} onSelect={setSelected} id="er-popular" />
              <AppSection title="Getting attention today" apps={trendingApps} onSelect={setSelected} id="er-trending" />
              <section className="er-explore"><h2>Explore all apps</h2><p>Discover apps to automate workflows, analyze data, and enhance your {brand} experience.</p><button className="er-button" type="button" onClick={exploreApps}>Explore more apps</button></section>
            </> : <>
              <div className="er-results-heading"><h1>{term ? `Search results for “${query.trim()}”` : category}</h1><button className="er-text-button" type="button" onClick={() => chooseCategory("Home")}>Back to Marketplace home</button></div>
              {["Templates", "Solutions Partners", "Build"].includes(category) && !term ? <p>Choose Apps, Agents or Workflows to browse the supplied listings.</p> : <><p>{filtered.length} matching listings</p>{filtered.length ? <div className="er-app-grid">{filtered.map((app) => <AppCard key={app[0]} app={app} onSelect={setSelected} />)}</div> : <p>No matching apps. Try a different search term.</p>}</>}
            </>}
            <div className="er-back"><Link to="/revenue">← Back to Revenue Hub</Link></div>
          </div>
        </main>
        {selected && <div className="er-modal-backdrop" onClick={() => setSelected(null)}><section className="er-modal" role="dialog" aria-modal="true" aria-label={selected[0]} onClick={(event) => event.stopPropagation()}><button type="button" className="er-close" aria-label="Close app details" autoFocus onClick={() => setSelected(null)}>×</button><span className="er-app-icon" style={{backgroundColor:selected[6]}}>{selected[5]}</span><h2>{selected[0]}</h2><p>By {selected[1]} · {selected[2]} installs · {selected[4]}</p><p>{selected[3]}</p><p className="er-reference-note">Reference listing only. Installation requires a real integration and authorization, which are not connected here.</p><button className="er-button" type="button" onClick={() => setSelected(null)}>Close</button></section></div>}
      </div>
      <MarketingFooter />
    </>
  );
}
