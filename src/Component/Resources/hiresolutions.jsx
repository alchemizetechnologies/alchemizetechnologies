import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { OnboardingFooter } from "./onboarding.jsx";
import { popularServiceRoutes } from "./popularServiceRoutes.js";

const popularServices = popularServiceRoutes.map(({ name }) => name);

const accreditedServices = [
  { title: "CRM Implementation", path: "/partners/crmimplementation", icon: "crm", description: "Partners with proven experience delivering large scale, complex implementations of the Alchemize Technologies platform." },
  { title: "Onboarding", path: "/partners/onboarding", icon: "onboarding", description: "Partners with proven experience onboarding for the Pro and Enterprise editions of Marketing and Sales Hubs." },
  { title: "Platform Enablement", path: "/partners/platformenablement", icon: "training", description: "Partners with proven experience driving user adoption for large teams through customized training engagements and materials." },
  { title: "Custom Integration", path: "/partners/customintegration", icon: "integration", description: "Partners with proven experience in deploying complex, custom integrations based on unique client requirements." },
  { title: "Data Migration", path: "/partners/datamigration", icon: "data", description: "Partners with proven experience migrating data from legacy platforms and systems into the Alchemize Technologies platform." },
  { title: "Solutions Architecture Design", path: "/partners/solutionsarchitecturedesign", icon: "architecture", description: "Partners with proven experience designing and configuring complex solutions across the Alchemize Technologies platform." },
];

const steps = [
  { title: "Find a partner", description: "Browse the directory of partners or get targeted recommendations through our questionnaire" },
  { title: "Start the conversation", description: "Contact partners who interest you and learn more about their expertise" },
  { title: "Get the job done", description: "Accept the best proposal and get your project underway" },
];

const tiers = ["Elite", "Diamond", "Platinum", "Gold", "Solutions Partner"];
const marketplaceLinks = [
  ["Home", "/app-marketplace"], ["Apps", "/app-marketplace"],
  ["Agents", "/agent"], ["Workflows", "/automation"],
  ["Templates", "/content"], ["Build", "/developerquickstartguide"],
];
const allServices = [...popularServices, ...accreditedServices.map((item) => item.title)];

// Populate from your approved partner directory. No real partner records were supplied.
// Record shape: { id, name, description, tier, services: [], reviewCount, website }
const partners = [];

const iconPaths = {
  crm: "M5 5h38v38H5zM5 16h38M17 16v27M23 25h13M23 33h9",
  onboarding: "M9 5h30v38H9zM16 15l3 3 5-6M27 15h6M16 27l3 3 5-6M27 27h6M16 36h17",
  training: "M5 12l19-7 19 7-19 8zM13 18v13c6 7 16 7 22 0V18M43 12v16",
  integration: "M14 5v10M34 5v10M9 15h30v5c0 9-6 15-15 15S9 29 9 20zM24 35v8",
  data: "M5 12c0-5 38-5 38 0s-38 5-38 0zM5 12v24c0 5 38 5 38 0V12M5 24c0 5 38 5 38 0",
  architecture: "M17 5h14v12H17zM5 31h14v12H5zM29 31h14v12H29zM24 17v7M12 31v-7h24v7",
};

function PartnerIcon({ type }) {
  return <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={iconPaths[type]} /></svg>;
}

export default function HireSolutions() {
  const [query, setQuery] = useState("");
  const [service, setService] = useState("");
  const [tier, setTier] = useState("");

  useEffect(() => { window.scrollTo(0, 0); }, []);

  function browse(selectedService = "") {
    setService(selectedService);
    setTier("");
    setQuery("");
    document.getElementById("hsp-directory")?.scrollIntoView({ block: "start" });
  }

  const filteredPartners = partners.filter((partner) => {
    const text = [partner.name, partner.description, ...partner.services].join(" ").toLowerCase();
    return (!service || partner.services.includes(service)) &&
      (!tier || partner.tier === tier) && text.includes(query.trim().toLowerCase());
  }).sort((a, b) => {
    const rank = (value) => tiers.includes(value) ? tiers.indexOf(value) : tiers.length;
    return rank(a.tier) - rank(b.tier) || (b.reviewCount || 0) - (a.reviewCount || 0);
  });

  return (
    <div className="onb-page">
      <main className="hsp-page">
        <nav className="hsp-market" aria-label="Marketplace navigation">
          <div className="hsp-container">
            <div className="hsp-market-top">
              <Link className="hsp-market-brand" to="/app-marketplace">Marketplace</Link>
              <form className="hsp-search" onSubmit={(e) => {
                e.preventDefault(); setService(""); setTier("");
                document.getElementById("hsp-directory")?.scrollIntoView({ block: "start" });
              }}>
                <input type="search" aria-label="Search solutions partners" placeholder="Search" value={query} onChange={(e) => setQuery(e.target.value)} />
                <button type="submit" aria-label="Search">⌕</button>
              </form>
            </div>
            <div className="hsp-tabs">
              {marketplaceLinks.slice(0, 5).map(([label, path]) => <Link key={label} to={path}>{label}</Link>)}
              <Link to="/hire-a-solution-partner" aria-current="page">Solutions Partners</Link>
              <Link to={marketplaceLinks[5][1]}>Build</Link>
            </div>
          </div>
        </nav>

        <section className="hsp-hero">
          <div className="hsp-container hsp-hero-grid">
            <div>
              <h1>Grow your business with the help of an Alchemize Technologies partner.</h1>
              <p>Connect with Alchemize Technologies partners who can help with any business need. Browse personalized recommendations, hire the best match, and get your project underway.</p>
              <button className="hsp-btn" onClick={() => browse()}>Browse all partners</button>
            </div>
            <div className="hsp-art" aria-hidden="true">
              {[["CRM Implementation", "crm"], ["Custom Integration", "integration"], ["Platform Enablement", "training"]].map(([name, icon]) => (
                <div className="hsp-art-card" key={name}><PartnerIcon type={icon} /><strong>{name}</strong><span>✓</span></div>
              ))}
            </div>
          </div>
        </section>

        <section className="hsp-container hsp-section">
          <h2>Browse partners by popular service</h2>
          <div className="hsp-services">
            {popularServiceRoutes.map(({ name, path }) => (
              <Link key={path} to={path}>{name}<span aria-hidden="true">→</span></Link>
            ))}
          </div>
        </section>

        <section className="hsp-accredited hsp-section">
          <div className="hsp-container">
            <div className="hsp-heading"><h2>Accredited partners</h2><p>Browse reference partner listings for our featured services. Source accreditations are not verified Alchemize Technologies accreditations.</p></div>
            <div className="hsp-grid">
              {accreditedServices.map(({ title, path, icon, description }) => (
                <article className="hsp-card" key={title}>
                  <div className="hsp-icon"><PartnerIcon type={icon} /></div>
                  <h3>{title}</h3><p>{description}</p>
                  <Link className="hsp-text-link" to={path}>Find {title} partners <span aria-hidden="true">→</span></Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="hsp-explore hsp-section">
          <div className="hsp-container hsp-heading">
            <h2>Explore all Solutions Partners</h2>
            <p>Elevate your business with our curated network of solutions partners, offering a diverse range of expertise to drive your success and tailor solutions to your unique needs.</p>
            <button className="hsp-btn" onClick={() => browse()}>Explore more solutions partners</button>
          </div>
        </section>

        <section className="hsp-container hsp-section" id="hsp-directory">
          <h2>Solutions Partner Directory</h2>
          <div className="hsp-filters">
            <label>Search partners<input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by name or service" /></label>
            <label>Service<select value={service} onChange={(e) => setService(e.target.value)}><option value="">All services</option>{allServices.map((name) => <option key={name}>{name}</option>)}</select></label>
            <label>Partner tier<select value={tier} onChange={(e) => setTier(e.target.value)}><option value="">All tiers</option>{tiers.map((name) => <option key={name}>{name}</option>)}</select></label>
            <button className="hsp-btn hsp-outline" onClick={() => { setQuery(""); setService(""); setTier(""); }}>Clear filters</button>
          </div>
          <p role="status">{filteredPartners.length} partners found</p>
          {filteredPartners.length ? <div className="hsp-grid">{filteredPartners.map((partner) => <article className="hsp-card" key={partner.id}><h3>{partner.name}</h3><p>{partner.tier}</p><p>{partner.description}</p><p>{partner.services.join(" · ")}</p>{partner.website && <a className="hsp-text-link" href={partner.website} target="_blank" rel="noopener noreferrer">Visit partner website</a>}</article>)}</div> : (
            <div className="hsp-empty"><h3>{partners.length ? "No matching partners" : "Partner directory coming soon"}</h3><p>{partners.length ? "Try changing your search or filters." : "Verified partner profiles have not been added yet. Contact Sales to discuss your requirements."}</p><Link className="hsp-btn" to="/contact-sales">Contact Sales</Link></div>
          )}
        </section>

        <section className="hsp-how hsp-section">
          <div className="hsp-container">
            <h2 className="hsp-center">How does the Solutions Directory work?</h2>
            <div className="hsp-grid">
              {steps.map((step, i) => <article className="hsp-step" key={step.title}><span className="hsp-number">{i + 1}</span><h3>{step.title}</h3><p>{step.description}</p></article>)}
            </div>
          </div>
        </section>

        <section className="hsp-container hsp-section hsp-tier-grid">
          <div>
            <h2>What are Partner Tiers?</h2>
            <p>Alchemize Technologies solutions partners earn tiers based on the level of success they've achieved for their clients using the Alchemize Technologies platform. They're ranked from elite (highest honor) to gold. All other profiles are listed after our tiered partners.</p>
            <p>Profiles are ranked by review count as well as tier.</p>
            <details className="hsp-review"><summary>Learn more about who can leave reviews in the directory</summary><p>Review eligibility and official partner program rules have not yet been provided.</p></details>
          </div>
          <div className="hsp-tier-panel">
            <strong>Alchemize Technologies</strong><h3>Solutions Partner Program</h3>
            {tiers.map((name, i) => <button className="hsp-tier" key={name} onClick={() => { setTier(name); setService(""); setQuery(""); document.getElementById("hsp-directory")?.scrollIntoView({ block: "start" }); }}><span className={`hsp-medal hsp-medal-${i}`} aria-hidden="true">◆</span>{name === "Solutions Partner" ? name : `${name} Solutions Partner`}</button>)}
          </div>
        </section>
      </main>
      <OnboardingFooter />
    </div>
  );
}
