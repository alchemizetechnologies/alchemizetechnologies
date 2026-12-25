import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const sections = [
  {
    "id": "sfc-report",
    "title": "How to review your forecast report in HubSpot",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "A reliable forecast starts with a clearly defined sales process. Review your deal pipeline and the forecast report on your sales dashboard."
      },
      {
        "kind": "paragraph",
        "text": "Weighted revenue is the deal amount multiplied by its stage probability. A $1,000 opportunity with a 10% probability contributes $100 to the forecast. The result depends on accurate probabilities and stage assignments."
      }
    ]
  },
  {
    "id": "sfc-criteria",
    "title": "Establish Exit Criteria for Each Deal Stage",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "Define observable buyer milestones before moving an opportunity to the next stage. Required deal properties can help representatives apply these criteria consistently."
      },
      {
        "kind": "paragraph",
        "text": "Example: Product Explored — the buyer attended the demonstration and received answers, agreed to another meeting, and replied to the recap email confirming the next steps."
      },
      {
        "kind": "paragraph",
        "text": "These requirements give managers evidence to review rather than relying on whether a demonstration took place."
      }
    ]
  },
  {
    "id": "sfc-stale",
    "title": "Identify Stale Deals and Close Them",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "Open opportunities that no longer have a realistic path to closing can inflate a forecast. Use a workflow to notify the manager and deal owner if a deal has not changed stages for over 30 days, was created over 90 days ago, or has a past-due close date while still open."
      },
      {
        "kind": "paragraph",
        "text": "These are review signals, not automatic reasons to close a deal. The manager and representative should decide whether coaching, a revised plan, or closing the opportunity as lost is appropriate."
      }
    ]
  },
  {
    "id": "sfc-confidence",
    "title": "Collect a Confidence Rating for Each Deal",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "Create a custom dropdown with five confidence levels and require it at every open deal stage. Encourage representatives to reassess their confidence as circumstances change."
      },
      {
        "kind": "paragraph",
        "text": "If the forecast remains inflated, filter the report by confidence rating to create a more conservative view."
      }
    ]
  },
  {
    "id": "sfc-tool",
    "title": "Using the Forecasting Tool",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "The original 2020 article describes three forecast categories: Commit, Best case, and Pipeline. Commit is the conservative view of deals most likely to close. Best case includes commit deals and additional opportunities that may close if plans hold. Pipeline represents all deals expected to close in the period."
      },
      {
        "kind": "paragraph",
        "text": "The article describes customizable forecast category names and a representative-level drilldown. Managers can review individual opportunities during one-on-one meetings and record next steps in the deal record."
      }
    ]
  },
  {
    "id": "sfc-together",
    "title": "Bringing your forecast together",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "Combine clear stage criteria, stale-deal reviews, confidence ratings and forecast reporting to improve the quality of your projections. Review the dashboard regularly and update deal records as circumstances change."
      }
    ]
  }
];
const intro = ["Reliable sales forecasts can be difficult to create. This guide explains how to improve forecasting using a defined sales process and CRM deal data."];
const footerData = {
  "Popular Features": [
    ["All Products and Features", "/"],
    ["Alchemize AEO", "/aeo"],
    ["Free Meeting Scheduler App", "/free-meeting-scheduler"],
    ["Email Tracking Software", "/free-email-tracking"],
    ["AI Content Writer", "/content"],
    ["AI Website Generator", "/content"],
    ["Email Marketing Software", "/marketing"],
    ["Lead Management Software", "/lead-management"],
    ["AI Prospecting Agent", "/prospecting-agent"],
    ["Free Website Builder", "/content"],
    ["Free Landing Page Builder", "/marketing"],
    ["Free Online Form Builder", "/marketing"],
    ["Free Chatbot Builder", "/service"],
    ["Free Live Chat Software", "/service"],
    ["Marketing Analytics", "/marketing-analytics"],
    ["Breeze Assistant", "/alchemize-assistant"],
    ["Free Web Hosting", "/content"]
  ],

  "Free Tools": [
    ["See All Free Business Tools", null],
    ["AI Search Grader", null],
    ["AI Search Sensor", null],
    ["Make My Persona", null],
    ["Email Signature Generator", null],
    ["Free Business Templates", null],
    ["Software Comparisons Library", null],
    ["Website Templates", null],
    ["Connector for Claude", null]
  ],

  "Company": [
    ["About Us", null],
    ["Careers", null],
    ["Management Team", null],
    ["Board of Directors", null],
    ["Investor Relations", null],
    ["Blog", null],
    ["Sustainability", null],
    ["Contact Us", null]
  ],

  "Customers": [
    ["Customer Support", null],
    ["Join a Local User Group", null]
  ],

  "Partners": [
    ["All Partner Programs", null],
    ["Solutions Partner Program", null],
    ["Technology Partner Program", null],
    ["Alchemize for Startups", null],
    ["Affiliate Program", null]
  ]
};


const related = [
  [
    "7 Ways You Can Use Auto-Response Emails",
    "Oct 08, 2025",
    "auto-response.webp",
    "/auto-response-emails"
  ],
  [
    "How to Use Manual Lead Scoring in HubSpot",
    "Apr 04, 2025",
    "lead-scoring.webp",
    "/manual-lead-scoring"
  ],
  [
    "Granting User Permissions to HubSpot Using Roles",
    "Apr 04, 2025",
    "user-permissions.webp",
    "/user-permissions"
  ]
];
function Picture({file, alt}) {
  const [failed, setFailed] = useState(false);
  return failed ? <div className="ugsf-image-fallback"><span>▥</span><strong>{alt}</strong></div> : <img src={`${import.meta.env.BASE_URL}Sales Forecasting CRM/${file}`} alt={alt} loading="lazy" onError={() => setFailed(true)} />;
}
function downloadMarketingPlan() {
  const csv = "Objective,Audience,Channel,Budget,Owner,Deadline,KPI\r\nExample campaign,Target customers,Email,1000,Marketing team,,Leads\r\n";
  const url = URL.createObjectURL(new Blob([csv], {type:"text/csv;charset=utf-8"}));
  const a = document.createElement("a"); a.href=url; a.download="marketing-plan-template.csv"; document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(url),1000);
}
export default function SalesForecastingCrm() {
  const [contrast,setContrast]=useState(false);
  const [query,setQuery]=useState("");
  const [menu,setMenu]=useState(null);
  const [active,setActive]=useState(sections[0].id);
  const [amount,setAmount]=useState(1000);
  const [probability,setProbability]=useState(10);
  const [confidence,setConfidence]=useState(3);
  const [slide,setSlide]=useState(0);
  const [modal,setModal]=useState(null);
  const [copied,setCopied]=useState(false);
  const [cookies,setCookies]=useState(()=>{try{return localStorage.getItem("sfc-cookies")==="all";}catch{return false;}});
  useEffect(()=>{window.scrollTo(0,0);const onScroll=()=>{const current=[...sections].reverse().find(s=>document.getElementById(s.id)?.getBoundingClientRect().top<=150);setActive(current?.id||sections[0].id);};const onKey=e=>{if(e.key==="Escape"){setModal(null);setMenu(null);setQuery("");}};window.addEventListener("scroll",onScroll,{passive:true});window.addEventListener("keydown",onKey);return()=>{window.removeEventListener("scroll",onScroll);window.removeEventListener("keydown",onKey);};},[]);
  useEffect(()=>{if(!modal)return;const old=document.body.style.overflow;document.body.style.overflow="hidden";return()=>{document.body.style.overflow=old;};},[modal]);
  const jump=id=>{setActive(id);setQuery("");setMenu(null);document.getElementById(id)?.scrollIntoView({behavior:"smooth"});};
  const info=(title,text="This destination has not been connected yet.")=>setModal({title,text});
  const menus={Blogs:[["Marketing","/marketing"],["Sales","/sales"],["Service","/customer-service-metrics"],["Website","/content"]],Topics:[["Sales Forecasting","/ultimate-guide-sales-forecasting"],["Forecast Report","#sfc-report"]],Insights:[["Sales Reporting Dashboard","/sales-reporting-dashboard"],["Exit Criteria","#sfc-criteria"]],Products:[["Sales Hub","/sales"],["Smart CRM","/smartcrm"],["Forecasting Software","/forecasting-software"]]};
  const copy=async()=>{try{await navigator.clipboard.writeText(window.location.href);setCopied(true);}catch{info("Article link",window.location.href);}};
  const share=platform=>{const url=encodeURIComponent(window.location.href);const urls={Facebook:`https://www.facebook.com/sharer/sharer.php?u=${url}`,LinkedIn:`https://www.linkedin.com/sharing/share-offsite/?url=${url}`,X:`https://twitter.com/intent/tweet?url=${url}`};window.open(urls[platform],"_blank","noopener,noreferrer");};
  return <div className={`ugsf-page sfc-page ${contrast?"ugsf-high-contrast":""}`}>
    <a className="ugsf-skip" href="#sfc-main">Skip to content</a>
    <header className="ugsf-header"><div className="ugsf-container ugsf-topbar"><div className="ugsf-top-left"><select aria-label="Select a language" value="English" onChange={()=>info("Language","This article is available in English.")}>{["English","Deutsch","Español","Français","Português"].map(l=><option key={l}>{l}</option>)}</select><label className="ugsf-contrast-control"><input type="checkbox" checked={contrast} onChange={e=>setContrast(e.target.checked)}/><span className="ugsf-switch"/>High Contrast</label></div><button className="ugsf-login" onClick={()=>info("Log in","Authentication is not connected yet.")}>Log in</button></div>
    <div className="ugsf-nav-border"><nav className="ugsf-container ugsf-navbar"><Link className="ugsf-logo" to="/">Alchemize<span>✦</span></Link><div className="ugsf-nav-links">{Object.entries(menus).map(([name,items])=><div className="ugsf-dropdown" key={name}><button aria-expanded={menu===name} onClick={()=>setMenu(menu===name?null:name)}>{name} ⌄</button>{menu===name&&<div className="ugsf-dropdown-menu">{items.map(([label,path])=>path.startsWith("#")?<button key={label} onClick={()=>jump(path.slice(1))}>{label}</button>:<Link key={label} to={path}>{label}</Link>)}</div>}</div>)}</div><div className="ugsf-search-wrapper"><div className="ugsf-search"><input type="search" aria-label="Search this article" placeholder="Search this article" value={query} onChange={e=>setQuery(e.target.value)}/></div>{query.trim()&&<div className="ugsf-search-results">{sections.filter(s=>s.title.toLowerCase().includes(query.toLowerCase())).map(s=><button key={s.id} onClick={()=>jump(s.id)}>{s.title}</button>)}{!sections.some(s=>s.title.toLowerCase().includes(query.toLowerCase()))&&<p>No matching sections.</p>}</div>}</div><Link to="/signup" className="ugsf-btn ugsf-btn-orange">Get started free</Link></nav></div></header>
    <main id="sfc-main"><div className="ugsf-container ugsf-breadcrumb"><Link to="/">Home</Link> › <Link to="/sales">Customers</Link> › <Link to="/forecasting-software">Forecasting Software</Link> › Sales Forecasting in Smart CRM</div>
    <section className="ugsf-container ugsf-hero"><div className="ugsf-hero-content"><p className="ugsf-eyebrow">TOOL OVERVIEW</p><h1>How to Do Sales Forecasting in HubSpot CRM</h1><p className="ugsf-author">Original article by: <strong>Kyle Jepson</strong></p><small>Adapted from the supplied 2020 HubSpot article. Product screens and features may have changed.</small></div><aside className="ugsf-hero-download"><div className="sfc-deals">{["$14,000","$700","$28,500"].map(v=><div key={v}><small>New deal</small><strong>{v}</strong></div>)}</div><p className="ugsf-eyebrow">FREE MARKETING PLAN TEMPLATE</p><h3>Plan your marketing goals and campaigns</h3><button type="button" onClick={downloadMarketingPlan} className="ugsf-btn ugsf-btn-orange">Download Now</button></aside></section>
    <div className="ugsf-container ugsf-reading-layout"><aside className="ugsf-sidebar"><div className="ugsf-sticky-sidebar"><h3>Table of Contents</h3><nav aria-label="Table of Contents">{sections.map(s=><button key={s.id} className={active===s.id?"ugsf-toc-active":""} onClick={()=>jump(s.id)}>{s.title}</button>)}</nav><Link className="ugsf-text-link" to="/forecasting-software">← Back to Forecasting Software</Link></div></aside>
    <article className="ugsf-article"><div className="ugsf-main-image"><Picture file="sales-forecasting-crm.webp" alt="Sales Forecasting in Smart CRM"/></div><p className="ugsf-updated">Updated: November 18, 2020</p>{intro.map((t,i)=><React.Fragment key={i}><p>{t}</p>{i===0&&<Link className="ugsf-text-link" to="/sales">Get Started with Sales Software for Free →</Link>}</React.Fragment>)}<details className="ugsf-mobile-toc"><summary>Table of Contents</summary>{sections.map(s=><button key={s.id} onClick={()=>jump(s.id)}>{s.title}</button>)}</details>
    {sections.map(s=><section className="sfc-section" key={s.id}><h2 id={s.id} className="ugsf-article-heading">{s.title}</h2>{s.blocks.map((b,i)=>b.kind==="heading"?<h3 key={i}>{b.text}</h3>:b.kind==="bullet"?<p className="sfc-bullet" key={i}>• {b.text}</p>:<p key={i}>{b.text}</p>)}
    {s.id === "sfc-report" && <div className="sfc-calculator"><h3>Deal Forecast — Interactive Example</h3><label>Deal amount ($)<input type="number" min="0" value={amount} onChange={e=>setAmount(Math.max(0,Number(e.target.value)||0))}/></label><label>Win probability (%)<input type="range" min="0" max="100" value={probability} onChange={e=>setProbability(Number(e.target.value))}/><span>{probability}%</span></label><strong>Weighted forecast: {(amount*probability/100).toLocaleString("en-US",{style:"currency",currency:"USD"})}</strong><small>Illustrative calculation, not live CRM data.</small><Link className="ugsf-text-link" to="/sales-reporting-dashboard">Access your dashboards →</Link></div>}
    {s.id === "sfc-criteria" && <><div className="ugsf-article-image"><Picture file="stage-properties.webp" alt="Required stage properties"/></div><div className="ugsf-article-image"><Picture file="stage-popup.webp" alt="Deal stage property popup"/></div><Link className="ugsf-text-link" to="/deal-pipeline">Explore Deal Pipeline →</Link></>}
    {s.id === "sfc-stale" && <><div className="ugsf-article-image"><Picture file="stale-deals-workflow.webp" alt="Stale deals workflow"/></div><Link className="ugsf-text-link" to="/sales-automation">Explore Sales Automation →</Link></>}
    {s.id === "sfc-confidence" && <div className="sfc-calculator"><h3>Deal confidence rating</h3><label>Confidence<select value={confidence} onChange={e=>setConfidence(Number(e.target.value))}>{[1,2,3,4,5].map(n=><option key={n} value={n}>{n} — {['Very low','Low','Moderate','High','Very high'][n-1]}</option>)}</select></label><p>Selected confidence: {confidence}/5. Demo only.</p><div className="ugsf-article-image"><Picture file="confidence-filter.webp" alt="Confidence filter"/></div></div>}
    {s.id === "sfc-tool" && <><div className="sfc-categories">{[["Commit","Most likely to close"],["Best case","Commit plus additional expected deals"],["Pipeline","All deals due in the period"]].map(([t,d])=><div key={t}><h4>{t}</h4><p>{d}</p></div>)}</div><div className="ugsf-article-image"><Picture file="forecasting-app.webp" alt="Forecasting tool"/></div><div className="ugsf-article-image"><Picture file="forecast-drilldown.webp" alt="Representative forecast drilldown"/></div></>}
    {s.id === "sfc-together" && <Link className="ugsf-btn ugsf-btn-orange" to="/forecasting-software">Explore Forecasting Software</Link>}
    </section>)}
    <div className="ugsf-topics"><strong>Topics:</strong><Link className="ugsf-text-link" to="/smartcrm">Tool Overview</Link></div><section className="ugsf-share-section"><h3>Don't forget to share this post!</h3><div className="ugsf-share-buttons">{["Facebook","LinkedIn","X"].map(p=><button key={p} onClick={()=>share(p)}>{p}</button>)}<button onClick={copy}>{copied?"Copied ✓":"Copy link"}</button></div></section></article></div>
    <section className="ugsf-related-section"><div className="ugsf-container"><div className="ugsf-related-heading"><h2>Related Articles</h2><div className="ugsf-carousel-controls"><button aria-label="Previous" onClick={()=>setSlide(v=>(v+2)%3)}>←</button><button aria-label="Next" onClick={()=>setSlide(v=>(v+1)%3)}>→</button></div></div><div className="ugsf-related-grid">{[0,1,2].map(i=>{const [title,date,file,path]=related[(slide+i)%3];const body=<><div className="ugsf-related-image"><Picture file={file} alt={title}/></div><div className="ugsf-related-content"><h3>{title}</h3><small>{date}</small><span>Read more →</span></div></>;return path?<Link className="ugsf-related-card" key={title} to={path}>{body}</Link>:<button className="ugsf-related-card sfc-card-button" key={title} onClick={()=>info(title,"The full article page has not been connected yet.")}>{body}</button>;})}</div></div></section><div className="ugsf-container ugsf-back"><button className="ugsf-btn ugsf-btn-orange" onClick={downloadMarketingPlan}>Free Marketing Plan Template</button><Link className="ugsf-btn ugsf-btn-outline" to="/forecasting-software">← Back to Forecasting Software</Link></div></main>
    <footer className="ugsf-footer"><div className="ugsf-container"><div className="ugsf-footer-grid">{Object.entries(footerData).map(([title,links])=><div className="ugsf-footer-column" key={title}><h3>{title}</h3>{links.map(([name,path])=>path?<Link key={name} to={path}>{name}</Link>:<button key={name} onClick={()=>info(name)}>{name}</button>)}</div>)}</div><div className="ugsf-footer-social">{["Facebook","Instagram","YouTube","X","LinkedIn","Reddit","TikTok"].map((p,i)=><button key={p} aria-label={p} onClick={()=>info(p)}>{["f","◎","▶","𝕏","in","●","♪"][i]}</button>)}</div><div className="ugsf-footer-bottom"><Link className="ugsf-footer-logo" to="/">Alchemize<span>✦</span></Link><p>Copyright © {new Date().getFullYear()} Alchemize Technologies.</p><div className="ugsf-legal-links">{["Legal Center","Privacy Policy","Security","Website Accessibility"].map(t=><button key={t} onClick={()=>info(t)}>{t}</button>)}<button onClick={()=>setModal({title:"Manage Cookies",cookie:true})}>Manage Cookies</button></div></div></div></footer>
    <button className="ugsf-back-top" aria-label="Back to top" onClick={()=>window.scrollTo({top:0,behavior:"smooth"})}>↑</button>
    {modal&&<div className="ugsf-overlay" onClick={()=>setModal(null)}><section className="ugsf-modal" role="dialog" aria-modal="true" aria-label={modal.title} onClick={e=>e.stopPropagation()}><button className="ugsf-close" autoFocus aria-label="Close" onClick={()=>setModal(null)}>×</button><h2>{modal.title}</h2>{modal.cookie?<><label className="ugsf-cookie-row">Necessary cookies<input type="checkbox" checked disabled/></label><label className="ugsf-cookie-row">Optional cookies<input type="checkbox" checked={cookies} onChange={e=>setCookies(e.target.checked)}/></label><button className="ugsf-btn ugsf-btn-orange" onClick={()=>{try{localStorage.setItem("sfc-cookies",cookies?"all":"necessary");}catch{}setModal(null);}}>Save preferences</button></>:<><p>{modal.text}</p><button className="ugsf-btn ugsf-btn-orange" onClick={()=>setModal(null)}>Close</button></>}</section></div>}
  </div>;
}
