import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const reports = [
  { title: "Meet and exceed your goals with real-time sales reports.", text: "Give sales managers instant access to the data they need to make confident decisions. Create customizable visual reports for your pipeline, team performance, deal status, prospecting touches and conversions. AI-powered tools can help generate report descriptions faster.", chart: "Deal forecast", values: [42, 65, 51, 82, 73, 96] },
  { title: "Gain total visibility into sales performance at the click of a button.", text: "See whether your team is on track to hit its targets. Get started with pre-built reports to track deal forecasts, prospecting and sales activities, all in one connected workspace.", chart: "Deal pipeline analytics", values: [95, 78, 62, 47, 35, 24] },
  { title: "Leverage easy-to-build custom reports.", text: "Build reports on single-object and cross-object CRM data. Visualize lead funnels, target account engagement and custom objects without relying on an administrator.", chart: "Custom report builder", values: [30, 60, 44, 76, 56, 88] },
  { title: "Demystify your sales performance.", text: "Understand the reasons behind your results. Prioritize team efforts with real-time deal data and identify opportunities with waterfall reporting and weighted pipeline forecasts.", chart: "Weighted pipeline forecast", values: [25, 43, 38, 66, 78, 92] },
  { title: "Coach reps based on best practices.", text: "Understand what top performers do differently. Review sales activities and conversations, identify coaching opportunities and help every rep get back on track.", chart: "Call review & coaching", values: [67, 83, 55, 91, 72, 86] },
];
const faqs = [
  ["What is Alchemize’s sales reporting software?", "Sales reporting software helps teams visualize pipeline, revenue, activities and performance in one place."],
  ["What makes sales reporting software so useful?", "Pre-built reports, customizable dashboards and accessible insights help managers make informed decisions."],
  ["Does sales reporting software integrate with other sales tools?", "Integrations depend on the connected CRM and configured tools. This page is a frontend preview."],
  ["What is the difference between sales analytics and the report builder?", "Sales analytics focuses on interpreting sales performance, while a report builder lets you define and visualize specific data sets."]
];
const features = [
  ["Free Meeting Scheduler", "Book more appointments with a meeting scheduling link.", "/free-meeting-scheduler"],
  ["Free Email Tracking Software", "Follow up with leads when they engage with emails.", "/free-email-tracking"],
  ["Sales Automation Tools", "Automate follow-ups and lead rotation.", "/sales-automation"],
  ["Deal Scoring", "Prioritize promising opportunities.", "/deal-scoring"],
  ["Deal Pipelines", "Track deals across your pipeline.", "/deal-pipeline"],
  ["Sales Methodology Scoring", "Standardize your sales framework.", "/sales-methodology-scoring"]
];
const footer = {
  "Popular Features": [["All Products and Features","/"],["Alchemize AEO","/marketing"],["Free Meeting Scheduler App","/free-meeting-scheduler"],["Email Tracking Software","/free-email-tracking"],["AI Content Writer","/content"],["AI Website Generator","/content"],["Email Marketing Software","/marketing"],["Lead Management Software","/lead-management"],["AI Prospecting Agent","/prospecting-agent"],["Free Website Builder","/content"],["Free Landing Page Builder","/marketing"],["Free Online Form Builder","/marketing"],["Free Chatbot Builder","/service"],["Free Live Chat Software","/service"],["Marketing Analytics","/marketing-analytics"],["Breeze Assistant","/"],["Free Web Hosting","/content"]],
  "Free Tools": ["See All Free Business Tools","AI Search Grader","AI Search Sensor","Make My Persona","Email Signature Generator","Free Business Templates","Software Comparisons Library","Website Templates","Connector for Claude"],
  "Company": ["About Us","Careers","Management Team","Board of Directors","Investor Relations","Blog","Sustainability","AI Instructions","Contact Us"],
  "Customers": ["Customer Support","Join a Local User Group"],
  "Partners": ["All Partner Programs","Solutions Partner Program","Technology Partner Program","Alchemize for Startups","Affiliate Program"]
};
function ReportPreview({ report }) {
  return <div className="sar-dashboard"><div className="sar-dash-top"><strong>{report.chart}</strong><span>Sample data · This quarter</span></div><div className="sar-kpis">{[["Pipeline","$248K"],["Deals","42"],["Target","86%"]].map(([label,value])=><div key={label}><small>{label}</small><strong>{value}</strong></div>)}</div><div className="sar-chart" aria-label={`${report.chart}, illustrative values`} role="img">{report.values.map((v,i)=><div className="sar-bar-col" key={i}><div className="sar-bar-track"><div style={{height:`${v}%`}}><span>{v}</span></div></div><small>{["Jan","Feb","Mar","Apr","May","Jun"][i]}</small></div>)}</div><div className="sar-dash-bottom">● Sales performance <span>Illustrative report</span></div></div>;
}
export default function SalesAnalyticsReport() {
  const navigate = useNavigate();
  const openCertification = () => navigate("/reporting-certification");
  const openCreateSalesReports = () => navigate("/create-sales-reports");
  const openSalesReportingResources = () => navigate("/sales-reporting-resources");
  const [preview,setPreview]=useState(null);
  const [slide,setSlide]=useState(0);
  const [contrast,setContrast]=useState(false);
  const [cookies,setCookies]=useState(false);
  const [notice,setNotice]=useState("");
  const [analytics,setAnalytics]=useState(()=>{try{return JSON.parse(localStorage.getItem("sarCookies")||"{}").analytics===true;}catch{return false;}});
  useEffect(()=>{const handler=e=>{if(e.key==="Escape"){setPreview(null);setCookies(false);setNotice("");}};window.addEventListener("keydown",handler);return()=>window.removeEventListener("keydown",handler);},[]);
  const openInfo=(name)=>setNotice(`${name} — this destination has not been connected yet.`);
  const saveCookies=(value)=>{setAnalytics(value);localStorage.setItem("sarCookies",JSON.stringify({necessary:true,analytics:value}));setCookies(false);};
  const signup="/sales-methodology-scoring";
  return <div className={`sar-page ${contrast?"sar-contrast":""}`}>
    <a className="sar-skip" href="#sar-main">Skip to content</a>

    <main id="sar-main"><div className="sar-breadcrumb"><Link to="/sales">Sales Hub</Link> › Sales Reporting & Performance Management Software</div>
    <section className="sar-hero"><div><span className="sar-eyebrow">SALES HUB</span><h1>Sales Reporting &amp; Performance Management Software</h1><p>Analyze and visualize your sales data with sales reporting software — deliver insights and empower your team to optimize strategy and hit targets.</p><Link className="sar-cta" to="/signup">Get started free</Link></div><button className="sar-preview-button" onClick={()=>setPreview(reports[0])}><ReportPreview report={reports[0]}/><span>Click to enlarge ↗</span></button></section>
    <section className="sar-benefits">{["Choose from dozens of pre-built reports or customize your own","Report on pipeline revenue and track target attainment","Monitor sales activities and unlock performance with deep coaching insights"].map(t=><div key={t}><b>✓</b><p>{t}</p></div>)}</section>
    <section className="sar-report-list">{reports.map((r,i)=><article className={`sar-report ${i%2?"sar-reverse":""}`} key={r.chart}><button className="sar-preview-button" onClick={()=>setPreview(r)}><ReportPreview report={r}/><span>Click to enlarge ↗</span></button><div><span className="sar-eyebrow">SALES INSIGHTS / 0{i+1}</span><h2>{r.title}</h2><p>{r.text}</p></div></article>)}</section>
    <section className="sar-contact"><h2>Have questions? We'll walk you through it.</h2><button className="sar-cta" onClick={()=>openInfo("Contact Sales")}>Contact Sales</button></section>
    <section className="sar-quote"><span>“</span><blockquote>We’re getting greater insights into prospects and their behavior, which helps us prepare for meetings and get ahead of any issues that might be developing.</blockquote><strong>Colum Lundt · CRO, Sandler Training</strong><small>Reference testimonial from the supplied Alchemize Technologies page, not an Alchemize customer claim.</small></section>
    <section className="sar-resources" id="sar-resources"><h2>Related Resources</h2><p>If you’re interested in sales reporting, these related resources may help.</p><div className="sar-cards">{[["Reporting Certification","Build your reporting skills and make confident data-driven decisions.","Start the reporting course"],["How to Create Sales Reports","Learn how to create reports that help managers and reps understand performance.","Learn how to create sales reports"],["Sales Reporting Resources","Learn about forecasting, compensation and more.","Get free sales reporting resources"]].map(([n,d,a],i)=><article key={n}><div className="sar-resource-art">{["▥","▤","↗"][i]}</div><h3>{i === 0 ? <Link to="/reporting-certification">{n}</Link> : i === 1 ? <Link to="/create-sales-reports">{n}</Link> : <Link to="/sales-reporting-resources">{n}</Link>}</h3><p>{d}</p><button type="button" onClick={() => i === 0 ? openCertification() : i === 1 ? openCreateSalesReports() : openSalesReportingResources()}>{a} →</button></article>)}</div></section>
    <section className="sar-faq"><h2>Frequently Asked Questions</h2>{faqs.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>
    <section className="sar-popular"><h2>Popular Features in Sales Hub</h2><p>Explore additional Sales Hub features below.</p><div className="sar-controls"><button aria-label="Previous features" onClick={()=>setSlide((slide+features.length-1)%features.length)}>← Previous</button><button aria-label="Next features" onClick={()=>setSlide((slide+1)%features.length)}>Next →</button></div><div className="sar-cards">{[0,1,2].map(offset=>{const [n,d,p]=features[(slide+offset)%features.length];return <Link key={p} to={p}><h3>{n}</h3><p>{d}</p><strong>Explore feature →</strong></Link>;})}</div></section></main>
    <footer className="sar-footer"><div className="sar-footer-grid">{Object.entries(footer).map(([title,items])=><div key={title}><h3>{title}</h3>{items.map(item=>Array.isArray(item)?<Link key={item[0]} to={item[1]}>{item[0]}</Link>:<button key={item} onClick={()=>openInfo(item)}>{item}</button>)}</div>)}</div><div className="sar-social">{["Facebook","Instagram","YouTube","Twitter","LinkedIn","Reddit","TikTok"].map(n=><button key={n} onClick={()=>openInfo(n)}>{n}</button>)}</div><Link className="sar-logo" to="/">Alchemize<span>✦</span></Link><p>Copyright © {new Date().getFullYear()} Alchemize Technologies.</p><div className="sar-legal">{["Legal Center","Privacy Policy","Security","Website Accessibility"].map(n=><button key={n} onClick={()=>openInfo(n)}>{n}</button>)}<button onClick={()=>setCookies(true)}>Manage Cookies</button></div></footer>
    {(preview||cookies||notice)&&<div className="sar-overlay" onClick={()=>{setPreview(null);setCookies(false);setNotice("");}}><section className={`sar-modal ${preview?"sar-modal-wide":""}`} role="dialog" aria-modal="true" aria-label={preview?.chart||"Page information"} onClick={e=>e.stopPropagation()}><button className="sar-close" aria-label="Close" onClick={()=>{setPreview(null);setCookies(false);setNotice("");}}>×</button>{preview?<ReportPreview report={preview}/>:cookies?<><h2>Cookie preferences</h2><p>Necessary cookies are always enabled.</p><label><input type="checkbox" checked={analytics} onChange={e=>setAnalytics(e.target.checked)}/> Analytics cookies</label><button className="sar-cta" onClick={()=>saveCookies(analytics)}>Save preferences</button><button onClick={()=>saveCookies(true)}>Accept all</button></>:<><h2>More information</h2><p>{notice}</p></>}</section></div>}
  </div>;
}
