import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const footerGroups = [
  ["Popular Features", [
    ["All Products and Features", "/customerplatform"], ["Alchemize Technologies AEO", "/aeo"],
    ["Free Meeting Scheduler App", "/free-meeting-scheduler"], ["Email Tracking Software", "/free-email-tracking"],
    ["AI Content Writer", "/aicontentwriter"], ["AI Website Generator"], ["Email Marketing Software", "/marketing"],
    ["Lead Management Software", "/lead-management"], ["AI Prospecting Agent", "/prospecting-agent"],
    ["Free Website Builder"], ["Free Landing Page Builder", "/landingpages"], ["Free Online Form Builder"],
    ["Free Chatbot Builder", "/chatbotbuilder"], ["Free Live Chat Software", "/livechat"],
    ["Marketing Analytics", "/marketing-analytics"], ["Breeze Assistant", "/breezeassistant"], ["Free Web Hosting"]
  ]],
  ["Free Tools", [["See All Free Business Tools"], ["AI Search Grader", "/ai-search-grader"], ["AI Search Sensor"], ["Make My Persona"], ["Email Signature Generator"], ["Free Business Templates"], ["Software Comparisons Library"], ["Website Templates"], ["Connector for Claude"]]],
  ["Company", [["About Us"], ["Careers"], ["Management Team"], ["Board of Directors"], ["Investor Relations"], ["Blog"], ["Sustainability"], ["AI Instructions"], ["Contact Us"]]],
  ["Customers", [["Customer Support", "/service"], ["Join a Local User Group"]]],
  ["Partners", [["All Partner Programs"], ["Solutions Partner Program"], ["Technology Partner Program"], ["Alchemize Technologies for Startups"], ["Affiliate Program"]]]
];


function StarterFooter() {
  return <footer className="stc-footer"><div className="stc-wrap">
    <div className="stc-footer-grid">{footerGroups.map(([title, items]) => <section key={title}><h3>{title}</h3>{items.map(([label, path]) => path ? <Link key={label} to={path}>{label}</Link> : <span key={label}>{label}</span>)}</section>)}</div>
    <div className="stc-footer-bottom"><p>Facebook · Instagram · YouTube · Twitter · LinkedIn · Reddit · TikTok</p><Link to="/" className="stc-brand">Alchemize Technologies</Link><p>Copyright © 2026 Alchemize Technologies.</p><p>Legal Center · Privacy Policy · Security · Website Accessibility · Manage Cookies</p></div>
  </div></footer>;
}

function Actions({ single = false }) {
  return <div className="stc-actions">{!single && <Link className="stc-btn" to="/smallbuisness">Get started free</Link>}<Link className={`stc-btn ${single ? "" : "stc-outline"}`} to="/smallbuisness">Learn about Alchemize Technologies Starter</Link></div>;
}

function Dashboard({ rows, hero = false }) {
  return <div className={`stc-visual ${hero ? "stc-visual-hero" : ""}`} role="img" aria-label={`Illustrative interface: ${rows.join(", ")}`}>
    <div className="stc-window"><div className="stc-window-top"><span>● ● ●</span><span>Alchemize Technologies</span></div><div className="stc-window-content"><aside aria-hidden="true"><b>AT</b>{["▦","◎","▤","▥","⚙"].map(x=><span key={x}>{x}</span>)}</aside><div className="stc-screen"><small>WORKSPACE PREVIEW</small><h3>{rows[0]}</h3><div className="stc-screen-rows">{rows.slice(1).map((r,i)=><div key={r}><span className="stc-dot">{i+1}</span><span>{r}</span><span className="stc-line"/></div>)}</div><div className="stc-chart" aria-hidden="true">{[40,58,46,72,60,86,74,96].map((v,i)=><span key={i}/>)}</div><small>Illustration · not live customer data</small></div></div></div>
  </div>;
}

const resources = [
  ["▷", "Free Courses & Certifications From Alchemize Technologies Academy", "Learn everything you need to know about the most sought-after skills for getting your business up and running.", "Check out free Academy courses", "/academy-course"],
  ["▦", "Alchemize Technologies Marketplace", "Integrate your business tools and connect your business data to the AI assistants you already use, like ChatGPT, Claude, Gemini, and Microsoft Copilot. The supplied HubSpot reference describes more than 2,000 apps.", "See all app integrations", "/app-marketplace"],
  ["◎", "Alchemize Technologies Starter Community for Founders", "Connect with like-minded founders and learn what’s made them successful.", "Learn more about the Starter community", null]
];

export default function StarterUseCase({data}) {
  const [contrast,setContrast] = useState(false);
  useEffect(()=>{window.scrollTo(0,0);},[data.id]);
  return <div className={`stc-page ${contrast ? "stc-contrast" : ""}`}>
    <a className="stc-skip" href="#stc-main">Skip to content</a>
    <div className="stc-utility stc-wrap"><span>English</span><button type="button" aria-pressed={contrast} onClick={()=>setContrast(v=>!v)}>High Contrast {contrast ? "On" : "Off"}</button><Link to="/service">Customer Support</Link><Link to="/sales">Contact Sales</Link></div>
    <main id="stc-main">
      <section className="stc-hero"><div className="stc-wrap stc-hero-grid"><div><p className="stc-breadcrumb"><Link to="/smallbuisness">Alchemize Technologies Starter</Link> / {data.label}</p><h1>{data.title}</h1><p className="stc-lead">{data.description}</p><Actions/></div><Dashboard rows={data.hero} hero/></div></section>
      <section className="stc-section stc-wrap"><div className="stc-heading"><h2>{data.introTitle}</h2><p>{data.intro}</p></div><div className="stc-steps">{data.steps.map(([title,p1,p2,rows,to],i)=><article key={title} className={`stc-step ${i%2 ? "stc-reverse" : ""}`}><Dashboard rows={rows}/><div><h2>{title}</h2><p>{p1}</p><p>{p2}</p><Link className="stc-text-link" to={to}>Explore feature →</Link></div></article>)}</div></section>
      <section className="stc-results stc-section"><div className="stc-wrap"><h2 className="stc-heading">Starter customers achieved these results in just 12 months:</h2><div className="stc-three">{data.stats.map(([v,label])=><article className="stc-stat" key={v}><strong>{v}</strong><p>{label}</p></article>)}</div><p className="stc-source">Source: original HubSpot Starter reference supplied for this design. These figures are not verified Alchemize Technologies customer results.</p></div></section>
      <section className="stc-banner stc-section"><div className="stc-wrap stc-heading"><h2>{data.title}</h2><p>Alchemize Technologies’ Starter plan is the solution that makes it easy for startup and small business founders to find and win customers from day one.</p><Actions single/></div></section>
      <section className="stc-section stc-wrap"><h2 className="stc-heading">Discover how businesses like yours are using Starter to grow</h2><p className="stc-source">Original HubSpot customer stories provided in the reference.</p><div className="stc-three">{data.stories.map(([person,title,desc])=><article className="stc-card" key={title}><div className="stc-story-art" aria-hidden="true"><span>{person.split(",")[0].split(" ").map(s=>s[0]).join("")}</span><small>Customer story</small></div><div className="stc-card-body"><small>{person}</small><h3>{title}</h3><p>{desc}</p><details><summary>Read full case study</summary><p>The reference includes the summary above. A full case study link was not provided.</p></details></div></article>)}</div></section>
      <section className="stc-resources stc-section"><div className="stc-wrap"><h2 className="stc-heading">Alchemize Technologies Starter is more than just software</h2><div className="stc-three">{resources.map(([icon,title,desc,action,to])=><article className="stc-card" key={title}><div className="stc-card-body"><span className="stc-resource-icon" aria-hidden="true">{icon}</span><h3>{title}</h3><p>{desc}</p>{to ? <Link className="stc-text-link" to={to}>{action} →</Link> : <details><summary>{action}</summary><p>A community URL was not supplied.</p></details>}</div></article>)}</div></div></section>
      <section className="stc-final stc-section"><div className="stc-wrap stc-heading"><h2>Build demand, win deals, and automate the rest.</h2><p>Innovation isn’t just for the Fortune 500. Go after new channels, bigger customers, and bolder ideas with Alchemize Technologies Starter.</p><Actions/></div></section>
      <section className="stc-section stc-wrap"><h2 className="stc-heading">Explore other use cases</h2><div className="stc-two">{data.useCases.map(([title,desc,to])=><article className="stc-card" key={to}><Link className="stc-card-body stc-card-link" to={to}><h3>{title}</h3><p>{desc}</p><span className="stc-text-link">Learn more →</span></Link></article>)}</div></section>
    </main><StarterFooter/>
  </div>;
}
