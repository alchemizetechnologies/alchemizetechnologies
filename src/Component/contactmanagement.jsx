import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const benefits = [
  "Automatically populate and update contact records",
  "Complete sales tasks within contact records while reducing manual entry",
  "Enrich records with company details for more personalized experiences"
];
const features = [
  ["Update contact records automatically.", "Add new contacts using a prospect’s corporate email address, or pull them straight from your inbox or form submissions. Contact management tools can enrich contact records with company details from a connected business database."],
  ["Complete tasks within your contact database.", "Increase the productivity of your sales team by centralizing contact details, communication history, and activities in one spot. Send emails, make and record calls, take notes, assign follow-ups, schedule meetings, and add new deals directly within a contact or company record."],
  ["Give your teams the context they need.", "Give your team access to insights such as a contact’s past website activity and conversation history. With more context, your team can curate personalized experiences and build better customer relationships."],
  ["Integrate with the tools you know and love.", "Connect supported Gmail or Outlook accounts to log emails within your contact database. Attach Google Drive and Dropbox files to contact records for easy access during calls."]
];
const resources = [
  ["How to Create Contacts", "Learn how to create new contacts and enrich their records.", "Learn how to create contacts in HubSpot"],
  ["Explore the Contacts Database", "Learn how to use your contacts database to manage relationships and grow your business.", "Start the lesson"],
  ["Guide to Contact Management", "Learn more about managing your contact database with this in-depth guide.", "Read the blog post"]
];
const popular = [
  ["Free Shared Inbox for Customer Conversations", "Connect messaging tools in one shared inbox to streamline conversations.", "/omnichannelcom"],
  ["Dashboard & Reporting Software", "Empower your team with expert-level analytics and reporting tools.", "/dashboard-reporting"],
  ["Free Live Chat Software", "Connect with website visitors in real time to convert leads and provide support.", null],
  ["Customer Success Workspace", "Monitor customer health and prioritize outreach.", "/customersuccessworkspace"],
  ["Feedback Management", "Collect insights to improve customer experiences.", "/feedbackmanagement"],
  ["Fully Integrated Smart CRM", "Unify customer records and business insights.", "/fullyintegratedsmartcrm"]
];
const faqs = [
  ["What is contact management software?", "Contact management software organizes customer and prospect records, communication history, and activities in a central database."],
  ["What makes HubSpot contact management popular?", "The reference product connects contact records, sales activities, and customer history in a shared CRM."],
  ["How much time does it take to implement contact management?", "Implementation depends on the amount of existing data, integrations, and team requirements."],
  ["How much do HubSpot’s contact management tools cost?", "The reference includes free contact management and paid CRM plans. Limits and pricing vary by plan."],
  ["Where can I download HubSpot’s free contact management app?", "HubSpot provides browser-based CRM access and mobile apps for supported devices."],
  ["Does HubSpot contact management work with existing tools and data sources?", "Supported integrations connect email, file storage, and other business applications."],
  ["Can HubSpot handle contact management for growing businesses?", "The reference describes free and paid contact limits and upgrade options for growing teams."],
  ["How does HubSpot contact management improve data quality?", "Centralized records and supported automatic enrichment reduce duplicate manual entry and help keep information up to date."]
];
const assistants = [
  ["ChatGPT", "https://chatgpt.com/"], ["Perplexity", "https://www.perplexity.ai/"], ["Claude", "https://claude.ai/"], ["Gemini", "https://gemini.google.com/"], ["Grok", "https://grok.com/"]
];
function Blank({className = ""}) { return <div className={`ctm-blank ${className}`} aria-hidden="true">{/* Add image here */}</div>; }
export default function ContactManagement() {
  const [faq, setFaq] = useState(null);
  const [slide, setSlide] = useState(0);
  const [visible, setVisible] = useState(3);
  const [modal, setModal] = useState(null);
  const [contrast, setContrast] = useState(false);
  useEffect(() => {
    window.scrollTo(0, 0);
    const resize = () => {setVisible(window.innerWidth < 600 ? 1 : window.innerWidth < 900 ? 2 : 3); setSlide(0);};
    resize(); window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);
  useEffect(() => { if (!modal) return; const close = e => { if(e.key === "Escape") setModal(null); }; window.addEventListener("keydown", close); return () => window.removeEventListener("keydown", close); }, [modal]);
  const unavailable = title => setModal({title, text: "This destination has not been connected yet."});
  const preview = title => setModal({title, preview: true});
  const free = <button className="ctm-btn" type="button" onClick={() => unavailable("Get free CRM")}>Get free CRM</button>;
  return <div className={`ctm-page ${contrast ? "ctm-contrast" : ""}`}>
    <a className="ctm-skip" href="#ctm-main">Skip to content</a>
    <header className="ctm-header"><div className="ctm-wrap ctm-top"><span>English</span><button type="button" aria-pressed={contrast} onClick={() => setContrast(v => !v)}>High Contrast</button><button type="button" onClick={() => unavailable("Customer Support")}>Customer Support</button><button type="button" onClick={() => unavailable("Contact Sales")}>Contact Sales</button><button type="button" onClick={() => unavailable("Log in")}>Log in</button></div><nav className="ctm-wrap ctm-nav"><Link className="ctm-logo" to="/">Alchemize</Link><Link to="/service">Service Hub</Link><Link to="/fullyintegratedsmartcrm">Smart CRM</Link><a href="#ctm-resources">Resources</a>{free}</nav></header>
    <main id="ctm-main">
      <nav className="ctm-wrap ctm-breadcrumb" aria-label="Breadcrumb"><Link to="/fullyintegratedsmartcrm">HubSpot CRM</Link><span>›</span><span>Contact Management Software</span></nav>
      <section className="ctm-hero"><div className="ctm-wrap ctm-grid"><div><p className="ctm-eyebrow">Contact Management Software</p><h1>Contact Management Software Free</h1><p>Create contact records, log sales activities, and view previous interactions using contact management tools to build relationships.</p>{free}</div><Blank className="ctm-hero-image"/></div></section>
      <section className="ctm-wrap ctm-benefits">{benefits.map(text => <div key={text}><span aria-hidden="true">✓</span><p>{text}</p></div>)}</section>
      <section className="ctm-section ctm-soft"><div className="ctm-wrap ctm-grid"><div><Blank className="ctm-image"/><button className="ctm-text-btn" onClick={() => preview("Contact record")} type="button">Click to enlarge ↗</button></div><div><h2>Build relationships at scale with a contact management system.</h2><p>Customers and prospects are the lifeblood of your business. But organizing all of their information can be challenging.</p><p>With HubSpot Smart CRM’s contact management tools, you can create, organize, and grow relationships with customers and leads. The supplied reference describes up to 1,000 free contact and company records (or up to 15 million with a paid subscription), activity logging, and automatic record updates.</p></div></div></section>
      <section className="ctm-wrap ctm-ai"><h3>Let AI summarize this page in seconds. Choose your favorite AI assistant below:</h3><div>{assistants.map(([name,url]) => <a key={name} href={url} target="_blank" rel="noopener noreferrer">{name}</a>)}</div><small>Opens the assistant; paste the page content to request a summary.</small></section>
      {features.map(([title, text], i) => <section className={`ctm-section ${i%2 ? "ctm-soft" : ""}`} key={title}><div className={`ctm-wrap ctm-grid ${i%2 ? "ctm-reverse" : ""}`}><div><h2>{title}</h2><p>{text}</p></div><div><Blank className="ctm-image"/><button type="button" className="ctm-text-btn" onClick={() => preview(title)}>Click to enlarge ↗</button></div></div></section>)}
      <section className="ctm-section ctm-dark ctm-center"><div className="ctm-wrap"><h2>Have questions? Give us a call and we'll walk you through it.</h2><p>Reference contact: <a href="tel:+18884827768">+1 888 482 7768</a></p></div></section>
      <section className="ctm-section" id="ctm-resources"><div className="ctm-wrap"><div className="ctm-heading"><h2>Related Resources</h2><p>If you’re interested in contact management software, these related resources may help.</p></div><div className="ctm-three">{resources.map(([title,desc,action]) => <article className="ctm-card" key={title}><Blank className="ctm-resource-image"/><div className="ctm-card-body"><h3><button className="ctm-title-btn" type="button" onClick={() => unavailable(title)}>{title}</button></h3><p>{desc}</p><button className="ctm-text-btn" type="button" onClick={() => unavailable(title)}>{action} →</button></div></article>)}</div></div></section>
      <section className="ctm-section ctm-soft"><div className="ctm-wrap"><div className="ctm-heading"><h2>Frequently Asked Questions</h2><p>Get answers to common questions about contact management software.</p></div><div className="ctm-faq">{faqs.map(([q,a],i) => <div key={q}><button type="button" aria-expanded={faq===i} aria-controls={`ctm-faq-${i}`} onClick={() => setFaq(v => v===i ? null : i)}>{q}<span>{faq===i ? "−" : "+"}</span></button><div id={`ctm-faq-${i}`} hidden={faq!==i}><p>{a}</p></div></div>)}</div></div></section>
      <section className="ctm-section"><div className="ctm-wrap"><div className="ctm-heading"><h2>Popular Features</h2><p>Contact management software is available in multiple products. Explore additional features below.</p></div><div className="ctm-controls"><button type="button" onClick={() => setSlide(v => v===0 ? popular.length-visible : v-1)}>← Previous</button><button type="button" onClick={() => setSlide(v => v>=popular.length-visible ? 0 : v+1)}>Next →</button></div><div className="ctm-window"><div className="ctm-track" style={{transform:`translateX(-${slide*100/visible}%)`}}>{popular.map(([title,desc,path]) => <div className="ctm-slide" style={{flexBasis:`${100/visible}%`}} key={title}>{path ? <Link className="ctm-card ctm-popular" to={path}><h3>{title}</h3><p>{desc}</p><strong>Learn more →</strong></Link> : <button type="button" className="ctm-card ctm-popular" onClick={() => unavailable(title)}><h3>{title}</h3><p>{desc}</p><strong>Learn more →</strong></button>}</div>)}</div></div></div></section>
    </main>
    <footer className="ctm-footer"><div className="ctm-wrap ctm-footer-grid">{[["Popular Features",[["Smart CRM","/fullyintegratedsmartcrm"],["Service Hub","/service"],["Marketing Hub","/marketing"],["Sales Hub","/sales"],["Dashboard & Reporting","/dashboard-reporting"]]],["Free Tools",[["Free CRM","/fullyintegratedsmartcrm"],["Free Meeting Scheduler","/free-meeting-scheduler"]]],["Company",[["About Us",null],["Careers",null],["Blog",null],["Contact Us",null]]],["Customers",[["Customer Support",null],["Join a Local User Group",null]]],["Partners",[["All Partner Programs",null],["Solutions Partner Program",null],["Affiliate Program",null]]]].map(([title,items]) => <div key={title}><h3>{title}</h3>{items.map(([name,path]) => path ? <Link key={name} to={path}>{name}</Link> : <button key={name} type="button" onClick={() => unavailable(name)}>{name}</button>)}</div>)}</div><div className="ctm-wrap ctm-center ctm-footer-bottom"><Link className="ctm-logo" to="/">Alchemize</Link><p>Copyright © {new Date().getFullYear()} Alchemize Technologies.</p><div>{["Legal Center","Privacy Policy","Security","Website Accessibility","Manage Cookies"].map(name => <button type="button" key={name} onClick={() => unavailable(name)}>{name}</button>)}</div></div></footer>
    {modal && <div className="ctm-overlay" onClick={() => setModal(null)}><section className="ctm-modal" role="dialog" aria-modal="true" aria-label={modal.title} onClick={e => e.stopPropagation()}><button type="button" autoFocus aria-label="Close" className="ctm-close" onClick={() => setModal(null)}>×</button><h2>{modal.title}</h2>{modal.preview ? <><Blank className="ctm-image"/><p>Image placeholder</p></> : <p>{modal.text}</p>}</section></div>}
  </div>;
}
