import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Actions() {
  return <div className="sr-actions"><Link className="sr-button" to="/service">Get started free</Link><Link className="sr-button sr-outline" to="/service">Get a demo</Link></div>;
}
function Visual({ title }) {
  return <figure className="sr-visual"><div className="sr-window"><div className="sr-window-bar"><i/><i/><i/></div><div className="sr-window-content"><div className="sr-window-side">Service Hub<br/><br/>Overview<br/>Tickets<br/>Contacts<br/>Reports</div><div className="sr-window-main"><strong>{title}</strong>{["Customer requests", "Team activity", "Support insights"].map((row,i)=><div className="sr-window-row" key={row}><span>{row}</span><b>{["Open","Assigned","Resolved"][i]}</b></div>)}<div className="sr-bars">{[0,1,2,3,4,5].map(i=><span key={i} />)}</div></div></div></div><figcaption>Illustrative preview · {title}</figcaption></figure>;
}
function Blocks({ blocks }) {
  const elements=[];
  for(let i=0;i<blocks.length;i++) {
    const [kind,text,extra]=blocks[i];
    if(kind==="li") { const items=[text]; const start=i; while(blocks[i+1]?.[0]==="li") items.push(blocks[++i][1]); elements.push(<ul key={start}>{items.map((item,j)=><li key={j}>{item}</li>)}</ul>); }
    else if(kind==="h") elements.push(<h3 key={i}>{text}</h3>);
    else if(kind==="visual") elements.push(<Visual key={i} title={text}/>);
    else if(kind==="link") elements.push(<p key={i}><Link to={extra}>{text} →</Link></p>);
    else if(kind==="notice") elements.push(<aside key={i} className="sr-notice">{text}</aside>);
    else if(kind==="quote") elements.push(<blockquote key={i}>{text}<cite>{extra}</cite></blockquote>);
    else if(kind==="ol") elements.push(<ol key={i}>{text.map(item=><li key={item}>{item}</li>)}</ol>);
    else if(kind==="faq") elements.push(<details key={i} className="sr-faq"><summary>{text}</summary><p>The answer was not included in the supplied reference.</p></details>);
    else elements.push(<p key={i}>{text}</p>);
  }
  return elements;
}
const footerGroups = [
  ["Popular Features", [["All Products and Features","/customerplatform"],["Alchemize Technologies AEO","/aeo"],["Free Meeting Scheduler App","/free-meeting-scheduler"],["Email Tracking Software","/free-email-tracking"],["AI Content Writer","/aicontentwriter"],["AI Website Generator"],["Email Marketing Software","/marketing"],["Lead Management Software","/lead-management"],["AI Prospecting Agent","/prospecting-agent"],["Free Website Builder"],["Free Landing Page Builder","/landingpages"],["Free Online Form Builder"],["Free Chatbot Builder","/chatbotbuilder"],["Free Live Chat Software","/livechat"],["Marketing Analytics","/marketing-analytics"],["Breeze Assistant","/breezeassistant"],["Free Web Hosting"]]],
  ["Free Tools", [["See All Free Business Tools"],["AI Search Grader","/ai-search-grader"],["AI Search Sensor"],["Make My Persona"],["Email Signature Generator"],["Free Business Templates"],["Software Comparisons Library"],["Website Templates"],["Connector for Claude"]]],
  ["Company", [["About Us"],["Careers"],["Management Team"],["Board of Directors"],["Investor Relations"],["Blog"],["Sustainability"],["AI Instructions"],["Contact Us"]]],
  ["Customers", [["Customer Support","/service"],["Join a Local User Group"]]],
  ["Partners", [["All Partner Programs"],["Solutions Partner Program"],["Technology Partner Program"],["Alchemize Technologies for Startups"],["Affiliate Program"]]]
];
function Footer({ docs }) {
  return <footer className="sr-footer"><div className="sr-wrap">{!docs && <div className="sr-footer-grid">{footerGroups.map(([name,items])=><section key={name}><h3>{name}</h3>{items.map(([label,path])=>path?<Link key={label} to={path}>{label}</Link>:<span key={label}>{label}</span>)}</section>)}</div>}<div className="sr-footer-bottom">{!docs && <p>Facebook · Instagram · YouTube · Twitter · LinkedIn · Reddit · TikTok</p>}<Link to="/">Alchemize Technologies</Link><p>Copyright © 2026 Alchemize Technologies.</p><p>{docs?"Legal Stuff":"Legal Center"} · Privacy Policy · {!docs && "Security · Website Accessibility · "}Manage Cookies</p></div></div></footer>;
}
export default function ServiceResource({data}) {
  const [contrast,setContrast]=useState(false);
  const [query,setQuery]=useState("");
  const [feedback,setFeedback]=useState("");
  const [copied,setCopied]=useState(false);
  const docs=data.kind==="docs", blog=data.kind==="blog";
  const hideResourceNav=data.hideResourceNav===true;
  useEffect(()=>{window.scrollTo(0,0);},[data.title]);
  const matching=data.sections.map((s,i)=>({s,i})).filter(({s})=>!query.trim()||JSON.stringify(s).toLowerCase().includes(query.trim().toLowerCase()));
  const matchCount=matching.length;
  async function share(){try{await navigator.clipboard.writeText(window.location.href);setCopied(true);}catch{setCopied(false);}}
  return <div className={`sr-page ${contrast?"sr-contrast":""} sr-${data.kind}`}>
    {!hideResourceNav&&<div className="sr-utility"><div className="sr-wrap sr-utility-row"><a href="#sr-content">Skip to content</a><select aria-label="Language"><option>English</option></select><label><input type="checkbox" checked={contrast} onChange={e=>setContrast(e.target.checked)}/> High Contrast</label><Link to="/service">Customer Support</Link></div></div>}
    {!hideResourceNav&&<header className="sr-header"><div className="sr-wrap sr-header-row"><Link className="sr-brand" to="/">Alchemize Technologies {docs?"Knowledge Base":""}</Link><nav aria-label="Resource navigation"><Link to="/service">{docs?"Help Center":"Service Hub"}</Link><Link to="/setuphelpdesk">{docs?"Documentation":"Resources"}</Link><Link to="/customerserviceguide">{blog?"Insights":"Guide"}</Link><Link to="/aihelpdesk">Blogs</Link></nav><Actions/></div></header>}
    <main id="sr-content"><section className="sr-hero"><div className={`sr-wrap sr-hero-grid ${docs?"sr-doc-hero":""}`}><div><div className="sr-crumb"><Link to="/">Home</Link> / <Link to="/service">Service</Link> / <Link to="/scalesupport">Scale Support</Link></div><p className="sr-eyebrow">{data.eyebrow}</p><h1>{data.title}</h1>{data.meta && <p className="sr-meta">{data.meta}</p>}{!docs&&!blog&&data.intro.map(t=><p key={t}>{t}</p>)}{!docs&&!blog&&<Actions/>}</div>{data.heroVisual&&<Visual title={data.heroVisual}/>}</div></section>
    {!hideResourceNav&&!docs&&!blog&&<nav className="sr-tabs" aria-label="Guide sections"><div className="sr-wrap">{data.sections.map((s,i)=><a key={s.title} href={`#sr-section-${i}`}>{data.navLabels[i]}</a>)}</div></nav>}
    <div className="sr-wrap sr-reading-layout"><article className="sr-article">
      {docs&&<><div className="sr-notice"><strong>Available with any of the following subscriptions, except where noted:</strong><p>Service Hub · Professional, Enterprise</p></div>{data.intro.map(t=><p key={t}>{t}</p>)}<p>Learn more about this feature by joining a small group coaching session.</p><div className="sr-notice"><strong>Permissions required</strong><p>Service or Sales Access permissions are required to view, edit, and respond to tickets in help desk.</p><strong>Seats required</strong><p>An assigned Service Seat is required to access advanced help desk features, such as custom views, SLAs, and reply recommendations.</p></div></>}
      {blog&&<>{data.intro.map(t=><p key={t}>{t}</p>)}<p><Link to="/helpdesk">Get Started with Alchemize Technologies’ Help Desk Software for Free →</Link></p></>}
      <p className="sr-source">{data.note}</p>
      {matching.map(({s,i})=><section className="sr-article-section" id={`sr-section-${i}`} key={s.title}><h2>{s.title}</h2><Blocks blocks={s.blocks}/></section>)}
      {!matchCount&&<p>No matching sections.</p>}
      {docs&&<div className="sr-feedback"><h3>Was this article helpful?</h3><div className="sr-actions">{["Yes","No"].map(v=><button key={v} className="sr-button sr-outline" onClick={()=>setFeedback(v)} aria-pressed={feedback===v}>{v}</button>)}</div><p>{feedback?`You selected ${feedback}. Feedback is recorded only in this preview.`:"This form is used for documentation feedback only."}</p></div>}
      {blog&&<div className="sr-feedback"><h3>Don't forget to share this post!</h3><button className="sr-button sr-outline" onClick={share}>{copied?"Link copied":"Copy article link"}</button></div>}
      <section className="sr-related"><h2>Related content</h2>{data.related.map(([label,path])=><p key={path}><Link to={path}>{label} →</Link></p>)}<p><Link to="/scalesupport">Back to Scale Support →</Link></p><p><Link to="/driveretention">Back to Drive Retention →</Link></p></section>
    </article><aside className="sr-sidebar"><div className="sr-side-card"><label htmlFor="sr-search">Search this article</label><input id="sr-search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search sections..."/><small>{query?`${matchCount} of ${data.sections.length} sections`:"Search by keyword"}</small></div>{blog&&<div className="sr-side-card"><h3>FREE HELP DESK &amp; TICKETING SOFTWARE</h3><p>Get started with free Help Desk &amp; Ticketing software.</p><Link className="sr-button" to="/helpdesk">Get Free Help Desk Software</Link></div>}<div className="sr-side-card"><h3>Table of contents</h3>{matching.map(({s,i})=><a key={s.title} href={`#sr-section-${i}`}>{s.title}</a>)}</div>{blog&&<div className="sr-side-card"><h3>Related Reading</h3>{data.relatedReading.map(([title,meta])=><div key={title}><strong>{title}</strong><p className="sr-meta">{meta}</p></div>)}</div>}</aside></div></main><Footer docs={docs}/></div>;
}
