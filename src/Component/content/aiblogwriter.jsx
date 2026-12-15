import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const benefits = [
  "Skip time-consuming blog planning with AI-written outlines and drafts",
  "Generate and refine content in your brand voice",
  "Understand blog ROI with built-in reporting"
];

const features = [
  { title: "Beat writer’s block with AI-written blog outlines and drafts.", text: "Creative roadblocks can put a major strain on your content marketing efforts. Next time you feel like you’re running out of ideas, use the AI blog writer to create an outline and rough draft for your next post, complete with your brand voice already incorporated, so that you’re ready to publish in no time.", image: "ai-blog-outlines.webp", alt: "Alchemize Technologies' AI blog writer showing blog outlines", kind: "outline" },
  { title: "Use Alchemize Technologies' AI to generate blog content.", text: "Switching between project management apps, writing software, and blogging tools can be a drain on your productivity. You can access AI right where you need it within Alchemize Technologies. Leverage Alchemize Technologies' AI to draft, rewrite, and change the tone of your blogs. With all your content marketing tools and data on one easy-to-use platform, you can redirect your focus from task switching to growing your business.", image: "ai-blog-content.webp", alt: "Blog editor showing an AI assistant generating blog content", kind: "editor" },
  { title: "Use built-in reporting to measure content ROI.", text: "How-to posts, listicles, or whitepapers — there are hundreds of blog post ideas out there, but not all of them will land with your audience. Without reporting, it’s hard to tell which content marketing efforts have the best ROI, but with Alchemize Technologies, blog analytics are built right in. Create content at scale with AI and leverage blog reporting to give your audience more of what they like.", image: "ai-blog-analytics.webp", alt: "Alchemize Technologies marketing analytics including blog visits", kind: "analytics" }
];

const resources = [
  ["How to Write a Blog Guide", "If you’re not sure how to get started with your first blog post, read this step-by-step guide.", "Boost your blog-writing skills", "/writeblogguide"],
  ["Blog Ideas Generator", "Got writer’s block? Get thought starters in seconds.", "Get blog ideas", "/blogideagenerator"],
  ["How to Use a Blog to Increase Organic Traffic", "New to blogging? Learn how to capture keyword rankings and organic traffic.", "Increase your blog traffic", "/increaseorganictraffic"]
];

const faqs = [
  ["What is AI blog writing software?", "AI blog writing software helps you brainstorm topics, create outlines, generate drafts, and refine blog content using prompts. Review the output for accuracy, originality, and brand voice before publishing."],
  ["What are some best practices for using AI-generated blog posts?", "Use specific prompts, define your audience, verify facts and sources, add original expertise, and edit the draft before publishing. Review SEO and accessibility as part of your editorial process."],
  ["How much does Alchemize Technologies’ AI blogging software cost?", "The reference describes basic free functionality and paid generative features. Confirm actual pricing, usage limits, and availability with the product team."],
  ["How can AI blog writing software benefit my business?", "It can reduce the time spent on brainstorming and initial drafting, help maintain a consistent publishing schedule, and give your team more time for research, editing, and strategy."]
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


function Buttons() {
  return <div className="abw-actions"><Link className="abw-btn" to="/content">Get a demo</Link><Link className="abw-btn abw-outline" to="/content">Get started free</Link></div>;
}

function Preview({ image, alt, kind }) {
  const [missing, setMissing] = useState(false);
  if (!missing) return <img className="abw-preview-image" src={`/Content%20hub/${image}`} alt={alt} onError={() => setMissing(true)} />;
  return <div className="abw-mock" role="img" aria-label={`${alt} — illustrative preview`}>
    <div className="abw-mock-top"><span>● ● ●</span><strong>{kind === "analytics" ? "Blog performance" : "AI Blog Writer"}</strong><span>⋯</span></div>
    {kind === "analytics" ? <div className="abw-mock-analytics"><strong>Blog visits and conversions</strong><div className="abw-metrics">{[["Visits","2,450"],["Leads","196"],["Conversion","8%"]].map(([name,value]) => <div key={name}><small>{name}</small><b>{value}</b></div>)}</div><div className="abw-mock-bars">{[30,50,42,75,63,90].map((height,i) => <span key={i} style={{height: `${height}%`}} />)}</div><small>Illustrative data</small></div> : <div className="abw-editor"><div className="abw-editor-side"><b>✦ AI writing assistant</b><small>Topic</small><div className="abw-field">Content marketing strategies</div><small>Audience</small><div className="abw-field">Marketing teams</div><span className="abw-fake-btn">Generate {kind === "titles" ? "titles" : kind === "prompt" ? "ideas" : "draft"}</span></div><div className="abw-editor-main"><small>{kind === "titles" ? "Suggested blog titles" : kind === "outline" ? "Suggested outline" : kind === "prompt" ? "Topic suggestions" : "Blog content draft"}</small><h3>{kind === "titles" ? "Choose your next blog topic" : "Build a stronger content strategy"}</h3>{(kind === "titles" ? ["10 ways to improve your content strategy", "A practical guide to content marketing", "How to turn ideas into engaging blog posts"] : kind === "outline" ? ["Introduction", "Define your target audience", "Plan and create valuable content", "Measure and optimize results"] : ["Start with your audience and their goals.", "Create a clear outline for your next article.", "Review your draft and add original insights."]).map((text,i) => <div className="abw-suggestion" key={text}><span>{i+1}.</span> {text}</div>)}<span className="abw-fake-btn">{kind === "editor" ? "Review draft" : "Continue"}</span></div></div>}
    <small className="abw-mock-caption">Illustrative product preview</small>
  </div>;
}

function ZoomPreview({ item, onZoom }) {
  return <figure className="abw-figure"><button className="abw-zoom" type="button" onClick={() => onZoom(item)} aria-label={`Enlarge ${item.alt}`}><Preview {...item} /></button><figcaption>{item.alt} · Click to enlarge</figcaption></figure>;
}

export default function AIBlogWriter() {
  const [language, setLanguage] = useState(false);
  const [contrast, setContrast] = useState(false);
  const [zoom, setZoom] = useState(null);
  const [slide, setSlide] = useState(0);
  useEffect(() => { window.scrollTo(0, 0); }, []);
  useEffect(() => {
    if (!zoom) return;
    const close = event => { if (event.key === "Escape") setZoom(null); };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [zoom]);
  const move = delta => setSlide(i => (i + delta + popular.length) % popular.length);
  return <div className={`abw-page${contrast ? " abw-contrast" : ""}`}>
    <a href="#abw-main" className="abw-skip">Skip to content</a>
    <header className="abw-header">
      <div className="abw-wrap abw-topbar">
        <div className="abw-language"><button type="button" onClick={() => setLanguage(v => !v)} aria-expanded={language}>◎ English ▾</button>{language && <span>Select a language: English</span>}</div>
        <label><input type="checkbox" checked={contrast} onChange={e => setContrast(e.target.checked)} /> High Contrast</label>
        <div className="abw-toplinks"><Link to="/service">Customer Support</Link><Link to="/sales">Contact Sales</Link><Link to="/">Log in</Link><Link to="/">About</Link></div>
      </div>
      <nav className="abw-wrap abw-nav" aria-label="Main navigation">
        <Link className="abw-logo" to="/">Alchemize Technologies</Link>
        <div className="abw-navlinks"><Link to="/">Products ▾</Link><Link to="/content">Solutions ▾</Link><Link to="/content">Pricing</Link><Link to="/freecontentresources">Resources ▾</Link></div>
        <Buttons />
      </nav>
    </header>

    <main id="abw-main">
      <div className="abw-wrap abw-crumb"><Link to="/content">Content Hub</Link><span>›</span><span>AI Blog Writer</span></div>
      <section className="abw-hero"><div className="abw-wrap abw-two">
        <Preview image="ai-blog-titles.webp" alt="Alchemize Technologies' AI blog writer showing suggested blog titles" kind="titles" />
        <div><h1>AI Blog Writer <span className="abw-beta">Beta</span></h1><p className="abw-lead">Create compelling blog posts quickly by answering simple prompts within Alchemize Technologies' AI blog writer software.</p><Buttons /><p className="abw-plan-note">Most generative features are paid with basic functionality available free.</p></div>
      </div></section>
      <section className="abw-wrap abw-benefits" aria-label="AI blog writer benefits">{benefits.map(text => <div key={text}><span aria-hidden="true">✓</span><p>{text}</p></div>)}</section>
      <section className="abw-wrap abw-section abw-two abw-launch">
        <ZoomPreview item={{ image: "ai-blog-topic-prompt.webp", alt: "Alchemize Technologies' AI blog writer showing topic prompt", kind: "prompt" }} onZoom={setZoom} />
        <div><h2>Reduce your blog writing time with AI.</h2><p>A high-quality blog is one of the best ways to boost your business’ organic traffic and lead generation, but building it out can require significant time and resources. Alchemize Technologies’ AI blog writer helps you boost your blog’s output frequency without additional time or headcount investments.</p><p>Create new posts by providing the AI blog post generator with prompts or topics, and let the software do the initial research and writing for you. Then edit the content using your subject matter expertise and publish.</p></div>
      </section>
      <section className="abw-proof"><div className="abw-wrap"><h2>205,000+ customers in over 135 countries grow their businesses with Alchemize Technologies</h2><p className="abw-proof-note">Reference design only — customer figures and brand relationships have not been verified for Alchemize Technologies.</p><div className="abw-brands">{["Reddit", "Eventbrite", "WWF", "DoorDash", "The Motley Fool"].map(name => <span key={name}>{name}</span>)}</div></div></section>
      <section className="abw-wrap abw-section abw-feature-list">{features.map((item,i) => <article className={`abw-two abw-feature${i%2 ? " abw-reverse" : ""}`} key={item.kind}><div><h2>{item.title}</h2><p>{item.text}</p></div><ZoomPreview item={item} onZoom={setZoom} /></article>)}</section>
      <section className="abw-call"><div className="abw-wrap"><h2>Have questions? Give us a call and we'll walk you through it.</h2><p>+1 888 482 7768 <small>(Reference contact number — verify before publishing)</small></p></div></section>
      <section className="abw-wrap abw-section"><div className="abw-heading"><h2>Related Resources</h2><p>If you’re interested in the AI blog writer, these related resources may help.</p></div><div className="abw-grid">{resources.map(([title,desc,label,path],i) => <article className="abw-card" key={title}><span className="abw-resource-icon" aria-hidden="true">{["▤","✦","↗"][i]}</span><h3>{title}</h3><p>{desc}</p><Link to={path}>{label} →</Link></article>)}</div></section>
      <section className="abw-faq abw-section"><div className="abw-narrow"><div className="abw-heading"><h2>Frequently Asked Questions</h2></div>{faqs.map(([q,a]) => <details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div></section>
      <section className="abw-wrap abw-section"><div className="abw-heading"><h2>Popular Features in Content Hub</h2><p>The AI blog writer is available in Content Hub. Explore additional Content Hub features below.</p></div><div className="abw-carousel"><button type="button" onClick={() => move(-1)}>← Previous</button><button type="button" onClick={() => move(1)}>Next →</button></div><div className="abw-grid" aria-live="polite">{popular.map((_,i) => popular[(slide+i)%popular.length]).map(([title,desc,path]) => <Link className="abw-card abw-feature-card" key={title} to={path}><h3>{title}</h3><p>{desc}</p><span>Learn more →</span></Link>)}</div></section>
    </main>
    <AIBlogWriterFooter />

    {zoom && <div className="abw-overlay" onClick={() => setZoom(null)}><div className="abw-dialog" role="dialog" aria-modal="true" aria-label={zoom.alt} onClick={e => e.stopPropagation()}><button autoFocus className="abw-close" type="button" onClick={() => setZoom(null)} aria-label="Close preview">×</button><Preview key={zoom.image} {...zoom} /></div></div>}
  </div>;
}

export function AIBlogWriterFooter() {
  return <footer className="abw-footer"><div className="abw-wrap"><div className="abw-footer-grid">{footer.map(([title,links]) => <div key={title}><h3>{title}</h3><ul>{links.map(([name,path]) => <li key={name}><Link to={path}>{name}</Link></li>)}</ul></div>)}</div><div className="abw-social">{[["Facebook","f"],["Instagram","◎"],["Youtube","▶"],["Twitter","𝕏"],["Linkedin","in"],["Reddit","◉"],["Tiktok","♪"]].map(([name,symbol]) => <Link to="/" key={name} aria-label={name} title={name}>{symbol}</Link>)}</div><div className="abw-footer-bottom"><Link className="abw-logo" to="/">Alchemize Technologies</Link><p>Copyright © 2026 Alchemize Technologies.</p><div>{["Legal Center","Privacy Policy","Security","Website Accessibility","Manage Cookies"].map(name => <Link to="/" key={name}>{name}</Link>)}</div></div></div></footer>;
}
