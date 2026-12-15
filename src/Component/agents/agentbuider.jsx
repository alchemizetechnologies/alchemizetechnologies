import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import MarketingFooter from "../shared/MarketingFooter";

const features = [
  { title: "Make your dream workflows.", description: "Create your workflow once — agents, actions, and handoffs, all connected, with Breeze Assistant there to help you build. Work that used to take a dozen manual steps just happens.", nodes: ["New CRM record", "Research account", "Draft summary", "Send for review"] },
  { title: "Control which actions run on their own.", description: "Choose the actions that can run automatically and the steps that require a teammate's approval. Keep people in control of important decisions.", nodes: ["New request", "Gather context", "Human approval", "Apply approved action"] },
  { title: "Run it once, or repeat it across your team.", description: "Use a workflow for a single task or configure a repeatable process for your team.", nodes: ["Scheduled trigger", "Find matching records", "Run agent", "Review results"] },
  { title: "Follow your playbook, not a generic one.", description: "Shape agent instructions around your business context, your CRM data, and the rules your team follows.", nodes: ["Your playbook", "Read approved context", "Follow instructions", "Review output"] },
];

const relatedAgents = [
  { icon: "◉", title: "Customer agent", description: "Answer questions and resolve support tickets automatically.", to: "/customer-agent" },
  { icon: "◎", title: "Prospecting agent", description: "Research accounts, find your contacts, and draft personalized outreach.", to: "/prospecting-agent" },
  { icon: "⌕", title: "Data agent", description: "Access customer insights from your CRM, calls, and documents, instantly.", to: "/data-agent" },
  { icon: "✦", title: "Breeze Assistant", description: "Get answers grounded in your CRM data and role, wherever you work in Alchemize Technologies.", to: "/breezeassistant" },
];

const trust = [
  ["◇", "Built on enterprise-grade security.", "The reference describes least-privilege access controls, encryption, logging, monitoring, regular penetration testing, vulnerability scans, and independent security audits such as SOC 2 Type 2."],
  ["◎", "You control what AI can access.", "Third-party AI providers are contractually prohibited from training their models on your data — and you can control what they have access to."],
  ["▤", "No surprises. Full transparency.", "Model cards explain how AI features work, what data they use, and what safeguards are in place — so your security team can review and verify."],
];

const faqs = [
  ["Can I build my own agents?", "Agent Builder is designed to help you build custom agents and workflows using connected CRM data, instructions, actions, and human handoffs."],
  ["How much does agent builder cost?", "The supplied reference advertises $7 per month. Actual Alchemize Technologies pricing, billing terms, and availability must be confirmed with the provider."],
  ["Who can use Agent Hub?", "The Agent Hub page describes Starter, Professional, and Enterprise editions. Check your account permissions and plan before configuring agents."],
  ["How is Agent Hub priced?", "The reference describes subscription access and usage-based credits for certain AI features. Confirm current plan and credit requirements before purchasing."],
];

const storyNames = ["Ignite Reading", "Concierge Wealth Management", "New Breed"];
const samplePrompt = "When a new account is created, research the company and prepare a summary for my team to review.";

function WorkflowPreview({ nodes, prompt = samplePrompt, children }) {
  return (
    <div className="agb-preview">
      <div className="agb-window"><span aria-hidden="true">● ● ●</span><strong>Agent builder</strong><small>Draft</small></div>
      <div className="agb-workspace">
        <aside className="agb-workspace-sidebar"><strong>Workflow</strong><span>▦ Canvas</span><span>✦ Instructions</span><span>☷ Settings</span></aside>
        <div className="agb-canvas">
          <div className="agb-prompt"><small>✦ BREEZE ASSISTANT</small><p>{prompt}</p></div>
          <div className="agb-nodes">{nodes.map((node, i) => <div className="agb-node-group" key={`${i}-${node}`}>
            {i > 0 && <span className="agb-connector" aria-hidden="true">↓</span>}
            <div className="agb-node"><span className="agb-node-icon" aria-hidden="true">{["↗", "✦", "▤", "✓"][i % 4]}</span><div><small>{i === 0 ? "TRIGGER" : i === nodes.length - 1 ? "REVIEW / ACTION" : "AGENT STEP"}</small><strong>{node}</strong></div></div>
          </div>)}</div>
          {children}
        </div>
      </div>
      <div className="agb-preview-note">Illustrative workflow · No live CRM actions are executed</div>
    </div>
  );
}

export default function AgentBuilder() {
  const [contrast, setContrast] = useState(false);
  const [activeFeature, setActiveFeature] = useState(0);
  const [activeStory, setActiveStory] = useState(0);
  const [prompt, setPrompt] = useState(samplePrompt);
  const [demoPrompt, setDemoPrompt] = useState(samplePrompt);
  const [approval, setApproval] = useState(true);
  const [demoStatus, setDemoStatus] = useState("");
  const [openFaq, setOpenFaq] = useState(null);
  const [pricingOpen, setPricingOpen] = useState(false);
  useEffect(() => { window.scrollTo(0, 0); }, []);
  const demoNodes = ["Start workflow", "Read approved CRM context", "Prepare draft", approval ? "Request human approval" : "Preview proposed action"];

  function buildPreview(event) {
    event.preventDefault();
    if (!prompt.trim()) return;
    setDemoPrompt(prompt.trim());
    setDemoStatus("Example workflow updated. Review the steps below. No agent has been deployed.");
  }

  return (
    <>
      <main className={`agb-page${contrast ? " agb-contrast" : ""}`}>
        <header className="agb-header">
          <div className="agb-container agb-topbar">
            <a href="#agb-main">Skip to content</a>
            <select aria-label="Select a language" defaultValue="English"><option>English</option></select>
            <label><input type="checkbox" checked={contrast} onChange={e => setContrast(e.target.checked)} /> High Contrast</label>
            <Link to="/service">Customer Support</Link><Link to="/sales">Contact Sales</Link><Link to="/agent">Log in / Agent Hub</Link>
          </div>
          <div className="agb-container agb-nav">
            <Link className="agb-brand" to="/">Alchemize Technologies</Link>
            <nav aria-label="Main navigation"><Link to="/customerplatform">About</Link><Link to="/agent">Products</Link><Link to="/sales">Solutions</Link><a href="#agb-pricing">Pricing</a><a href="#agb-related">Resources</a></nav>
            <a className="agb-button" href="#agb-pricing">Buy now for $7</a>
          </div>
        </header>
        <div className="agb-container agb-breadcrumb"><Link to="/agent">Agent Hub</Link><span aria-hidden="true">›</span><span>Agent Builder</span></div>
        <section className="agb-hero" id="agb-main">
          <div className="agb-container agb-two-col">
            <div><span className="agb-eyebrow">AGENT BUILDER</span><h1>Describe it. Agent builder builds it.</h1><p className="agb-lead">Build custom agents and workflows on one canvas, powered by the CRM data you already have.</p><div className="agb-actions"><a className="agb-button" href="#agb-pricing">Buy now for $7/mo</a><Link className="agb-button agb-secondary" to="/agent">Get a demo of Agent Hub</Link></div><p className="agb-note">Purchasing agent builder gives you access to additional marketing, sales, and customer service software in the supplied reference. Pricing and availability are not verified for Alchemize Technologies.</p></div>
            <WorkflowPreview nodes={features[0].nodes} />
          </div>
        </section>
        <section className="agb-section agb-feature-section">
          <div className="agb-container"><h2 className="agb-center">Create exactly what your business needs.</h2><div className="agb-two-col agb-feature-layout">
            <div className="agb-feature-list">{features.map((feature, i) => <article key={feature.title}><button type="button" aria-expanded={activeFeature === i} aria-controls={`agb-feature-${i}`} onClick={() => setActiveFeature(i)}><span>{feature.title}</span><span aria-hidden="true">{activeFeature === i ? "−" : "+"}</span></button><div id={`agb-feature-${i}`} hidden={activeFeature !== i}><p>{feature.description}</p></div></article>)}</div>
            <WorkflowPreview nodes={features[activeFeature].nodes} prompt={features[activeFeature].title} />
          </div></div>
        </section>
        <section className="agb-trusted"><div className="agb-container"><h2>TRUSTED BY 306,000 CUSTOMERS WORLDWIDE</h2><p className="agb-note">Customer count, awards, and brand names are from the supplied reference, not verified Alchemize Technologies credentials.</p><div className="agb-awards">{["G2 Best Relationship", "G2 Best ROI", "G2 Fastest Implementation"].map(x => <span key={x}>{x}</span>)}</div><div className="agb-logos">{["WeightWatchers", "MarineMax", "Monday.com"].map(x => <strong key={x}>{x}</strong>)}</div></div></section>
        <section className="agb-section agb-demo" id="agb-demo"><div className="agb-container"><h2 className="agb-center">See agent builder in action.</h2><p className="agb-center">Try an illustrative workflow preview.</p><div className="agb-two-col">
          <form className="agb-demo-form" onSubmit={buildPreview}><label htmlFor="agb-prompt">Describe your workflow</label><textarea id="agb-prompt" rows={5} value={prompt} onChange={e => setPrompt(e.target.value)} required /><label className="agb-check"><input type="checkbox" checked={approval} onChange={e => setApproval(e.target.checked)} /> Require human approval</label><button className="agb-button" type="submit">Build example workflow</button><p className="agb-note">This is a local UI demo using predefined steps, not AI-generated automation.</p><p role="status">{demoStatus}</p></form>
          <WorkflowPreview nodes={demoNodes} prompt={demoPrompt} />
        </div></div></section>
        <section className="agb-section agb-stories"><div className="agb-container"><h2 className="agb-center">How real teams are using agent builder.</h2><div className="agb-tabs" role="group" aria-label="Customer stories">{storyNames.map((name, i) => <button type="button" key={name} aria-pressed={activeStory === i} onClick={() => setActiveStory(i)}>{name}</button>)}</div><div className="agb-story"><strong className="agb-story-brand">{storyNames[activeStory]}</strong>{activeStory === 0 ? <><blockquote>“It used to take 15 to 20 minutes to find the information we needed and copy it into Alchemize Technologies. Now it takes seconds with a custom agent in agent builder. Based on how often we completed this action last year, we anticipate getting roughly 350 hours back from a single automation.”</blockquote><strong>Matthew Alex Ruxton</strong><p>Senior Manager, RevOps</p><small>Adapted quotation from the supplied reference. The displayed customer logo and speaker affiliation have not been independently verified.</small></> : <><h3>{storyNames[activeStory]}</h3><p>This customer story was listed in the reference; separate story text was not supplied.</p></>}</div></div></section>
        <section className="agb-section agb-trust" id="agb-trust"><div className="agb-container"><h2 className="agb-center">AI that's easy to use and easy to trust.</h2><p className="agb-center">The reference describes secure AI infrastructure, visibility into data use, and controls to manage it.</p><p className="agb-note agb-center">These reference statements are not verified Alchemize Technologies security or contractual guarantees.</p><div className="agb-three-col">{trust.map(([icon, title, description]) => <article className="agb-card" key={title}><span className="agb-icon" aria-hidden="true">{icon}</span><h3>{title}</h3><p>{description}</p></article>)}</div><p className="agb-center"><Link className="agb-text-link" to="/agent">Explore AI trust information in Agent Hub →</Link></p></div></section>
        <section className="agb-section" id="agb-related"><div className="agb-container"><h2 className="agb-center">Find the right agents for your team.</h2><p className="agb-center">Alchemize Technologies' agents are designed to work across your business to handle repetitive tasks while you drive the strategy.</p><p className="agb-center"><Link className="agb-text-link" to="/app-marketplace">Visit Alchemize Technologies Marketplace →</Link></p><div className="agb-four-col">{relatedAgents.map(agent => <Link className="agb-card agb-agent-card" to={agent.to} key={agent.title}><span className="agb-icon" aria-hidden="true">{agent.icon}</span><h3>{agent.title}</h3><p>{agent.description}</p><span className="agb-text-link">See more →</span></Link>)}</div></div></section>
        <section className="agb-section agb-faq"><div className="agb-container agb-two-col"><div><h2>Frequently asked questions</h2><p>Learn more about Agent Builder and Agent Hub.</p></div><div className="agb-faq-list">{faqs.map(([question, answer], i) => <article key={question}><button type="button" aria-expanded={openFaq === i} aria-controls={`agb-faq-${i}`} onClick={() => setOpenFaq(openFaq === i ? null : i)}><span>{question}</span><span aria-hidden="true">{openFaq === i ? "−" : "+"}</span></button><div id={`agb-faq-${i}`} hidden={openFaq !== i}><p>{answer}</p></div></article>)}</div></div></section>
        <section className="agb-final" id="agb-pricing"><div className="agb-container"><h2>Launch agents that work for your team.</h2><p>Build on your CRM data, your playbook, and your rules. No technical setup needed.</p><div className="agb-actions"><button type="button" className="agb-button" aria-expanded={pricingOpen} onClick={() => setPricingOpen(!pricingOpen)}>Buy now for $7</button><Link className="agb-button agb-secondary" to="/agent">Get a demo of Agent Hub</Link></div>{pricingOpen && <div className="agb-price-info" role="status"><strong>Reference price: $7/month</strong><p>No checkout is connected. Confirm available plans and billing details with your team.</p><Link to="/agent#pricing">Explore Agent Hub pricing →</Link></div>}</div></section>
      </main>
      <MarketingFooter />
    </>
  );
}
