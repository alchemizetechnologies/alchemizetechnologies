import { useEffect } from "react";
import { Link } from "react-router-dom";
const footer = [
  ["Popular Features", [["All Products and Features", "/customerplatform"], ["Alchemize AEO", "/aeo"], ["Free Meeting Scheduler App", "/free-meeting-scheduler"], ["Email Tracking Software", "/free-email-tracking"], ["AI Content Writer", "/aicontentwriter"], ["AI Website Generator"], ["Email Marketing Software", "/emailtemplates"], ["Lead Management Software", "/lead-management"], ["AI Prospecting Agent", "/prospecting-agent"], ["Free Website Builder"], ["Free Landing Page Builder", "/landingpages"], ["Free Online Form Builder"], ["Free Chatbot Builder", "/chatbotbuilder"], ["Free Live Chat Software", "/livechat"], ["Marketing Analytics", "/marketing-analytics"], ["Breeze Assistant", "/breezeassistant"], ["Free Web Hosting"]]],
  ["Free Tools", [["See All Free Business Tools"], ["AI Search Grader", "/ai-search-grader"], ["AI Search Sensor"], ["Make My Persona"], ["Email Signature Generator"], ["Free Business Templates"], ["Software Comparisons Library"], ["Website Templates", "/websitetemplates"], ["Connector for Claude", "/mcpconnectors"]]],
  ["Company", [["About Us"], ["Careers"], ["Management Team"], ["Board of Directors"], ["Investor Relations"], ["Blog", "/alchemizeblogs"], ["Sustainability"], ["AI Instructions"], ["Contact Us", "/contact-sales"]]],
  ["Customers", [["Customer Support", "/contact-sales"], ["Join a Local User Group"]]],
  ["Partners", [["All Partner Programs"], ["Solutions Partner Program", "/hire-a-solution-partner"], ["Technology Partner Program"], ["Alchemize for Startups", "/smallbuisness"], ["Affiliate Program"]]],
];
export function EducationPage({children, academy = false}) {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return <div className="edu-page"><main>{children}</main><EducationFooter academy={academy}/></div>;
}
export function EducationFooter({academy}) {
  const academyGroups = [["Community", [["Alchemize User Groups"],["Support Forum"],["Education Partners"],["Certified Trainers"]]], ["Resources", [["Frequent Questions"],["Certifications","/freecourses"],["Designer Docs","/cmstraining"],["Developer Docs","/developertools"],["User Guides","/resourcelibrary"],["Customers Blog","/alchemizeblogs"]]], ["Support and Tools", [["Alchemize Partners","/hire-a-solution-partner"],["Join a Local User Group"],["Get a Free Website Report"],["Website Templates","/websitetemplates"],["Free Tools & Generators"],["Support","/contact-sales"]]]];
  return <footer className="edu-footer"><div className="edu-wrap"><div className="edu-footer-grid">{(academy ? academyGroups : footer).map(([heading, links])=><section key={heading}><h3>{heading}</h3>{links.map(([label,to])=>to?<Link key={label} to={to}>{label}</Link>:<span key={label}>{label}</span>)}</section>)}</div><div className="edu-footer-bottom"><strong>Alchemize Technologies{academy ? " Academy" : ""}</strong><p>Copyright © 2026 Alchemize Technologies.</p>{academy && <p>English · Español · Deutsch · 日本語 · Français · Português</p>}{!academy && <p>Facebook · Instagram · YouTube · Twitter · LinkedIn · Reddit · TikTok</p>}<p>Legal Center · Privacy Policy · Security · Website Accessibility · Manage Cookies</p></div></div></footer>;
}
export function Action({to,children,outline=false}) {return <Link className={`edu-btn ${outline?"edu-outline":""}`} to={to}>{children}</Link>}
export function Art({label,icon="✦",tone=0}) {return <div className={`edu-art edu-tone-${tone%4}`} role="img" aria-label={`Illustration: ${label}`}><span aria-hidden="true">{icon}</span><div className="edu-art-label">{label}</div></div>}
export function Preview({item,onClose}) {
  useEffect(()=>{if(!item)return; const f=e=>{if(e.key==="Escape")onClose()}; window.addEventListener("keydown",f); return ()=>window.removeEventListener("keydown",f)},[item,onClose]);
  if(!item)return null;
  return <div className="edu-modal-bg" onClick={onClose}><section role="dialog" aria-modal="true" aria-label={item.title} className="edu-modal" onClick={e=>e.stopPropagation()}><button className="edu-close" autoFocus onClick={onClose} aria-label="Close preview">×</button><p className="edu-kicker">{item.type || "Resource preview"}</p><h2>{item.title}</h2><p>{item.text || item.description || "This listing was included in the supplied reference."}</p>{item.author&&<p>{item.author} · {item.date}</p>}{item.duration&&<p>Duration: {item.duration}</p>}<p className="edu-muted">Original destination or full asset was not supplied. This is a preview, not the complete article, course, video or download.</p><button className="edu-btn" onClick={onClose}>Close</button></section></div>;
}
export function Faq({items}) {return <div className="edu-faq">{items.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>}
