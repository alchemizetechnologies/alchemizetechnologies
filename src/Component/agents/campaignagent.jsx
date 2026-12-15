import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import MarketingFooter from "../shared/MarketingFooter";

const agents = [
  {
    id: "campaign", name: "Campaign Agent", step: "PLAN",
    intro: "Campaign agent turns a goal into a fully connected, multi-channel campaign plan.",
    title: "Plan your next campaign in one session.",
    description: "Campaign agent already knows your brand identity, your target audience, top-performing channels, and your AEO content gaps. The plan it proposes on the first draft is specific to your business — not a generic starting point you have to rewrite before it's usable.",
    benefits: ["Go from spotting a content gap to a fully drafted campaign plan.", "Pull from your target audience, brand settings, past performance, and AEO data automatically — no rebriefing required.", "Get the right channel mix for your business, not a one-size-fits-all playbook."],
    previewTitle: "Your next campaign", prompt: "Build a campaign to reach new buyers interested in our reporting tools.",
    rows: [["Campaign goal", "Generate qualified leads"], ["Target audience", "Operations & marketing teams"], ["Channel mix", "Blog · Social · Email"], ["Campaign plan", "Ready for review"]]
  },
  {
    id: "content", name: "Content Agent", step: "CREATE",
    intro: "Content agent builds the assets that fuel that campaign, in your brand voice.",
    title: "Create the assets that fuel your campaign — fast.",
    description: "When Content Agent builds assets for your campaign, it produces research-backed blog posts, social content, and landing pages without the tabs, the brief, or the back-and-forth. Everything comes out written for the buyers you're trying to reach — all on-brief from the start.",
    benefits: ["Produce blog posts, LinkedIn content, and landing pages from a single starting point.", "Research your competitors, pull keyword data, and load your brand voice before writing a word.", "Deliver a review-ready draft in minutes, not a blank page to fill."],
    previewTitle: "Campaign content", prompt: "Create the blog, landing page and social posts for this campaign brief.",
    rows: [["Brand voice", "Clear · Helpful"], ["Blog article", "Draft ready"], ["LinkedIn posts", "3 draft ideas"], ["Landing page", "Ready for review"]], href: "/content-agent"
  },
  {
    id: "nurture", name: "Nurture Agent", step: "CONVERT",
    intro: "Nurture agent personalizes emails for the specific contact receiving it.",
    title: "Keep warm leads engaged until they’re ready to buy.",
    description: "Nurture agent rewrites emails in your nurture workflow for the specific contact receiving it. It draws on their lifecycle stage, pages visited, associated deals, company size and industry, and live web research run at the moment of send. The message they get reflects who they actually are, not just which segment they belong to.",
    benefits: ["Personalize emails by contact, not by segment.", "Pull from lifecycle stage, page visits, forms, deals, and live company research.", "Send a different message to every lead based on where they actually are in their journey."],
    previewTitle: "Personalized nurture", prompt: "Prepare a follow-up for a contact who recently explored our reporting guide.",
    rows: [["Lifecycle stage", "Qualified lead"], ["Recent activity", "Reporting guide viewed"], ["Email subject", "Your next reporting step"], ["Personalized email", "Ready for review"]], href: "/nurture-agent"
  }
];

const trust = [
  ["◎", "You control what AI can access.", "Third-party AI providers are contractually prohibited from training their models on your data — and you can control what they have access to."],
  ["▤", "No surprises. Full transparency.", "Model cards explain how AI features work, what data they use, and what safeguards are in place — so your security team can review and verify. Visit the AI Trust Center."],
  ["◇", "Built on enterprise-grade security.", "The reference describes least-privilege access controls, encryption, logging, monitoring, regular penetration testing, vulnerability scans, and independent security audits such as SOC 2 Type 2."]
];

function DemoLink({ className = "cag-button" }) {
  return <Link className={className} to="/marketing">Get a demo of campaign, content and nurture agent</Link>;
}

function AgentPreview({ agent }) {
  return (
    <div className="cag-preview" aria-label={`${agent.name} illustrative workspace`}>
      <div className="cag-window"><span aria-hidden="true">● ● ●</span><strong>{agent.name}</strong><small>EXAMPLE</small></div>
      <div className="cag-preview-body">
        <span className="cag-eyebrow">CAMPAIGN WORKSPACE</span>
        <h3>{agent.previewTitle}</h3>
        <div className="cag-prompt"><b>✦ Your brief</b><p>{agent.prompt}</p></div>
        {agent.rows.map(([label,value]) => <div className="cag-preview-row" key={label}><span>{label}</span><strong>{value}</strong></div>)}
        <p className="cag-preview-note">Illustrative data · Not connected to a live CRM</p>
      </div>
    </div>
  );
}

export default function CampaignAgent() {
  const [contrast, setContrast] = useState(false);
  const [active, setActive] = useState("campaign");
  useEffect(() => { window.scrollTo(0, 0); }, []);
  const selectAgent = (id) => {
    setActive(id);
    document.getElementById(`cag-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  return (
    <>
      <main className={`cag-page${contrast ? " cag-contrast" : ""}`}>
        <header className="cag-header">
          <div className="cag-container cag-topbar">
            <a href="#cag-main">Skip to content</a>
            <select aria-label="Select a language" defaultValue="English"><option>English</option></select>
            <label><input type="checkbox" checked={contrast} onChange={e => setContrast(e.target.checked)} /> High Contrast</label>
            <Link to="/service">Customer Support</Link><Link to="/sales">Contact Sales</Link><Link to="/agent">Log in</Link>
          </div>
          <div className="cag-container cag-nav">
            <Link to="/" className="cag-brand">Alchemize Technologies</Link>
            <nav aria-label="Main navigation"><Link to="/customerplatform">About</Link><Link to="/agent">Products</Link><Link to="/marketing">Solutions</Link><Link to="/marketing#pricing">Pricing</Link><a href="#cag-agents">Resources</a></nav>
            <DemoLink />
          </div>
        </header>
        <div className="cag-container cag-breadcrumb"><Link to="/marketing">Marketing Hub</Link><span>›</span><span>Build Demand</span></div>
        <section className="cag-hero" id="cag-main">
          <div className="cag-container cag-two-col">
            <div><span className="cag-eyebrow">BUILD DEMAND</span><h1>Campaigns built to convert, not just publish.</h1><p className="cag-lead">Campaign agent plans it. Content agent builds it. Nurture agent converts it. All in Alchemize Technologies.</p><DemoLink /><p className="cag-note cag-space">Adapted product copy from the supplied reference. This is a frontend demonstration.</p></div>
            <AgentPreview agent={agents[0]} />
          </div>
        </section>
        <section className="cag-trusted"><div className="cag-container"><h2>TRUSTED BY 306,000 CUSTOMERS WORLDWIDE</h2><p className="cag-note">Customer count, awards and brands are from the original reference, not verified Alchemize Technologies credentials.</p><div className="cag-awards">{["G2 Best Relationship", "G2 Best ROI", "G2 Fastest Implementation · Enterprise"].map(x => <span key={x}>{x}</span>)}</div><div className="cag-logos">{["WeightWatchers", "MarineMax", "Monday.com"].map(x => <strong key={x}>{x}</strong>)}</div></div></section>
        <section className="cag-stats"><div className="cag-container"><h2>Demand that builds — by the numbers</h2><div className="cag-three-col">{[["9%", "increase in brand visibility on average month-over-month"], ["3x", "increase in inbound leads after 6 months"], ["83%", "of users increase conversion rates"]].map(([value, label]) => <div key={value}><strong>{value}</strong><p>{label}</p></div>)}</div><p className="cag-note">Figures reproduced from the supplied reference; not independently verified results for Alchemize Technologies.</p></div></section>
        <section className="cag-section"><div className="cag-container"><h2 className="cag-center">Everything your marketing team needs to grow and convert demand.</h2><div className="cag-three-col cag-steps">{agents.map((agent,index) => <button type="button" className="cag-step" key={agent.id} onClick={() => selectAgent(agent.id)}><span>Step {index + 1}</span><h3>{agent.step}</h3><p>{agent.intro}</p><b>Explore {agent.name} →</b></button>)}</div></div></section>
        <section className="cag-agents" id="cag-agents">
          <nav className="cag-agent-nav" aria-label="Build Demand agents"><div className="cag-container"><span className="cag-eyebrow">BUILD DEMAND</span><div className="cag-tabs">{agents.map(agent => <button type="button" key={agent.id} aria-pressed={active === agent.id} onClick={() => selectAgent(agent.id)}>{agent.name}</button>)}</div></div></nav>
          {agents.map((agent,index) => <section key={agent.id} id={`cag-${agent.id}`} className={`cag-section cag-agent-detail${index % 2 ? " cag-alt" : ""}`}><div className="cag-container cag-two-col"><div><span className="cag-eyebrow">{agent.name.toUpperCase()} (BETA)</span><h2>{agent.title}</h2><p>{agent.description}</p><ul className="cag-checks">{agent.benefits.map(text => <li key={text}>{text}</li>)}</ul>{agent.href && <Link className="cag-text-link" to={agent.href}>Explore {agent.name} →</Link>}</div><AgentPreview agent={agent} /></div></section>)}
        </section>
        <section className="cag-section cag-stories"><div className="cag-container"><h2 className="cag-center">Real teams. Real results.</h2><div className="cag-story"><div className="cag-story-brands"><strong>QWIKKIT</strong><strong>KAPLAN EARLY LEARNING</strong></div><div><blockquote>“The combination of AEO and Content Agent has transformed content creation from a resource-intensive process into a scalable growth engine. We are creating more relevant content, increasing visibility, and competing in AI search in ways we simply could not before.”</blockquote><strong>Neal Williams</strong><p>Marketing Manager</p><small>Customer testimonial reproduced from the supplied reference.</small></div></div></div></section>
        <section className="cag-section cag-trust"><div className="cag-container"><h2 className="cag-center">AI that's easy to use and easy to trust.</h2><p className="cag-center">The reference describes AI running on a secure infrastructure, giving you visibility into how your data is used and the controls to manage it.</p><div className="cag-three-col cag-trust-grid">{trust.map(([icon,title,text]) => <article key={title}><span className="cag-icon" aria-hidden="true">{icon}</span><h3>{title}</h3><p>{text}</p></article>)}</div><p className="cag-note cag-center">Security statements are reference content and do not establish Alchemize Technologies certifications or contractual guarantees.</p></div></section>
        <section className="cag-final"><div className="cag-container"><h2>Go from brief to pipeline, without switching tools.</h2><p>Built for marketing teams that need to move fast.</p><DemoLink /></div></section>
      </main>
      <MarketingFooter />
    </>
  );
}
