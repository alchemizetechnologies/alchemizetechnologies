import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
const title = "Manage your CRM database";
const meta = "Last updated: December 1, 2026";
const blocks = [
  {
    "kind": "p",
    "text": "Available with any of the following subscriptions, except where noted:"
  },
  {
    "kind": "p",
    "text": "All products and plans"
  },
  {
    "kind": "h2",
    "text": "Let Breeze review your import file",
    "id": "section-2"
  },
  {
    "kind": "p",
    "text": "The step-by-step guide for setting up your CRM is below. To get started, you can attach a file for importing contacts and ask Breeze to check it before you import."
  },
  {
    "kind": "p",
    "text": "Here's an example prompt:"
  },
  {
    "kind": "p",
    "text": "Check my import file for formatting errors, missing required properties and invalid values, and tell me what to fix before I import."
  },
  {
    "kind": "p",
    "text": "The foundation of your HubSpot account is a database of your business relationships and processes, called the CRM (Customer Relationship Management). Below, learn more about the main components of the CRM, as well as how to get started managing a CRM database in HubSpot."
  },
  {
    "kind": "p",
    "text": "Before getting started, make sure you’re logged in to your account. Learn more about logging in to HubSpot."
  },
  {
    "kind": "p",
    "text": "For in-depth video training, check out the Getting Started with HubSpot CRM lesson on the HubSpot Academy."
  },
  {
    "kind": "h2",
    "text": "Understand objects, records, and properties",
    "id": "section-9"
  },
  {
    "kind": "p",
    "text": "The main components of the HubSpot CRM are objects, records, and properties."
  },
  {
    "kind": "p",
    "text": "Objects: represent your customers and business process information."
  },
  {
    "kind": "p",
    "text": "Records: single instances of an object, where you can store information in properties, track interactions, and view associations."
  },
  {
    "kind": "p",
    "text": "Properties: the different fields where you can store information on a record. There are default properties included in your account for each object. For most objects, you can also create custom properties to reflect your business needs."
  },
  {
    "kind": "p",
    "text": "For example, John Doe is a contact record and his email address, johndoe@email.com is stored in the Email contact property. His company, Orange Inc., is a company record, which is associated with the John Doe contact record. As John interacts with your sales and support teams, you can create and associate deals and tickets with both John and his company. You can also log any interactions you’ve had with John, such as emails and calls, on the records."
  },
  {
    "kind": "p",
    "text": "Learn more about available objects and the HubSpot tools they interact with."
  },
  {
    "kind": "p",
    "text": "To better understand your existing object relationships and data, learn how to view an overview of your data model."
  },
  {
    "kind": "h2",
    "text": "Create and import records",
    "id": "section-17"
  },
  {
    "kind": "p",
    "text": "Records can be added to HubSpot in multiple ways. You can manually create them or import them in bulk from other systems. When importing, you can import records from a single object (e.g., contacts) or import and associate records from multiple objects (e.g., contacts and companies). You can also use HubSpot data sync to set up a two-way data sync between HubSpot and a variety of other platforms."
  },
  {
    "kind": "p",
    "text": "Manually create records"
  },
  {
    "kind": "p",
    "text": "Understand the import tool"
  },
  {
    "kind": "p",
    "text": "Set up your import files"
  },
  {
    "kind": "p",
    "text": "Import records and activities: Single object | Multiple objects"
  },
  {
    "kind": "p",
    "text": "Connect and use HubSpot data sync"
  },
  {
    "kind": "h2",
    "text": "Manage properties",
    "id": "section-24"
  },
  {
    "kind": "p",
    "text": "Properties allow you to store all the different types of information you collect about your records in HubSpot. This information allows you to segment, track, and report on your HubSpot database. Each of HubSpot's standard objects has its own set of default properties, which apply to all records within that object. You can also create custom properties to store additional types of information about your records."
  },
  {
    "kind": "p",
    "text": "Create and edit properties"
  },
  {
    "kind": "p",
    "text": "Organize, export, or delete properties"
  },
  {
    "kind": "p",
    "text": "Property field types in HubSpot"
  },
  {
    "kind": "h2",
    "text": "View and segment records",
    "id": "section-29"
  },
  {
    "kind": "p",
    "text": "Each object in HubSpot has an index page where you can see all of the records within that object. On each index page, you can filter records based on the information stored in their property values, and save the filters as a view that you can revisit. For example, you can filter the contacts index page to show all contacts who have not been contacted in the past 90 days. Using the segments tool (previously called lists), you can filter records based on property values as well as additional criteria options."
  },
  {
    "kind": "p",
    "text": "View and filter records"
  },
  {
    "kind": "p",
    "text": "Create and manage saved views"
  },
  {
    "kind": "p",
    "text": "Differences between saved views, active segments, and static segments"
  },
  {
    "kind": "p",
    "text": "Create and use segments"
  },
  {
    "kind": "p",
    "text": "Determine your filter criteria"
  },
  {
    "kind": "h2",
    "text": "Edit records and log activities",
    "id": "section-36"
  },
  {
    "kind": "p",
    "text": "For each record, you can view and edit the information stored in each property. Records have sidebars and preview cards that you can customize to choose which properties are shown on a record. You can also view a timeline of all activities, including calls, meetings, emails, tasks, notes, and more. Certain properties and activities in HubSpot are updated and logged automatically, but you can also edit property values and add activities manually."
  },
  {
    "kind": "p",
    "text": "Edit property values: On an individual record | Multiple records in bulk"
  },
  {
    "kind": "p",
    "text": "View and filter activities on a record timeline"
  },
  {
    "kind": "p",
    "text": "Manually log a new call, note, email, or meeting on a record"
  },
  {
    "kind": "p",
    "text": "Associate existing activities with records"
  },
  {
    "kind": "h2",
    "text": "Associate records",
    "id": "section-42"
  },
  {
    "kind": "p",
    "text": "Associating records allows you to track the relationships between records across different objects. For example, if you have multiple contacts at one company, you can associate all of them to that company. If your account has a Professional or Enterprise subscription, you can also create association labels to define the relationships between your records."
  },
  {
    "kind": "p",
    "text": "Associate records"
  },
  {
    "kind": "p",
    "text": "Automatic logging of activities between associated records"
  },
  {
    "kind": "p",
    "text": "Create and use association labels (Professional and Enterprise only)"
  },
  {
    "kind": "p",
    "text": "View available object associations."
  },
  {
    "kind": "h2",
    "text": "Customize records",
    "id": "section-48"
  },
  {
    "kind": "p",
    "text": "On each record, there are sections that display property information, associated records, and how the record is used in other tools, such as segments or reports. To help your account's users access the most useful information, you can customize which properties, associations, and tools are shown on records for each object. If your account has teams, you can also customize record views for specific teams."
  },
  {
    "kind": "p",
    "text": "Customize record layouts"
  },
  {
    "kind": "p",
    "text": "Customize record preview sidebars"
  },
  {
    "kind": "p",
    "text": "Customize properties shown on records for yourself"
  },
  {
    "kind": "h2",
    "text": "Join the HubSpot Community",
    "id": "section-53"
  },
  {
    "kind": "p",
    "text": "To engage with other users and get more out of your HubSpot tools, join the HubSpot Community. You can see examples from peers, get tips and advice from experts, learn how to troubleshoot common issues, and submit feedback to the Product team."
  },
  {
    "kind": "p",
    "text": "Getting Started With the HubSpot Community"
  },
  {
    "kind": "p",
    "text": "Create your Community user account"
  },
  {
    "kind": "p",
    "text": "Introduce yourself on the Community welcome forum"
  },
  {
    "kind": "p",
    "text": "Get the latest updates from the Community newsletter"
  }
];
const faqs = [];
const knowledge = true;
const product = false;
const related = [
  "HubSpot Glossary",
  "Generate Sales",
  "Set up your HubSpot CRM for growth"
];
const footer = [["Popular Features", ["All Products and Features", "HubSpot AEO", "Free Meeting Scheduler App", "Email Tracking Software", "AI Content Writer", "AI Website Generator", "Email Marketing Software", "Lead Management Software", "AI Prospecting Agent", "Free Website Builder", "Free Landing Page Builder", "Free Online Form Builder", "Free Chatbot Builder", "Free Live Chat Software", "Marketing Analytics", "Breeze Assistant", "Free Web Hosting"]], ["Free Tools", ["See All Free Business Tools", "AI Search Grader", "AI Search Sensor", "Make My Persona", "Email Signature Generator", "Free Business Templates", "Software Comparisons Library", "Website Templates", "Connector for Claude"]], ["Company", ["About Us", "Careers", "Management Team", "Board of Directors", "Investor Relations", "Blog", "Sustainability", "Contact Us"]], ["Customers", ["Customer Support", "Join a Local User Group"]], ["Partners", ["All Partner Programs", "Solutions Partner Program", "Technology Partner Program", "HubSpot for Startups", "Affiliate Program"]]];

export default function CrmDatabase() {
 const [contrast,setContrast]=useState(false), [query,setQuery]=useState(""), [position,setPosition]=useState(0), [feedback,setFeedback]=useState(""), [notice,setNotice]=useState(""), [expanded,setExpanded]=useState(false);
 useEffect(()=>{window.scrollTo(0,0);},[]);
 useEffect(()=>{const close=e=>{if(e.key==='Escape')setNotice("");};window.addEventListener('keydown',close);return()=>window.removeEventListener('keydown',close);},[]);
 const toc=blocks.filter(b=>b.kind==='h2');
 const hits=query.trim()?blocks.map((b,i)=>b.text.toLowerCase().includes(query.trim().toLowerCase())?i:-1).filter(i=>i>=0):[];
 const jump=delta=>{if(!hits.length)return;const n=(position+delta+hits.length)%hits.length;setPosition(n);document.getElementById('crr-block-'+hits[n])?.scrollIntoView({behavior:'smooth',block:'center'});};
 const linkMap={"Manually create records":"/contactmanagement","Understand the import tool":"/crmimport","Connect and use HubSpot data sync":"/datasync"};
 const cta=<Link className="crr-btn" to="/fullyintegratedsmartcrm">Get started free</Link>;
 return <main className={`crr-page ${contrast?'crr-contrast':''}`}>
 <a className="crr-skip" href="#crr-article">Skip to content</a>
 <header className="crr-header"><div className="crr-wrap crr-top"><label>Language <select aria-label="Language"><option>English</option></select></label><label><input type="checkbox" checked={contrast} onChange={e=>setContrast(e.target.checked)}/> High Contrast</label>{knowledge?<a href="https://app.hubspot.com/login">Go to my account</a>:<><a href="https://help.hubspot.com/">Customer Support</a><a href="https://app.hubspot.com/login">Log in</a></>}<a href="https://www.hubspot.com/products/get-demo">Get a demo</a></div><div className="crr-wrap crr-nav"><Link className="crr-brand" to="/">HubSpot {knowledge?'Knowledge Base':product?'':'Blogs'}</Link><nav>{(knowledge?['Help Center','Documentation','Training','Community','Blogs']:product?['About','Products','Solutions','Pricing','Resources']:['Blogs','Topics','Insights','Products']).map(t=><button type="button" key={t} onClick={()=>setNotice(t+': destination not connected in this demo.')}>{t} ▾</button>)}</nav>{cta}</div></header>
 {knowledge&&<div className="crr-banner">Upcoming support closure (ET): On Tuesday, December 8th, our phone support will be closed from 7:00 AM to 7:00 PM in observance of a regional holiday. However, our Chat and Email will remain available. Premium Support subscribers will continue to have 24/7 access to all support channels.</div>}
 <div className="crr-wrap crr-crumb"><Link to="/">Home</Link> › <Link to="/fullyintegratedsmartcrm">{knowledge?'Knowledge Base / Get Started':product?'HubSpot Free CRM':'Sales'}</Link> › {title}</div>
 <section className={product?'crr-hero':'crr-wrap crr-title'}>{product?<div className="crr-wrap crr-hero-grid"><div><p>HubSpot Free CRM</p><h1>{title}</h1><p>Discover how CRM software transforms customer relationships into business growth. From understanding core features to choosing the right platform, get everything you need to make an informed decision.</p>{cta} <a className="crr-outline" href="https://www.hubspot.com/products/get-demo">Get a demo</a></div><div className="crr-image" role="img" aria-label="Customer journey illustration placeholder"/></div>:<><h1>{title}</h1><p>{meta}</p></>}</section>
 {product&&<nav className="crr-tabs crr-wrap">{toc.map(b=><a key={b.id} href={'#'+b.id}>{b.text}</a>)}<a href="#crr-related">Related Resources</a><a href="#crr-faq">FAQs</a></nav>}
 {!knowledge&&!product&&<section className="crr-wrap crr-promo"><div className="crr-image" role="img" aria-label="CRM software screenshot placeholder"/><div><h2>FREE CRM SOFTWARE</h2><p>CRM software from startup to enterprise.</p>{cta}</div></section>}
 <div className={`crr-wrap crr-layout ${product?'crr-product-layout':''} ${knowledge?'crr-kb-layout':''}`}>
 {!product&&<aside className="crr-side"><h3>Table of Contents</h3>{toc.map(b=><a key={b.id} href={'#'+b.id}>{b.text}</a>)}{faqs.length>0&&<a href="#crr-faq">Frequently Asked Questions</a>}<h3>Related {knowledge?'content':'Reading'}</h3>{related.map(t=><p key={t}>{t}</p>)}<Link to="/fullyintegratedsmartcrm">← Back to Smart CRM</Link></aside>}
 <article id="crr-article" className="crr-article">
 {knowledge&&<div className="crr-search"><label htmlFor="crr-search-input">Search this article</label><input id="crr-search-input" value={query} onChange={e=>{setQuery(e.target.value);setPosition(0);}} placeholder="Search this article"/><small>{hits.length?`${position+1} / ${hits.length}`:'0 / 0'}</small><button disabled={!hits.length} onClick={()=>jump(-1)}>Previous</button><button disabled={!hits.length} onClick={()=>jump(1)}>Next</button></div>}
 {blocks.map((b,i)=>{const cls=hits.includes(i)?'crr-hit':'';const id='crr-block-'+i;return <div key={i} id={id} className={cls}>{b.kind==='h2'?<h2 id={b.id}>{b.text}</h2>:b.kind==='h3'?<h3 id={b.id}>{b.text}</h3>:b.kind==='image'?<figure><div className="crr-image" role="img" aria-label={b.text}/><figcaption>{b.text}</figcaption></figure>:b.kind==='table'?<div className="crr-table-wrap"><table><thead><tr>{b.headers.map(t=><th key={t}>{t}</th>)}</tr></thead><tbody>{b.rows.slice(0,expanded?b.rows.length:5).map((r,j)=><tr key={j}>{r.map((c,k)=><td key={k}>{c}</td>)}</tr>)}</tbody></table>{b.rows.length>5&&<button className="crr-btn" onClick={()=>setExpanded(v=>!v)}>{expanded?'Show fewer rows':'View all rows'}</button>}</div>:<p>{linkMap[b.text]?<Link to={linkMap[b.text]}>{b.text}</Link>:b.text}</p>}{knowledge&&b.text.startsWith('Check my import file')&&<Link className="crr-btn" to="/alchemize-assistant">Try it in Breeze</Link>}</div>})}
 {product&&<section id="crr-related"><h2>Related Resources</h2><div className="crr-cards">{[['Free CRM Software','Unify your customer data on one platform.','/fullyintegratedsmartcrm'],['Integrate Your Tech Stack','Connect your essential business tools.','/app-marketplace'],['Set Up Your HubSpot CRM Database','Learn about the main components of CRM.','/crmdatabase']].map(([t,d,path])=><article key={t}><div className="crr-image" role="img" aria-label={t}/><h3><Link to={path}>{t}</Link></h3><p>{d}</p><Link to={path}>Learn more →</Link></article>)}</div><h2>Maximize Value With HubSpot’s Free CRM</h2><p>HubSpot's platform combines CRM, marketing, sales, and service tools in one powerful solution.</p>{cta}</section>}
 {faqs.length>0&&<section id="crr-faq"><h2>{product?'Frequently Asked Questions':'Frequently Asked Questions About CRM Integration Tools'}</h2>{faqs.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>}
 {knowledge?<section className="crr-feedback"><h3>Was this article helpful?</h3>{['Yes','No'].map(v=><button key={v} onClick={()=>setFeedback(v)}>{v}</button>)}{feedback&&<p>Feedback selected: {feedback}. This demo does not submit feedback.</p>}<p>This form is used for documentation feedback only.</p></section>:!product&&<section className="crr-feedback"><h3>Don't forget to share this post!</h3><button onClick={async()=>{try{await navigator.clipboard.writeText(window.location.href);setNotice('Link copied');}catch{setNotice('Copy the address from your browser.');}}}>Copy article link</button><a href={'https://www.linkedin.com/sharing/share-offsite/?url='+encodeURIComponent(window.location.href)} target="_blank" rel="noreferrer">LinkedIn</a></section>}
 {!product&&<div className="crr-related"><h2>Related content</h2><Link to="/crm">What is CRM?</Link><Link to="/crmdatabase">Manage your CRM database</Link><Link to="/crmintegration">What is CRM integration?</Link></div>}</article></div>
 <footer className="crr-footer"><div className="crr-wrap crr-footer-grid">{!knowledge&&footer.map(([heading,items])=><section key={heading}><h3>{heading}</h3>{items.map((t,i)=><button key={i} onClick={()=>setNotice(t+': destination not connected in this demo.')}>{t}</button>)}</section>)}</div><div className="crr-wrap crr-footer-bottom"><Link to="/">HubSpot</Link><p>Copyright © 2026 HubSpot, Inc.</p><a href="https://legal.hubspot.com/legal-stuff">Legal Stuff</a> · <a href="https://legal.hubspot.com/privacy-policy">Privacy Policy</a> · <button onClick={()=>setNotice('Cookie settings are not connected in this demo.')}>Manage Cookies</button></div></footer>
 {notice&&<div className="crr-overlay" onClick={()=>setNotice('')}><section role="dialog" aria-modal="true" aria-label="Information" onClick={e=>e.stopPropagation()}><p>{notice}</p><button autoFocus onClick={()=>setNotice('')}>Close</button></section></div>}
 </main>;
}
