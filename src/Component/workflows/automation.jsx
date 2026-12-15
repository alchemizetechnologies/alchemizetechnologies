import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

const benefits = [
  "Customize automation to fit your unique business needs",
  "Connect your data and systems without complex middleware",
  "Automate any process with code that runs natively in Alchemize Technologies",
];

const features = [
  {
    title: "Customize automation for your business",
    description: "Your business isn't cookie-cutter, so your automation shouldn't be either. As you scale, you need solutions that fit your unique processes and data requirements. Programmable automation lets you build custom solutions that work exactly how your business operates, eliminating the manual workarounds that waste your team's time.",
    label: "Custom Automation", type: "workflow",
  },
  {
    title: "Connect data and systems directly",
    description: "Customer data scattered across multiple platforms creates blind spots that hurt your results. Instead of cobbling together expensive third-party tools and complex integrations, programmable automation connects your systems directly within Alchemize Technologies. Keep your data unified and your processes streamlined without exposing sensitive information to external servers.",
    label: "Webhook", type: "webhook",
  },
  {
    title: "Automate any process natively",
    description: "Manual processes that once worked become major bottlenecks as you grow. With programmable automation, you can automate any business process using custom code that executes natively within Alchemize Technologies' platform. From complex calculations to multi-system workflows, turn time-consuming manual tasks into automated processes that scale with your business.",
    label: "Custom Code Snippet", type: "code",
  },
];

const resources = [
  { title: "Programmable Automation Use Cases", description: "Check out common use cases for programmable automation here.", action: "Read the use cases", to: "/programmableautomation", icon: "⇄" },
  { title: "Data Hub Training", description: "Watch how Data Hub combines and enhances your data to make it more actionable.", action: "Start the Data Hub lesson", to: "/datatraining", icon: "▷", video: true },
  { title: "How to Set Up Programmable Automation", description: "Learn how you can configure programmable automation in Alchemize Technologies.", action: "Read the documentation", to: "/setupprogrammableautomation", icon: "{ }" },
];

const faqs = [
  ["Where can I use programmable automation?", "Programmable automation is designed for custom actions in Data Hub workflows, such as data updates, lead routing, and integrations."],
  ["Where can I find the technical documentation for programmable automation?", "See the setup overview on this page for an example of how custom workflow actions can be configured."],
  ["Do I need to be a developer to use programmable automation?", "Custom code requires programming knowledge. Your operations team can work with a developer to build and maintain more complex actions."],
  ["What programming languages does programmable automation support?", "The example on this page uses JavaScript. Confirm supported runtimes with your platform administrator before deployment."],
  ["How can I get help with programmable automation?", "Contact your development or support team for assistance with workflow design, integrations, and custom code."],
  ["What can I build with programmable automation?", "Examples include data enrichment, lead routing, revenue calculations, system integrations, and automated renewal communications."],
];

const popular = [
  ["Data Quality Software", "Keep data clean with data quality software that does the heavy lifting for you.", "/dataqualityoverview", "✓"],
  ["Datasets", "Curate data into collections to save your ops team time and enable easy reporting.", "/datastudio", "▤"],
  ["Programmable Automation", "Create custom programmable automation using JavaScript for every business process.", "/automation", "⚙"],
  ["Data Sync Software", "Connect and synchronize data across your systems.", "/datasync", "⇄"],
];

const footerGroups = [
  ["Popular Features", [["All Products and Features", "/"], ["Alchemize Technologies AEO", "/aeo"], ["Free Meeting Scheduler App", "/free-meeting-scheduler"], ["Email Tracking Software", "/free-email-tracking"], ["AI Content Writer", "/aicontentwriter"], ["AI Website Generator", "/content"], ["Email Marketing Software", "/marketing"], ["Lead Management Software", "/lead-management"], ["AI Prospecting Agent", "/prospecting-agent"], ["Free Website Builder", "/content"], ["Free Landing Page Builder", "/landingpages"], ["Free Online Form Builder", "/marketing"], ["Free Chatbot Builder", "/chatbotbuilder"], ["Free Live Chat Software", "/livechat"], ["Marketing Analytics", "/marketing-analytics"], ["Breeze Assistant", "/alchemize-assistant"], ["Free Web Hosting", "/content"]]],
  ["Free Tools", [["See All Free Business Tools", "/"], ["AI Search Grader"], ["AI Search Sensor"], ["Make My Persona"], ["Email Signature Generator"], ["Free Business Templates"], ["Software Comparisons Library"], ["Website Templates", "/content"], ["Connector for Claude"]]],
  ["Company", [["About Us"], ["Careers"], ["Management Team"], ["Board of Directors"], ["Investor Relations"], ["Blog"], ["Sustainability"], ["AI Instructions"], ["Contact Us"]]],
  ["Customers", [["Customer Support"], ["Join a Local User Group"]]],
  ["Partners", [["All Partner Programs"], ["Solutions Partner Program"], ["Technology Partner Program"], ["Alchemize Technologies for Startups"], ["Affiliate Program"]]],
];

const codeExample = `exports.main = async (event, callback) => {\n  const email = event.inputFields.email;\n  const cleanEmail = email.trim().toLowerCase();\n  callback({\n    outputFields: { email: cleanEmail }\n  });\n};`;

function Preview({ type }) {
  return (
    <div className={`auto-preview auto-preview-${type}`}>
      <div className="auto-window-bar"><i /><i /><i /><span>Custom Code Setup</span></div>
      {type === "code" ? <div className="auto-window-body"><strong>JavaScript</strong><pre>{codeExample}</pre></div> :
        type === "webhook" ? <div className="auto-window-body"><strong>Send a webhook</strong><span className="auto-field-label">Method</span><div className="auto-field">POST ▾</div><span className="auto-field-label">Endpoint URL</span><div className="auto-field">https://api.example.com/events</div><div className="auto-field">Request body · JSON</div><span className="auto-fake-button">Save action</span></div> :
        <div className="auto-flow"><div className="auto-node"><small>Enrollment trigger</small>Contact property updated</div><span>↓</span><div className="auto-node auto-node-active"><small>Custom code action</small>⚙ Format customer data</div><span>↓</span><div className="auto-node"><small>Next action</small>Update contact properties</div></div>}
    </div>
  );
}

function Automation() {
  const [preview, setPreview] = useState(null);
  const [slide, setSlide] = useState(0);
  const [contrast, setContrast] = useState(false);
  const dialogRef = useRef(null);
  useEffect(() => { window.scrollTo(0, 0); }, []);
  useEffect(() => {
    const dialog = dialogRef.current;
    if (preview && dialog && !dialog.open) dialog.showModal();
  }, [preview]);
  const visiblePopular = Array.from({ length: 3 }, (_, i) => popular[(slide + i) % popular.length]);
  const closePreview = () => dialogRef.current?.close();
  const footerLinks = (items) => items.map(([label, to]) => <li key={label}>{to ? <Link to={to}>{label}</Link> : <span>{label}</span>}</li>);

  return (
    <div className={`automation-page${contrast ? " auto-high-contrast" : ""}`}>
      <header className="auto-header">
        <div className="auto-top auto-container"><a href="#automation-main">Skip to content</a><span>English</span><label><input type="checkbox" checked={contrast} onChange={(e) => setContrast(e.target.checked)} /> High Contrast</label><a href="#automation-contact">Customer Support</a><a href="#automation-contact">Contact Sales</a><span>Log in</span></div>
        <nav className="auto-nav auto-container" aria-label="Main navigation">
          <Link className="auto-logo" to="/">Alchemize Technologies</Link>
          <div className="auto-nav-links"><Link to="/customerplatform">About</Link><Link to="/data">Products</Link><Link to="/smallbuisness">Solutions</Link><Link to="/data">Pricing</Link><a href="#automation-resources">Resources</a></div>
          <a className="auto-btn auto-outline" href="#automation-contact">Get a demo</a>
          <Link className="auto-btn" to="/data">Start 14-day free trial</Link>
        </nav>
      </header>
      <main id="automation-main">
        <div className="auto-container auto-breadcrumb"><Link to="/data">Data Hub</Link><span>›</span><span>Programmable Automation</span></div>
        <section className="auto-hero">
          <div className="auto-container auto-two-col">
            <div><span className="auto-eyebrow">Custom Code Setup</span><h1>Programmable Automation</h1><p>Automate any business process with custom code that connects your data and systems, keeping your team efficient and delivering better customer experiences.</p><div className="auto-actions"><a className="auto-btn" href="#automation-contact">Get a demo</a><Link className="auto-btn auto-outline" to="/data">Start 14-day free trial</Link></div></div>
            <Preview type="code" />
          </div>
        </section>
        <section className="auto-benefits auto-container">{benefits.map((benefit, i) => <div key={benefit}><span aria-hidden="true">{["⚙", "⇄", "{ } "][i]}</span><h3>{benefit}</h3></div>)}</section>
        <section className="auto-intro"><div className="auto-container auto-two-col"><div className="auto-illustration" aria-hidden="true"><span>▤ Data</span><b>↓</b><strong>⚙ Automation</strong><b>↓</b><span>✓ Connected systems</span></div><div><h2>Automation that connects your data and scales with your business.</h2><p>As you scale, you face more complexity in your systems and processes. To grow sustainably, you need to connect your processes with customizable, flexible, and efficient automation.</p><p>With programmable automation, you can create custom actions that execute within Alchemize Technologies' powerful workflow engine. Automate anything in your company, from custom integrations and lead routing to revenue operations workflows.</p></div></div></section>
        <section className="auto-container auto-features" id="automation-features">{features.map((feature, i) => <article className={`auto-two-col auto-feature${i % 2 ? " auto-reverse" : ""}`} key={feature.title}><div><h2>{feature.title}</h2><p>{feature.description}</p></div><button type="button" className="auto-preview-button" onClick={() => setPreview(feature)} aria-label={`Enlarge ${feature.label}`}><Preview type={feature.type} /><span>{feature.label} · Click to enlarge ⤢</span></button></article>)}</section>
        <section className="auto-contact" id="automation-contact"><div className="auto-container"><h2>Have questions? Give us a call and we'll walk you through it.</h2><p>Contact details and demo booking will be available when your support channel is configured.</p></div></section>
        <section className="auto-testimonial auto-container"><small>Illustrative customer testimonial — adapted demo copy, not a verified endorsement</small><blockquote>Programmable automation makes Alchemize Technologies infinitely flexible. We've used it to build even the most advanced business processes in Alchemize Technologies — from ERP integrations to data enrichment, commission calculations to renewal communications.</blockquote><strong>Sample customer story</strong></section>
        <section className="auto-resources" id="automation-resources"><div className="auto-container"><h2>Related Resources</h2><p className="auto-center">If you’re interested in programmable automation, these related resources may help.</p><div className="auto-card-grid">{resources.map((resource) => <article className="auto-card" key={resource.title}><div className="auto-resource-art">{resource.icon}</div><div className="auto-card-body">{resource.video && <small>Video</small>}<h3>{resource.title}</h3><p>{resource.description}</p>{resource.to.startsWith("#") ? <a href={resource.to}>{resource.action} →</a> : <Link to={resource.to}>{resource.action} →</Link>}</div></article>)}</div></div></section>
        <section className="auto-container auto-setup" id="automation-setup"><h2>How to Set Up Programmable Automation</h2><p>Example setup: choose a workflow trigger, add a custom code action, configure input and output fields, and test the action before enabling it.</p></section>
        <section className="auto-container auto-faq"><h2>Frequently Asked Questions</h2>{faqs.map(([q, a]) => <details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</section>
        <section className="auto-popular"><div className="auto-container"><h2>Popular Features in Data Hub</h2><p className="auto-center">Programmable automation is available in Data Hub. Explore additional Data Hub features below.</p><div className="auto-carousel-controls"><button type="button" aria-label="Previous features" onClick={() => setSlide((s) => (s + popular.length - 1) % popular.length)}>‹</button><button type="button" aria-label="Next features" onClick={() => setSlide((s) => (s + 1) % popular.length)}>›</button></div><div className="auto-card-grid">{visiblePopular.map(([title, description, to, icon]) => <Link className="auto-card auto-popular-card" to={to} key={title}><span>{icon}</span><h3>{title}</h3><p>{description}</p></Link>)}</div></div></section>
      </main>
      <footer className="auto-footer"><div className="auto-container"><div className="auto-footer-grid">{footerGroups.slice(0, 3).map(([title, items]) => <div key={title}><h3>{title}</h3><ul>{footerLinks(items)}</ul></div>)}<div>{footerGroups.slice(3).map(([title, items]) => <div key={title}><h3>{title}</h3><ul>{footerLinks(items)}</ul></div>)}</div></div><div className="auto-social">{["Facebook", "Instagram", "YouTube", "Twitter", "LinkedIn", "Reddit", "TikTok"].map((name) => <span key={name}>{name}</span>)}</div><div className="auto-footer-bottom"><Link className="auto-logo" to="/">Alchemize Technologies</Link><p>Copyright © 2026 Alchemize Technologies.</p><div>{["Legal Center", "Privacy Policy", "Security", "Website Accessibility", "Manage Cookies"].map((name) => <span key={name}>{name}</span>)}</div></div></div></footer>
      <dialog ref={dialogRef} className="auto-dialog" onClose={() => setPreview(null)} onClick={(e) => { if (e.target === e.currentTarget) closePreview(); }} aria-label={preview?.label || "Preview"}>{preview && <div><button className="auto-close" type="button" aria-label="Close preview" onClick={closePreview}>×</button><h2>{preview.label}</h2><Preview type={preview.type} /></div>}</dialog>
    </div>
  );
}

export default Automation;
