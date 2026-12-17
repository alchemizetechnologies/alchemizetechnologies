import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

export const industryRoutes = [
  {
    "name": "Arts & Entertainment",
    "path": "/websitetemplates/artsandentertainment"
  },
  {
    "name": "Customer Service",
    "path": "/websitetemplates/customerservicethemes"
  },
  {
    "name": "Ecommerce",
    "path": "/websitetemplates/ecommercethemes"
  },
  {
    "name": "Event Management",
    "path": "/websitetemplates/eventmanagementthemes"
  },
  {
    "name": "Financial Services",
    "path": "/websitetemplates/financialservicesthemes"
  }
];
const industries = industryRoutes.map(({ name }) => name);
export const collections = [
  { title: "Best Themes for New Modules", description: "These enhanced themes pair seamlessly with new modules. Unlock more flexibility and custom functionality with themes and modules working together to create a standout website experience." },
  { title: "Enhanced Themes for Marketers", description: "Enhanced with more styling options and user-friendly layouts, these themes were designed for marketers by experts in web design and development." },
  { title: "Free Website Themes", description: "A collection for Content Hub users. Content Hub has a suite of tools to help you create and manage your content." },
];
const footerGroups = [
  ["Popular Features", [["All Products and Features", "/customerplatform"], ["Alchemize AEO", "/aeo"], ["Free Meeting Scheduler App", "/free-meeting-scheduler"], ["Email Tracking Software", "/free-email-tracking"], ["AI Content Writer", "/aicontentwriter"], ["AI Website Generator"], ["Email Marketing Software", "/emailmarketingguide"], ["Lead Management Software", "/lead-management"], ["AI Prospecting Agent", "/prospecting-agent"], ["Free Website Builder", "/scalablecms"], ["Free Landing Page Builder", "/landingpages"], ["Free Online Form Builder"], ["Free Chatbot Builder", "/chatbotbuilder"], ["Free Live Chat Software", "/livechat"], ["Marketing Analytics", "/marketing-analytics"], ["Breeze Assistant", "/alchemize-assistant"], ["Free Web Hosting"]]],
  ["Free Tools", [["See All Free Business Tools"], ["AI Search Grader", "/ai-search-grader"], ["AI Search Sensor"], ["Make My Persona"], ["Email Signature Generator"], ["Free Business Templates"], ["Software Comparisons Library"], ["Website Templates", "/websitetemplates"], ["Connector for Claude", "/mcpconnectors"]]],
  ["Company", [["About Us"], ["Careers"], ["Management Team"], ["Board of Directors"], ["Investor Relations"], ["Blog"], ["Sustainability"], ["Contact Us", "/contact-sales"]]],
  ["Customers", [["Customer Support", "/premium-support"], ["Join a Local User Group"]]],
  ["Partners", [["All Partner Programs"], ["Solutions Partner Program", "/hire-a-solution-partner"], ["Technology Partner Program", "/developertools"], ["Alchemize for Startups", "/smallbuisness"], ["Affiliate Program"]]],
];

export function ToolsFooter({ groups = footerGroups }) {
  return <footer className="rt-footer">
    <div className="rt-wrap rt-footer-grid">{groups.map(([heading, links]) => <div key={heading}><h3>{heading}</h3>{links.map(([label, path]) => path ? <Link key={label} to={path}>{label}</Link> : <span key={label}>{label}</span>)}</div>)}</div>
    <div className="rt-wrap rt-footer-bottom">
      <p className="rt-social">Facebook · Instagram · YouTube · X · LinkedIn · Reddit · TikTok</p>
      <Link className="rt-brand" to="/dashboard">Alchemize Technologies</Link>
      <p>Copyright © 2026 Alchemize Technologies.</p>
      <p>Legal Center · Privacy Policy · Security · Website Accessibility · Manage Cookies</p>
    </div>
  </footer>;
}

export function TemplateArt({ type = "themes" }) {
  return <div className={`wt-art wt-art-${type}`} aria-hidden="true">
    <div className="wt-window"><div className="wt-window-bar">● ● ●</div><div className="wt-window-body"><div className="wt-art-heading"/><div className="wt-art-line"/><div className="wt-art-line short"/><div className="wt-art-tiles"><i/><i/><i/></div></div></div>
    <div className="wt-floating">{type === "modules" ? "+ Modules" : "✦ Website themes"}</div>
  </div>;
}

export default function WebsiteTemplates() {
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState("Themes");
  const [selection, setSelection] = useState("");
  const { hash } = useLocation();
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ block: "start" });
    else window.scrollTo(0, 0);
  }, [hash]);
  const search = query.trim().toLowerCase();
  const filteredIndustries = industries.filter(x => x.toLowerCase().includes(search));
  const filteredCollections = collections.filter(x => `${x.title} ${x.description}`.toLowerCase().includes(search));
  function browse(value, category) {
    setTab(value); setQuery(""); setSelection(category || "");
    document.getElementById(value === "Modules" ? "wt-modules" : "wt-directory")?.scrollIntoView({ behavior: "smooth" });
  }
  return <div className="rt-page wt-page">
    <main id="wt-main">
      <div className="rt-wrap wt-market-nav"><div><Link to="/app-marketplace">Marketplace</Link><span> / Templates</span></div><Link className="rt-btn" to="/scalablecms">Create a website</Link></div>
      <section className="wt-hero"><div className="rt-wrap rt-center"><p className="rt-eyebrow">Alchemize Technologies Template Marketplace</p><h1>Find everything your website needs</h1>
        <form className="wt-search" onSubmit={e => { e.preventDefault(); setTab("Themes"); setSelection(""); document.getElementById("wt-directory")?.scrollIntoView({ behavior: "smooth" }); }}><input type="search" aria-label="Search templates" placeholder="Search templates" value={query} onChange={e => setQuery(e.target.value)}/><button className="rt-btn" type="submit">Search</button></form>
        <div className="wt-tabs" aria-label="Template categories">{["Themes", "Modules"].map(value => <button type="button" key={value} aria-pressed={tab === value} onClick={() => browse(value)}>{value}</button>)}</div>
      </div></section>
      <section className="rt-wrap rt-section rt-center"><h2>Powerful designs that bring your vision to life</h2><p>Discover quality layouts packed with built-in features.</p>
        <div className="wt-featured rt-split"><div><h3>Discover some of our favorite themes</h3><p>Exploring featured themes just got a lot easier! Check out our collection page to learn more.</p><button className="rt-btn" onClick={() => browse("Themes", "Featured themes")}>Explore featured themes</button></div><TemplateArt/></div>
      </section>
      <section className="wt-tint"><div className="rt-wrap rt-section rt-split"><TemplateArt/><div><h2>Ready to use website themes</h2><h3>Simple to use, no coding required</h3><p>Choose from a variety of themes, crafted to help you create a modern website with ease.</p><h3>Focus on what matters most</h3><p>Leave the heavy lifting to us. Delight customers with engaging websites optimized for quality and search.</p><button className="rt-btn" onClick={() => browse("Themes")}>Explore all website themes</button></div></div></section>
      <section id="wt-directory" className="rt-wrap rt-section"><div className="rt-section-heading"><h2>Browse Themes By Industry</h2>{query && <button className="rt-link" onClick={() => {setQuery("");setSelection("");}}>Clear search</button>}</div>
        {selection && <p role="status">Selected: {selection}. Browse the industry catalogs below.</p>}
        <div className="wt-industry-grid">{filteredIndustries.map((name, i) => <Link key={name} className="wt-industry" to={industryRoutes.find(item => item.name === name).path}><span aria-hidden="true">{["✦", "◎", "▣", "◇", "▥"][i % 5]}</span>{name}</Link>)}</div>
        {!filteredIndustries.length && <p>No matching industries.</p>}
        <div id="wt-collections" className="rt-section-heading wt-collection-heading"><div><h2>Browse Theme Collections</h2><p>Curated categories that make it simpler to discover remarkable themes.</p></div><button className="rt-link" onClick={() => {setQuery("");setSelection("");}}>View all collections</button></div>
        <div className="rt-grid-three">{filteredCollections.map(c => <article className="rt-card" key={c.title}><TemplateArt/><p className="rt-eyebrow">Collection</p><h3>{c.title}</h3><p>{c.description}</p><button className="rt-link" onClick={() => setSelection(c.title)}>Explore collection →</button></article>)}</div>
        {!filteredCollections.length && <p>No matching collections.</p>}
        {selection && <p className="wt-note" role="status">{selection}: industry catalogs include the supplied theme listings. A live collection catalog is not connected.</p>}
      </section>
      <section id="wt-modules" className="wt-tint"><div className="rt-wrap rt-section rt-split"><TemplateArt type="modules"/><div><h2>Enhance further with modules</h2><h3>Customize your website</h3><p>Unlock the full potential of your website by adding tailored functionality with modules.</p><h3>Stand out from the rest</h3><p>Use modules to elevate your website, making each page and experience unique.</p><Link className="rt-btn" to="/developertools">Explore all website modules</Link><p className="wt-note">Module catalog is not connected; this link opens developer resources.</p></div></div></section>
      <section className="wt-provider rt-section rt-center"><div className="rt-wrap"><h2>Build for the Template Marketplace</h2><p>Join a growing community of creators and reach customers.</p><Link className="rt-btn" to="/developertools">Become a provider</Link></div></section>
    </main>
    <ToolsFooter/>
  </div>;
}
