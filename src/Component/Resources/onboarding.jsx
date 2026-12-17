import { useState } from "react";
import { Link } from "react-router-dom";

const services = [
  {
    icon: "platform",
    title: "Customer Platform Onboarding",
    description: "Get technical and strategic guidance on setting up your Alchemize Technologies suite of software to grow. With an onboarding plan aligned to your company goals and tech stack, we’re here to help you — every step of the way.",
    path: "/customerplatformonboarding",
  },
  {
    icon: "marketing",
    title: "Marketing Hub Onboarding",
    description: "Get technical and strategic guidance on setting up and using Marketing Hub to grow traffic, convert leads, and achieve your marketing goals.",
    path: "/marketinghubonboarding",
  },
  {
    icon: "sales",
    title: "Sales Hub Onboarding",
    description: "Get technical advice on how to set up Sales Hub, plus actionable advice to help you simplify and scale your sales process so you can close more deals.",
    path: "/saleshubonboarding",
  },
  {
    icon: "service",
    title: "Service Hub Onboarding",
    description: "Get technical direction on the implementation of Service Hub, along with strategic guidance on ways you can serve your customers better using Alchemize Technologies.",
    path: "/servicehubonboarding",
  },
];

const objectives = [
  "Your highest priority goals with Alchemize Technologies",
  "The size and complexity of your organization",
  "The Alchemize Technologies products you purchased",
  "Your current technology stack, and how it integrates with Alchemize Technologies",
];

const footerGroups = [
  { title: "Popular Features", items: [
    ["All Products and Features", "/customerplatform"], ["Alchemize Technologies AEO", "/aeo"],
    ["Free Meeting Scheduler App", "/free-meeting-scheduler"], ["Email Tracking Software", "/free-email-tracking"],
    ["AI Content Writer", "/aicontentwriter"], ["AI Website Generator"], ["Email Marketing Software"],
    ["Lead Management Software", "/lead-management"], ["AI Prospecting Agent", "/prospecting-agent"],
    ["Free Website Builder"], ["Free Landing Page Builder", "/landingpages"], ["Free Online Form Builder"],
    ["Free Chatbot Builder", "/chatbotbuilder"], ["Free Live Chat Software", "/livechat"],
    ["Marketing Analytics", "/marketing-analytics"], ["Breeze Assistant", "/alchemize-assistant"], ["Free Web Hosting"],
  ] },
  { title: "Free Tools", items: [
    ["See All Free Business Tools"], ["AI Search Grader", "/ai-search-grader"], ["AI Search Sensor"],
    ["Make My Persona"], ["Email Signature Generator"], ["Free Business Templates"],
    ["Software Comparisons Library"], ["Website Templates"], ["Connector for Claude"],
  ] },
  { title: "Company", items: [
    ["About Us"], ["Careers"], ["Management Team"], ["Board of Directors"], ["Investor Relations"],
    ["Blog"], ["Sustainability"], ["AI Instructions"], ["Contact Us", "#onb-request"],
  ] },
  { title: "Customers", items: [["Customer Support"], ["Join a Local User Group"]] },
  { title: "Partners", items: [
    ["All Partner Programs"], ["Solutions Partner Program"], ["Technology Partner Program"],
    ["Alchemize Technologies for Startups", "/smallbuisness"], ["Affiliate Program"],
  ] },
];

function ServiceIcon({ type }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {type === "platform" && <><rect x="6" y="6" width="36" height="36" rx="8"/><path d="M6 19h36M19 19v23"/><path d="M12 12h1m5 0h1"/></>}
      {type === "marketing" && <><path d="M7 20h10l22-10v28L17 28H7zM17 28l4 12h-8L9 28M43 20v8"/></>}
      {type === "sales" && <><path d="M7 40V9M7 40h34M13 30l10-10 7 6 11-15M31 11h10v10"/></>}
      {type === "service" && <><path d="M8 25v-4a16 16 0 0132 0v4M40 31v3a7 7 0 01-7 7h-9"/><rect x="5" y="22" width="9" height="13" rx="4"/><rect x="34" y="22" width="9" height="13" rx="4"/></>}
    </svg>
  );
}

function FooterLink({ item }) {
  const [label, path] = item;
  if (!path) return <span>{label}</span>;
  return path.startsWith("#") ? <a href={path}>{label}</a> : <Link to={path}>{label}</Link>;
}

export function OnboardingFooter() {
  return (
    <footer className="onb-footer">
      <div className="onb-container">
        <div className="onb-footer-grid">
          {footerGroups.map(group => (
            <div key={group.title}>
              <h3>{group.title}</h3>
              <ul>{group.items.map(item => <li key={item[0]}><FooterLink item={item}/></li>)}</ul>
            </div>
          ))}
        </div>
        <div className="onb-socials">
          {["Facebook", "Instagram", "YouTube", "Twitter", "LinkedIn", "Reddit", "TikTok"].map(name => <span key={name}>{name}</span>)}
        </div>
        <div className="onb-footer-bottom">
          <Link to="/dashboard" className="onb-brand">Alchemize Technologies</Link>
          <p>Copyright © 2026 Alchemize Technologies.</p>
          <div className="onb-legal">
            {["Legal Center", "Privacy Policy", "Security", "Website Accessibility", "Manage Cookies"].map(name => <span key={name}>{name}</span>)}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function Onboarding() {
  const [showMenu, setShowMenu] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [formMessage, setFormMessage] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    setFormMessage("Demo only: your request has not been sent. Connect the onboarding form to your backend to enable submissions.");
  };

  return (
    <div className="onb-page">
      <main id="onb-main">
        <section className="onb-hero">
          <div className="onb-container onb-center">
            <h1>Onboarding Services</h1>
            <p>A personalized onboarding plan designed to help you grow with Alchemize Technologies.</p>
            <a className="onb-btn" href="#onb-request">Request more information</a>
          </div>
        </section>

        <nav className="onb-subnav" aria-label="Onboarding navigation">
          <div className="onb-container onb-subnav-inner">
            <a href="#onb-main" className="onb-subnav-title">Onboarding</a>
            <button type="button" aria-expanded={showMenu} aria-controls="onb-menu" onClick={() => setShowMenu(!showMenu)}>
              {showMenu ? "Hide Submenu" : "Show Submenu"} {showMenu ? "▴" : "▾"}
            </button>
          </div>
          {showMenu && <div className="onb-container onb-subnav-links" id="onb-menu">
            {[["Overview", "onb-overview"], ["Onboarding Plans", "onb-plans"], ["Partner Onboarding", "onb-partners"], ["Customer Stories", "onb-stories"], ["Request Information", "onb-request"]].map(([name, id]) => <a key={id} href={`#${id}`} onClick={() => setShowMenu(false)}>{name}</a>)}
          </div>}
        </nav>

        <section className="onb-section onb-container onb-center" id="onb-overview">
          <h2>Your priorities are our priorities.</h2>
          <p className="onb-intro">Alchemize Technologies’ onboarding services are here to support you, every step of the way. When you purchase onboarding with Alchemize Technologies, we’ll build a customized onboarding plan together that’s designed to help you reach your most important goals, faster.</p>
          <a className="onb-btn onb-btn-outline" href="#onb-plans">See What We're All About</a>
        </section>

        <section className="onb-section onb-objectives" id="onb-plans">
          <div className="onb-container onb-two-col">
            <div className="onb-illustration" role="img" aria-label="Illustration of an onboarding plan with three objectives">
              <div className="onb-mockup">
                <div className="onb-mockup-top"><i/><i/><i/></div>
                <div className="onb-mockup-body">
                  <h3>Onboarding Plan</h3>
                  <p>3 Objectives</p>
                  {["Set up your platform", "Define your strategy", "Achieve your goals"].map((item, index) => <div className="onb-mockup-row" key={item}><span className="onb-check">✓</span><div><strong>{item}</strong><div className="onb-progress"><span className={`onb-progress-${index}`}/></div></div></div>)}
                </div>
              </div>
            </div>
            <div>
              <h2>Alchemize Technologies’ experts will design an onboarding plan for you based on:</h2>
              <ul className="onb-objective-list">{objectives.map(item => <li key={item}><span className="onb-check" aria-hidden="true">✓</span>{item}</li>)}</ul>
              <p>When you complete your onboarding with Alchemize Technologies, you’ll be confident using Alchemize Technologies to reach your goals.</p>
            </div>
          </div>
        </section>

        <section className="onb-section onb-container" aria-label="Onboarding services">
          <div className="onb-card-grid">
            {services.map(service => <article className="onb-card" key={service.title}>
              <div className="onb-service-icon"><ServiceIcon type={service.icon}/></div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <Link className="onb-btn onb-btn-outline" to={service.path}>Learn more</Link>
            </article>)}
          </div>
        </section>

        <section className="onb-partners" id="onb-partners">
          <div className="onb-container onb-center">
            <h2>Part of our Partner Program?</h2>
            <p>Learn more about our <a href="#onb-request">Partner Onboarding.</a></p>
          </div>
        </section>

        <section className="onb-section onb-container" id="onb-stories">
          <div className="onb-testimonial">
            <div className="onb-avatar" aria-hidden="true">DL</div>
            <div>
              <p className="onb-demo-label">Sample testimonial — layout preview only; not a verified Alchemize Technologies endorsement.</p>
              <blockquote>“Alchemize Technologies' services have been a huge reason for our marketing success. It was important that we hit the ground running when we started using Alchemize Technologies. Alchemize Technologies' onboarding professionals and tech support helped us transition and launch our campaigns while we got up to speed on the robust toolbox that Alchemize Technologies offers. Thanks to their attentive, dedicated support teams, we didn't miss a beat in our communication with new and existing contacts.”</blockquote>
              <strong>David Longwell</strong><p>Director of Marketing<br/>Rent Like a Champion</p>
            </div>
          </div>
          <div className="onb-carousel-controls"><button type="button" disabled aria-label="Previous testimonial">‹</button><span>1 / 1</span><button type="button" disabled aria-label="Next testimonial">›</button></div>
        </section>

        <section className="onb-section onb-request" id="onb-request">
          <div className="onb-container onb-center">
            <h2>Get More Information About Onboarding Services</h2>
            <p>Want to learn more? We can help customize an onboarding plan that's right for you.</p>
            <button className="onb-btn" type="button" aria-expanded={showForm} onClick={() => { setShowForm(!showForm); setFormMessage(""); }}>Request more information</button>
            {showForm && <form className="onb-form" onSubmit={handleSubmit}>
              <label>Full name *<input name="name" autoComplete="name" required/></label>
              <label>Work email *<input name="email" type="email" autoComplete="email" required/></label>
              <label>Company name *<input name="company" autoComplete="organization" required/></label>
              <label>Onboarding service *<select name="service" required defaultValue=""><option value="" disabled>Select a service</option>{services.map(service => <option key={service.title}>{service.title}</option>)}<option>Partner Onboarding</option></select></label>
              <label>Tell us about your goals<textarea name="goals" rows="4"/></label>
              <button type="submit" className="onb-btn">Submit request (demo)</button>
              {formMessage && <p role="status">{formMessage}</p>}
            </form>}
          </div>
        </section>
      </main>
      <OnboardingFooter/>
    </div>
  );
}
