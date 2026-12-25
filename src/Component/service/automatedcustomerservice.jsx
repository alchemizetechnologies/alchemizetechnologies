import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../../index.css";

const folder = "/AutomatedCustomerService/";
const features = [
  {
    "title": "Automation that runs on your customer data.",
    "image": "contact-information.webp",
    "text": "As teams grow, they adopt disparate systems, and end up with messy data. HubSpot’s service automation engine is built on one unified CRM platform, connecting data across the business and integrating with favorite apps like Jira and Slack. Everyone works from one source of truth, so teams collaborate without chasing context."
  },
  {
    "title": "Automate support so no ticket gets missed.",
    "image": "ticket-workflow.webp",
    "text": "When service processes are manual, you risk missing customer issues that should be communicated across multiple teams. Automating customer service ensures the highest priority tickets get resolved. Then, set up triggers to create a deal or enroll customers into nurture sequences, all based on support tickets."
  },
  {
    "title": "Follow up on customer feedback automatically.",
    "image": "nps-workflow.webp",
    "text": "When customer feedback lives in a siloed system, your front-line agents miss the opportunity to learn and act. With all your customer feedback in Service Hub, insights can actually lead to action. Follow up with customers automatically based on their NPS response, surface key product insights, and build social proof."
  },
  {
    "title": "Satisfy customers with seamless handoffs.",
    "image": "conversation-workflow.webp",
    "text": "Slow, manual handoffs break deals and compromise campaigns. Don’t let chats get lost with the wrong team. Align marketing, sales, and service with automation that keeps your teams talking — and your customers delighted. With automated routing and workflows for conversations, you can trigger notifications, set reminders, and generate tasks for the right teams."
  }
];
const badges = ["mid-market-winter-2023", "small-business-winter-2023", "winter-2023", "enterprise-winter-2023", "anz", "europe-winter-2023"];
const resources = [
  [
    "Free Help Desk Software",
    "Organize and prioritize customer service requests in one shared inbox.",
    "Learn more about help desk",
    "help-desk.webp",
    "/deskworkspace"
  ],
  [
    "Workflow Automation Explained",
    "Read about workflow automation to improve your customer service.",
    "Learn more about automation workflows",
    "workflow-automation.webp",
    "/workflowautomation"
  ],
  [
    "Free HubSpot CRM",
    "Manage and organize contacts in one powerful, centralized CRM. HubSpot CRM is easy to use and completely free.",
    "Free HubSpot CRM",
    "free-crm.webp",
    "/smartcrm"
  ]
];
const faqs = [
  [
    "What is automated customer service?",
    "Automated customer service uses rules, workflows and AI to handle routine support work, route requests and assist agents."
  ],
  [
    "What customer service tasks can I automate with HubSpot?",
    "Examples include ticket assignments, notifications, follow-up tasks, feedback surveys and routing conversations to the appropriate team."
  ],
  [
    "How much does customer service automation software cost?",
    "Pricing depends on your subscription and the automation features you need."
  ],
  [
    "Can I implement Service Hub without dedicated programmers?",
    "Many built-in workflows can be configured without code. Custom integrations may require development expertise."
  ],
  [
    "Can AI answer customer questions automatically?",
    "AI-powered customer agents can answer supported questions using configured knowledge sources and hand off requests when necessary."
  ]
];
const popular = [
  ["▤", "Help Desk & Ticketing Software", "Centralize all customer requests in one place to help your team deliver a better customer experience.", "/deskworkspace"],
  ["♙", "Customer Success Management", "Drive proactive customer value and empower reps to manage their entire book of business in one place.", "/service"],
  ["▣", "Knowledge Base Software", "Create a knowledge base that provides customers with the information they need to make decisions.", "/service"],
  ["💬", "Live Chat Software", "Connect with customers in real time.", "/service"],
  ["▥", "Service Analytics", "Measure support performance and customer satisfaction.", "/serviceanalytics"],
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
function AutomationImage({ file, alt, ...props }) {
  const [failed, setFailed] = useState(false);
  return failed ? <span className="acs-image-fallback">{alt}</span> : <img src={folder + file} alt={alt} {...props} onError={() => setFailed(true)} />;
}
export default function AutomatedCustomerService() {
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
  return <div className={`acs-page ${contrast ? "acs-contrast" : ""}`}>
    <a className="acs-skip" href="#acs-main">Skip to content</a>
    <div className="acs-top acs-wrap"><span>English</span><label><input type="checkbox" checked={contrast} onChange={e => setContrast(e.target.checked)} /> High Contrast</label><Link to="/service">Customer Support</Link><a href="https://www.hubspot.com/contact-sales">Contact Sales</a><a href="https://app.hubspot.com/">Log in</a></div>
    <header className="acs-nav acs-wrap"><Link to="/" className="acs-logo">Alchemize Technologies</Link><nav><Link to="/">About</Link><Link to="/customerplatform">Products</Link><Link to="/smallbuisness">Solutions</Link><Link to="/service">Pricing</Link><Link to="/helpdesktool">Resources</Link></nav><Link className="acs-btn" to="/demo">Get a demo</Link><Link className="acs-btn acs-outline" to="/14daytrial">Start 14-day free trial</Link></header>
    <main id="acs-main">
      <div className="acs-wrap acs-breadcrumb"><Link to="/service">Service Hub</Link> › Automated Customer Service</div>
      <section className="acs-hero"><div className="acs-wrap acs-split"><div><h1>Automated Customer Service</h1><p>Cut manual ticket work. Automation routes tickets, follows up, and keeps every team in the loop so you close more tickets.</p><Link className="acs-btn" to="/demo">Get a demo</Link><Link className="acs-btn acs-outline" to="/14daytrial">Start 14-day free trial</Link></div><div className="acs-media"><AutomationImage file="hero.webp" alt="Automated ticket routing HubSpot help desk" /></div></div></section>
      <section className="acs-wrap acs-benefits">{["Route tickets to specialists faster with AI-powered automation", "Send feedback surveys to customers and follow up automatically", "Resolve more tickets with CRM and service data in one place"].map(text => <div key={text}><span>✓</span>{text}</div>)}</section>
      <section className="acs-intro acs-wrap acs-split"><div className="acs-feature-image"><button className="acs-media acs-image-button" onClick={() => setZoom({title:"Customer service relationships",image:"customer-service-relationships.webp"})}><AutomationImage file="customer-service-relationships.webp" alt="Customer service relationships" /></button><button className="acs-enlarge" onClick={() => setZoom({title:"Customer service relationships",image:"customer-service-relationships.webp"})}>Click to enlarge</button></div><div><h2>Service automation that treats customers like people.</h2><p>Delivering fast, personalized customer service gets harder as you grow, especially as customer conversations happen across siloed channels. Automation is a good solution, but without the human touch, it can leave your customers clamoring to “talk to an agent.”</p><p>Customer service automation handles the routine work and keeps every conversation tied to unified customer data, so agents can craft scalable, personalized experiences and every internal team stays in the loop.</p></div></section>
      <section className="acs-recommended"><div className="acs-wrap"><h3>RECOMMENDED BY</h3><div className="acs-badges">{badges.map(b => <AutomationImage key={b} file={`badge-leader-${b}.webp`} alt={`Leader ${b}`} loading="lazy" />)}</div></div></section>
      {features.map((f,i) => <section className={`acs-feature ${i % 2 === 0 ? "acs-reverse" : ""}`} key={f.title}><div className="acs-wrap acs-split"><div className="acs-copy"><h2>{f.title}</h2><p>{f.text}</p></div><div className="acs-feature-image"><button className="acs-media acs-image-button" onClick={() => setZoom(f)} aria-label={`Enlarge ${f.title}`}><AutomationImage file={f.image} alt={f.title} loading="lazy" /></button><button className="acs-enlarge" onClick={() => setZoom(f)}>Click to enlarge</button></div></div></section>)}
      <section className="acs-contact"><div className="acs-wrap"><h2>Have questions? Give us a call and we'll walk you through it.</h2><a href="tel:+18884827768">+1 888 482 7768</a></div></section>
      <section className="acs-resources acs-wrap"><h2>Related Resources</h2><p>If you’re interested in automated customer service, these related resources may help.</p><div className="acs-grid">{resources.map(([title,text,cta,img,url]) => <article className="acs-card" key={title}><ResourceLink to={url}><div className="acs-media"><AutomationImage file={img} alt={title} loading="lazy" /></div></ResourceLink><div className="acs-card-body"><h3><ResourceLink to={url}>{title}</ResourceLink></h3><p>{text}</p><ResourceLink to={url}>{cta} →</ResourceLink></div></article>)}</div></section>
      <section className="acs-faq"><div className="acs-wrap"><h2>Frequently Asked Questions</h2><p className="acs-faq-intro">Get answers to your questions about HubSpot’s automated customer service software.</p><div className="acs-faq-list">{faqs.map(([q,a],i) => <div key={q}><button aria-expanded={faq===i} aria-controls={`acs-answer-${i}`} onClick={() => setFaq(faq===i ? null : i)}>{q}<span>{faq===i ? "−" : "+"}</span></button><div id={`acs-answer-${i}`} hidden={faq!==i}><p>{a}</p></div></div>)}</div></div></section>
      <section className="acs-popular acs-wrap"><h2>Popular Features</h2><p>Automated customer service software is available in Service Hub. Explore additional Service Hub features below.</p><div className="acs-slider"><button aria-label="Previous" onClick={() => setSlide((slide+popular.length-1)%popular.length)}>‹</button><div className="acs-grid">{Array.from({length:3},(_,i)=>popular[(slide+i)%popular.length]).map(([icon,title,text,url])=><article className="acs-card acs-card-body" key={title}><span className="acs-feature-icon">{icon}</span><h3>{title}</h3><p>{text}</p><Link to={url}>Learn more →</Link></article>)}</div><button aria-label="Next" onClick={() => setSlide((slide+1)%popular.length)}>›</button></div><div className="acs-dots">{popular.map((p,i)=><button key={p[1]} aria-label={`Show feature ${i+1}`} aria-pressed={slide===i} onClick={()=>setSlide(i)} />)}</div></section>
    </main>
    <footer className="acs-footer"><div className="acs-wrap"><div className="acs-footer-grid">{Object.entries(footer).map(([title,items])=><section key={title}><h3>{title}</h3>{items.map(item=><a key={item} href={`https://www.hubspot.com/search?q=${encodeURIComponent(item)}`}>{item}</a>)}</section>)}</div><div className="acs-social">{["Facebook","Instagram","YouTube","Twitter","LinkedIn","Reddit","TikTok"].map(item=><a key={item} href={`https://www.hubspot.com/search?q=${item}`}>{item}</a>)}</div><div className="acs-footer-bottom"><Link to="/">Alchemize Technologies</Link><p>Copyright © 2026 Alchemize Technologies.</p><div>{["Legal Center","Privacy Policy","Security","Website Accessibility","Manage Cookies"].map(item=><a key={item} href={`https://www.hubspot.com/search?q=${encodeURIComponent(item)}`}>{item}</a>)}</div></div></div></footer>
    {zoom && <div className="acs-modal" onClick={()=>setZoom(null)}><div role="dialog" aria-modal="true" aria-label={zoom.title} onClick={e=>e.stopPropagation()}><button autoFocus aria-label="Close image" onClick={()=>setZoom(null)}>×</button><AutomationImage file={zoom.image} alt={zoom.title}/></div></div>}
  </div>;
}
