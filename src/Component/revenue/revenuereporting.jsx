import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "../../index.css";

const hubs = ["Marketing Hub", "Sales Hub", "Service Hub", "Data Hub", "Content Hub", "Smart CRM", "Revenue Hub"];
const reportTypes = [
  { title: "Invoices", items: [
    ["Aging summary", "the count of invoices based on the accounts receivable age."],
    ["Balance due", "the balance due for one-time and recurring billing payments."],
    ["Billed vs. actual revenue", "the sum amount billed vs. the sum amount paid in company currency based on due date."],
    ["Invoice status", "the status of invoices based on the amount of days paid late vs. on time."]
  ]},
  { title: "Quotes", items: [
    ["Quotes created by seller", "the total number of quotes created by each sales representative, broken down by quote status."],
    ["Quotes accepted by seller", "the count of accepted quotes grouped by sales representative's first name."],
    ["TCV of quotes accepted by seller", "the sum amount of the total contract value (TCV) from accepted quotes, segmented by individual sales representatives."],
    ["Quotes pending approval", "the number of quotes with a status of Pending approval for each sender's first name during the current quarter."],
    ["Quotes expiring", "the total count of quotes that'll expire within the next 14 days."]
  ]},
  { title: "Subscriptions", items: [
    ["Churn subscriptions value", "the sum annual recurring revenue and monthly recurring revenue based on churn subscriptions."],
    ["Churn subscriptions", "the count of churn subscriptions."],
    ["New subscriptions value", "the sum annual recurring revenue and monthly recurring revenue based on new subscriptions."],
    ["New subscriptions", "the count of new subscriptions."]
  ]},
  { title: "Payments", items: [
    ["Gross payment revenue", "the gross payment revenue based on one-time/initial payments and recurring payments."],
    ["Total payment volume", "the total payment volume based on sum gross amount."]
  ]},
  { title: "Contracts (BETA)", items: [
    ["MRR waterfall by month", "the monthly movement of recurring revenue, including existing business, new business, expansion, contraction, and churn. Revenue is reported when it becomes effective."],
    ["Net new MRR by month", "the net change in monthly recurring revenue each month based on revenue that becomes effective during the selected period. Calculated from revenue events such as new business, expansions, contractions, and churn. Use this report to track overall recurring revenue growth."],
    ["Booked MRR by month", "the monthly recurring revenue booked during the selected period. Revenue is reported when the contract is booked, even if it becomes effective at a later date."],
    ["Booked TCV by month", "the total contract value associated with contract actions booked during the selected period, grouped by revenue type (e.g., new business, expansion, contraction, churn, and renewals). This report reflects the value of the booked contract action, not the resulting contract value, and is reported when the action is booked."],
    ["Order attribution", "track how marketing efforts contribute to revenue. View attributed currency amounts, associated orders, and associated contacts. Learn more about order attribution."]
  ]}
];
const toc = [ ["rr-create", "Create, view, and save revenue reports"], ["rr-types", "Types of revenue reports"], ...reportTypes.map((group, i) => [`rr-type-${i}`, group.title]) ];
const settings = [
  ["Define", [["Show Metrics", "toggle the Show Metrics switch on/off to see an overview of your key data."], ["Selected properties", "click Selected properties to add or remove selected properties."], ["Property", "click the Property dropdown menus to select the key data in this report."]]],
  ["Group", [["Dimension", "click the dropdown menu to choose how your data is grouped."], ["Breakdown by", "click the dropdown menu to break your data down by a specific selected property."]]],
  ["Compare", [["Compared to", "click the dropdown menu to compare your data to different date properties."]]],
  ["More", [["Sort by", "click the dropdown menu to sort your data by a specific property."]]]
];

function ReportPreview({ mode = "main" }) {
  const [group, setGroup] = useState(0);
  const [selected, setSelected] = useState(0);
  const [period, setPeriod] = useState("This quarter");
  const [showMetrics, setShowMetrics] = useState(true);
  const [dimension, setDimension] = useState("Month");
  const [about, setAbout] = useState(false);
  const [customize, setCustomize] = useState(mode === "settings");
  const active = reportTypes[group].items[selected];
  return (
    <figure className="rr-preview">
      <figcaption>Revenue analytics suite · Illustrative preview ({mode === "main" ? "report collections" : mode === "filters" ? "report filters" : "settings panel"})</figcaption>
      <div className="rr-preview-layout">
        <div className="rr-preview-sidebar"><strong>Revenue</strong>{reportTypes.map((g, i) => <button type="button" key={g.title} aria-pressed={group === i} onClick={() => { setGroup(i); setSelected(0); }}>{g.title}</button>)}</div>
        <div className="rr-preview-main">
          <label>Report<select value={selected} onChange={e => setSelected(Number(e.target.value))}>{reportTypes[group].items.map(([name], i) => <option key={name} value={i}>{name}</option>)}</select></label>
          <h4>{active[0]}</h4>
          <div className="rr-filter-row"><label>Filters<select value={period} onChange={e => setPeriod(e.target.value)}><option>This quarter</option><option>This month</option><option>Last quarter</option></select></label><button type="button" onClick={() => setCustomize(v => !v)}>Customize</button></div>
          {showMetrics && <div className="rr-metric">Example metric <strong>—</strong></div>}
          <div className="rr-chart" aria-label="Illustrative bar chart, not actual revenue data">{[45, 76, 57, 90, 65, 82].map((h, i) => <div key={i} style={{height: `${period === "This month" ? h * .75 : h}%`}} />)}</div><small>Illustrative data only · Grouped by {dimension.toLowerCase()}</small>
        </div>
        {customize && <div className="rr-preview-settings"><div className="rr-filter-row"><button type="button" onClick={() => setAbout(false)}>Settings</button><button type="button" onClick={() => setAbout(true)}>About</button></div>{about ? <p>{active[1]}</p> : <><strong>Define</strong><label className="rr-check"><input type="checkbox" checked={showMetrics} onChange={e => setShowMetrics(e.target.checked)} /> Show Metrics</label><strong>Group</strong><label>Dimension<select value={dimension} onChange={e => setDimension(e.target.value)}><option>Month</option><option>Week</option><option>Quarter</option></select></label></>}</div>}
      </div>
    </figure>
  );
}

export default function RevenueReporting() {
  const articleRef = useRef(null);
  const [query, setQuery] = useState("");
  const [matches, setMatches] = useState([]);
  const [current, setCurrent] = useState(0);
  const [feedback, setFeedback] = useState("");
  useEffect(() => { window.scrollTo(0, 0); }, []);
  useEffect(() => {
    const root = articleRef.current;
    if (!root) return;
    const term = query.trim().toLowerCase();
    const found = term ? [...root.querySelectorAll("[data-rr-search]")].filter(el => el.textContent.toLowerCase().includes(term)) : [];
    setMatches(found); setCurrent(0);
    return () => found.forEach(el => el.classList.remove("rr-match", "rr-match-active"));
  }, [query]);
  useEffect(() => {
    matches.forEach((el, i) => { el.classList.add("rr-match"); el.classList.toggle("rr-match-active", i === current); });
  }, [matches, current]);
  function navigateMatch(delta) {
    if (!matches.length) return;
    const next = (current + delta + matches.length) % matches.length;
    setCurrent(next); matches[next].scrollIntoView({ behavior: "smooth", block: "center" });
  }
  return (
    <div className="rr-page">
      <header className="rr-header">
        <div className="rr-container rr-topbar"><a href="#rr-main">Skip to content</a><label><span className="rr-sr">Select a language</span><select defaultValue="English"><option>English</option></select></label><form className="rr-header-search" onSubmit={e => {e.preventDefault(); matches[current]?.scrollIntoView({behavior:"smooth",block:"center"});}}><input aria-label="Search the Knowledge Base (this article)" placeholder="Search the Knowledge Base" value={query} onChange={e => setQuery(e.target.value)} /></form><Link to="/revenue">Go to my account</Link><Link className="rr-btn rr-outline" to="/sales">Get a demo</Link><Link className="rr-btn" to="/revenue">Get started free</Link></div>
        <div className="rr-container rr-brandbar"><Link to="/knowledgebasebeta" className="rr-brand">Alchemize Technologies <span>Knowledge Base</span></Link><nav aria-label="Knowledge Base navigation"><Link to="/service">Help Center</Link><Link to="/knowledgebasebeta">Documentation</Link><Link to="/knowledgebasetutorials">Training</Link><Link to="/knowledgebasearticles">Community</Link><Link to="/billingmodel">Blogs</Link></nav></div>
      </header>
      <main id="rr-main" className="rr-container">
        <div className="rr-breadcrumb"><Link to="/knowledgebasebeta">Knowledge Base</Link><span>›</span><Link to="/revenue">Reporting &amp; Data</Link><span>›</span><a href="#rr-types">Reports</a><span>›</span><span>Create reports in the revenue analytics suite</span></div>
        <div className="rr-layout">
          <article className="rr-article" ref={articleRef}>
            <h1 data-rr-search>Create reports in the revenue analytics suite</h1>
            <p className="rr-updated" data-rr-search>Last updated: November 16, 2026</p>
            <div className="rr-subscriptions"><p data-rr-search>Available with any of the following subscriptions, except where noted:</p><div className="rr-hub-grid">{hubs.map(hub => <div key={hub} data-rr-search><strong>{hub}</strong><span>Professional, Enterprise</span></div>)}</div></div>
            <p className="rr-reference">Reference documentation · Product availability and capabilities must be verified for your Alchemize Technologies account. Screens are illustrative.</p>
            <p data-rr-search>Use revenue analytics reports to track your billing and payment data. Customize pre-built reports to monitor key metrics from your invoices, quotes, subscriptions, and payments.</p>
            <section id="rr-create">
              <h2 data-rr-search>Create, view, and save revenue reports</h2>
              <ol className="rr-steps">
                <li data-rr-search>In your Alchemize Technologies account, click <b>More</b>, then navigate to <b>Reporting &gt; Reports</b>. If More doesn't appear in your account, navigate to Reporting &gt; Reports directly.</li>
                <li data-rr-search>In the left sidebar, click <b>Revenue</b>.</li>
                <li><p data-rr-search>To view all of the reports related to a Revenue topic area, in the left sidebar, click the topic you want to analyze. Ready-made reports will appear.</p><ReportPreview /></li>
                <li data-rr-search>Select a report you want to work with. A preview of the report will appear in the middle panel. <a href="#rr-types">Learn more about the different report types.</a></li>
                <li><p data-rr-search>To filter your data, use the dropdown menus in the Filters header at the top of the report. Available filters vary by report. Learn more about editing report filters.</p><ReportPreview mode="filters" /></li>
                <li data-rr-search>To further customize the report visualization, click <b>Customize</b>.</li>
                <li data-rr-search>To share the customized report with other users, click <b>Actions &gt; Copy report URL</b>. You can share this report with all users who have access to revenue reports. Learn more about Report access permissions in the <Link to="/user-permissions">user permissions guide</Link>.</li>
                <li><p data-rr-search>To customize report details, open the right sidebar to define, group, and compare data in the report.</p>{settings.map(([label, items]) => <div key={label}><h3 data-rr-search>{label}</h3><ul>{items.map(([name, desc]) => <li key={name} data-rr-search><b>{name}:</b> {desc}</li>)}</ul></div>)}<ReportPreview mode="settings" /></li>
                <li data-rr-search>To read more about a report, in the right sidebar, navigate to the <b>About this report</b> tab.</li>
                <li data-rr-search>Once you've customized the report, save the report to your reports list or a dashboard by clicking <b>Save report</b> at the top. Learn how to save your report to a report list or dashboard.</li>
              </ol>
              <p data-rr-search>Learn how to export your reports.</p>
            </section>
            <section id="rr-types"><h2 data-rr-search>Types of revenue reports</h2><p data-rr-search>Below are the revenue reports available in the report collections.</p>{reportTypes.map((group,i) => <section key={group.title} id={`rr-type-${i}`}><h3 data-rr-search>{group.title}</h3>{i === 4 && <><div className="rr-note" data-rr-search><b>Subscription required</b> A Revenue Hub subscription is required to use contracts unless you're enrolled in the Direct Create, Edit, and Renew Alchemize Technologies Contracts beta.</div><div className="rr-note" data-rr-search><b>Seats required</b> A Revenue Hub seat is required to use contracts unless you're enrolled in the Direct Create, Edit, and Renew Alchemize Technologies Contracts beta.</div><p className="rr-note" data-rr-search><b>Please note:</b> if you're a Super Admin, you can opt your account into the Revenue Reporting from Contracts beta.</p></>}<ul className="rr-report-list">{group.items.map(([name,desc]) => <li data-rr-search key={name}><strong>{name}:</strong> {desc}</li>)}</ul></section>)}</section>
            <section className="rr-feedback"><h3>Was this article helpful?</h3><div><button type="button" aria-pressed={feedback === "Yes"} onClick={() => setFeedback("Yes")}>Yes</button><button type="button" aria-pressed={feedback === "No"} onClick={() => setFeedback("No")}>No</button></div><p aria-live="polite">{feedback ? `You selected ${feedback}. Feedback is local to this preview.` : "This form is used for documentation feedback only."} <Link to="/service">Learn how to get help with Alchemize Technologies.</Link></p></section>
          </article>
          <aside className="rr-sidebar"><div className="rr-sidebar-inner"><label htmlFor="rr-search"><strong>Search this article</strong></label><input id="rr-search" type="search" placeholder="Search this article" value={query} onChange={e => setQuery(e.target.value)} onKeyDown={e => {if(e.key === "Enter") {e.preventDefault(); matches[current]?.scrollIntoView({behavior:"smooth",block:"center"});}}}/><div className="rr-search-controls"><span aria-live="polite">{matches.length ? current+1 : 0} / {matches.length}</span><button type="button" disabled={!matches.length} aria-label="Previous matching paragraph" onClick={() => navigateMatch(-1)}>↑</button><button type="button" disabled={!matches.length} aria-label="Next matching paragraph" onClick={() => navigateMatch(1)}>↓</button></div><h3>Table of contents</h3><nav aria-label="Table of contents">{toc.map(([id,label],i) => <a key={id} className={i>1?"rr-toc-sub":""} href={`#${id}`}>{label}</a>)}</nav></div></aside>
        </div>
        <section className="rr-related"><h2>Related content</h2><p>New to Alchemize Technologies? Use these guides to get started.</p><div>{[["/invoices","Invoices"],["/subscriptionbilling","Subscription management"],["/payments","Payment processing"],["/contracts","Contracts"]].map(([to,title]) => <Link key={to} to={to}>{title} →</Link>)}</div></section>
      </main>
      <footer className="rr-footer"><div className="rr-container"><Link className="rr-brand" to="/">Alchemize Technologies</Link><p>Copyright © 2026 Alchemize Technologies.</p><div><span>Legal Stuff</span><span>Privacy Policy</span><span>Manage Cookies</span></div></div></footer>
    </div>
  );
}
