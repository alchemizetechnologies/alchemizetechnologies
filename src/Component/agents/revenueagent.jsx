import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import MarketingFooter from "../shared/MarketingFooter";

const agents = [
  {
    name: "Prospecting Agent", step: "CREATE PIPELINE.",
    short: "Prospecting agent finds the right accounts, sources contacts, and drafts outreach — ready to send.",
    title: "More pipeline, without the guesswork",
    description: "Prospecting agent monitors target accounts for buying signals, scores them on fit, sources contacts across the full buying committee, and drafts outreach in your brand voice — ready for reps to review and send.",
    benefits: ["More meetings booked from ready-to-buy accounts", "Full buying committee reached, not just one contact", "Outreach quality that improves automatically as reps review and edit"],
    rows: [["Target accounts", "8 identified"], ["Buying signals", "3 new signals"], ["Personalized outreach", "Draft ready"]],
    story: "\"Prospecting Agent influenced a 27% increase in pipeline in the first quarter it was live. Every conversation our AEs are having now starts from a place of real context — who the prospect is, what the history looks like, and why the timing is right.\"",
    author: "Katy Prichard", role: "CMO, Eventus", href: "/prospecting-agent"
  },
  {
    name: "Deal Progression", step: "PROGRESS THE DEAL.",
    short: "Deal progression turns calls and emails into next steps, follow-ups, and an updated deal plan in the CRM.",
    title: "Keep deals moving, even when you're not in the room.",
    description: "Momentum dies in the space between conversations. Deal progression closes that gap. After emails, calls, and meetings, reps have clear next steps, a drafted follow-up, a quote ready to go, and a CRM that's already up to date.",
    benefits: ["Clear next steps that mean a faster deal cycle", "Less time on admin, more time selling", "Follow-ups sent faster from wherever reps already work"],
    rows: [["Meeting summary", "Ready"], ["Next steps", "3 actions"], ["CRM deal plan", "Updated"]],
    href: "/deal-progression"
  },
  {
    name: "Revenue Agent", step: "CLOSE THE DEAL AND GET PAID.",
    short: "Revenue agent creates personalized collections plans for your customers, so you get paid faster.",
    title: "Turn closed deals into collected revenue — automatically.",
    description: "Closing a deal doesn't mean the work is done. Revenue still needs to be collected, which often takes hours of employee time every week. Revenue agent monitors open invoices, handles payment reminders and customer questions, and knows when to pause outreach and hand off to a human.",
    benefits: ["Faster payment on invoices", "Disputes are flagged automatically", "Finance teams can focus on exceptions, not routine collections"],
    rows: [["Open invoices", "$12,400"], ["Payment reminders", "4 scheduled"], ["Disputed invoice", "Human review"]],
    href: "/invoices"
  }
];

const trust = [
  ["◎", "You control what AI can access.", "Third-party AI providers are contractually prohibited from training their models on your data — and you can control what they have access to."],
  ["▤", "No surprises. Full transparency.", "Model cards explain how AI features work, what data they use, and what safeguards are in place — so your security team can review and verify. Visit the AI Trust Center."],
  ["◇", "Built on enterprise-grade security.", "The reference describes least-privilege access controls, encryption, logging, monitoring, regular penetration testing, vulnerability scans, and independent security audits such as SOC 2 Type 2."]
];

function Preview({ agent }) {
  return <div className="rva-preview" aria-label={`${agent.name} example interface`}>
    <div className="rva-window"><span aria-hidden="true">● ● ●</span><strong>{agent.name}</strong></div>
    <div className="rva-preview-body"><small>ILLUSTRATIVE WORKSPACE</small>
      <h3>{agent.name === "Revenue Agent" ? "Collections overview" : agent.name === "Deal Progression" ? "Deal workspace" : "Account intelligence"}</h3>
      {agent.rows.map(([label, value]) => <div className="rva-preview-row" key={label}><span>{label}</span><strong>{value}</strong></div>)}
      <div className="rva-preview-foot">Example data · Not connected to a live CRM</div>
    </div>
  </div>;
}

export default function RevenueAgent() {
  const [contrast, setContrast] = useState(false);
  const [active, setActive] = useState(0);
  const [story, setStory] = useState(0);
  useEffect(() => { window.scrollTo(0, 0); }, []);
  const agent = agents[active];
  const selectedStory = agents[story];
  return <>
    <main className={`rva-page${contrast ? " rva-contrast" : ""}`}>
      <header className="rva-header">
        <div className="rva-container rva-topbar">
          <a href="#rva-main">Skip to content</a>
          <select aria-label="Select a language" defaultValue="English"><option>English</option></select>
          <label><input type="checkbox" checked={contrast} onChange={e => setContrast(e.target.checked)} /> High Contrast</label>
          <Link to="/service">Customer Support</Link><Link to="/sales">Contact Sales</Link><Link to="/sales">Log in</Link>
        </div>
        <div className="rva-container rva-nav">
          <Link className="rva-brand" to="/">Alchemize Technologies</Link>
          <nav aria-label="Main navigation"><Link to="/customerplatform">About</Link><Link to="/revenue">Products</Link><Link to="/sales">Solutions</Link><Link to="/revenue#pricing">Pricing</Link><a href="#rva-agents">Resources</a></nav>
          <Link className="rva-button" to="/sales">Get a demo</Link>
        </div>
      </header>
      <div className="rva-container rva-breadcrumb"><Link to="/sales">Sales Hub</Link><span>›</span><span>Win Deals</span></div>
      <section className="rva-hero" id="rva-main">
        <div className="rva-container rva-two-col">
          <div><span className="rva-eyebrow">WIN DEALS</span><h1>More pipeline created. More deals closed. More revenue collected.</h1><p>Prospecting agent books meetings for your reps. Deal progression means your CRM updates itself between conversations. Revenue agent automates payment collection. All in Alchemize Technologies.</p><Link className="rva-button" to="/sales">Get a demo of Sales Hub</Link><p className="rva-note">Product copy adapted from the supplied reference. This is a frontend demonstration, not a live AI service.</p></div>
          <div className="rva-hero-visual"><Preview agent={agents[2]}/><div className="rva-floating"><strong>✓ Deal closed</strong><span>Invoice ready for collection</span></div></div>
        </div>
      </section>
      <section className="rva-trusted"><div className="rva-container"><h2>TRUSTED BY 306,000 CUSTOMERS WORLDWIDE</h2><p className="rva-note">Customer count, awards and brands are from the original reference, not verified Alchemize Technologies credentials.</p><div className="rva-awards">{["G2 Best Relationship", "G2 Best ROI", "G2 Fastest Implementation · Enterprise"].map(x => <span key={x}>{x}</span>)}</div><div className="rva-logos">{["WeightWatchers", "MarineMax", "Monday.com"].map(x => <strong key={x}>{x}</strong>)}</div></div></section>
      <section className="rva-results"><div className="rva-container rva-two-col"><div><h2>Customers using prospecting agent see these results.</h2><p>Source: ROI report cited in the supplied reference.</p></div><div className="rva-stat-grid"><div><strong>82%</strong><span>more meetings booked</span></div><div><strong>18%</strong><span>more deals closed</span></div></div></div></section>
      <section className="rva-section"><div className="rva-container"><h2 className="rva-center">Less manual work at every stage of the deal.</h2><div className="rva-step-grid">{agents.map((item,i) => <button type="button" className="rva-step" key={item.name} onClick={() => {setActive(i);document.getElementById("rva-agents")?.scrollIntoView({behavior:"smooth"});}}><span>Step {i+1}</span><h3>{item.step}</h3><p>{item.short}</p></button>)}</div></div></section>
      <section className="rva-section rva-agents" id="rva-agents"><div className="rva-container"><span className="rva-eyebrow">WIN DEALS</span><div className="rva-tabs" role="group" aria-label="Choose agent">{agents.map((item,i) => <button type="button" key={item.name} aria-pressed={active===i} onClick={() => setActive(i)}>{item.name}</button>)}</div><div className="rva-center"><span className="rva-eyebrow">AGENTS</span><h2>Everything your team needs to hit their numbers.</h2></div><div className="rva-two-col rva-agent-panel" key={agent.name}><div><span className="rva-eyebrow">{agent.name.toUpperCase()}</span><h2>{agent.title}</h2><p>{agent.description}</p><ul className="rva-checks">{agent.benefits.map(text => <li key={text}>{text}</li>)}</ul><Link className="rva-text-link" to={agent.href}>{active===2 ? "Explore invoices" : `Explore ${agent.name}`} →</Link></div><Preview agent={agent}/></div></div></section>
      <section className="rva-section rva-stories"><div className="rva-container"><h2 className="rva-center">Real teams. Real results.</h2><div className="rva-tabs" role="group" aria-label="Customer stories">{agents.map((item,i) => <button key={item.name} type="button" aria-pressed={story===i} onClick={() => setStory(i)}>{item.name}</button>)}</div><div className="rva-story-card">{selectedStory.story ? <><blockquote>{selectedStory.story}</blockquote><strong>{selectedStory.author}</strong><p>{selectedStory.role}</p><small>Customer story from the supplied reference.</small></> : <><h3>{selectedStory.name}</h3><p>{selectedStory.short}</p><small>No customer testimonial for this tab was supplied.</small></>}</div></div></section>
      <section className="rva-section rva-trust"><div className="rva-container"><h2 className="rva-center">AI that's easy to use and easy to trust.</h2><p className="rva-center">The reference describes AI running on secure infrastructure, giving teams visibility into data use and controls to manage it.</p><p className="rva-note rva-center">Security statements are reference content; they do not establish Alchemize Technologies certifications or contractual guarantees.</p><div className="rva-trust-grid">{trust.map(([icon,title,text]) => <article key={title}><span className="rva-icon" aria-hidden="true">{icon}</span><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="rva-final"><div className="rva-container"><h2>Fill the pipeline. Close the deal. Collect the revenue.</h2><p>Prospecting Agent. Deal Progression. Revenue Agent. Everything you need to win deals, in one platform.</p><Link className="rva-button" to="/sales">Get a demo of Sales Hub</Link></div></section>
    </main>
    <MarketingFooter />
  </>;
}
