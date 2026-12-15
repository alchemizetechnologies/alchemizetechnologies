import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const benefits = [
  "Build beautiful, personalized landing pages all by yourself",
  "Easily convert website visitors into leads",
  "Optimize your landing pages with conversion analytics and SEO suggestions"
];

const steps = [
  { name: "Create", title: "Create and publish landing pages.", image: "landing-page-templates.webp", alt: "Landing Page Templates", kind: "templates", text: "Quickly design and launch custom landing pages without technical expertise. Use slash and highlight commands to quickly generate content for your pages, or add SEO-friendly titles and descriptions with just a few clicks [public beta]. Choose from a library of mobile-optimized templates proven to convert, or build pages in a snap with the drag-and-drop editor. Preview how your page looks on different devices before publishing. Then watch the leads roll in." },
  { name: "Personalize", title: "Personalize your landing pages.", image: "landing-page-personalize.webp", alt: "Landing page personalization editor", kind: "personalize", text: "Customize headlines, images, calls to action, and forms to reflect your brand. Create relevant experiences for different audiences and preview the result on mobile and desktop before publishing." },
  { name: "Analyze", title: "Analyze and optimize your landing pages.", image: "landing-page-analyze.webp", alt: "Landing page conversion analytics", kind: "analytics", text: "Review page views, form submissions, and conversion rates to understand which pages perform best. Use insights from your tests and SEO suggestions to improve your content." }
];

const resources = [
  ["The Ultimate Guide to Landing Pages", "Learn how to design, write, and optimize landing pages that convert visitors into leads.", "Read the guide to landing pages", "/ultimateguidelp"],
  ["Loop Marketing Playbook", "Harness the power of humans and AI working together to express your unique brand story and reach customers where they are.", "Explore the playbook", "/loop-marketing"],
  ["Best Landing Page Examples", "Use this list of best landing page examples to find inspiration for your next page.", "Browse landing page examples", "/bestelpex"]
];

const faqs = [
  ["What is a landing page?", "A landing page is a focused web page designed to encourage visitors to complete a specific action, such as signing up for a webinar, requesting a demo, or downloading a resource."],
  ["What makes Alchemize Technologies' landing pages popular?", "The reference design combines mobile-friendly templates, a drag-and-drop editor, CRM-connected forms, and optimization tools to simplify page creation."],
  ["How much does Alchemize Technologies’ landing page tool cost?", "The reference page describes a free landing page builder. Confirm actual plan limits, feature availability, and pricing with the product team."],
  ["How much time does it take to implement Alchemize Technologies landing pages?", "A basic landing page can be created quickly with a template. The time required depends on your content, forms, domain setup, testing, and approvals."],
  ["What is the difference between a landing page and a web page?", "A landing page focuses on a single campaign or conversion goal, while a general web page may offer broader information and navigation."],
  ["What are landing pages used for?", "They can support product launches, lead generation, event registrations, trial signups, and other marketing campaigns."],
  ["What kind of offers are used to drive conversions on landing pages?", "Common offers include ebooks, webinars, templates, consultations, demos, free trials, and special promotions."]
];

const popular = [
  ["Free Drag-and-Drop Website Builder", "Customize your website with an easy-to-use drag-and-drop website builder.", "/content"],
  ["Website Themes & Templates", "Customize your online presence with pre-built website themes and page templates.", "/content"],
  ["Blog Software", "Publish blog content that drives traffic and conversions with integrated blogging tools.", "/content"]
];

const footer = [
  ["Popular Features", [["All Products and Features", "/"], ["Alchemize Technologies AEO", "/aeo"], ["Free Meeting Scheduler App", "/free-meeting-scheduler"], ["Email Tracking Software", "/free-email-tracking"], ["AI Content Writer", "/aicontentwriter"], ["AI Website Generator", "/content"], ["Email Marketing Software", "/marketing"], ["Lead Management Software", "/lead-management"], ["AI Prospecting Agent", "/prospecting-agent"], ["Free Website Builder", "/content"], ["Free Landing Page Builder", "/landingpages"], ["Free Online Form Builder", "/marketing"], ["Free Chatbot Builder", "/chatbotbuilder"], ["Free Live Chat Software", "/livechat"], ["Marketing Analytics", "/marketing-analytics"], ["Breeze Assistant", "/alchemize-assistant"], ["Free Web Hosting", "/content"]]],
  ["Free Tools", [["See All Free Business Tools", "/"], ["AI Search Grader", "/aeo"], ["AI Search Sensor", "/aeo"], ["Make My Persona", "/"], ["Email Signature Generator", "/"], ["Free Business Templates", "/"], ["Software Comparisons Library", "/"], ["Website Templates", "/content"], ["Connector for Claude", "/"]]],
  ["Company", ["About Us", "Careers", "Management Team", "Board of Directors", "Investor Relations", "Blog", "Sustainability", "AI Instructions", "Contact Us"].map(name => [name, "/"])],
  ["Customers", [["Customer Support", "/service"], ["Join a Local User Group", "/"]]],
  ["Partners", ["All Partner Programs", "Solutions Partner Program", "Technology Partner Program", "Alchemize Technologies for Startups", "Affiliate Program"].map(name => [name, "/"])]
];

function StartButton() {
  return <Link className="lpb-btn" to="/content">Get started free</Link>;
}

function Preview({ image, alt, kind }) {
  const [missing, setMissing] = useState(false);
  if (!missing) return <img className="lpb-preview-image" src={`/Content%20hub/${image}`} alt={alt} onError={() => setMissing(true)} />;
  return <div className="lpb-mock" role="img" aria-label={`${alt}: illustrative preview`}>
    <div className="lpb-mock-top"><span>● ● ●</span><strong>{kind === "analytics" ? "Page performance" : "Landing page builder"}</strong><span>⋯</span></div>
    <div className="lpb-mock-tools"><span>Pages</span><span>Design</span><span>Settings</span><span>Preview</span></div>
    {kind === "templates" ? <div className="lpb-template-grid">{["Product launch", "Webinar registration", "Download a guide"].map((name,i) => <div key={name}><div className={`lpb-template-art lpb-template-${i}`} /><strong>{name}</strong><small>Responsive template</small></div>)}</div> : kind === "analytics" ? <div className="lpb-mock-analytics"><strong>Conversion overview</strong><div className="lpb-mock-bars">{[30,50,42,75,63,90].map((height,i) => <span key={i} style={{height: `${height}%`}} />)}</div><small>Sample chart · Illustrative data</small></div> : <div className="lpb-mock-editor"><aside>{["Heading", "Image", "Text", "Button", "Form"].map(t => <span key={t}>{t}</span>)}</aside><div className="lpb-mock-canvas"><small>{kind === "personalize" ? "Audience: returning visitors" : "Your next campaign"}</small><strong>Make your next idea happen.</strong><p>Build a page that speaks to your audience.</p><div className="lpb-mock-field">Email address</div><span className="lpb-mock-button">Get the guide</span><div className="lpb-mock-art" /></div></div>}
    <small className="lpb-mock-caption">Illustrative product preview</small>
  </div>;
}

export default function LandingPages() {
  const [language, setLanguage] = useState(false);
  const [contrast, setContrast] = useState(false);
  const [active, setActive] = useState(0);
  const [slide, setSlide] = useState(0);
  useEffect(() => { window.scrollTo(0, 0); }, []);
  const step = steps[active];
  const move = delta => setSlide(i => (i + delta + popular.length) % popular.length);
  function tabKey(event, index) {
    const keys = { ArrowRight: (index + 1) % steps.length, ArrowLeft: (index + steps.length - 1) % steps.length, Home: 0, End: steps.length - 1 };
    if (!(event.key in keys)) return;
    event.preventDefault();
    const next = keys[event.key];
    setActive(next);
    document.getElementById(`lpb-tab-${next}`)?.focus();
  }
  return <div className={`lpb-page${contrast ? " lpb-contrast" : ""}`}>
    <a href="#lpb-main" className="lpb-skip">Skip to content</a>
    <header className="lpb-header">
      <div className="lpb-wrap lpb-topbar">
        <div className="lpb-language"><button type="button" onClick={() => setLanguage(v => !v)} aria-expanded={language}>◎ English ▾</button>{language && <span>Select a language: English</span>}</div>
        <label><input type="checkbox" checked={contrast} onChange={e => setContrast(e.target.checked)} /> High Contrast</label>
        <div className="lpb-toplinks"><Link to="/service">Customer Support</Link><Link to="/sales">Contact Sales</Link><Link to="/">Log in</Link><Link to="/">About</Link></div>
      </div>
      <nav className="lpb-wrap lpb-nav" aria-label="Main navigation">
        <Link className="lpb-logo" to="/">Alchemize Technologies</Link>
        <div className="lpb-navlinks"><Link to="/">Products ▾</Link><Link to="/content">Solutions ▾</Link><Link to="/content">Pricing</Link><Link to="/freecontentresources">Resources ▾</Link></div>
        <StartButton />
      </nav>
    </header>
    <main id="lpb-main">
      <div className="lpb-wrap lpb-crumb"><Link to="/content">Content Hub</Link><span>›</span><span>Free Landing Page Builder</span></div>
      <section className="lpb-hero"><div className="lpb-wrap lpb-two">
        <Preview image="landing-page-builder.webp" alt="Content Hub - Landing Page Builder" kind="builder" />
        <div><h1>Free Landing Page Builder</h1><p className="lpb-lead">Create and test beautiful landing pages that generate leads and look great on any device — no designers or IT help required.</p><StartButton /></div>
      </div></section>
      <section className="lpb-wrap lpb-benefits" aria-label="Landing page benefits">{benefits.map(text => <div key={text}><span aria-hidden="true">✓</span><p>{text}</p></div>)}</section>
      <section className="lpb-wrap lpb-section lpb-two lpb-launch">
        <Preview image="landing-page-ai-builder.webp" alt="Landing page AI builder" kind="builder" />
        <div><h2>Launch professional landing pages in seconds.</h2><p>Ready to generate more traffic and leads from your website? With Alchemize Technologies’ free landing page builder, you can easily build professional landing pages that attract more visitors and convert them into qualified business leads — no designers or IT help required.</p><p>Use landing pages to support new product launches, drive event registrations, and more — then watch your CRM database fill up with interested prospects you can sell to.</p></div>
      </section>
      <section className="lpb-steps lpb-section"><div className="lpb-wrap"><h2 className="lpb-center">3 steps to get the most out of Alchemize Technologies' landing pages</h2>
        <div role="tablist" aria-label="Landing page steps" className="lpb-tabs">{steps.map((item,i) => <button type="button" key={item.name} id={`lpb-tab-${i}`} role="tab" aria-selected={active === i} aria-controls="lpb-tabpanel" tabIndex={active === i ? 0 : -1} onClick={() => setActive(i)} onKeyDown={e => tabKey(e,i)}>{i + 1}. {item.name}</button>)}</div>
        <div className="lpb-two lpb-tabpanel" id="lpb-tabpanel" role="tabpanel" aria-labelledby={`lpb-tab-${active}`}><Preview key={step.image} image={step.image} alt={step.alt} kind={step.kind} /><div><h2>{step.title}</h2><p>{step.text}</p></div></div>
      </div></section>
      <section className="lpb-call"><div className="lpb-wrap"><h2>Have questions? Give us a call and we'll walk you through it.</h2><p>+1 888 482 7768 <small>(Reference contact number — verify before publishing)</small></p></div></section>
      <section className="lpb-wrap lpb-section"><div className="lpb-heading"><h2>Related Resources</h2><p>Everything you need to know about landing pages in Alchemize Technologies.</p></div><div className="lpb-grid">{resources.map(([title,desc,label,path],i) => <article className="lpb-card" key={title}><span className="lpb-resource-icon" aria-hidden="true">{["▤","✦","▧"][i]}</span><h3>{title}</h3><p>{desc}</p><Link to={path}>{label} →</Link></article>)}</div></section>
      <section className="lpb-faq lpb-section"><div className="lpb-narrow"><div className="lpb-heading"><h2>FAQs about Alchemize Technologies landing pages</h2><p>Get answers to questions about Alchemize Technologies’ landing pages.</p></div>{faqs.map(([q,a]) => <details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div></section>
      <section className="lpb-wrap lpb-section"><div className="lpb-heading"><h2>Popular Features in Content Hub</h2><p>Landing pages are available in Content Hub. Explore additional Content Hub features below.</p></div><div className="lpb-carousel"><button type="button" onClick={() => move(-1)}>← Previous</button><button type="button" onClick={() => move(1)}>Next →</button></div><div className="lpb-grid" aria-live="polite">{popular.map((_,i) => popular[(slide+i)%popular.length]).map(([title,desc,path]) => <Link className="lpb-card lpb-feature-card" key={title} to={path}><h3>{title}</h3><p>{desc}</p><span>Learn more →</span></Link>)}</div></section>
    </main>
    <LandingPagesFooter />
  </div>;
}

export function LandingPagesFooter() {
  return <footer className="lpb-footer"><div className="lpb-wrap"><div className="lpb-footer-grid">{footer.map(([title,links]) => <div key={title}><h3>{title}</h3><ul>{links.map(([name,path]) => <li key={name}><Link to={path}>{name}</Link></li>)}</ul></div>)}</div><div className="lpb-social">{[["Facebook","f"],["Instagram","◎"],["Youtube","▶"],["Twitter","𝕏"],["Linkedin","in"],["Reddit","◉"],["Tiktok","♪"]].map(([name,symbol]) => <Link to="/" key={name} aria-label={name} title={name}>{symbol}</Link>)}</div><div className="lpb-footer-bottom"><Link className="lpb-logo" to="/">Alchemize Technologies</Link><p>Copyright © 2026 Alchemize Technologies.</p><div>{["Legal Center","Privacy Policy","Security","Website Accessibility","Manage Cookies"].map(name => <Link to="/" key={name}>{name}</Link>)}</div></div></div></footer>;
}
