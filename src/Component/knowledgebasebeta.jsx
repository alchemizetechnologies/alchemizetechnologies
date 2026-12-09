import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const benefits = [
  ["Skip the blank page with drafts built from your tickets.", "Your team's time goes to editing and approving, not researching and writing. Knowledge base agent finds the gaps in your knowledge base and drafts articles for your team to review."],
  ["Keep your knowledge base accurate for customers and AI.", "Review suggested updates and keep your published support articles aligned with the questions customers ask."],
  ["Build a support system that gets smarter every day.", "Use recurring support questions to identify new self-service opportunities and improve your knowledge base over time."],
];

const trust = [
  ["◈", "You control what AI can access.", "Third-party AI providers are contractually prohibited from training their models on your data — and you can control what they have access to."],
  ["◎", "No surprises. Full transparency.", "Alchemize Technologies publishes model cards that explain how its AI features work, what data they use, and what safeguards are in place — so your security team can review and verify. Visit the Alchemize Technologies AI Trust Center."],
  ["◇", "Built on enterprise-grade security.", "Your data is protected wherever it lives. Alchemize Technologies enforces least-privilege access controls, encryption, logging, and monitoring. We validate our safeguards through regular penetration testing, vulnerability scans, and independent security audits such as SOC 2 Type 2."],
];

const resources = [
  ["▤", "Create and maintain knowledge base articles.", "See how knowledge base agent scans your support tickets, finds content gaps, and drafts articles your team can review and publish.", "Read the use case page", "/knowledgebasearticles"],
  ["▧", "What is a knowledge base and why do you need one?", "Understand what a knowledge base is, why your support team needs one, and how to build content that enables customers to help themselves.", "Read the blog", "/knowledgebasesoftware"],
  ["⚙", "Set up and manage a knowledge base agent.", "Learn how to connect knowledge base agent to your ticket data, review generated article drafts, and keep your content current.", "Read the article", "/knowledgebasetutorials"],
];

const tools = [
  ["✳", "Customer agent", "Automatically resolve support tickets and answer customer questions.", "/customer-agent"],
  ["▥", "Data agent", "Pull instant insights from your CRM, calls, and documents.", "/data-agent"],
  ["✦", "Breeze Assistant", "Get answers based on your CRM data and role.", "/alchemize-assistant"],
  ["⚙", "Agent builder", "Find the right accounts, source contacts, and draft personalized outreach.", "/agent"],
];

const faqs = [
  ["What is knowledge base agent?", "Knowledge base agent identifies recurring support questions and suggests knowledge base articles that your team can review before publishing."],
  ["How much does knowledge base agent cost?", "The supplied reference describes $2 (200 credits) per newly generated article for eligible Professional and Enterprise editions. Confirm actual pricing before purchasing."],
  ["Can I review and edit content before it gets published?", "Yes. The described workflow provides drafts for your team to review and edit before publishing."],
  ["How does knowledge base agent interact with my data?", "The described agent uses support conversations and knowledge base content to identify gaps. Actual data access depends on your product configuration and permissions."],
  ["What is a knowledge base system?", "A knowledge base is an organized collection of articles, guides, and answers that helps customers find information independently."],
  ["How do knowledge base agent and customer agent work together?", "Knowledge base agent helps identify and fill content gaps, while customer agent can use approved content to answer customer questions."],
  ["Which languages does knowledge base agent support?", "Supported languages depend on the product and account configuration. Contact the team to confirm availability."],
  ["Can I use Alchemize Technologies' knowledge base without AI features?", "A knowledge base can be created and maintained manually. Confirm which features are available in your subscription."],
];

const footer = [
  ["Popular Features", [["All Products and Features", "/"], ["Alchemize Technologies AEO", "/aeo"], ["Free Meeting Scheduler App", "/free-meeting-scheduler"], ["Email Tracking Software", "/free-email-tracking"], ["AI Content Writer", "/aicontentwriter"], ["AI Website Generator", "/content"], ["Email Marketing Software", "/marketing"], ["Lead Management Software", "/lead-management"], ["AI Prospecting Agent", "/prospecting-agent"], ["Free Website Builder", "/content"], ["Free Landing Page Builder", "/marketing"], ["Free Online Form Builder", "/marketing"], ["Free Chatbot Builder", "/chatbotbuilder"], ["Free Live Chat Software", "/livechat"], ["Marketing Analytics", "/marketing-analytics"], ["Breeze Assistant", "/alchemize-assistant"], ["Free Web Hosting", "/content"]]],
  ["Free Tools", [["See All Free Business Tools", "/"], ["AI Search Grader", "/aeo"], ["AI Search Sensor", "/aeo"], ["Make My Persona", "/"], ["Email Signature Generator", "/"], ["Free Business Templates", "/"], ["Software Comparisons Library", "/"], ["Website Templates", "/content"], ["Connector for Claude", "/"]]],
  ["Company", ["About Us", "Careers", "Management Team", "Board of Directors", "Investor Relations", "Blog", "Sustainability", "AI Instructions", "Contact Us"].map(name => [name, "/"])],
  ["Customers", [["Customer Support", "/service"], ["Join a Local User Group", "/"]]],
  ["Partners", ["All Partner Programs", "Solutions Partner Program", "Technology Partner Program", "Alchemize Technologies for Startups", "Affiliate Program"].map(name => [name, "/"])],
];

const demoSteps = [
  ["Find content gaps", "Repeated question: How do I update my account details?", "Review related support conversations"],
  ["Generate article draft", "Draft: How to update your account details", "Create a suggested self-service article"],
  ["Review and publish", "Article ready for your team's review", "Review content before publishing"],
];

function DemoButton({ children = "Get a demo" }) {
  return <Link className="kbb-btn kbb-primary" to="/service">{children}</Link>;
}

function Mockup({ step = 0 }) {
  const [title, detail, action] = demoSteps[step];
  return <div className="kbb-mock">
    <div className="kbb-mock-bar"><b>Knowledge Base Agent</b><span>Beta</span></div>
    <div className="kbb-mock-layout">
      <aside><strong>Service Hub</strong>{["Overview", "Knowledge base", "Content gaps", "Article drafts"].map(t => <span key={t}>{t}</span>)}</aside>
      <div className="kbb-mock-content"><small>KNOWLEDGE BASE AGENT</small><h3>{title}</h3><div className="kbb-mock-card"><strong>{detail}</strong><p>{action}</p><span>Suggested next step</span></div><div className="kbb-mock-lines"><i/><i/><i/></div><span className="kbb-mock-action">{step === 0 ? "View gaps" : step === 1 ? "Review draft" : "Ready for review"}</span></div>
    </div><small className="kbb-mock-label">Illustrative product preview</small>
  </div>;
}

function Preview({ image, alt, step = 0 }) {
  const [missing, setMissing] = useState(false);
  return <div className="kbb-preview">{missing ? <Mockup step={step}/> : <img src={`/Service%20hub/${image}`} alt={alt} onError={() => setMissing(true)}/>}</div>;
}

function KnowledgeBaseBeta() {
  const [contrast, setContrast] = useState(false);
  const [language, setLanguage] = useState(false);
  const [active, setActive] = useState(0);
  const [demo, setDemo] = useState(0);
  const [videoMissing, setVideoMissing] = useState(false);
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return <div className={`kbb-page${contrast ? " kbb-contrast" : ""}`}>
    <a className="kbb-skip" href="#kbb-main">Skip to content</a>
    <header className="kbb-header">
      <div className="kbb-wrap kbb-topbar">
        <button className="kbb-text-button" type="button" aria-expanded={language} onClick={() => setLanguage(v => !v)}>◎ English ▾</button>
        {language && <span>Select a language: English</span>}
        <label><input type="checkbox" checked={contrast} onChange={e => setContrast(e.target.checked)}/> High Contrast</label>
        <div className="kbb-toplinks"><Link to="/service">Customer Support</Link><Link to="/sales">Contact Sales</Link><Link to="/">Log in</Link><Link to="/">About</Link></div>
      </div>
      <nav className="kbb-wrap kbb-nav" aria-label="Main navigation">
        <Link to="/" className="kbb-logo">Alchemize Technologies</Link>
        <div className="kbb-navlinks"><Link to="/">Products ▾</Link><Link to="/service">Solutions ▾</Link><a href="#kbb-pricing">Pricing</a><Link to="/knowledgebasesoftware">Resources ▾</Link></div><DemoButton/>
      </nav>
    </header>
    <main id="kbb-main">
      <div className="kbb-wrap kbb-breadcrumb"><Link to="/service">Service Hub</Link><span>›</span><span>Knowledge Base Agent</span></div>
      <section className="kbb-hero"><div className="kbb-wrap kbb-hero-grid">
        <div><p className="kbb-eyebrow">KNOWLEDGE BASE AGENT (BETA)</p><h1>Turn support tickets into self-service answers.</h1><p className="kbb-lead">Help customers find answers on their own instead of opening tickets. Knowledge base agent scans your support conversations, finds the gaps in your content, and drafts articles for your team to review.</p><DemoButton/></div>
        <div className="kbb-hero-visual"><Preview image="knowledge-base-agent-sui.webp" alt="Knowledge base agent support interface"/><div className="kbb-hero-inset"><Preview image="knowledge-base-agent-pui.webp" alt="Knowledge base agent article interface" step={1}/></div></div>
      </div></section>
      <section className="kbb-wrap kbb-section">
        <h2 className="kbb-center">A knowledge base that updates itself.</h2>
        <div className="kbb-benefits-grid"><div className="kbb-accordion">{benefits.map(([title, text], i) => <div key={title} className={active === i ? "kbb-benefit-active" : ""}><button type="button" aria-expanded={active === i} aria-controls={`kbb-benefit-${i}`} onClick={() => setActive(active === i ? -1 : i)}>{title}<span aria-hidden="true">{active === i ? "−" : "+"}</span></button><p id={`kbb-benefit-${i}`} hidden={active !== i}>{text}</p></div>)}</div><Mockup step={active < 0 ? 0 : active}/></div>
      </section>
      <section className="kbb-proof"><div className="kbb-wrap"><p className="kbb-eyebrow kbb-center">TRUSTED BY 306,000 CUSTOMERS WORLDWIDE</p><div className="kbb-brand-row">{["G2 Best Relationship", "G2 Best ROI", "G2 Fastest Implementation Enterprise", "WeightWatchers", "MarineMax", "monday.com"].map(t => <span key={t}>{t}</span>)}</div><p className="kbb-reference-note">Reference marketing content: customer counts, awards, and brand associations are illustrative and have not been verified for Alchemize Technologies.</p></div></section>
      <section className="kbb-wrap kbb-section kbb-demo"><h2 className="kbb-center">See knowledge base agent in action.</h2>
        {!videoMissing ? <video className="kbb-video" controls preload="metadata" src="/Service%20hub/knowledge-base-agent-demo.mp4" onError={() => setVideoMissing(true)} aria-label="Knowledge base agent demonstration"/> : <div className="kbb-demo-box"><div className="kbb-demo-tabs">{demoSteps.map(([title], i) => <button type="button" key={title} aria-pressed={demo === i} onClick={() => setDemo(i)}>{i + 1}. {title}</button>)}</div><Mockup step={demo}/></div>}
      </section>
      <section className="kbb-pricing" id="kbb-pricing"><div className="kbb-wrap kbb-split"><div><h2>Pay when you generate new articles.</h2><p>Knowledge base agent is included in Professional and Enterprise editions of Service Hub and runs on Alchemize Technologies Credits.</p></div><article className="kbb-price-card"><p className="kbb-eyebrow">KNOWLEDGE BASE AGENT</p><div className="kbb-price">$2<span>/per article</span></div><p>You pay $2 (200 credits) when you prompt knowledge base agent to generate a new knowledge base article. Article edits and suggestions don’t consume credits.</p><Link className="kbb-btn kbb-outline" to="/service">See pricing</Link><p className="kbb-reference-note">Reference pricing only; actual availability and charges are not verified.</p></article></div></section>
      <section className="kbb-wrap kbb-section"><div className="kbb-heading"><h2>AI that's easy to use and easy to trust.</h2><p>Alchemize Technologies’ AI runs on a secure infrastructure, giving you full visibility into how your data is used and the controls to manage it.</p></div><div className="kbb-three">{trust.map(([icon, title, text]) => <article className="kbb-trust-card" key={title}><span className="kbb-icon" aria-hidden="true">{icon}</span><h3>{title}</h3><p>{text}</p></article>)}</div><p className="kbb-reference-note">Security, contractual and audit statements are adapted from the supplied reference copy and are not verified claims about Alchemize Technologies.</p></section>
      <section className="kbb-resource-section"><div className="kbb-wrap kbb-section"><h2 className="kbb-center">More on knowledge base agent.</h2><div className="kbb-three">{resources.map(([icon, title, text, label, url]) => <article className="kbb-card" key={title}><div className="kbb-card-visual" aria-hidden="true">{icon}</div><div className="kbb-card-copy"><h3>{title}</h3><p>{text}</p><Link to={url}>{label} →</Link></div></article>)}</div></div></section>
      <section className="kbb-wrap kbb-section"><div className="kbb-heading"><h2>Your AI tools, built to work together.</h2><p>See what's possible when your agents share the same customer data.</p></div><div className="kbb-four">{tools.map(([icon,title,text,url]) => <Link className="kbb-tool-card" to={url} key={title}><span className="kbb-icon" aria-hidden="true">{icon}</span><h3>{title}</h3><p>{text}</p><b>See more →</b></Link>)}</div></section>
      <section className="kbb-faq"><div className="kbb-narrow kbb-section"><div className="kbb-heading"><h2>Frequently asked questions</h2><p>Get answers to frequently asked questions about Alchemize Technologies’ knowledge base agent.</p></div>{faqs.map(([q,a]) => <details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div></section>
      <section className="kbb-final"><div className="kbb-wrap kbb-split"><div><h2>Fewer support tickets start with a better knowledge base.</h2><p>Knowledge base agent finds the gaps, drafts the articles, and keeps your content current, so your team spends less time answering the same questions.</p><DemoButton/></div><Preview image="knowledge-base-agent-final.webp" alt="Knowledge base agent article suggestions" step={2}/></div></section>
    </main>
    <footer className="kbb-footer"><div className="kbb-wrap"><div className="kbb-footer-grid">{footer.map(([title, links]) => <div key={title}><h3>{title}</h3><ul>{links.map(([name,url]) => <li key={name}><Link to={url}>{name}</Link></li>)}</ul></div>)}</div><div className="kbb-social">{[["Facebook","f"],["Instagram","◎"],["Youtube","▶"],["Twitter","𝕏"],["Linkedin","in"],["Reddit","◉"],["Tiktok","♪"]].map(([name,symbol]) => <Link key={name} to="/" aria-label={name} title={name}>{symbol}</Link>)}</div><div className="kbb-footer-bottom"><Link className="kbb-logo" to="/">Alchemize Technologies</Link><p>Copyright © 2026 Alchemize Technologies.</p><div>{["Legal Center","Privacy Policy","Security","Website Accessibility","Manage Cookies"].map(name => <Link key={name} to="/">{name}</Link>)}</div></div></div></footer>
  </div>;
}

export default KnowledgeBaseBeta;
