import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const groups = [
  { title: "Make Sense of Customer Data", intro: "With a unified view of every customer and powerful reporting, you’ll have the insights you need to build better customer relationships at every step.", items: [
    ["Contact management", "Create contacts, keep records up to date, log sales activities, and view communication history, all in one place.", "/contactmanagement"],
    ["CRM import", "Easily import your CRM data from another tool.", "/crmimport"],
    ["Deals", "Store, track, manage, and report on the opportunities your team is working on.", "/deals"],
    ["Task & activities", "Keep track of the tasks and activities that help you build customer relationships.", "/task-activities"],
    ["Pipeline management", "Visualize your sales cycle, assign tasks, and predict future revenue.", "/deals"],
    ["Reporting dashboard", "Create a single source of truth for marketing, sales, and customer service data.", "/dashboard-reporting"]
  ]},
  { title: "Bring All Your Tools Together", intro: "Scattered tools lead to scattered insights. Connect your essential business tools in one unified platform, creating a flexible foundation that adapts as your business grows.", items: [
    ["Alchemize Technologies Marketplace", "Connect your free CRM to popular business apps through integrations.", "/app-marketplace"],
    ["Data sync", "Automatically sync data two ways between your CRM and supported third-party apps.", "/datasync"],
    ["User management", "Control permissions for CRM records, content, and tools.", "/usermanagement"],
    ["Ticketing", "Log, assign, prioritize, and track customer issues in one shared inbox.", "/deskworkspace"],
    ["Payment links", "Create and share payment links to get paid faster.", "/payment-links"],
    ["Alchemize Technologies mobile app", "Access CRM tasks, reminders, and notifications on the go.", "/mobileapp"]
  ]},
  { title: "Get More Done With AI", intro: "Automate routine tasks, surface customer insights, and accelerate growth with AI tools woven throughout your CRM.", items: [
    ["Breeze Assistant", "Research companies, prepare for sales calls, and summarize CRM records.", "/alchemize-assistant"],
    ["AI content writer", "Generate engaging content and scale content creation with AI.", "/aicontentwriter"],
    ["Chatbot builder", "Qualify leads, book meetings, and provide customer support.", "/chatbotbuilder"],
    ["Shared inbox", "Connect messaging tools in one shared inbox.", "/omnichannelcom"],
    ["Email tracking", "Get notified when prospects open emails to help time your follow-ups.", "/free-email-tracking"],
    ["Email templates", "Turn successful emails into reusable templates for your team.", "/emailtemplates"],
    ["Deal Progression (Beta)", "Turn buyer conversations into suggested next actions, follow-ups, and CRM updates.", "/deal-progression"]
  ]}
];
const plans = [
  ["Free", "No credit card required", ["Contact management", "Deal pipelines", "CRM import", "Breeze Assistant", "Reporting dashboard"]],
  ["Starter", "Starts at $15/month per seat*", ["Everything in Free", "Required fields", "Permission sets", "Multiple currencies", "No Alchemize Technologies branding"]],
  ["Professional", "Starts at $50/month per seat", ["Everything in Starter", "AI customer agent", "Duplicate management", "Standard contact scoring", "Calculated properties", "Custom reporting"]],
  ["Enterprise", "Starts at $75/month per seat", ["Everything in Professional", "Custom objects", "Organize teams", "Single sign-on", "Field-level permissions"]]
];
const resources = [
  ["What is a CRM?", "Learn more about modern CRM software and the benefits of moving beyond spreadsheets.", "/crm"],
  ["How to Set Up & Manage Your Alchemize Technologies CRM Database", "Learn about the main components of a CRM and how to manage your database.", "/crmdatabase"],
  ["What is CRM Integration? Everything You Need to Know", "Find out how third-party apps extend the power of your CRM.", "/crmintegration"]
];
const growth = [
  ["Lead generation", "Create marketing campaigns that generate high-quality leads.", "/lead-management"],
  ["Form builder", "Build custom lead-capture forms without coding.", "/marketing"],
  ["Landing page builder", "Design responsive landing pages that generate leads.", "/content"],
  ["Email tracking", "Follow up when prospects engage with your emails.", "/free-email-tracking"],
  ["Help desk", "Manage customer requests in one workspace.", "/deskworkspace"]
];
const faqs = [
  ["What is CRM software?", "Customer relationship management software centralizes customer records, interactions, and business activities."],
  ["What are popular free CRM software features?", "Contact management, deal tracking, task management, and reporting are common features."],
  ["How much does CRM software cost?", "Costs vary by provider, subscription tier, users, and required features."],
  ["What are the main functions of a CRM system?", "Managing customer records, tracking interactions, organizing pipelines, and reporting on customer activity."],
  ["Who uses CRM software?", "Sales, marketing, service, and customer success teams use CRM software to coordinate their work."],
  ["What should I look for when choosing a CRM system?", "Consider ease of use, integrations, permissions, reporting, scalability, and cost."],
  ["Does Alchemize Technologies’s free CRM include AI?", "The supplied product description lists Breeze Assistant and AI-powered tools. Availability can depend on plan and usage limits."],
  ["Does Alchemize Technologies’s free CRM work with Claude and ChatGPT?", "Check the CRM provider’s integration documentation for supported connectors and account requirements."]
];
function Blank({ className = "", label }) {
  return <div className={`fisc-blank ${className}`} aria-label={label}>{/* Add image here */}</div>;
}
export default function FullyIntegratedSmartCrm() {
  const [activeFaq, setActiveFaq] = useState(null);
  const [slide, setSlide] = useState(0);
  const [visible, setVisible] = useState(3);
  const [notice, setNotice] = useState("");
  useEffect(() => {
    window.scrollTo(0, 0);
    const resize = () => { setVisible(window.innerWidth <= 600 ? 1 : window.innerWidth <= 900 ? 2 : 3); setSlide(0); };
    resize(); window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);
  useEffect(() => { if (!notice) return; const close = e => { if (e.key === "Escape") setNotice(""); }; window.addEventListener("keydown", close); return () => window.removeEventListener("keydown", close); }, [notice]);
  const max = growth.length - visible;
  const unavailable = title => setNotice(`${title}: this destination has not been connected yet.`);
  const freeButton = <button type="button" className="fisc-btn" onClick={() => unavailable("Get free CRM")}>Get free CRM</button>;
  return (
    <main className="fisc-page">
      <nav className="fisc-wrap fisc-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><span>›</span><Link to="/service">Service Hub</Link><span>›</span><span>Free Alchemize Technologies CRM</span></nav>
      <section className="fisc-hero"><div className="fisc-wrap fisc-grid"><div><p className="fisc-eyebrow">Free Alchemize Technologies CRM</p><h1>Free CRM Software for Startups &amp; Small Businesses</h1><p>Your data deserves better than spreadsheets. Alchemize Technologies's free CRM unifies all your customer data on one platform, with AI that makes it easy to understand. And unlike a free trial, it's 100% free with no expiration date.</p>{freeButton}<small>No credit card required.</small></div><Blank className="fisc-hero-image" label="CRM contact record screenshot space" /></div></section>
      <section className="fisc-section fisc-center"><div className="fisc-wrap"><h3>Trusted by over 306,000 customers in more than 135 countries.</h3><div className="fisc-logos">{["FlexMR", "CancerIQ", "Business Chicks", "ClassPass", "TenantBase"].map(name => <Blank key={name} label={`${name} logo space`} />)}</div></div></section>
      <section className="fisc-section fisc-soft"><div className="fisc-wrap fisc-grid"><div><Blank className="fisc-video" label="CRM overview video space"/><button className="fisc-text-btn" type="button" onClick={() => unavailable("CRM overview video")}>▷ Play free CRM overview video</button></div><div><h2>The Free CRM With Unlimited Growth Potential</h2><p>Don’t let budget constraints limit your growth. Bring customer data and insights together to create remarkable customer experiences without the price tag.</p><p>When you’re ready for more, upgrade to premium CRM functionality that builds on what you already have. No starting over or data migration headaches.</p><div className="fisc-actions">{freeButton}<a className="fisc-btn fisc-outline" href="#fisc-plans">Learn about premium CRM</a></div></div></div></section>
      <section className="fisc-section fisc-quote"><div className="fisc-wrap fisc-grid"><Blank className="fisc-portrait" label="Mia Negru portrait space"/><div><span className="fisc-quote-mark">“</span><blockquote>It used to consume a lot of my time finding all the relevant data for decision making. Now I can generate reports, access insights quicker, and improve our forecasting capabilities, resulting in considerable time savings.</blockquote><strong>Mia Negru</strong><p>Co-Founder, 2030 Builders</p><Blank className="fisc-quote-logo" label="2030 Builders logo space"/></div></div></section>
      {groups.map((group, i) => <section className={`fisc-section ${i % 2 ? "fisc-soft" : ""}`} key={group.title}><div className="fisc-wrap"><div className="fisc-center fisc-heading"><h2>{group.title}</h2><p>{group.intro}</p></div><Blank className="fisc-product-image" label={`${group.title} screenshot space`}/><div className="fisc-feature-grid">{group.items.map(([title, text, path]) => path ? (
          <Link to={path} className="fisc-card fisc-clickable-card" key={title}>
            <span className="fisc-check" aria-hidden="true">✓</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </Link>
        ) : (
          <article className="fisc-card" key={title}>
            <span className="fisc-check" aria-hidden="true">✓</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}</div></div></section>)}
      <section className="fisc-section fisc-dark"><div className="fisc-wrap fisc-grid"><div className="fisc-app-logos">{["Asana", "Gmail", "Intercom", "Mailchimp", "Google Ads", "Shopify", "Slack", "Zapier"].map(name => <Blank key={name} label={`${name} logo space`}/>)}</div><div><h2>Integrate With Your Favorite Tools</h2><p>Keep using the tools you love while extending the power and flexibility of your free CRM. Connect your tools through the app marketplace.</p><Link className="fisc-btn" to="/app-marketplace">See all app integrations</Link></div></div></section>
      <section className="fisc-section"><div className="fisc-wrap fisc-grid"><div><h2>Get Set Up in Minutes, Without IT Support</h2><p>Your browser is all you need. Use streamlined onboarding, CRM templates, and setup guides to get up and running.</p><div className="fisc-actions">{freeButton}<button className="fisc-btn fisc-outline" type="button" onClick={() => unavailable("CRM setup guide")}>See the Alchemize Technologies setup guide</button></div></div><Blank className="fisc-product-image" label="CRM setup screenshot space"/></div></section>
      <section className="fisc-section fisc-soft fisc-center"><div className="fisc-wrap"><h2>Top-Rated CRM Software for Startups and Small Businesses</h2><div className="fisc-awards">{["TrustRadius Top Rated 2025", "G2 Small Business Grid Leader", "G2 Most Implementable", "G2 Best Relationship"].map(name => <Blank key={name} label={`${name} badge space`}/>)}</div></div></section>
      <section className="fisc-section" id="fisc-plans"><div className="fisc-wrap"><div className="fisc-heading fisc-center"><h2>Scale Without Starting From Scratch</h2><p>Free today, ready for tomorrow. Upgrade when you need advanced CRM capabilities.</p></div><div className="fisc-plans">{plans.map(([title, price, items]) => <article className="fisc-plan" key={title}><h3>{title}</h3><strong>{price}</strong><h4>Popular features</h4><ul>{items.map(item => <li key={item}>{item}</li>)}</ul></article>)}</div><div className="fisc-actions fisc-center">{freeButton}<button type="button" className="fisc-btn fisc-outline" onClick={() => unavailable("Demo premium CRM")}>Demo premium CRM</button></div><p className="fisc-note">*Reference pricing from the supplied Alchemize Technologies page; not verified current pricing or an Alchemize offer. Discounts and limits may apply.</p></div></section>
      <section className="fisc-section fisc-soft"><div className="fisc-wrap"><div className="fisc-heading fisc-center"><h2>See How CRM Can Propel Your Growth</h2><p>Explore helpful resources to learn why growing businesses consider CRM software essential.</p></div><div className="fisc-feature-grid">{resources.map(([title, text, path]) => <article className="fisc-card fisc-resource" key={title}><Blank className="fisc-resource-image" label={`${title} image space`}/><div><h3><Link to={path}>{title}</Link></h3><p>{text}</p><Link className="fisc-text-btn" to={path}>Read more →</Link></div></article>)}</div></div></section>
      <section className="fisc-section"><div className="fisc-wrap"><div className="fisc-center fisc-heading"><h2>Maximize Value With Free Growth Tools Included</h2><p>Explore essential marketing, sales, and service tools connected to customer data.</p></div><div className="fisc-carousel"><button type="button" aria-label="Previous" onClick={() => setSlide(s => s === 0 ? max : s - 1)}>‹</button><div className="fisc-window"><div className="fisc-track" style={{transform: `translateX(-${slide * 100 / visible}%)`}}>{growth.map(([title, text, path]) => <div className="fisc-slide" style={{flexBasis: `${100 / visible}%`}} key={title}><Link className="fisc-card fisc-growth" to={path}><h3>{title}</h3><p>{text}</p><strong>Learn more →</strong></Link></div>)}</div></div><button type="button" aria-label="Next" onClick={() => setSlide(s => s === max ? 0 : s + 1)}>›</button></div></div></section>
      <section className="fisc-section fisc-soft"><div className="fisc-wrap"><h2 className="fisc-center">Frequently Asked Questions</h2><div className="fisc-faq">{faqs.map(([q,a], i) => <div key={q}><button type="button" aria-expanded={activeFaq === i} aria-controls={`fisc-answer-${i}`} onClick={() => setActiveFaq(activeFaq === i ? null : i)}>{q}<span>{activeFaq === i ? "−" : "+"}</span></button><div id={`fisc-answer-${i}`} hidden={activeFaq !== i}><p>{a}</p></div></div>)}</div></div></section>
      <section className="fisc-section fisc-hero fisc-center"><div className="fisc-wrap"><h2>Get your free CRM today</h2><p>Start unifying your customer data with an easy-to-use, AI-powered CRM.</p>{freeButton}</div></section>
      {notice && <div className="fisc-overlay" onClick={() => setNotice("")}><section className="fisc-modal" role="dialog" aria-modal="true" aria-label="Information" onClick={e => e.stopPropagation()}><button type="button" autoFocus onClick={() => setNotice("")} aria-label="Close">×</button><p>{notice}</p></section></div>}
    </main>
  );
}
