import { useState } from "react";
import { Link } from "react-router-dom";
import MarketingFooter from "./shared/MarketingFooter.jsx";
import "./customersupport.css";

const helpGuides = [
  ["New to Alchemize Technologies?", "Find introductory guides to help you get oriented and set up.", "/onboarding", "↗"],
  ["Community", "Ask questions, learn from peers, and browse community solutions.", "#support-options", "◎"],
  ["Knowledge Base", "Browse how-to articles and product guidance.", "/knowledgebasearticles", "▤"],
  ["Academy", "Explore video training and certification courses.", "/freecourses", "▶"],
  ["Developer Documentation", "Find API and CMS references for developers.", "/developertools", "{ }"],
  ["Customer Blog", "See examples of how businesses use the platform.", "/alchemizeblogs", "▧"],
  ["Solutions Partners", "Find a partner for implementation and platform projects.", "/hire-a-solution-partner", "◇"],
];

const supportChannels = [
  ["Community", ["Available", "Available", "Available", "24/7 access"]],
  ["Email", ["—", "Available", "Available", "24/7 access"]],
  ["Chat", ["—", "Available", "Available", "24/7 access"]],
  ["Phone", ["—", "—", "Available", "24/7 access"]],
  ["Dedicated line", ["—", "—", "—", "Priority access"]],
];

const countries = [
  "United States", "Australia", "Austria", "Belgium", "Brazil", "Bulgaria", "Canada", "Chile",
  "Colombia", "Denmark", "Finland", "France", "Germany", "Hong Kong", "India", "Indonesia",
  "Ireland", "Israel", "Italy", "Japan", "Luxembourg", "Malaysia", "Mexico", "Netherlands",
  "New Zealand", "Norway", "Philippines (PLDT / Smart)", "Philippines (Globe)", "Poland",
  "Portugal", "Saudi Arabia", "Singapore", "South Africa", "South Korea", "Spain", "Sweden",
  "Switzerland", "Taiwan", "Thailand", "UAE", "United Kingdom", "Vietnam (VNPT/MobiFone)",
  "Vietnam (Viettel)",
];

export default function CustomerSupport() {
  const [country, setCountry] = useState("United States");

  return <div className="customer-support-page">
    <a className="cs-skip" href="#cs-main">Skip to content</a>
    <div className="cs-announcement">
      <div className="cs-container"><strong>Upcoming support closure (ET):</strong> Support channels will be closed from Thursday, December 24 at 7:00 PM through Friday, December 25 at 7:00 PM. Premium Support subscribers retain 24/7 access during this period.</div>
    </div>
    <main id="cs-main">
      <section className="cs-hero">
        <div className="cs-container">
          <p className="cs-eyebrow">CUSTOMER SUPPORT</p>
          <h1>How can we help?</h1>
          <p>Find product guidance, connect with the community, or check the support options available for your account.</p>
        </div>
      </section>

      <section className="cs-container cs-guides" aria-label="Help and learning resources">
        <div className="cs-guide-grid">{helpGuides.map(([title, description, to, icon]) => <article className="cs-guide-card" key={title}>
          <span className="cs-guide-icon" aria-hidden="true">{icon}</span>
          <h2>{title}</h2>
          <p>{description}</p>
          {to.startsWith("#") ? <a href={to}>Explore community support <span aria-hidden="true">→</span></a> : <Link to={to}>Explore {title} <span aria-hidden="true">→</span></Link>}
        </article>)}</div>
      </section>

      <section className="cs-support-section" id="support-options">
        <div className="cs-container">
          <div className="cs-support-heading"><div><p className="cs-eyebrow">ACCOUNT SUPPORT</p><h2>Contact support</h2><p>Support channels depend on your subscription. Sign in to see the options available to your account.</p></div><Link className="cs-button" to="/login">Go to my account</Link></div>
          <div className="cs-table-scroll"><table className="cs-support-table">
            <thead><tr><th scope="col">Support channel</th><th scope="col">Free</th><th scope="col">Starter</th><th scope="col">Pro &amp; Enterprise</th><th scope="col">Premium</th></tr></thead>
            <tbody>{supportChannels.map(([channel, levels]) => <tr key={channel}><th scope="row">{channel}</th>{levels.map((availability, index) => <td key={`${channel}-${index}`} className={availability === "—" ? "cs-unavailable" : ""}>{availability === "—" ? availability : <><span aria-hidden="true">✓ </span>{availability}</>}</td>)}</tr>)}</tbody>
          </table></div>
          <p className="cs-note">Have more than one product? Your support access is based on the highest subscription in your account.</p>
          <div className="cs-support-notes">
            <p>Free tools and view-only users can get help through the Community forum.</p>
            <p>Starter accounts have Community, Email, and in-account Chat support. Pro and Enterprise accounts include direct phone support.</p>
            <p>Premium Support adds a designated team, priority routing, and faster response times as an Enterprise add-on.</p>
          </div>
        </div>
      </section>

      <section className="cs-container cs-quick-links" aria-label="Support links">
        <Link to="/contact-sales"><span aria-hidden="true">⚡</span> Learn about support levels <span aria-hidden="true">→</span></Link>
        <a href="https://status.hubspot.com" target="_blank" rel="noreferrer"><span aria-hidden="true">◷</span> Check service status <span aria-hidden="true">→</span></a>
        <Link to="/login"><span aria-hidden="true">▣</span> View your subscription <span aria-hidden="true">→</span></Link>
        <Link to="/login"><span aria-hidden="true">⌕</span> Troubleshoot account access <span aria-hidden="true">→</span></Link>
      </section>

      <section className="cs-country-section">
        <div className="cs-container cs-country-grid">
          <div><p className="cs-eyebrow">PHONE SUPPORT</p><h2>Find support for your country</h2><p>Choose your location to see the phone contact details provided in this reference.</p>
            <label htmlFor="cs-country">Select your country</label>
            <select id="cs-country" value={country} onChange={event => setCountry(event.target.value)}>{countries.map(item => <option key={item}>{item}</option>)}</select>
          </div>
          {country === "United States" ? <div className="cs-phone-card"><h3>United States</h3><p>Standard support</p><a href="tel:18884827768">1-888-Alchemize Technologies ext. 3</a><small>Toll free in country</small><hr/><p>Premium Support dedicated line</p><a href="tel:18884827768">1-888-482-7768 ext. 4</a><small>Toll free in country</small></div> : <div className="cs-phone-card"><h3>{country}</h3><p>Local phone availability can vary by plan and location.</p><Link to="/login">Sign in to view account support options <span aria-hidden="true">→</span></Link></div>}
        </div>
      </section>

      <section className="cs-status-section">
        <div className="cs-container"><div><p className="cs-eyebrow">SERVICE HEALTH</p><h2>Stay informed about platform availability</h2><p>Visit the status page for current incidents and reliability updates.</p></div><a className="cs-button cs-button-outline" href="https://status.hubspot.com" target="_blank" rel="noreferrer">Visit status page <span aria-hidden="true">↗</span></a></div>
      </section>
    </main>
    <MarketingFooter/>
  </div>;
} 