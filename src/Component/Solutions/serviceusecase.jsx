import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const footerGroups = [
  ["Popular Features", [
    ["All Products and Features", "/customerplatform"], ["Alchemize Technologies AEO", "/aeo"],
    ["Free Meeting Scheduler App", "/free-meeting-scheduler"], ["Email Tracking Software", "/free-email-tracking"],
    ["AI Content Writer", "/aicontentwriter"], ["AI Website Generator"], ["Email Marketing Software", "/marketing"],
    ["Lead Management Software", "/lead-management"], ["AI Prospecting Agent", "/prospecting-agent"],
    ["Free Website Builder"], ["Free Landing Page Builder", "/landingpages"], ["Free Online Form Builder"],
    ["Free Chatbot Builder", "/chatbotbuilder"], ["Free Live Chat Software", "/livechat"],
    ["Marketing Analytics", "/marketing-analytics"], ["Breeze Assistant", "/breezeassistant"], ["Free Web Hosting"]
  ]],
  ["Free Tools", [["See All Free Business Tools"], ["AI Search Grader", "/ai-search-grader"], ["AI Search Sensor"], ["Make My Persona"], ["Email Signature Generator"], ["Free Business Templates"], ["Software Comparisons Library"], ["Website Templates"], ["Connector for Claude"]]],
  ["Company", [["About Us"], ["Careers"], ["Management Team"], ["Board of Directors"], ["Investor Relations"], ["Blog"], ["Sustainability"], ["AI Instructions"], ["Contact Us"]]],
  ["Customers", [["Customer Support", "/service"], ["Join a Local User Group"]]],
  ["Partners", [["All Partner Programs"], ["Solutions Partner Program"], ["Technology Partner Program"], ["Alchemize Technologies for Startups"], ["Affiliate Program"]]]
];

function ServiceFooter({ isScale }) {
  return <footer className="svc-footer">
    <div className="svc-wrap">
      <div className="svc-footer-grid">
        {footerGroups.map(([title, items]) => <div key={title}>
          <h3>{title}</h3>
          {items.filter(([label]) => !isScale || label !== "AI Instructions").map(([label, path]) => path ?
            <Link key={label} to={path}>{label}</Link> : <span key={label}>{label}</span>)}
        </div>)}
      </div>
      <div className="svc-footer-bottom">
        <p className="svc-social">Facebook · Instagram · YouTube · Twitter · LinkedIn · Reddit · TikTok</p>
        <Link className="svc-footer-brand" to="/">Alchemize Technologies</Link>
        <p>Copyright © 2026 Alchemize Technologies.</p>
        <p>Legal Center · Privacy Policy · Security · Website Accessibility{!isScale && " · Manage Cookies"}</p>
      </div>
    </div>
  </footer>;
}

function Actions({ learn = false }) {
  return <div className="svc-actions">
    <Link to={learn ? "/automatedcustomerservice" : "/service"} className="svc-btn svc-primary">
      {learn ? "Learn more" : "Get a demo"}
    </Link>
    <Link to="/service" className="svc-btn svc-secondary">Get started free</Link>
  </div>;
}

function Visual({ visual, variant = "" }) {
  return <div className={`svc-visual ${variant}`} role="img" aria-label={`${visual.title}, illustrative interface`}>
    <div className="svc-window"><i/><i/><i/><span>Service Hub</span></div>
    <div className="svc-screen">
      <div className="svc-screen-heading"><span>Alchemize Technologies</span><strong>{visual.title}</strong></div>
      {visual.rows.map((row, index) => <div className="svc-screen-row" key={row}>
        <span className="svc-row-icon">{index + 1}</span><span>{row}</span><span className="svc-row-mark" aria-hidden="true">✓</span>
      </div>)}
      <small>Illustrative interface</small>
    </div>
  </div>;
}

function Preview({ label, children }) {
  return <details className="svc-preview"><summary>{label} →</summary><div>{children}</div></details>;
}

export default function ServiceUseCase({ data }) {
  const [contrast, setContrast] = useState(false);
  const prefix = `svc-${data.id}`;
  useEffect(() => { window.scrollTo(0, 0); }, [data.id]);
  return <div className={`svc-page ${contrast ? "svc-high-contrast" : ""}`}>
    {/* Global Navbar is rendered by AppLayout in App.jsx. */}
    <div className="svc-utility"><div className="svc-wrap svc-utility-inner">
      <a href={`#${prefix}-main`}>Skip to content</a>
      <select aria-label="Select a language" defaultValue="English"><option>English</option></select>
      <label><input type="checkbox" checked={contrast} onChange={e => setContrast(e.target.checked)} /> High Contrast</label>
      <div className="svc-utility-right"><Link to="/service">Customer Support</Link><Link to="/sales">Contact Sales</Link><Link to="/">Log in</Link></div>
    </div></div>
    <main id={`${prefix}-main`}>
      <section className="svc-hero"><div className="svc-wrap svc-split">
        <div><Link className="svc-eyebrow" to="/service">Service Hub</Link><h1>{data.title}</h1><p>{data.description}</p><Actions /></div>
        <Visual visual={data.heroVisual} variant="svc-hero-visual" />
      </div></section>
      <section className="svc-section svc-framework"><div className="svc-wrap">
        <div className="svc-heading"><h2>{data.introTitle}</h2><p>{data.intro}</p></div>
        <div className="svc-three">{data.steps.map((step, i) => <a className="svc-framework-card" href={`#${prefix}-step-${i + 1}`} key={step.title}><strong>{i + 1}.</strong><span>{step.summary}</span><span className="svc-arrow" aria-hidden="true">↓</span></a>)}</div>
      </div></section>
      <section className="svc-wrap svc-steps">
        {data.steps.map((step, i) => <article key={step.title} id={`${prefix}-step-${i + 1}`} className={`svc-step svc-split ${i % 2 ? "svc-reverse" : ""}`}>
          <Visual visual={step.visual} variant={`svc-visual-${i + 1}`} />
          <div><h2>{i + 1}. {step.title}</h2><p>{step.description}</p><ul>{step.points.map(([text, to]) => <li key={text}><Link to={to}>{text}</Link></li>)}</ul></div>
        </article>)}
      </section>
      <section className="svc-section svc-results"><div className="svc-wrap">
        <h2 className="svc-heading">{data.statsTitle}</h2>
        <div className="svc-three">{data.stats.map(([value, text, source]) => <article className="svc-stat" key={value}><strong>{value}</strong><p>{text}</p><Preview label="Source"><p>{source}</p></Preview></article>)}</div>
        <p className="svc-source-note">Figures reproduced from the supplied HubSpot Service Hub reference. They are not independently verified Alchemize Technologies customer outcomes.</p>
      </div></section>
      <section className="svc-section svc-banner"><div className="svc-wrap svc-heading"><h2>{data.bannerTitle}</h2><p>{data.bannerText}</p><Actions learn /></div></section>
      <section className="svc-section svc-stories"><div className="svc-wrap">
        <h2 className="svc-heading">{data.storiesTitle}</h2>
        <div className="svc-three">{data.stories.map(story => <article className="svc-card" key={story.name}><div className="svc-card-art svc-brand-art">{story.name}</div><div className="svc-card-body"><h3>{story.title}</h3><p>{story.description}</p><Preview label={story.action}><p>Original HubSpot customer story. The full case study URL was not supplied.</p></Preview></div></article>)}</div>
        <p className="svc-source-note">Customer stories refer to the original HubSpot reference, not Alchemize Technologies customers.</p>
      </div></section>
      <section className="svc-section svc-resources" id={`${prefix}-resources`}><div className="svc-wrap">
        <h2 className="svc-heading">Related Resources</h2>
        <div className="svc-three">
          {data.resources.map((resource, i) => (
            <article className="svc-card" key={resource.title}>
              {resource.path ? (
                <Link className="svc-resource-card-link" to={resource.path}>
                  <div className="svc-card-art" aria-hidden="true">
                    <strong>0{i + 1}</strong><span>Service Resources</span>
                  </div>
                  <div className="svc-card-body">
                    <h3>{resource.title}</h3>
                    <p>{resource.description}</p>
                    <span className="svc-text-link">{resource.action} →</span>
                  </div>
                </Link>
              ) : (
                <>
                  <div className="svc-card-art" aria-hidden="true">
                    <strong>0{i + 1}</strong><span>Service Resources</span>
                  </div>
                  <div className="svc-card-body">
                    <h3>{resource.title}</h3>
                    <p>{resource.description}</p>
                    <Preview label={resource.action}>
                      <p>The full resource or lesson was not supplied. Explore the related feature below.</p>
                      {resource.related && <Link to={resource.related}>{resource.relatedLabel} →</Link>}
                    </Preview>
                  </div>
                </>
              )}
            </article>
          ))}
        </div>
      </div></section>
      <section className="svc-section svc-banner" id={`${prefix}-cta`}><div className="svc-wrap svc-heading"><h2>{data.finalTitle}</h2><p>{data.finalText}</p><Actions /></div></section>
      <section className="svc-section svc-usecases"><div className="svc-wrap"><h2 className="svc-heading">Explore Other Use Cases</h2>
        <div className="svc-three">{data.useCases.map(([title, description, action, to], i) => <article className="svc-card svc-usecase" key={to}><div className="svc-card-body"><span className="svc-use-icon" aria-hidden="true">{["↗", "◎", "▥"][i]}</span><h3><Link to={to}>{title}</Link></h3><p>{description}</p><Link className="svc-text-link" to={to}>{action} →</Link></div></article>)}</div>
      </div></section>
    </main>
    <ServiceFooter isScale={data.id === "scalesupport"} />
  </div>;
}
