import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const featured = [
  ["Template", "AEO Dashboard", "Track your brand’s monthly presence in AI answers.", "Marketing", "Google Sheets"],
  ["Guide", "The 2026 State of Marketing Report", "Discover strategies and data-driven decisions shaping marketing.", "Marketing", "PDF"],
  ["Template", "Marketing Dashboard Template", "Track the success of your latest marketing campaign.", "Marketing", "Spreadsheet"]
];
const experts = [
  ["LinkedIn", "AEO Strategy", "The AEO Advantage: How LinkedIn Puts Your Brand Inside AI Answers", "Explore how professional content can support visibility in AI answers."],
  ["Gabrielle Judge", "Productivity & Automation", "The Grind Is Broken: What Workers Really Think About Jobs in 2025", "Explore changing workplace habits and productivity."],
  ["Valerie Chapman", "Marketing & Branding", "How Gen Z is Changing the Way Brands Use AI", "Explore personal branding and emerging approaches to AI."]
];
const resources = [
  ["Guide", "The Five Pivots That Built Today's Giants: How to Course-Correct to Billions", "Explore how companies changed direction to grow.", "Sales, Startups", "PDF", "Access for Free"],
  ["Webinar", "The Partnership Funnel That Built doola [TSOS x HSFS]", "Learn how to build mutually beneficial partnerships.", "Lead Generation, Sales, Agencies", "Video", "Access for Free"],
  ["Kit", "AI Sales Agent Kit", "Build AI agents customized to your business.", "Sales, Artificial Intelligence", "Toolkit", "Access Now"],
  ["Kit", "The Beginner Sales Rep Toolkit", "Build the right habits from day one.", "Sales", "Toolkit", "Access Now"],
  ["Template", "The B2B Sales Objection Database", "Prepare responses to common pricing and sales objections.", "Sales, Artificial Intelligence", "Spreadsheet", "Access Now"],
  ["Template", "Board Meeting Slide Templates for Sales and Revenue Leaders", "Explore metrics and diagnostic frameworks for board meetings.", "Sales", "Slides", "Access Now"],
  ["Guide", "AI Sales Playbook", "Explore tools, workflows and high-impact sales plays.", "Sales, Artificial Intelligence", "PDF", "Access Now"],
  ["Guide", "Discovery Call Database", "Run sharper discovery calls with questions and frameworks.", "Sales", "PDF", "Access Now"],
  ["Guide", "The AREA Method [Science of Scaling]", "Explore a framework for high-stakes decisions.", "Sales", "PDF", "Access Now"],
  ["Guide", "Hiring Sales Leaders Playbook", "Explore frameworks, scorecards and hiring evaluations.", "Sales", "PDF", "Access Now"],
  ["Webinar", "More leads for sales. Better attribution for your CMO.", "Connect campaigns to pipeline, deals and revenue.", "Artificial Intelligence, Marketing, Sales", "Video", "Save Your Seat"],
  ["Webinar", "SMB Leaders on AI: What We Tried, What Worked, and What We'd Never Do Again", "Explore practical ideas for AI adoption in small businesses.", "Artificial Intelligence, Marketing, Sales, Analytics, Content Creation, Lead Generation", "Video", "Register Now"]
];
const footer = {
  "Popular Features": [["All Products and Features","/"],["Alchemize AEO","/aeo"],["Free Meeting Scheduler App","/free-meeting-scheduler"],["Email Tracking Software","/free-email-tracking"],["AI Content Writer","/content"],["AI Website Generator","/content"],["Email Marketing Software","/marketing"],["Lead Management Software","/lead-management"],["AI Prospecting Agent","/prospecting-agent"],["Free Website Builder","/content"],["Free Landing Page Builder","/marketing"],["Free Online Form Builder","/marketing"],["Free Chatbot Builder","/service"],["Free Live Chat Software","/service"],["Marketing Analytics","/marketing-analytics"],["Breeze Assistant","/alchemize-assistant"],["Free Web Hosting","/content"]],
  "Free Tools": ["See All Free Business Tools","AI Search Grader","AI Search Sensor","Make My Persona","Email Signature Generator","Free Business Templates","Software Comparisons Library","Website Templates","Connector for Claude"],
  "Company": ["About Us","Careers","Management Team","Board of Directors","Investor Relations","Blog","Sustainability","AI Instructions","Contact Us"],
  "Customers": ["Customer Support","Join a Local User Group"],
  "Partners": ["All Partner Programs","Solutions Partner Program","Technology Partner Program","Alchemize for Startups","Affiliate Program"]
};
const categories = ["Marketing", "Sales", "Customer Success", "Leadership", "AI and Automation"];
const signup = "/sales-methodology-scoring";
const iconFor = {Template:"▦",Guide:"▤",Webinar:"▷",Kit:"✦"};
export default function SalesReportingResources() {
  const [contrast,setContrast] = useState(false);
  const [language,setLanguage] = useState("English");
  const [category,setCategory] = useState("Marketing");
  const [topic,setTopic] = useState("Sales");
  const [type,setType] = useState("");
  const [format,setFormat] = useState("");
  const [query,setQuery] = useState("");
  const [search,setSearch] = useState("");
  const [page,setPage] = useState(1);
  const [modal,setModal] = useState(null);
  const [cookies,setCookies] = useState(()=>localStorage.getItem("srr-cookies")==="all");
  useEffect(()=>{window.scrollTo(0,0);},[]);
  useEffect(()=>{const fn=e=>{if(e.key==="Escape")setModal(null)};window.addEventListener("keydown",fn);return()=>window.removeEventListener("keydown",fn)},[]);
  const filtered=resources.filter(r=>(!topic||r[3].split(", ").includes(topic))&&(!type||r[0]===type)&&(!format||r[4]===format)&&r.join(" ").toLowerCase().includes(search.toLowerCase()));
  const perPage=6, pages=Math.max(1,Math.ceil(filtered.length/perPage));
  const shown=filtered.slice((page-1)*perPage,page*perPage);
  const info=(title,description="This destination is not connected in the demo.")=>setModal({title,description});
  const clear=()=>{setTopic("");setType("");setFormat("");setQuery("");setSearch("");setPage(1)};
  const featuredItems=category==="Marketing"?featured:category==="Sales"?resources.slice(0,3):category==="AI and Automation"?resources.filter(r=>r[3].includes("Artificial Intelligence")).slice(0,3):category==="Leadership"?resources.filter(r=>/Leader|Board/.test(r[1])):[];
  const card=(r,i,isFeatured=false)=><article className="srr-card" key={r[1]}><button className={'srr-art srr-art-'+(i%4)} onClick={()=>info(r[1],r[2])} aria-label={`Preview ${r[1]}`}><span>{iconFor[r[0]]||"▤"}</span><small>{r[0].toUpperCase()}</small><b>{r[1]}</b></button><div className="srr-card-body"><span className="srr-type">{r[0]} · {r[4]}</span><small className="srr-topic">{r[3]}</small><h3><button onClick={()=>info(r[1],r[2])}>{r[1]}</button></h3><p>{r[2]}</p><button className="srr-textlink" onClick={()=>info(r[1],r[2])}>{isFeatured?"Explore resource":r[5]} →</button></div></article>;
  return <div className={'srr-page'+(contrast?' srr-contrast':'')}>
    <a className="srr-skip" href="#srr-main">Skip to content</a>

    <main id="srr-main"><section className="srr-hero"><div className="srr-wrap srr-hero-grid"><div><span className="srr-kicker">THE RESOURCE LIBRARY</span><h1>Resource Library</h1><p>Browse ebooks, tools, guides, templates, webinars and more — all designed to help you grow your business. Filter by topic or format to find exactly what you need.</p><div className="srr-actions"><a className="srr-primary" href="#srr-library">Explore All Resources</a><button className="srr-outline" onClick={()=>info(featured[1][1],featured[1][2])}>Our Latest Report</button></div></div><div className="srr-hero-art" aria-hidden="true"><div className="srr-sheet srr-sheet-back">▥</div><div className="srr-sheet"><small>RESOURCE COLLECTION</small><strong>Insights that<br/>drive growth.</strong><div className="srr-bars">{[35,65,48,88,72].map((v,i)=><i key={i} style={{height:v+'%'}}/>)}</div><span>GUIDES · TOOLS · TEMPLATES</span></div><div className="srr-float">✦ Learn. Build. Grow.</div></div></div></section>
    <section className="srr-wrap srr-section"><h2>Featured Resources</h2><div className="srr-tabs" role="group" aria-label="Featured categories">{categories.map(c=><button key={c} aria-pressed={category===c} className={category===c?'active':''} onClick={()=>setCategory(c)}>{c}</button>)}</div><div className="srr-grid">{featuredItems.map((r,i)=>card(r,i,true))}</div>{!featuredItems.length&&<p className="srr-empty">No featured resources for this category in the supplied collection.</p>}</section>
    <section className="srr-experts"><div className="srr-wrap srr-section"><h2>Expert Playbooks</h2><div className="srr-grid">{experts.map(([name,tag,title,desc])=><article className="srr-expert" key={name}><div className="srr-expert-head"><span className="srr-avatar">{name==='LinkedIn'?'in':name.split(' ').map(n=>n[0]).join('')}</span><div><strong>{name}</strong><small>{tag}</small></div></div><p>{desc}</p><button onClick={()=>info(title,desc)}>{title} →</button></article>)}</div></div></section>
    <section className="srr-wrap srr-section" id="srr-library"><div className="srr-breadcrumb"><Link to="/">Home</Link> › <Link to="/sales-analytics-report">Sales</Link></div><h2>Free Sales Resources</h2><p className="srr-sub">Explore the {resources.length} sales resources supplied for this library.</p><form className="srr-filters" onSubmit={e=>{e.preventDefault();setSearch(query.trim());setPage(1)}}><label>All Topics<select value={topic} onChange={e=>{setTopic(e.target.value);setPage(1)}}><option value="">All Topics</option>{[...new Set(resources.flatMap(r=>r[3].split(', ')))].sort().map(t=><option key={t}>{t}</option>)}</select></label><label>All Content Types<select value={type} onChange={e=>{setType(e.target.value);setPage(1)}}><option value="">- All Content Types -</option>{[...new Set(resources.map(r=>r[0]))].map(t=><option key={t}>{t}</option>)}</select></label><label>All Formats<select value={format} onChange={e=>{setFormat(e.target.value);setPage(1)}}><option value="">- All Formats -</option>{[...new Set(resources.map(r=>r[4]))].map(t=><option key={t}>{t}</option>)}</select></label><label>Search all resources<input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search all resources"/></label><button className="srr-primary" type="submit">Search</button><button className="srr-textlink" type="button" onClick={clear}>Clear All Filters</button></form><p className="srr-count" aria-live="polite">Showing {filtered.length?(page-1)*perPage+1:0} – {Math.min(page*perPage,filtered.length)} of {filtered.length}</p><div className="srr-grid">{shown.map((r,i)=>card(r,i))}</div>{!shown.length&&<div className="srr-empty">No matching resources. <button onClick={clear}>Clear filters</button></div>}<nav className="srr-pagination" aria-label="Resource pages"><button disabled={page===1} onClick={()=>setPage(p=>p-1)}>Previous</button>{Array.from({length:pages},(_,i)=><button key={i} className={page===i+1?'active':''} aria-current={page===i+1?'page':undefined} onClick={()=>setPage(i+1)}>{i+1}</button>)}<button disabled={page===pages} onClick={()=>setPage(p=>p+1)}>Next</button></nav></section>
    <section className="srr-crm"><div className="srr-wrap srr-crm-grid"><div className="srr-crm-art" aria-hidden="true"><span>CRM</span><div>✓ Contacts</div><div>✓ Sales pipeline</div><div>✓ Marketing insights</div></div><div><h2>Get your free CRM today</h2><p>Found the resources you need? Take the next step. Start unifying your customer data with an easy-to-use CRM.</p><p>Keep sales and marketing information together, nurture prospects, and turn insights into results.</p><Link className="srr-primary" to={signup}>Get free CRM</Link></div></div></section></main>
    <footer className="srr-footer"><div className="srr-wrap srr-footer-grid">{Object.entries(footer).map(([heading,items])=><div key={heading}><h3>{heading}</h3>{items.map(item=>Array.isArray(item)?<Link key={item[0]} to={item[1]}>{item[0]}</Link>:<button key={item} onClick={()=>info(item)}>{item}</button>)}</div>)}</div><div className="srr-social">{["Facebook","Instagram","YouTube","Twitter","LinkedIn","Reddit","TikTok"].map(t=><button key={t} onClick={()=>info(t)}>{t}</button>)}</div><Link className="srr-logo" to="/">Alchemize<span>✦</span></Link><p>Copyright © {new Date().getFullYear()} Alchemize Technologies.</p><div className="srr-legal">{["Legal Center","Privacy Policy","Security","Website Accessibility"].map(t=><button key={t} onClick={()=>info(t)}>{t}</button>)}<button onClick={()=>setModal({title:"Manage Cookies",cookie:true})}>Manage Cookies</button></div></footer>
    {modal&&<div className="srr-overlay" onClick={()=>setModal(null)}><section role="dialog" aria-modal="true" aria-label={modal.title} onClick={e=>e.stopPropagation()}><button className="srr-close" aria-label="Close" onClick={()=>setModal(null)}>×</button><h2>{modal.title}</h2>{modal.cookie?<><p>Necessary cookies are enabled.</p><label><input type="checkbox" checked={cookies} onChange={e=>setCookies(e.target.checked)}/> Allow optional cookies</label><button className="srr-primary" onClick={()=>{localStorage.setItem('srr-cookies',cookies?'all':'necessary');setModal(null)}}>Save preferences</button></>:<><p>{modal.description}</p><p className="srr-sub">Resource preview only. Actual downloads or registration are not integrated.</p><button className="srr-outline" onClick={()=>setModal(null)}>Close</button></>}</section></div>}
  </div>;
}
