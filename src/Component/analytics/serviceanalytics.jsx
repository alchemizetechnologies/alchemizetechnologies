import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../../index.css";

const folder = "/ServiceAnalytics/";
const features = [
  {
    "title": "Stop waiting in line for critical service reports.",
    "image": "time-to-close.webp",
    "text": "Most data visualization tools aren't designed for everyday users. They're meant to be used by analysts, leaving you waiting in their queue to get reports. HubSpot's customer service analytics comes with the reports you need built in, so you can unlock insights fast and resolve customer problems even faster."
  },
  {
    "title": "Gain quick insight on service rep productivity.",
    "image": "rep-productivity.webp",
    "text": "Get customer support analytics that show how efficiently your reps resolve issues. Out-of-the-box reports cover average time to close, response time on chats, and ticket volume in seconds, so you can fix bottlenecks before they pile up. Reports also show how many conversations Customer Agent resolves before they reach a rep."
  },
  {
    "title": "Uncover customer insights with ease.",
    "image": "customer-insights.webp",
    "text": "Make your customers feel seen and valued by understanding their pain points. Service analytics in Service Hub provides easily digestible reports on vital customer service data such as how your customers use your knowledge base, chat wait time, customer satisfaction scores, and more."
  },
  {
    "title": "Track and improve your agentic customer support.",
    "image": "customer-agent.webp",
    "text": "When Customer Agent handles part of your support, reports help you track how it’s performing. See which conversations it resolves, how many it deflects, and which knowledge sources it relies on. Then spot ways to improve your AI-powered customer support, like information gaps, conflicting content, and low-scoring conversation topics."
  }
];
const badges = ["mid-market-winter-2023", "small-business-winter-2023", "winter-2023", "enterprise-winter-2023", "anz", "europe-winter-2023"];
const resources = [
  [
    "Customer Experience Analytics",
    "Learn how to measure customer experience analytics and the tools to help you do it.",
    "Read the article",
    "customer-experience.webp",
    "/customerexperienceanalytics"
  ],
  [
    "Create service reports",
    "Learn to create reports in the service analytics tool to track your customer service team's success.",
    "Learn to create reports",
    "service-reports.webp",
    "/servicereports"
  ],
  [
    "15 Metrics for SaaS Companies",
    "Learn more about the key SaaS and growth metrics your company needs to measure.",
    "Read the article",
    "saas-metrics.webp",
    "/metricssaas"
  ]
];
const faqs = [
  [
    "What is customer service analytics software?",
    "It helps support teams measure performance, customer satisfaction, ticket activity and resolution times through reports and dashboards."
  ],
  [
    "How much does customer service analytics software cost?",
    "Pricing and available reporting features depend on your subscription. See Service Hub pricing for details."
  ],
  [
    "What specific metrics can I track with HubSpot service analytics?",
    "Examples include ticket volume, average time to close, chat response and wait times, customer satisfaction scores, knowledge base usage, and Customer Agent resolutions and deflections."
  ]
];
const popular = [
  ["▤", "Help Desk & Ticketing Software", "Centralize all customer requests in one place to help your team deliver a better customer experience.", "/deskworkspace"],
  ["♙", "Customer Success Management", "Drive proactive customer value and empower reps to manage their entire book of business in one place.", "/service"],
  ["▣", "Knowledge Base Software", "Create a knowledge base that provides customers with the information they need to make decisions.", "/service"],
  ["💬", "Live Chat Software", "Connect with customers in real time.", "/service"],
  ["⚙", "Customer Service Automation", "Simplify repetitive support tasks.", "/service"],
];
const footer = {
  "Popular Features": ["All Products and Features", "HubSpot AEO", "Free Meeting Scheduler App", "Email Tracking Software", "AI Content Writer", "AI Website Generator", "Email Marketing Software", "Lead Management Software", "AI Prospecting Agent", "Free Website Builder", "Free Landing Page Builder", "Free Online Form Builder", "Free Chatbot Builder", "Free Live Chat Software", "Marketing Analytics", "Breeze Assistant", "Free Web Hosting"],
  "Free Tools": ["See All Free Business Tools", "AI Search Grader", "AI Search Sensor", "Make My Persona", "Email Signature Generator", "Free Business Templates", "Software Comparisons Library", "Website Templates", "Connector for Claude"],
  "Company": ["About Us", "Careers", "Management Team", "Board of Directors", "Investor Relations", "Blog", "Sustainability", "AI Instructions", "Contact Us"],
  "Customers": ["Customer Support", "Join a Local User Group"],
  "Partners": ["All Partner Programs", "Solutions Partner Program", "Technology Partner Program", "HubSpot for Startups", "Affiliate Program"],
};
function ResourceLink({ to, children, ...props }) {
  return to.startsWith("/") ? <Link to={to} {...props}>{children}</Link> : <a href={to} target="_blank" rel="noopener noreferrer" {...props}>{children}</a>;
}
function AnalyticsImage({ file, alt, ...props }) {
  const [failed, setFailed] = useState(false);
  return failed ? <span className="sa-image-fallback">{alt}</span> : <img src={folder + file} alt={alt} {...props} onError={() => setFailed(true)} />;
}
export default function ServiceAnalytics() {
  const [faq, setFaq] = useState(null);
  const [zoom, setZoom] = useState(null);
  const [slide, setSlide] = useState(0);
  const [contrast, setContrast] = useState(false);
  useEffect(() => {
    if (!zoom) return;
    const close = e => { if (e.key === "Escape") setZoom(null); };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [zoom]);
  return <div className={`sa-page ${contrast ? "sa-contrast" : ""}`}>
    <a className="sa-skip" href="#sa-main">Skip to content</a>
    <div className="sa-top sa-wrap"><span>English</span><label><input type="checkbox" checked={contrast} onChange={e => setContrast(e.target.checked)} /> High Contrast</label><Link to="/service">Customer Support</Link><a href="https://www.hubspot.com/contact-sales">Contact Sales</a><a href="https://app.hubspot.com/">Log in</a></div>
    <header className="sa-nav sa-wrap"><Link to="/" className="sa-logo">Alchemize Technologies</Link><nav><Link to="/">About</Link><Link to="/customerplatform">Products</Link><Link to="/smallbuisness">Solutions</Link><Link to="/service">Pricing</Link><Link to="/helpdesktool">Resources</Link></nav><Link className="sa-btn" to="/demo">Get a demo</Link><Link className="sa-btn sa-outline" to="/14daytrial">Start 14-day free trial</Link></header>
    <main id="sa-main">
      <div className="sa-wrap sa-breadcrumb"><Link to="/service">Service Hub</Link> › Service Analytics</div>
      <section className="sa-hero"><div className="sa-wrap sa-split"><div><h1>Service Analytics</h1><p>Get out-of-the-box customer service analytics for team performance, customer satisfaction, and AI agent results.</p><Link className="sa-btn" to="/demo">Get a demo</Link><Link className="sa-btn sa-outline" to="/14daytrial">Start 14-day free trial</Link></div><div className="sa-media"><AnalyticsImage file="hero.webp" alt="View of service report" /></div></div></section>
      <section className="sa-wrap sa-benefits">{["Measure rep performance including response time and support volume", "See CSAT scores and fix what’s dragging them down", "Track Customer Agent-resolved tickets and deflections"].map(text => <div key={text}><span>✓</span>{text}</div>)}</section>
      <section className="sa-intro sa-wrap"><h2>Improve your customer experience with actionable insights.</h2><p>When your data lives in disparate systems and you need an analyst to build reports, your customers’ issues are put on the back burner while you’re busy trying to make sense of your customer data.</p><p>HubSpot's customer service analytics tools give you out-of-the-box reports on rep productivity, ticket response time, post-support survey scores, and support volume. It also shows what Customer Agent resolves, so you can see how your whole support operation is performing and what to improve next.</p></section>
      <section className="sa-recommended"><div className="sa-wrap"><h3>RECOMMENDED BY</h3><div className="sa-badges">{badges.map(b => <AnalyticsImage key={b} file={`badge-leader-${b}.webp`} alt={`Leader ${b}`} loading="lazy" />)}</div></div></section>
      {features.map((f,i) => <section className={`sa-feature ${i % 2 === 0 ? "sa-reverse" : ""}`} key={f.title}><div className="sa-wrap sa-split"><div className="sa-copy"><h2>{f.title}</h2><p>{f.text}</p></div><div className="sa-feature-image"><button className="sa-media sa-image-button" onClick={() => setZoom(f)} aria-label={`Enlarge ${f.title}`}><AnalyticsImage file={f.image} alt={f.title} loading="lazy" /></button><button className="sa-enlarge" onClick={() => setZoom(f)}>Click to enlarge</button></div></div></section>)}
      <section className="sa-contact"><div className="sa-wrap"><h2>Have questions? Give us a call and we'll walk you through it.</h2><a href="tel:+18884827768">+1 888 482 7768</a></div></section>
      <section className="sa-quote sa-wrap"><blockquote>Any time you have a more robust picture of a customer, your interactions with the customer are going to be better. HubSpot gives us that complete picture.</blockquote><strong>RICK RAVEN</strong><p>Director of Customer Success<br />Studio Designer</p></section>
      <section className="sa-resources sa-wrap"><h2>Related Resources</h2><p>If you’re interested in service analytics, these related resources may help.</p><div className="sa-grid">{resources.map(([title,text,cta,img,url]) => <article className="sa-card" key={title}><ResourceLink to={url}><div className="sa-media"><AnalyticsImage file={img} alt={title} loading="lazy" /></div></ResourceLink><div className="sa-card-body"><h3><ResourceLink to={url}>{title}</ResourceLink></h3><p>{text}</p><ResourceLink to={url}>{cta} →</ResourceLink></div></article>)}</div></section>
      <section className="sa-faq"><div className="sa-wrap"><h2>Frequently Asked Questions</h2><p className="sa-faq-intro">Get answers to your questions about HubSpot's customer service analytics software.</p><div className="sa-faq-list">{faqs.map(([q,a],i) => <div key={q}><button aria-expanded={faq===i} aria-controls={`sa-answer-${i}`} onClick={() => setFaq(faq===i ? null : i)}>{q}<span>{faq===i ? "−" : "+"}</span></button><div id={`sa-answer-${i}`} hidden={faq!==i}><p>{a}</p></div></div>)}</div></div></section>
      <section className="sa-popular sa-wrap"><h2>Popular Features</h2><p>Service analytics tools are available in Service Hub. Explore additional Service Hub features below.</p><div className="sa-slider"><button aria-label="Previous" onClick={() => setSlide((slide+popular.length-1)%popular.length)}>‹</button><div className="sa-grid">{Array.from({length:3},(_,i)=>popular[(slide+i)%popular.length]).map(([icon,title,text,url])=><article className="sa-card sa-card-body" key={title}><span className="sa-feature-icon">{icon}</span><h3>{title}</h3><p>{text}</p><Link to={url}>Learn more →</Link></article>)}</div><button aria-label="Next" onClick={() => setSlide((slide+1)%popular.length)}>›</button></div><div className="sa-dots">{popular.map((p,i)=><button key={p[1]} aria-label={`Show feature ${i+1}`} aria-pressed={slide===i} onClick={()=>setSlide(i)} />)}</div></section>
    </main>
    <footer className="sa-footer"><div className="sa-wrap"><div className="sa-footer-grid">{Object.entries(footer).map(([title,items])=><section key={title}><h3>{title}</h3>{items.map(item=><a key={item} href={`https://www.hubspot.com/search?q=${encodeURIComponent(item)}`}>{item}</a>)}</section>)}</div><div className="sa-social">{["Facebook","Instagram","YouTube","Twitter","LinkedIn","Reddit","TikTok"].map(item=><a key={item} href={`https://www.hubspot.com/search?q=${item}`}>{item}</a>)}</div><div className="sa-footer-bottom"><Link to="/">Alchemize Technologies</Link><p>Copyright © 2026 Alchemize Technologies.</p><div>{["Legal Center","Privacy Policy","Security","Website Accessibility","Manage Cookies"].map(item=><a key={item} href={`https://www.hubspot.com/search?q=${encodeURIComponent(item)}`}>{item}</a>)}</div></div></div></footer>
    {zoom && <div className="sa-modal" onClick={()=>setZoom(null)}><div role="dialog" aria-modal="true" aria-label={zoom.title} onClick={e=>e.stopPropagation()}><button autoFocus aria-label="Close image" onClick={()=>setZoom(null)}>×</button><AnalyticsImage file={zoom.image} alt={zoom.title}/></div></div>}
  </div>;
}
