import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const stages = [
  {
    name: "Express", number: "01", icon: "✦", summary: "Express your story.", short: "Define what to say, how to say it, and why it matters right now.",
    title: "Express your story as only you can.",
    description: "Encode your taste so AI knows who you are and who you're talking to. Then, find your next campaign opportunity and build your strategy.",
    steps: [["Surface your next campaign opportunity.", "Use AI to identify gaps and opportunities across your marketing."], ["Plan your campaign.", "Define the campaign objective, target audience, message and channels."], ["Test your concepts.", "Compare campaign concepts against your audience and brand goals."]],
    visual: "Campaign planning", labels: ["Brand identity", "Audience insight", "Campaign concept"],
    tools: [["Breeze Assistant", "Use CRM data to define your ideal customer profile and create your Taste Profile.", "/breezeassistant"], ["Brand Identity (Beta)", "Create a brand style guide that captures your distinct perspective.", null], ["Marketing Studio (Beta)", "Start from an insight in marketing studio (beta) and Breeze plans your entire campaign based on your brand, audience, and past performance.", "/marketing-studio"]],
  },
  {
    name: "Tailor", number: "02", icon: "◎", summary: "Tailor your messaging.", short: "Use AI to turn your strategy into content that connects personally, across every format your audience consumes.",
    title: "Tailor messaging for every channel and customer.",
    description: 'Turn your campaign strategy into content that connects across every format your audience consumes and every individual who receives it. The Tailor stage is where AI takes your Taste Profile and makes your marketing feel less "Dear {First Name}" and more "how did they know?"',
    steps: [["Build your audience segments.", "Use enriched data and intent signals to build out your target customer segments."], ["Generate your campaign assets.", "Adapt the campaign message for the formats your audience uses."], ["Make every interaction personal.", "Use relevant customer context to tailor the experience."]],
    visual: "Audience segments", labels: ["CRM contacts segment", "Web visitors segment"],
    tools: [["AI-Powered Segmentation (Beta)", "Identify high-intent audiences and segments based on behavioral patterns and engagement.", "/audience-segments"], ["Marketing Studio (Beta)", "Generate multi-channel campaign assets and build automations in one shared canvas.", "/marketing-studio"], ["Nurture Agent (Beta)", "Rewrite every nurture email for the specific contact receiving it.", "/nurture-agent"]],
  },
  {
    name: "Amplify", number: "03", icon: "↗", summary: "Amplify your reach.", short: "Publish your content across diversified channels, optimized for humans and answer engines.",
    title: "Amplify across channels.",
    description: "Great content only works if the right people see it. Your customers are asking ChatGPT, watching YouTube, trusting creators, skimming G2 and Reddit, turning to communities, and texting friends. The Amplify stage makes sure you're discoverable across channels and recommended by the voices your buyers trust.",
    steps: [["Publish across your channels.", "Distribute the assets you created in Tailor across your owned channels and put your campaign in motion."], ["Optimize for answer engines.", "Make content useful, clear and discoverable in AI-powered answers."], ["Activate targeted ads and creators.", "Distribute campaign assets through relevant paid channels and trusted creators."]],
    visual: "Add assets to campaign", labels: ["Landing page", "CTA buttons", "Social links", "Knowledge base articles", "Website pages"],
    tools: [["Marketing Studio (Beta)", "Get a holistic view of your multi-channel campaign strategy before publishing.", "/marketing-studio"], ["Alchemize AEO", "Track your visibility across answer engines, compare against competitors, and get recommendations to improve your presence.", "/aeo"], ["Ads Management", "Create, track, and optimize ad campaigns across Meta, Google, LinkedIn, and TikTok all in one place.", "/ads"]],
  },
  {
    name: "Evolve", number: "04", icon: "↻", summary: "Evolve in real-time.", short: "Iterate quickly and effectively. AI helps you make changes in days, not quarters.",
    title: "Evolve your strategy.",
    description: "Learn fast, and act faster. The new era of marketing won’t wait for your quarterly review — and neither will your customers. The Evolve stage is a live feedback loop, using AI to track performance and deliver real-time recommendations. Every campaign makes the next one smarter, creating a competitive edge that compounds over time.",
    steps: [["Monitor real-time performance.", "Track engagement and conversion signals as they happen to act fast. AI highlights the anomalies so you spend your time adjusting, not digging."], ["Run rapid experiments.", "Test changes in small iterations and compare the results."], ["Never stop optimizing.", "Apply what you learn to the next campaign and update your strategy."]],
    visual: "Customer journey report", labels: ["Emails delivered", "Emails opened", "Top events", "Customers generated", "Total conversions", "Average time to complete journey"],
    tools: [["Marketing Studio (Beta)", "Uncover insights, patterns, and optimization opportunities with marketing studio.", "/marketing-studio"], ["Marketing Analytics", "Get built-in reports and dashboards across channels, enabling data-backed decisions.", "/marketing-analytics"], ["Advanced Marketing Reporting", "Combine journey mapping and revenue attribution to prove exactly which marketing drives revenue.", "/advanced-marketing-reporting"]],
  },
];

// Only the six resource cards present in the supplied reference are included.
const resources = [
  { title: "Alchemize Technologies’s Loop Marketing Prompt Library", type: "Playbook", stages: ["Express", "Tailor", "Amplify", "Evolve"], text: "Get 100 free AI prompts to help define your brand, personalize messaging, expand reach, and optimize faster.", cta: "Access playbook", icon: "✦", to: null },
  { title: "The 2026 State of Marketing Report", type: "Research", stages: ["Express", "Tailor", "Amplify", "Evolve"], text: "Learn how marketers scale with AI while building trust and driving growth with sharper strategies.", cta: "Access report", icon: "▥", to: null },
  { title: "The Loop Marketing Landscape Report", type: "Research", stages: ["Express", "Tailor", "Amplify", "Evolve"], text: "Get data from 1800+ global marketers to learn how well your brand can compete in today's business landscape.", cta: "Access report", icon: "▤", to: null },
  { title: "Alchemize Technologies Academy | Your Guide to Loop Marketing", type: "Video", stages: ["Express", "Tailor", "Amplify", "Evolve"], text: "This video playlist is a stage-by-stage guide to running Loop Marketing in practice. Discover real Alchemize Technologies tools, built for marketers who want to go from understanding the framework to actually using it.", cta: "Start learning", icon: "▷", to: "/academy-course" },
  { title: "Alchemize Technologies Academy | Loop Marketing Fundamentals", type: "Course", stages: ["Express", "Tailor", "Amplify", "Evolve"], text: "New to Loop Marketing? Start with this lesson — an introduction to how marketing is changing and how to start applying the framework to your work, whatever your role or experience level.", cta: "Get started", icon: "▷", to: "/academy-course" },
  { title: "The AI Prospecting Agent That Writes Like Your Best Rep", type: "Video", stages: ["Tailor"], text: "See how one sales team uses AI to send tailored outreach at scale -- without sacrificing the details that close deals.", cta: "Watch video", icon: "▶", to: "/prospecting-agent" },
];
const books = [
  ["All Book Prompts Library", "Every AI prompt from the book, ready to copy and use.", "✦", null],
  ["Sample Taste Profile", "See what a finished Taste Profile looks like before you build your own.", "◎", null],
  ["AEO Tool: 28-Day Free Trial", "Find out exactly how your business shows up in AI answers.", "↗", "/aeo"],
];
const scorecard = [
  ["Express", "Remarkability", ["Ability to scale brand differentiation across teams", "Improvement in creative end-quality"]],
  ["Tailor", "Resonance", ["Alignment with the AI clone of your customer profile (i.e. your Buyer Sim)", "Decrease in average time to create and publish content", "% of content tailored by your ICP and other Loop inputs"]],
  ["Amplify", "Reach", ["LLM/AI share of voice", "Multi-channel content impressions and engagement", "Conversion rate per channel"]],
  ["Evolve", "Regeneration", ["Speed of your Loop", "% improvement of learnings and outcomes", "Customer pipeline performance and improvement"]],
];
// Answers are original explanatory summaries; the reference only supplied FAQ questions.
const faqs = [
  ["Does Loop Marketing replace inbound marketing?", "It can complement inbound marketing by adding continuous iteration, audience-specific messaging and distribution across more discovery channels."],
  ["How does Loop Marketing address the shift from traditional search to chat-based discovery and lower clickthrough rates?", "The Amplify stage encourages discoverability across answer engines, owned channels, creators and communities rather than relying on traditional search alone."],
  ["How do I get started with Loop Marketing?", "Create a Taste Profile describing your brand and audience, choose one campaign objective, then work through Express, Tailor, Amplify and Evolve."],
  ["Do I need to overhaul my existing marketing stack to implement Loop Marketing?", "You can begin with your current tools, identify gaps and add capabilities as needed. Start with one campaign and review the results."],
  ["What results can I expect from implementing Loop Marketing?", "Track improvements in brand differentiation, relevance, reach and iteration speed using the 4 Rs scorecard. Outcomes vary by campaign, audience and execution."],
  ["What is Loop Marketing?", "A four-stage marketing framework that combines human judgment and AI to express your story, tailor your messaging, amplify your reach and evolve your strategy."],
];
const footer = [
  ["Popular Features", [["All Products and Features", "/customerplatform"], ["Alchemize AEO", "/aeo"], ["Free Meeting Scheduler App", "/free-meeting-scheduler"], ["Email Tracking Software", "/free-email-tracking"], ["AI Content Writer", "/aicontentwriter"], ["AI Website Generator"], ["Email Marketing Software", "/emailtemplates"], ["Lead Management Software", "/lead-management"], ["AI Prospecting Agent", "/prospecting-agent"], ["Free Website Builder"], ["Free Landing Page Builder", "/landingpages"], ["Free Online Form Builder"], ["Free Chatbot Builder", "/chatbotbuilder"], ["Free Live Chat Software", "/livechat"], ["Marketing Analytics", "/marketing-analytics"], ["Breeze Assistant", "/breezeassistant"], ["Free Web Hosting"]]],
  ["Free Tools", [["See All Free Business Tools"], ["AI Search Grader", "/ai-search-grader"], ["AI Search Sensor"], ["Make My Persona"], ["Email Signature Generator"], ["Free Business Templates"], ["Software Comparisons Library"], ["Website Templates", "/websitetemplates"], ["Connector for Claude", "/mcpconnectors"]]],
  ["Company", [["About Us"], ["Careers"], ["Management Team"], ["Board of Directors"], ["Investor Relations"], ["Blog"], ["Sustainability"], ["AI Instructions"], ["Contact Us", "/contact-sales"]]],
  ["Customers", [["Customer Support"], ["Join a Local User Group"]]],
  ["Partners", [["All Partner Programs"], ["Solutions Partner Program", "/hire-a-solution-partner"], ["Technology Partner Program"], ["Alchemize for Startups", "/smallbuisness"], ["Affiliate Program"]]],
];

function LoopGraphic({ enlarged = false }) {
  return <svg className="mp-loop-svg" viewBox="0 0 460 460" role="img" aria-label="Four stages of Loop Marketing: Express, Tailor, Amplify, Evolve" width={enlarged ? 600 : 460}>
    <circle cx="230" cy="230" r="157" fill="none" stroke="#F8FAFF" strokeWidth="100" />
    {stages.map((s, i) => <g key={s.name} transform={`rotate(${i * 90} 230 230)`}><circle cx="230" cy="230" r="157" fill="none" stroke={["#DCE6F5", "#F8FAFF", "#6495F8", "#6495F8"][i]} strokeWidth="100" strokeDasharray="230 757" transform="rotate(-88 230 230)" /></g>)}
    <circle cx="230" cy="230" r="100" fill="var(--background)" />
    <text x="230" y="216" textAnchor="middle" fontSize="22" fontWeight="800" fill="var(--text)">Taste</text><text x="230" y="244" textAnchor="middle" fontSize="22" fontWeight="800" fill="var(--text)">Profile</text>
    {[[337,122],[337,339],[123,339],[123,122]].map(([x,y], i) => <g key={i} fill="var(--text)" textAnchor="middle"><text x={x} y={y-8} fontWeight="800" fontSize="17">{stages[i].number}</text><text x={x} y={y+14} fontSize="16" fontWeight="700">{stages[i].name}</text></g>)}
  </svg>;
}
function Stage({ stage, index }) {
  const [active, setActive] = useState(0);
  return <section id={`mp-${stage.name.toLowerCase()}`} className={`mp-stage mp-stage-${index}`}>
    <div className="mp-wrap mp-stage-main">
      <div className="mp-stage-copy"><p className="mp-eyebrow">Stage {index + 1} · {stage.name}</p><h2>{stage.title}</h2><p>{stage.description}</p>
        <div className="mp-accordion">{stage.steps.map(([title, text], i) => <div className="mp-accordion-item" key={title}>
          <button type="button" aria-expanded={active === i} aria-controls={`mp-step-${index}-${i}`} onClick={() => setActive(active === i ? -1 : i)}>{title}<span aria-hidden="true">{active === i ? "−" : "+"}</span></button>
          {active === i && <p id={`mp-step-${index}-${i}`}>{text}</p>}
        </div>)}</div>
      </div>
      <div className="mp-stage-art"><div className="mp-demo-window"><div className="mp-demo-top"><span>● ● ●</span><small>Illustrative view</small></div><h3>{stage.visual}</h3><div className="mp-demo-items">{stage.labels.map((label, i) => <div key={label}><span>{stage.icon}</span><span>{label}</span>{index === 3 && <i style={{width: `${Math.max(20, 90 - i * 12)}%`}} />}</div>)}</div><div className="mp-demo-bottom">{stage.steps[active < 0 ? 0 : active][0]}</div></div></div>
    </div>
    <div className="mp-wrap mp-stage-tools"><h3>Use these tools to accomplish the {stage.name} stage:</h3><div className="mp-grid">{stage.tools.map(([title, text, to]) => <article className="mp-card mp-tool" key={title}><span className="mp-tool-icon" aria-hidden="true">{stage.icon}</span><h3>{title}</h3><p>{text}</p>{to ? <Link className="mp-text-link" to={to}>Explore related tool →</Link> : <small className="mp-muted">Dedicated page not available.</small>}</article>)}</div></div>
  </section>;
}
export default function MarketingPlaybook() {
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const [type, setType] = useState("All");
  const [stage, setStage] = useState("All");
  const [enlarged, setEnlarged] = useState(false);
  const [faq, setFaq] = useState(-1);
  useEffect(() => { window.scrollTo(0, 0); }, []);
  useEffect(() => { if (!enlarged) return; const close = (event) => { if (event.key === "Escape") setEnlarged(false); }; document.addEventListener("keydown", close); return () => document.removeEventListener("keydown", close); }, [enlarged]);
  const filtered = resources.filter(r => (type === "All" || r.type === type) && (stage === "All" || r.stages.includes(stage)) && `${r.title} ${r.text}`.toLowerCase().includes(query.trim().toLowerCase()));
  const reset = () => { setSearch(""); setQuery(""); setType("All"); setStage("All"); };
  return <div className="mp-page">
    <main id="mp-main">
      <div className="mp-wrap mp-breadcrumb"><Link to="/marketing">Marketing Hub</Link><span aria-hidden="true">›</span><span>The Loop Marketing Playbook</span></div>
      <section className="mp-hero"><div className="mp-wrap mp-hero-inner"><div><p className="mp-eyebrow">Marketing Hub</p><h1>Loop Marketing<br/><span>The Playbook</span></h1><p>Marketing funnels changed shape. Old tactics aren't working. Loop Marketing is a four-stage framework any marketing team can use to grow in the AI era.</p><Link className="mp-btn" to="/contact-sales">Order Loop Book Today</Link><small className="mp-muted mp-order-note">Book inquiries via Contact Sales; direct checkout is not connected.</small></div><div className="mp-hero-art"><div className="mp-book"><span>THE PLAYBOOK</span><strong>Loop<br/>Marketing</strong><LoopGraphic/><small>EXPRESS · TAILOR · AMPLIFY · EVOLVE</small></div></div></div></section>
      <nav className="mp-subnav" aria-label="Playbook sections"><div className="mp-wrap"><a href="#mp-about">About Loop</a><a href="#mp-resources">All Resources</a><a href="#mp-book">Book Resources</a><Link to="/contact-sales">Order Loop Book Today</Link><a href="#mp-faq">FAQ</a></div></nav>
      <section id="mp-about" className="mp-wrap mp-section"><h2 className="mp-center">What is Loop Marketing?</h2><div className="mp-about-grid"><div className="mp-graphic"><button type="button" onClick={() => setEnlarged(true)} aria-label="Enlarge loop diagram"><LoopGraphic/><span>Click to enlarge ↗</span></button></div><div><p>Marketing has never had more moving parts — declining traffic, multiplying channels, and failing tactics. Follow this playbook to turn those moving parts into a momentum-building system. Humans and AI working together to Express your story, Tailor it to your audience, Amplify it across channels, and Evolve it in real time.</p><p>But modern growth doesn't start with AI. It starts with you. Everyone has the same tools — the difference is what you feed them.</p><p>Loop Marketing starts with your Taste Profile: a picture of your customer and your brand that gives AI the context to sound like you, not everyone else. From there, you run Loops, each focused on a specific objective.</p></div></div><div className="mp-overview">{stages.map(s => <a key={s.name} href={`#mp-${s.name.toLowerCase()}`}><span>{s.number}.</span><h3>{s.summary}</h3><p>{s.short}</p></a>)}</div></section>
      {stages.map((s, i) => <div key={s.name}><Stage stage={s} index={i}/>{i === 0 && <section className="mp-trends"><div className="mp-wrap mp-trends-inner"><div><h2>How 1800+ Global Marketers are Navigating the Loop Era</h2><p>Discover the brand development, audience growth, personalization, and AI experimentation tactics that set goal-exceeding brands apart from fierce competitors.</p><small>Research described in the original Alchemize Technologies reference.</small></div><a className="mp-btn mp-btn-light" href="#mp-resources" onClick={() => {reset(); setType("Research");}}>Discover Key Trends</a></div></section>}</div>)}
      <section id="mp-resources" className="mp-section mp-wrap"><h2 className="mp-center">All Resources</h2><form className="mp-filters" onSubmit={event => {event.preventDefault(); setQuery(search);}}><div><label htmlFor="mp-search">Search all resources</label><div className="mp-search"><input id="mp-search" type="search" placeholder="Search all resources" value={search} onChange={event => {setSearch(event.target.value); if (!event.target.value) setQuery("");}}/><button className="mp-btn" type="submit">Search</button></div></div><div><label htmlFor="mp-type">Content Type</label><select id="mp-type" value={type} onChange={event => setType(event.target.value)}>{["All", "Playbook", "Research", "Video", "Course"].map(t => <option key={t}>{t}</option>)}</select></div><div><label htmlFor="mp-filter-stage">Stage</label><select id="mp-filter-stage" value={stage} onChange={event => setStage(event.target.value)}>{["All", ...stages.map(s => s.name)].map(s => <option key={s}>{s}</option>)}</select></div></form><div className="mp-results"><p role="status">Showing {filtered.length ? `1 - ${filtered.length}` : "0"} of {filtered.length} matching resources</p><button type="button" className="mp-text-link" onClick={reset}>Clear filters</button></div><p className="mp-muted">The reference lists 17 resources; only the first six were supplied. Resource descriptions refer to the original Alchemize Technologies materials.</p><div className="mp-grid">{filtered.map((r, i) => <article className="mp-card mp-resource" key={r.title}><div className={`mp-resource-art mp-art-${resources.indexOf(r) % 3}`} aria-hidden="true"><span>{r.icon}</span><strong>{r.type}</strong></div><div className="mp-card-body"><p className="mp-eyebrow">{r.type}</p><h3>{r.title}</h3><p>{r.text}</p>{r.to ? <Link className="mp-text-link" to={r.to}>Explore related page →</Link> : <small className="mp-muted">{r.cta} — resource URL not supplied.</small>}</div></article>)}</div>{!filtered.length && <p className="mp-empty">No resources match these filters. Try a different search.</p>}</section>
      <section id="mp-book" className="mp-section mp-book-section"><div className="mp-wrap"><h2 className="mp-center">Book Resources</h2><div className="mp-grid">{books.map(([title, text, icon, to], i) => <article className="mp-card mp-resource" key={title}><div className={`mp-resource-art mp-art-${i}`} aria-hidden="true"><span>{icon}</span><strong>Book resource</strong></div><div className="mp-card-body"><h3>{title}</h3><p>{text}</p>{to ? <Link className="mp-text-link" to={to}>Explore AEO →</Link> : <small className="mp-muted">Resource file not supplied.</small>}{to && <small className="mp-muted mp-order-note">Original reference offer; trial availability not verified.</small>}</div></article>)}</div></div></section>
      <section className="mp-section mp-wrap"><h2 className="mp-center">The 4 Rs Measurement Scorecard</h2><p className="mp-center">How do you know if you're implementing the Loop correctly?<br/>Be sure to track these metrics at each stage of the playbook.</p><div className="mp-table-wrap"><table className="mp-table"><thead><tr><th scope="col">Phase</th><th scope="col">Headline Metric</th><th scope="col">What to Track</th></tr></thead><tbody>{scorecard.map(([phase, metric, items]) => <tr key={phase}><th scope="row">{phase}</th><td><strong>{metric}</strong></td><td><ul>{items.map(item => <li key={item}>{item}</li>)}</ul></td></tr>)}</tbody></table></div></section>
      <section id="mp-faq" className="mp-section mp-faq"><div className="mp-wrap"><h2 className="mp-center">Frequently Asked Questions</h2><p className="mp-center mp-muted">Explanatory answers based on the playbook; original expanded FAQ answers were not supplied.</p><div className="mp-accordion">{faqs.map(([q, a], i) => <div className="mp-accordion-item" key={q}><button type="button" aria-expanded={faq === i} aria-controls={`mp-faq-${i}`} onClick={() => setFaq(faq === i ? -1 : i)}>{q}<span aria-hidden="true">{faq === i ? "−" : "+"}</span></button>{faq === i && <p id={`mp-faq-${i}`}>{a}</p>}</div>)}</div></div></section>
      <section className="mp-prompt"><div className="mp-wrap mp-trends-inner"><div><h2>100 proven AI prompts</h2><p>Define your brand, personalize your messaging, expand your reach, and optimize faster.</p><small>The original prompt download was not supplied.</small></div><a className="mp-btn mp-btn-light" href="#mp-resources" onClick={() => {reset(); setType("Playbook");}}>Find the prompt library</a></div></section>
    </main>
    <footer className="mp-footer"><div className="mp-wrap"><div className="mp-footer-grid">{footer.map(([group, links]) => <div key={group}><h3>{group}</h3>{links.map(([label, to]) => to ? <Link key={label} to={to}>{label}</Link> : <span key={label} className="mp-footer-unlinked">{label}</span>)}</div>)}</div><div className="mp-footer-bottom"><Link to="/dashboard" className="mp-footer-brand">Alchemize Technologies</Link><p>Copyright © 2026 Alchemize Technologies</p><p>Legal Center · Privacy Policy · Security · Website Accessibility · Manage Cookies</p><small>Reference: Alchemize Technologies Loop Marketing Playbook. Product descriptions and research claims are adapted from the supplied material, not independently verified Alchemize features or results. Unlinked footer items do not have a supplied destination.</small></div></div></footer>
    {enlarged && <div className="mp-modal-backdrop" onClick={() => setEnlarged(false)}><div className="mp-modal" role="dialog" aria-modal="true" aria-label="Loop Marketing diagram" onClick={event => event.stopPropagation()}><button autoFocus type="button" className="mp-close" aria-label="Close diagram" onClick={() => setEnlarged(false)}>×</button><LoopGraphic enlarged/></div></div>}
  </div>;
}
