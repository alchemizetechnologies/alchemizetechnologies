import React, { useState } from "react";
import { Link } from "react-router-dom";

export const modules = [
  ["Connect Account", "/connect-account", "◎"],
  ["AI Content Studio", "/ai-content-studio", "✦"],
  ["Content Calendar", "/content-calendar", "▦"],
  ["Content Publishing", "/content-publishing", "➤"],
  ["Campaign Manager", "/campaign-manager", "◈"],
  ["AI Optimization", "/ai-optimization", "✧"],
  ["Lead Capture", "/lead-capture", "♧"],
  ["Social Monitoring", "/social-monitoring", "◎"],
  ["Analytics", "/analytics", "▥"],
];
export function Panel({ title, children, note = "Illustrative sample data" }) {
  return <div className="sov-window"><div className="sov-window-head"><div className="sov-dots"><i/><i/><i/></div><strong>{title}</strong><span className="sov-pill">Preview</span></div><div className="sov-window-body">{children}</div><div className="sov-window-foot">{note}</div></div>;
}
export function Metrics({ items }) {
  return <div className="sov-metrics">{items.map(([label,value]) => <div key={label}><small>{label}</small><strong>{value}</strong></div>)}</div>;
}
export function Bars({ items }) {
  return <div className="sov-bars">{items.map(([label, value]) => <div key={label}><div><span>{label}</span><strong>{value}%</strong></div><div className="sov-track"><i style={{width: `${Math.max(0, Math.min(100,value))}%`}}/></div></div>)}</div>;
}
export function Platform({ name }) {
  return <span className="sov-platform"><span className={name === "Facebook" ? "sov-fb" : "sov-ig"}>{name === "Facebook" ? "f" : "◎"}</span>{name}</span>;
}

const monitoringFooterSections = [
  {
    title: "Popular Features",
    groups: [
      ["All Products and Features", "Alchemize Technologies AEO", "Free Meeting Scheduler App", "Email Tracking Software", "AI Content Writer", "AI Website Generator", "Email Marketing Software", "Lead Management Software", "AI Prospecting Agent"],
      ["Free Website Builder", "Free Landing Page Builder", "Free Online Form Builder", "Free Chatbot Builder", "Free Live Chat Software", "Marketing Analytics", "Alchemize Technologies Assistant", "Free Web Hosting"],
    ],
  },
  {
    title: "Free Tools",
    groups: [["See All Free Business Tools", "AEO Grader", "AI Search Sensor", "Make My Persona", "Email Signature Generator", "Free Business Templates", "Software Comparisons Library", "Website Templates", "Connector for Claude"]],
  },
  {
    title: "Company",
    groups: [["About Us", "Careers", "Management Team", "Board of Directors", "Investor Relations", "Blog", "Sustainability", "AI Instructions", "Contact Us"]],
  },
  {
    title: "Customers",
    groups: [
      ["Customer Support", "Join a Local User Group"],
      ["All Partner Programs", "Solutions Partner Program", "Technology Partner Program", "Alchemize Technologies for Startups", "Affiliate Program"],
    ],
    groupTitles: [null, "Partners"],
  },
];

function MonitoringFooter() {
  const socialNetworks = ["f", "◎", "▶", "𝕏", "in", "◉", "♪"];
  return <footer className="sov-monitoring-footer">
    <div className="sov-container sov-monitoring-footer-content">
      <div className="sov-monitoring-footer-columns">
        {monitoringFooterSections.map(({ title, groups, groupTitles }) =>
          <section className={`sov-monitoring-footer-section${title === "Popular Features" ? " popular" : ""}`} key={title}>
            <h2>{title}</h2>
            <div className="sov-monitoring-footer-groups">
              {groups.map((items, index) =>
                <div className="sov-monitoring-footer-group" key={groupTitles?.[index] || title + index}>
                  {groupTitles?.[index] && <h3>{groupTitles[index]}</h3>}
                  <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>
                </div>
              )}
            </div>
          </section>
        )}
      </div>
      <div className="sov-monitoring-footer-social" aria-label="Social media">
        <span className="sov-monitoring-footer-rule" />
        <div>{socialNetworks.map((network, index) =>
          <span key={index} role="img" aria-label={["Facebook", "Instagram", "YouTube", "X", "LinkedIn", "Threads", "TikTok"][index]}>{network}</span>
        )}</div>
        <span className="sov-monitoring-footer-rule" />
      </div>
      <div className="sov-monitoring-footer-brand">
        <strong>Alchemize Technologies</strong>
        <small>© {new Date().getFullYear()} Alchemize Technologies. All rights reserved.</small>
      </div>
    </div>
  </footer>;
}

export default function OverviewLayout({ config, hero, demo, detail }) {
  const [activeFaq, setActiveFaq] = useState(null);
  const c = config;
  return <main className={`sov-page sov-${c.key}`}>
    <section className="sov-hero"><div className="sov-container sov-hero-grid">
      <div><Link className="sov-back" to="/social-media-management">← Social Media Management</Link><div className="sov-eyebrow">{c.eyebrow}</div><h1>{c.title} <span>{c.highlight}</span></h1><p className="sov-lead">{c.description}</p><div className="sov-actions"><Link to="/signup" className="sov-btn sov-primary">{c.cta} →</Link></div><div className="sov-platforms"><small>Designed for</small><Platform name="Facebook"/><Platform name="Instagram"/></div></div>
      <div className="sov-hero-visual"><div className="sov-floating">{c.icon} {c.label}</div>{hero}<div className="sov-floating-bottom">✓ {c.promise}</div></div>
    </div></section>
    <section className="sov-strip"><div className="sov-container sov-strip-grid">{c.stats.map(([value,label])=><div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div></section>
    <section className="sov-section"><div className="sov-container"><header className="sov-heading"><span className="sov-eyebrow">EXPLORE THE WORKSPACE</span><h2>{c.featureTitle}</h2><p>{c.featureIntro}</p><span className="sov-pill">Feature overview · availability may vary</span></header><div className="sov-feature-grid">{c.features.map(([icon,title,desc],i)=><article className="sov-card" key={title}><span className={`sov-icon sov-icon-${i%4}`}>{icon}</span><h3>{title}</h3><p>{desc}</p></article>)}</div></div></section>
    <section className="sov-section sov-soft" id={`${c.key}-demo`}><div className="sov-container"><header className="sov-heading"><span className="sov-eyebrow">INTERACTIVE EXPERIENCE</span><h2>{c.demoTitle}</h2><p>{c.demoIntro}</p></header><div className="sov-demo"><div className="sov-demo-head"><div className="sov-icon sov-icon-0">{c.icon}</div><div><h3>{c.name}</h3><p>Explore the workspace before signing up</p></div><span className="sov-pill">Public demo</span></div>{demo}<p className="sov-demo-note">Illustrative, browser-only demo. No real accounts, network requests, personal data storage, ad spend or live publishing.</p></div></div></section>
    <section className="sov-section"><div className="sov-container sov-split"><div><span className="sov-eyebrow">{c.detailLabel}</span><h2>{c.detailTitle}</h2><p className="sov-lead">{c.detailDescription}</p><ul className="sov-checks">{c.checks.map(item=><li key={item}>{item}</li>)}</ul><Link to="/signup" className="sov-btn sov-primary">Get Started →</Link></div>{detail}</div></section>
    <section className="sov-section sov-soft"><div className="sov-container"><header className="sov-heading"><span className="sov-eyebrow">SIMPLE WORKFLOW</span><h2>{c.workflowTitle}</h2><p>From the first step to the final result, in one connected experience.</p></header><div className="sov-workflow">{c.workflow.map(([title,desc],i)=><article className="sov-step" key={title}><span>{String(i+1).padStart(2,"0")}</span><h3>{title}</h3><p>{desc}</p></article>)}</div></div></section>
    <section className="sov-section"><div className="sov-container"><header className="sov-heading"><span className="sov-eyebrow">BUILT FOR GROWTH</span><h2>{c.benefitTitle}</h2></header><div className="sov-benefits">{c.benefits.map(([title,desc])=><article className="sov-card" key={title}><span className="sov-icon sov-icon-1">✓</span><h3>{title}</h3><p>{desc}</p></article>)}</div></div></section>
    <section className="sov-section sov-soft"><div className="sov-container"><header className="sov-heading"><span className="sov-eyebrow">CONNECTED WORKSPACE</span><h2>Explore More Social Media Tools</h2></header><div className="sov-related">{modules.filter(([,path])=>path!==c.path).map(([name,path,icon])=><Link key={path} to={path}><span>{icon}</span><strong>{name}</strong><span aria-hidden="true">→</span></Link>)}</div></div></section>
    <section className="sov-section"><div className="sov-container"><header className="sov-heading"><span className="sov-eyebrow">HAVE QUESTIONS?</span><h2>Frequently Asked Questions</h2></header><div className="sov-faqs">{c.faqs.map(([q,a],i)=><div key={q} className="sov-faq"><button type="button" aria-expanded={activeFaq===i} aria-controls={`${c.key}-faq-${i}`} onClick={()=>setActiveFaq(activeFaq===i?null:i)}>{q}<span>{activeFaq===i?"−":"+"}</span></button><div id={`${c.key}-faq-${i}`} hidden={activeFaq!==i}><p>{a}</p></div></div>)}</div></div></section>
    <section className="sov-cta"><div className="sov-container"><span className="sov-cta-icon">{c.icon}</span><div className="sov-eyebrow">PLAN SMARTER. GROW TOGETHER.</div><h2>{c.finalTitle}</h2><p>{c.finalDescription}</p><div className="sov-actions"><Link to="/signup" className="sov-btn sov-white">Get Started →</Link></div></div></section>
    {c.key === "monitoring" ? <MonitoringFooter /> : <footer className="sov-footer"><div className="sov-container sov-footer-inner"><div><strong>Alchemize Technologies</strong><p>Intelligent tools for modern businesses.</p></div><div><Link to="/social-media-management">Social Media</Link><Link to="/customer-support">Support</Link><Link to="/contact-us">Contact Us</Link></div><small>© {new Date().getFullYear()} Alchemize Technologies.</small></div></footer>}
  </main>;
}
