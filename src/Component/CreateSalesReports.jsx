import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const sections = [
  {
    "id": "view",
    "title": "View, select, and save a sales report",
    "lines": [
      "To save a sales report:",
      "In your HubSpot account, click More, then navigate to Reporting > Reports. If More doesn't appear in your account, navigate to Reporting > Reports directly.",
      "In the left sidebar menu, click Sales.",
      "Select a Quick answer to go to the most relevant report that answers your questions.",
      "sales-quick-answers",
      "To view all of the reports related to a topic area, in the left side panel, click the topic you want to analyze.",
      "Select the report you want to work with. Learn more about these reports below.",
      "A preview of the report is shown in the center panel.",
      "For compatible reports, click the Over time / Totals toggle to change the visualization to show either a bar chart or a column chart broken out by time period.",
      "To read more about the type of report you've selected, including its description and the properties it uses, navigate to the About this report tab in the right panel.",
      "To filter your data, use the dropdown menus on the Filters tab in the right panel. This varies depending on the report you selected, but they include:",
      "Date range by: filters the records that are within this date, based on their property values. The date property used is stated.",
      "Group by: segments the records based on their owners or their owners' teams.",
      "Select reps: filters the records based on their owners.",
      "Select teams: filters the records based on their owners' teams.",
      "Pipeline: filters the records based on their deal pipeline.",
      "To add additional filters to the report, click add Add filter and select your filter criteria.",
      "reports-activity-count",
      "To share the customized report with other users, click the Actions dropdown menu in the center panel and select Copy report URL. You can share this report with all users who have access to sales reports.",
      "Once you've customized the report, click Save report to save this to your reports list or add it to a dashboard.",
      "Learn how to export a report."
    ]
  },
  {
    "id": "activities",
    "title": "Activities & leads",
    "lines": [
      "Call outcomes: this report shows the calls made and the call outcomes of your users or teams.",
      "Chats: this report shows the number of chat conversations made per user or team on live chat or Facebook Messenger.",
      "Completed activities: this report shows the activities completed by your users. Activities include calls, meetings, tasks, emails and notes. Meetings and tasks that are not marked as complete will be excluded from the report.",
      "Please note: when filtering activities by date, Tasks are included based on their due date and not the date of creation or completion.",
      "Email rates: this report tracks the email open rate, click rate, and reply rate for one-to-one emails. These metrics indicate your Sales team's effectiveness and provide insights into enhancing your sending reputation.",
      "Lead funnel: this report tracks the time it takes from initial contact to deal conversion. This can be used to analyze lead conversion rates for optimizing lead nurturing strategies. Use the Leads tab to track how your team is managing their leads’ progress and conversion. Use the Lead journey tab to visualize how your leads are moving through stages.",
      "To customize the stages shown in the Lead journey tab, navigate to the Filters tab in the right panel and click the edit pencil icon next to Stages.",
      "reports-sales-stages",
      "In the dialog box , select the checkboxes next to the Lifecycle stages to include them in the report.",
      "To change the order of stages, click and drag the stage to a new position.",
      "To include records that have not gone through each stage in the lead journey report, select the Optional checkbox.",
      "Once you've finished editing the stages, click Apply.",
      "sales-edit-stages",
      "Lead response time: this report shows the length of time between when a contact is assigned to a user and when the user interacted with the contact. This includes sending an email, making a call, using chat, marking a task as in progress or complete, and meeting start time. If a contact is reassigned a new user, this time will reset. It will then count the time since the contact was assigned their new user and when the new user interacted with the contact. Available properties include:",
      "Date of first engagement: The date the current contact owner first engaged with the contact.",
      "Type of first engagement: The object type of the current contact owner's first engagement with the contact.",
      "Description of first engagement: A description of the current contact owner's first engagement with the contact.",
      "Lead response time: Time it took the current owner to do first qualifying engagement (ms).",
      "ID of first engagement: The object id of the current contact owner's first engagement with the contact.",
      "Meeting outcomes: this report shows the number of meetings per outcome.",
      "Prospecting activities: this is a collection of sales activities reports. Use the tabs at the top to see performance and efficiency data for sequences, meetings, calls, and tasks.",
      "Tasks completed: this report shows the number of tasks created, split by the task status (i.e., Not started, or Completed) and the user or team.",
      "Team activity: this report shows metrics related to team activity while building pipelines. Metrics include:",
      "Leads:",
      "Count of leads enrolled",
      "Open leads",
      "Average time to first touch",
      "Average time to book a meeting",
      "Average touches per lead",
      "Meetings:",
      "Count of meetings booked",
      "Meeting completion rate",
      "Calls:",
      "Calls made",
      "Calls connected",
      "Emails:",
      "Emails delivered",
      "Open rate",
      "Click rate",
      "Team activity timeline: this report shows the activities done by your team chronologically. Activities include tasks, emails, meetings, and calls logged."
    ]
  },
  {
    "id": "deals",
    "title": "Deals",
    "lines": [
      "Average deal size: this report shows the average deal amount across the deals per deal owner or team.",
      "New: deals that were created within the report timeframe.",
      "No Change: deals that had no changes during the report timeframe.",
      "Amount Decreased: deals where the amount reduced during the report timeframe.",
      "Amount Increased: deals where the amount increased during",
      "the report timeframe.",
      "Stage Moved Forward: deals that moved to a new pipeline stage that had higher probability during the report timeframe.",
      "Stage Moved Backward: deals that moved to a new pipeline stage that had lower probability during the report timeframe.",
      "Forecast Moved Forward: deals with where the forecast category moved forward during the report timeframe.",
      "Forecast Moved Backward: deals with where the forecast category moved backward during the report timeframe.",
      "Close Date Pushed: deals for which the close date was within report timeframe but then were pushed beyond the report timeframe and this change happened during the report timeframe.",
      "Close Date Pulled: deals for which close date was beyond report timeframe but then were pushed within the report timeframe and this change happened during the report timeframe.",
      "Deal change history: this report shows changes made to the deals' stages, amounts, and close dates. It also shows you the deals that were created. You can use this report to examine deals that meet the close date timeframe and see deal changes that happened within the report timeframe.",
      "Deals created: this report shows the number of deals created per user or team.",
      "Deal funnel: deal funnel reports show the number of deals in the deal stages of the pipeline you selected. This includes the number of skips when a deal doesn't follow the typical deal stage chronology, conversion rates, and time spent in each deal stage.",
      "On the Deal stages tab, view a report of deals that have moved through any of the stages of the pipeline regardless of whether they move through the stages in order. You can also view the number of skips and cumulative conversions.",
      "Sales Hub Enterprise users can customize the report further by clicking Actions > Customize.",
      "Deal loss reasons: this report shows the number of deals in a closed-lost stage and the respective value in each deal's Closed lost reason property, per deal owner or team.",
      "Deal pipeline waterfall: revenue changes in the deal pipeline between two periods of time, categorized based on deal amount and close date. When factoring in a deal's close date, the report uses the date that the deal was moved into a won/lost pipeline stage, or the Close date property if the deal is in an open stage and the Close date is in the future. Deals will be put into one of the following categories:",
      "Created: the total amount from the deals created during the pipeline change period.",
      "Pushed: the total amount from deals that were moved from the close date period selected to another close date period. A deal will also appear in this category if its Close date is within the report's date range and hasn't been moved to a closed stage by the end of it.",
      "Pulled: the total amount from deals that moved from another close date period to the close date period selected.",
      "Decreased: the net decrease in the amounts from deals in the close date period selected.",
      "Increased: the net increase in the amounts from deals in the close date period selected",
      "Lost: the total amount from deals that were lost during the close date period selected.",
      "Won: the total amount from deals that were won during the close date period selected",
      "Deal push rate: this report shows you the number of deals whose close date changed per owner, team, or deal stage. For a deal to show under Close date pushed, it requires the deal to have its close date moved from within the timeframe selected, to outside of the timeframe selected. This is not the same as theClosed date pushed data that you can see in the Deal change history report, Deal push rate is focussed on the close date only.",
      "Deal velocity: this report shows the average number of days deals take to close by user or team. The deals taken into consideration are those with close dates within the date range you've selected.",
      "Deals won & lost: the report shows the number of deals won and lost by user or team.",
      "Sales velocity: this report shows how long it takes to close and win deals. View the percentage of deals that turn into closed won deals, and the average amount of your deals.",
      "Time spent in deal stage: this report shows the average time deals spend in a stage, grouped by rep or team. Only deals that have a Close date value in the selected date range and are in the selected pipeline are included in the report."
    ]
  },
  {
    "id": "forecast",
    "title": "Forecast & revenue",
    "lines": [
      "Deal revenue by source: this report shows the total amount from deals by owner or team, split by the deal's original source.",
      "Forecast category: the forecasted revenue of your deals by forecast category, calculated using deal amount.",
      "A blue forecast amount dot will appear in the chart based on the forecast submissions manually set in the forecast tool. You can hover over the dot to view the manually forecasted amount for the report's timeframe. When there are no forecast submissions set for the report's timeframe, the value will be 0.",
      "sales-forecast-category",
      "Historical snapshots:",
      "This report shows the number of deals at certain points in time by category (e.g., deal stage, amount), depending on the tab you select.",
      "To break down this report by deal stage, amount, or forecast category, click the Break down by dropdown menu in the Filters tab in the right panel.",
      "Quota attainment: this report shows the total revenue closed on deals by your reps against the goals set out for them.",
      "To view incremental or total progress toward goals over time, navigate to the Filters tab in the right panel and click the Group by dropdown menu. Select Close date, then click the Compare against dropdown menu and select how you want to view the goal.",
      "Weighted forecast category: the forecasted revenue of your deals by forecast category, calculated using the weighted amount of each deal. Learn how to configure forecast weights in your forecast settings.",
      "Weighted pipeline forecast: for each deal in the date range you've selected, HubSpot takes the value in the Amount property and multiplies it by the probability based on the deal stage the deal is in. HubSpot sums up these values based on sales representative or team, based on your selection in the Group by dropdown menu."
    ]
  },
  {
    "id": "risk",
    "title": "Example report: Deal risk score",
    "lines": [
      "This report showcases the calculated risk score of deals. This might be useful if you want to understand which deals are most at risk so you can better coach your team and report to leadership.",
      "First, you must create a dataset:",
      "In your HubSpot account, navigate to Data Management > Datasets.",
      "Click Create dataset.",
      "Under HubSpot data sources, click Deals. Add other objects like Companies or Activities if your risk factors depend on them.",
      "Click Continue.",
      "In the right side panel, click the Columns tab.",
      "Click + Create new column.",
      "Click to expand Formulas. Then, select Build custom formula (Advanced).",
      "You will create several calculated properties within the dataset that will serve as the components of your final risk score. After creating a custom formula, you must click Save before you can create a new one:",
      "Deal Age Days at Risk: this formula calculates the number of days between the Deal Create Date and today, if the Deal Stage is not Closed Won or Closed Lost. Otherwise, the score is 0:",
      {
        "formula": "IF(\n[DEAL.dealstage] != \"closedwon\" AND [DEAL.dealstage] != \"closedlost\",\nDATEDIFF(\"DAY\", [DEAL.createdate], NOW()),\n0\n)"
      },
      "14 Days Without Activity Score: this formula calculates that if the time since the last note update (or last activity date property) is greater than 14 days, 10 risk points will be added.",
      {
        "formula": "IF(\nDATEDIFF(\"DAY\", [DEAL.notes_last_updated], NOW()) > 14,\n10,\n0\n)"
      },
      "Push Count Score: this formula calculates that if the Close Date has been pushed three or more times, 20 risk points will be added.",
      {
        "formula": "IF( [DEAL.deal_push_count] >= 3,\n20,\n0\n)"
      },
      "Weighted Risk Score: This formula combines your risk factors using weighting to create a final, consolidated score.",
      {
        "formula": "[Deal Age Days at Risk] * 0.1 + [14 Days Without Activity Score] * 2 + [Push Count Score] * 1"
      },
      "Review your dataset. Then, click the Use in dropdown menu, and select Report.",
      "Type the name of the dataset and a description, then click Save.",
      "The custom report builder will launch to allow you to create a report that visualizes the sum of the risk score over time, broken down by quarter.",
      "Chart type: select a bar chart.",
      "X-axis: drag Close date from the Deals properties. Set the frequency to Quarterly.",
      "Y-axis: drag your calculated field, Weighted Risk Score, from the dataset. Ensure the aggregation is set to Sum to total the risk value for all deals closing that quarter.",
      "Breakdown by: drag Close date again and set the frequency to Quarterly. This stacks the quarterly bars.",
      "Add filters to your report. Some examples of ways you can filter your report are:",
      "Deal Stage: filter to include only deals that are Open (excludes Closed Won/Lost) if you want the report to show current pipeline risk.",
      "Close Date: set the Close date to filter for the relevant time horizon (e.g. All time, This year)",
      "Deal Amount: filter for deals above a certain threshold (e.g. Amount is greater than 3,000).",
      "Click Save report in the top right."
    ]
  }
];
const previews = {
  "sales-quick-answers": ["Sales quick answers", "Which deals are likely to close?", "How is my team performing?", "Where are leads dropping off?"],
  "reports-activity-count": ["Completed activities", "Date range", "Group by", "Select reps", "Pipeline"],
  "reports-sales-stages": ["Lead journey", "Subscriber", "Lead", "Opportunity", "Customer"],
  "sales-edit-stages": ["Edit lifecycle stages", "Lead", "Opportunity", "Customer"],
  "sales-forecast-category": ["Forecast category", "Pipeline", "Best case", "Commit", "Closed won"]
};

function ReportIllustration({ name, onClose }) {
  const [mode, setMode] = useState("Over time");
  const [range, setRange] = useState("This quarter");
  const [group, setGroup] = useState("Owner");
  const values = range === "This month" ? [30,65,42,78] : [48,72,56,94];
  const [saved, setSaved] = useState(false);
  return <div className="csr-preview">
    <div className="csr-preview-head"><strong>{previews[name][0]}</strong><small>Illustrative interface · sample data only</small>{onClose && <button onClick={onClose}>Close ×</button>}</div>
    <div className="csr-preview-grid"><div className="csr-preview-side"><b>Sales reports</b>{previews[name].slice(1).map(t=><span key={t}>{t}</span>)}</div><div className="csr-chart-area"><div className="csr-toggle">{["Over time","Totals"].map(t=><button key={t} aria-pressed={mode===t} onClick={()=>setMode(t)}>{t}</button>)}</div><div className={"csr-bars "+(mode==="Totals"?"csr-horizontal":"")}>{values.map((v,i)=><div key={i}><span style={{"--bar":`${v}%`}}>{v}</span><small>{["A","B","C","D"][i]}</small></div>)}</div></div><div className="csr-preview-side"><b>Filters</b><label>Date range<select value={range} onChange={e=>{setRange(e.target.value);setSaved(false)}}><option>This quarter</option><option>This month</option></select></label><label>Group by<select value={group} onChange={e=>{setGroup(e.target.value);setSaved(false)}}><option>Owner</option><option>Team</option></select></label><button className="csr-primary" onClick={()=>{try{localStorage.setItem("csr-demo-report",JSON.stringify({name,mode,range,group}));setSaved(true)}catch{setSaved(false)}}}>{saved?"Demo saved":"Save demo report"}</button></div></div>
  </div>;
}

export default function CreateSalesReports() {
  const [query,setQuery]=useState("");
  const [search,setSearch]=useState("");
  const [language,setLanguage]=useState("English");
  const [contrast,setContrast]=useState(false);
  const [feedback,setFeedback]=useState("");
  const [modal,setModal]=useState(null);
  const [copied,setCopied]=useState("");
  const [optional,setOptional]=useState(()=>localStorage.getItem("csr-cookies")==="all");
  useEffect(()=>{window.scrollTo(0,0)},[]);
  useEffect(()=>{const close=e=>{if(e.key==="Escape")setModal(null)};window.addEventListener("keydown",close);return()=>window.removeEventListener("keydown",close)},[]);
  const matches=text=>!!search.trim()&&text.toLowerCase().includes(search.trim().toLowerCase());
  const count=sections.reduce((sum,s)=>sum+s.lines.filter(l=>matches(typeof l==="string"?l:l.formula)).length,0);
  const find=e=>{e.preventDefault();setSearch(query);};
  const copy=async text=>{try{await navigator.clipboard.writeText(text);setCopied(text)}catch{setModal({title:"Copy formula",text})}};
  return <div className={"csr-page"+(contrast?" csr-contrast":"")}>
    <a className="csr-skip" href="#csr-main">Skip to content</a>
    <header className="csr-header"><div className="csr-top"><select aria-label="Language" value={language} onChange={e=>setLanguage(e.target.value)}><option>English</option><option>Deutsch</option><option>Español</option><option>Français</option></select><button onClick={()=>setContrast(!contrast)} aria-pressed={contrast}>High contrast</button><form onSubmit={find}><input placeholder="Search the Knowledge Base" aria-label="Search the Knowledge Base" value={query} onChange={e=>setQuery(e.target.value)}/><button type="submit">Search</button></form><Link to="/login">Go to my account</Link><Link className="csr-outline" to="/sales">Get a demo</Link><Link className="csr-primary" to="/sales-methodology-scoring">Get started free</Link></div><nav><Link className="csr-logo" to="/">Alchemize<span>✦</span><small>Knowledge Base</small></Link><Link to="/sales-analytics-report">Help Center</Link><a href="#csr-main">Documentation</a><Link to="/reporting-certification">Training</Link><button onClick={()=>setModal({title:"Community",text:"Community is not connected yet."})}>Community</button><button onClick={()=>setModal({title:"Blogs",text:"Blog content is not connected yet."})}>Blogs</button></nav></header>
    <main className="csr-wrap" id="csr-main"><div className="csr-breadcrumb"><Link to="/sales-analytics-report">Knowledge Base</Link> › Reporting &amp; Data › Reports › Create sales reports in the sales analytics suite</div><div className="csr-layout"><article className="csr-article"><h1>Create sales reports in the sales analytics suite</h1><p className="csr-date">Last updated: June 18, 2026 (reference article)</p><div className="csr-plan"><p>Available with any of the following subscriptions, except where noted:</p><strong>Sales Hub</strong><span>Starter, Professional, Enterprise</span></div><p>Use sales analytics reports to track your sales team's performance and gain insights into your sales pipeline's current health. Customize pre-built reports for an overview of progress and expected sales outcomes.</p><p>Once you've customized a report, you can save it or add it to a dashboard.</p><p className="csr-note">Reference guide for HubSpot reporting, presented in an Alchemize-style knowledge base. The preview controls are local demos, not connected CRM reports.</p>
    {sections.map((s,i)=><React.Fragment key={s.id}>{i===1&&<h2 id="csr-types">Types of sales reports</h2>}<section id={"csr-"+s.id}><h2 className={i>0&&i<4?"csr-subheading":""}>{s.title}</h2>{s.lines.map((l,j)=>typeof l!=="string"?<div key={j} className={"csr-formula"+(matches(l.formula)?" csr-highlight":"")}><button onClick={()=>copy(l.formula)}>{copied===l.formula?"Copied!":"Copy formula"}</button><pre><code>{l.formula}</code></pre></div>:previews[l]?<div className="csr-figure" key={j}><ReportIllustration name={l}/><button onClick={()=>setModal({preview:l})}>Click to enlarge ↗</button></div>:<p key={j} className={matches(l)?"csr-highlight":l.startsWith("Please note:")?"csr-note":""}>{l}</p>)}</section></React.Fragment>)}
    <section className="csr-feedback"><h2>Was this article helpful?</h2><button onClick={()=>setFeedback("Yes")} aria-pressed={feedback==="Yes"}>Yes</button> <button onClick={()=>setFeedback("No")} aria-pressed={feedback==="No"}>No</button>{feedback&&<p>Thanks for your feedback. Your selection is local to this page.</p>}<p>This form is used for documentation feedback only.</p></section></article>
    <aside className="csr-sidebar"><form onSubmit={find}><label htmlFor="csr-search">Search this article</label><input id="csr-search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search this article"/><button type="submit">Find</button><button type="button" onClick={()=>{setQuery("");setSearch("")}}>Clear</button><small>{search?`${count} matching paragraphs`:"0 / 0"}</small>{search&&count>0&&<button type="button" onClick={()=>document.querySelector(".csr-highlight")?.scrollIntoView({behavior:"smooth",block:"center"})}>Go to first match</button>}</form><h3>Table of contents</h3><a href="#csr-view">View, select, and save a sales report</a><a href="#csr-types">Types of sales reports</a>{sections.slice(1).map(s=><a key={s.id} href={"#csr-"+s.id}>{s.title}</a>)}<h3>Related content</h3><Link to="/reporting-certification">Reporting Certification</Link><Link to="/sales-analytics-report">Sales Analytics &amp; Reporting</Link><p>New to reporting? Use these guides to get started.</p></aside></div></main>
    <footer className="csr-footer"><Link className="csr-logo" to="/">Alchemize<span>✦</span></Link><p>Copyright © {new Date().getFullYear()} Alchemize Technologies.</p><div>{["Legal Stuff","Privacy Policy","Manage Cookies"].map(t=><button key={t} onClick={()=>setModal({title:t,text:t==="Manage Cookies"?"cookies":"This information is not yet connected."})}>{t}</button>)}</div></footer>
    {modal&&<div className="csr-overlay" onClick={()=>setModal(null)}><section role="dialog" aria-modal="true" aria-label={modal.title||"Report preview"} onClick={e=>e.stopPropagation()}><button className="csr-close" onClick={()=>setModal(null)} aria-label="Close">×</button>{modal.preview?<ReportIllustration name={modal.preview}/>:<><h2>{modal.title}</h2>{modal.text==="cookies"?<><p>Necessary cookies are always enabled.</p><label><input type="checkbox" checked={optional} onChange={e=>setOptional(e.target.checked)}/> Allow optional cookies</label><button className="csr-primary" onClick={()=>{localStorage.setItem("csr-cookies",optional?"all":"necessary");setModal(null)}}>Save preferences</button></>:<pre className="csr-modal-text">{modal.text}</pre>}</>}</section></div>}
  </div>;
}
