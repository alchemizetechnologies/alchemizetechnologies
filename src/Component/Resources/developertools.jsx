import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ToolsFooter } from "./websitetemplates.jsx";

const features = [
  { icon: "⇄", title: "Fuel Your Applications: Seamlessly Bring Data Into Alchemize Technologies", text: "Efficiently integrate the data your solutions need—so you can automate workflows and scale with confidence.", cta: "Fuel your solutions", path: "/apiendpoints" },
  { icon: "▥", title: "Surface Insights: Bring Data to Life in Alchemize Technologies", text: "Add dashboards, app cards, and custom interfaces to your solutions with APIs and UI extensions—giving users clear, actionable views.", cta: "Add visual components", path: "/dashboard-reporting" },
  { icon: "↻", title: "Act on Data: Keep Work Moving", text: "Use workflows, webhooks, and custom actions to execute the next step the moment data updates—keeping users in flow and out of tool-hopping.", cta: "Automate what happens next", path: "/programmableautomation" },
  { icon: "✦", title: "Ship Intelligent Features", text: "Add AI that turns intent into outcomes—connecting your solution to the right data, decisions, and actions without extra overhead.", cta: "Add intelligence to your apps", path: "/agent-builder" },
  { icon: "▣", title: "Ship Solutions Customers Can Find", text: "Reach the right customers faster with problem-based discovery, personalized placement, and a unified install flow.", cta: "Start building for the Marketplace", path: "/app-marketplace" },
];
const testimonials = [
  ["Evelynn Ulsh", "Creative Technologist @ Causemic", "When it comes to balancing capability and usability for our clients, HubSpot is absolutely peerless. For anyone who wants to accomplish more with less hassle — HubSpot is the CRM and CMS platform you’re looking for."],
  ["Umakant Sharma", "Product & Partnership Lead @ MakeWebBetter", "HubSpot empowered MakeWebBetter to truly live up to our name. Our apps and themes, downloaded by over 30,000 businesses, showcase how HubSpot's platform fuels our mission to make the web better."],
  ["Anton Bujanowski", "Founder & CEO @ GraphiSpot", "Discovering HubSpot and the HubSpot Developer Community marked the start of both my professional and personal transformation. It has empowered me to manage customer and personal projects with remarkable efficiency and ease."],
  ["Niko Dixon", "Full Stack Developer @ Aptitude 8", "HubSpot has reached a level of maturity and sophistication that development opportunities are virtually endless. For developers looking to expand their horizons and work on cutting-edge projects, the platform is unparalleled."],
  ["Teun Rutten", "Development Team Lead @ Bright Digital", "Developing on HubSpot never gets boring. Each time you think you learned everything about the API or the endless features, they release a new one. This benefits not only our clients, but also our developers."],
];
const learning = [
  { icon: "▷", title: "Stream developer content anytime, anywhere", text: "Access hands-on tutorials, in-depth webinars and events, and engaging podcast episodes about developer journeys.", cta: "Explore developer training", path: "/academy-course" },
  { icon: "▤", title: "Explore, Learn, and Contribute on the Developer Blog", text: "Explore hands-on tutorials and insights from engineers and fellow developers. Learn, share, and contribute your own expertise.", cta: "Explore developer documentation", path: "/developerquickstartguide" },
  { icon: "✉", title: "Sign up to receive the Developer Newsletter", text: "Get developer updates, relevant product news, and other information that will help you grow as a developer on our platform and beyond.", cta: "Ask about the newsletter", path: "/contact-sales" },
];
const devFooter = [
  ["For Developers", [["Developer Tooling", "/developertools"], ["API Documentation", "/apiendpoints"], ["Apps Documentation", "/developerquickstartguide"], ["CMS Documentation", "/cmstraining"], ["Become a Partner", "/hire-a-solution-partner"], ["Developer Blog"], ["Developer Changelog"], ["Developer Community"], ["Developer Newsletter"], ["Academy", "/academy-course"]]],
  ["Company", [["About Us"], ["Careers"], ["Management Team"], ["Board of Directors"], ["Investor Relations"], ["Contact Us", "/contact-sales"]]],
];

export default function DeveloperTools() {
  const [active, setActive] = useState(0);
  const [name, role, quote] = testimonials[active];
  useEffect(() => { window.scrollTo(0, 0); }, []);
  const move = delta => setActive(i => (i + delta + testimonials.length) % testimonials.length);
  return <div className="rt-page dt-page">
    <main>
      <nav className="dt-nav" aria-label="Developer navigation"><div className="rt-wrap dt-nav-inner"><Link className="rt-brand" to="/developertools">Alchemize Developers</Link><div className="dt-nav-links"><a href="#dt-updates">Changelog</a><a href="#dt-learning">Blog</a><Link to="/developerquickstartguide">Docs</Link><a href="#dt-updates">Status</a><Link to="/developerquickstartguide">Get Started</Link><Link to="/app-marketplace">Apps</Link><Link to="/cmstraining">CMS</Link><a href="#dt-features">Tooling</a><Link to="/websitetemplates">Marketplace</Link></div><a className="rt-btn" href="#dt-account">Create developer account</a></div></nav>
      <section className="dt-hero"><div className="rt-wrap rt-split rt-section"><div><p className="rt-eyebrow">Developer Platform</p><h1>Create tomorrow's solutions today on Alchemize Technologies' Developer Platform.</h1><div className="rt-actions"><Link className="rt-btn" to="/developerquickstartguide">Explore our docs</Link><a className="rt-btn rt-outline" href="#dt-updates">See what's new</a></div></div><div className="dt-terminal" aria-label="Illustrative developer terminal"><div className="dt-terminal-bar"><span>● ● ●</span> Terminal | Developers</div><pre>{"$\nlast login: Thu Dec 17 2026\n$\ncreate\nnew modules, themes, functions, and more\n|"}</pre><small>Illustrative terminal — not an executable CLI</small></div></div></section>
      <section id="dt-features" className="rt-wrap rt-section"><div className="rt-center dt-intro"><h2>Craft seamless experiences that help businesses grow better powered by Alchemize Technologies' Smart CRM</h2></div>{features.map((f,i) => <article className={`dt-feature rt-split ${i % 2 ? "dt-reverse" : ""}`} key={f.title}><div className="dt-feature-art" aria-hidden="true"><span>{f.icon}</span><div className="dt-art-lines"><i/><i/><i/></div></div><div><h3>{f.title}</h3><p>{f.text}</p><Link className="rt-link" to={f.path}>{f.cta} →</Link></div></article>)}</section>
      <section className="dt-testimonials rt-section"><div className="rt-wrap rt-center"><h2>Developer community perspectives</h2><p>Original HubSpot developer testimonials from the supplied reference content. These are not endorsements of Alchemize Technologies.</p><div className="dt-quote" aria-live="polite"><span className="dt-quote-mark" aria-hidden="true">“</span><blockquote>{quote}</blockquote><div className="dt-avatar" aria-hidden="true">{name.split(" ").map(n => n[0]).slice(0,2).join("")}</div><h3>{name}</h3><p>{role}</p></div><div className="dt-quote-controls"><button aria-label="Previous testimonial" onClick={() => move(-1)}>←</button>{testimonials.map((t,i) => <button className="dt-dot" key={t[0]} aria-label={`Testimonial ${i+1}`} aria-pressed={active===i} onClick={() => setActive(i)}/>)}<button aria-label="Next testimonial" onClick={() => move(1)}>→</button></div></div></section>
      <section id="dt-learning" className="rt-wrap rt-section"><div className="rt-center dt-intro"><h2>Level up faster and build with confidence</h2><p>Explore in-depth training, hands-on tutorials, and real-world insights. Everything you need to build with confidence and take your developer journey to the next level.</p></div><div className="rt-grid-three">{learning.map(l => <article className="rt-card dt-learning-card" key={l.title}><div className="dt-learning-art" aria-hidden="true">{l.icon}</div><h3>{l.title}</h3><p>{l.text}</p><Link className="rt-link" to={l.path}>{l.cta} →</Link></article>)}</div><p className="wt-note">Dedicated developer blog, YouTube and newsletter destinations were not supplied; links open related existing project pages.</p></section>
      <section id="dt-updates" className="wt-tint rt-section"><div className="rt-wrap rt-center"><h2>Developer updates</h2><p>Live changelog and platform status are not connected in this preview.</p><Link className="rt-link" to="/developerquickstartguide">Explore documentation →</Link></div></section>
      <section id="dt-account" className="dt-account rt-section"><div className="rt-wrap rt-center"><h2>Create your developer account</h2><p>Developer registration is not connected yet. Contact the team to request access.</p><Link className="rt-btn" to="/contact-sales">Request developer access</Link></div></section>
    </main>
    <ToolsFooter groups={devFooter}/>
  </div>;
}
