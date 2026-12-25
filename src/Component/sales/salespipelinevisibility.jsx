import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const sections = [
  {
    "id": "spv-definition",
    "title": "What is sales pipeline visibility, and why does it matter?",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "Sales pipeline visibility is a sales organization’s ability to see the current status of every open deal, including its stage, value, age, owner, last activity, and expected close date. Sales pipeline visibility improves forecast accuracy and deal prioritization because a manager can tell which deals are progressing and which have stalled by reviewing accurate stage and activity data. Without that detail, a pipeline report shows what reps entered, not what is actually happening."
      },
      {
        "kind": "paragraph",
        "text": "Visibility matters most when sales leadership has to commit to a number. Forecasts, territory decisions, hiring plans, and quarterly targets all rest on the assumption that the pipeline reflects reality. According to HubSpot’s 2026 State of Sales research, 21% of sales professionals named improved deal tracking and management as their top priority, ahead of AI implementation and better alignment between sales and marketing."
      },
      {
        "kind": "heading",
        "text": "What is a sales pipeline?"
      },
      {
        "kind": "paragraph",
        "text": "A sales pipeline is a structured view of every active opportunity, organized by the stage each deal occupies in the sales process. Typical stages run from initial qualification through discovery, proposal, negotiation, and closed won or closed lost. Specific stages vary by sales cycle and industry. Each stage represents a milestone the buyer has actually reached, not a level of rep confidence."
      },
      {
        "kind": "heading",
        "text": "What is sales pipeline management?"
      },
      {
        "kind": "paragraph",
        "text": "Sales pipeline management covers the ongoing work of moving opportunities through those stages: qualifying new deals in, disqualifying dead ones out, updating stage assignments as buyers act, and correcting close dates that no longer hold. Pipeline management in a CRM adds a system of record to that work, so stage changes, logged activity, and deal history sit in one place rather than in a rep’s notes or a manager’s spreadsheet."
      },
      {
        "kind": "paragraph",
        "text": "Visibility is what makes pipeline management possible. A sales manager cannot coach a stalled deal that looks active in the CRM, and a RevOps analyst cannot report on a stage that means something different to each rep."
      }
    ]
  },
  {
    "id": "spv-breakdown",
    "title": "Where Sales Pipeline Visibility Breaks Down",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "Visibility gaps stem from inconsistent stage definitions, stale CRM data, missing activity capture, and siloed reporting. Each one degrades the pipeline differently, and most sales and RevOps teams run more than one at a time. Reports keep coming out either way, making visibility gaps hard to catch."
      },
      {
        "kind": "heading",
        "text": "Inconsistent Stage Definitions"
      },
      {
        "kind": "paragraph",
        "text": "Stage definitions break down when reps view the same deal differently. One rep moves an opportunity to proposal after sending pricing. Another waits for the buyer to confirm receipt. A third advances anything with a scheduled follow-up. All three are acting in good faith, and the resulting stage-conversion report measures rep interpretation rather than buyer progress."
      },
      {
        "kind": "paragraph",
        "text": "The problem surfaces at the reporting layer. A sales manager comparing conversion rates across a team assumes each stage means the same thing for every rep. When it doesn’t, the manager ends up coaching a rep whose numbers look worse only because that rep applies a stricter definition."
      },
      {
        "kind": "heading",
        "text": "Stale Deal Data"
      },
      {
        "kind": "paragraph",
        "text": "Deal data goes stale when records stop reflecting current reality — close dates that passed weeks ago, deal values set during discovery and never revised, owners who left the company, or next steps completed months ago. Stale records can remain in pipeline reports alongside active opportunities, making it difficult to distinguish deals that are progressing from those that need attention."
      },
      {
        "kind": "paragraph",
        "text": "The impact on forecasting depends on which deals a report includes. A stale deal with a past-due close date may remain in an open-pipeline report, while a forecast filtered to the current quarter may exclude it. Either way, the record needs review to determine whether the opportunity remains active and when it could realistically close."
      },
      {
        "kind": "paragraph",
        "text": "According to HubSpot’s 2026 State of Sales findings, 72% of revenue and sales leaders say their tools can’t provide the complete, accurate revenue data they need."
      },
      {
        "kind": "heading",
        "text": "Missing Activity Capture"
      },
      {
        "kind": "paragraph",
        "text": "Activity capture fails when calls, emails, and meetings happen outside the CRM or get logged inconsistently. This leaves the deal record showing engagement that stopped and hiding engagement that continued. A deal with no logged activity for three weeks might be genuinely cold or might be the most active opportunity on the board, worked entirely over a channel nobody is tracking."
      },
      {
        "kind": "paragraph",
        "text": "Logged sales activity does not always indicate meaningful buyer engagement. A CRM may show a full outreach sequence even when the prospect has stopped responding. Sales managers need to consider buyer replies, meetings, and other engagement signals alongside outreach volume to determine whether a deal is progressing."
      },
      {
        "kind": "heading",
        "text": "Siloed Reporting"
      },
      {
        "kind": "paragraph",
        "text": "Siloed reporting happens when pipeline data lives in one system, marketing attribution in another, and customer history in a third, so no single view shows the full deal context. The immediate cost is reconciliation work. According to HubSpot’s reporting on its 2026 State of Sales research, 43% of teams spend six to 10 hours per month reconciling revenue data, roughly one full business day."
      },
      {
        "kind": "paragraph",
        "text": "The higher cost is the disputed number. When sales reporting and marketing reporting disagree about how many opportunities a campaign produced, the pipeline review becomes an argument about whose data is correct, and the deals themselves go undiscussed."
      }
    ]
  },
  {
    "id": "spv-audit",
    "title": "How to Audit Sales Pipeline Visibility",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "A pipeline visibility audit checks four things in sequence:"
      },
      {
        "kind": "bullet",
        "text": "whether open deals contain the fields a forecast depends on."
      },
      {
        "kind": "bullet",
        "text": "Whether reps apply stage definitions consistently."
      },
      {
        "kind": "bullet",
        "text": "Whether logged activity matches actual buyer interactions."
      },
      {
        "kind": "bullet",
        "text": "And whether pipeline reports use consistent data and definitions."
      },
      {
        "kind": "paragraph",
        "text": "The audit identifies problems before the cleanup begins. Record the findings from each check so the team can compare results across audits. Review the findings before changing stage definitions or rebuilding reports so the team can address the underlying data or process issues."
      },
      {
        "kind": "heading",
        "text": "Inventory open deals and their required fields."
      },
      {
        "kind": "paragraph",
        "text": "A field-level check across every open deal to make sure all important contact fields are complete. Filtering for missing information shows how much of the pipeline cannot support a forecast. That percentage is where the audit starts."
      },
      {
        "kind": "paragraph",
        "text": "A past-due close date is a signal to review the deal, not proof that the opportunity is dead. Confirm whether the deal remains active, whether the buyer’s timeline has changed, and whether the expected close date needs updating. Otherwise, the opportunity may distort open-pipeline reporting or fall outside the forecast period where it belongs. HubSpot’s guide to assessing sales pipeline health covers additional diagnostic questions to ask once the field audit exposes gaps."
      },
      {
        "kind": "heading",
        "text": "Test whether stage definitions hold across reps."
      },
      {
        "kind": "paragraph",
        "text": "Stage definitions get tested by application, not by reading the documentation. Pull five to 10 anonymized deals. Then, ask three reps to assign each one a stage independently. Comparing the results shows how much the stage-conversion report depends on rep judgment."
      },
      {
        "kind": "paragraph",
        "text": "Many sales organizations document stage names without noting what moves a deal, so the test doubles as a check on whether written exit criteria exist. Where they don’t, reps infer the rule from how their manager reacts in pipeline reviews."
      },
      {
        "kind": "heading",
        "text": "Measure activity capture against what actually happened."
      },
      {
        "kind": "paragraph",
        "text": "Audit activity capture by comparing what the CRM shows with what reps actually did. Check the share of open deals with any logged activity in the past 14 days to establish a baseline, then spot-check a handful of those deals against the rep’s calendar and sent mail to see whether the gap is inactivity or unlogged work. The two look identical in a pipeline view and call for opposite responses."
      },
      {
        "kind": "paragraph",
        "text": "Email and calling tools that aren’t connected to the CRM can leave relevant interactions out of deal records. Check which integrations are active, whether they log activities as expected, and whether reps use channels that require manual logging. This helps managers distinguish missing activity data from deals that genuinely need attention."
      },
      {
        "kind": "heading",
        "text": "Trace each pipeline report back to one source."
      },
      {
        "kind": "paragraph",
        "text": "The final step maps the reporting layer. Compare reports that answer the same question. If they return different numbers, check whether they use different date ranges, deal-type filters, opportunity definitions, or data sources. Record the discrepancies and their causes so the team can correct them."
      },
      {
        "kind": "paragraph",
        "text": "The definitions come first, before any data cleanup. A report built on a different definition will keep disagreeing no matter how clean the underlying records get."
      }
    ]
  },
  {
    "id": "spv-dashboards",
    "title": "Which sales pipeline dashboards and reports matter most?",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "Three dashboards cover most of what sales leaders need to see:"
      },
      {
        "kind": "bullet",
        "text": "A pipeline health dashboard showing deal distribution and aging."
      },
      {
        "kind": "bullet",
        "text": "A forecast dashboard showing coverage against quota."
      },
      {
        "kind": "bullet",
        "text": "And an activity dashboard showing what reps are doing inside each deal."
      },
      {
        "kind": "paragraph",
        "text": "Together they show what is in the pipeline, whether it will close, and what is being done about it."
      },
      {
        "kind": "paragraph",
        "text": "Start with a sales dashboard that shows pipeline health and reveals problems with the underlying records. Once the team can rely on that data, add forecasting and activity dashboards to answer more specific questions. Assign an owner to each dashboard and decide how the team will use it in regular reviews."
      },
      {
        "kind": "heading",
        "text": "Pipeline Health Dashboard"
      },
      {
        "kind": "paragraph",
        "text": "A pipeline health dashboard shows the current shape of the pipeline. Sales managers use it to spot distribution problems, such as a pipeline where 70% of the value sits in one late stage or where the earliest stage has been empty for a month."
      },
      {
        "kind": "paragraph",
        "text": "HubSpot’s Deal Pipeline feature gives sales managers and reps a visual view of open deals by stage. Teams can customize pipeline stages and move opportunities between them using a drag-and-drop interface. Depending on their subscription, teams can also configure pipeline rules, required stage properties, and approvals to help enforce consistent sales processes."
      },
      {
        "kind": "heading",
        "text": "Forecast and Coverage Dashboard"
      },
      {
        "kind": "paragraph",
        "text": "A forecast dashboard compares expected revenue against targets and shows how much qualified pipeline supports those expectations. Pipeline coverage ratio measures open pipeline value for a defined period against that period’s sales target. Managers should review it alongside stage conversion rates, win rates, and deal aging to determine whether the team needs more opportunities or better conversion. The dashboard should also track close-date changes, since repeated delays can signal that the forecast relies on deals that may not close when expected."
      },
      {
        "kind": "paragraph",
        "text": "Forecasts are only as reliable as the data behind them. In HubSpot, each pipeline stage has an assigned deal probability, so inconsistent stage assignments can distort weighted pipeline values and forecasts that rely on them. That’s why the audit comes before the dashboard."
      },
      {
        "kind": "heading",
        "text": "Sales Activity Dashboard"
      },
      {
        "kind": "paragraph",
        "text": "An activity dashboard shows what reps are doing inside deals, like making calls or sending emails. It answers the coaching question the other two dashboards raise: whether a stalled deal reflects a stalled buyer or a rep who moved on to something else."
      },
      {
        "kind": "paragraph",
        "text": "HubSpot’s Sales Tracking tools help teams monitor sales activity and deal progress. When reps connect supported communication tools and use the appropriate logging settings, managers can review recent interactions alongside deal stages and next steps to identify opportunities that need attention."
      },
      {
        "kind": "heading",
        "text": "Weekly Pipeline Analytics to Monitor"
      },
      {
        "kind": "paragraph",
        "text": "Weekly reviews help managers identify changes that need attention, while longer reporting periods provide context for trends that may fluctuate from week to week. Sales leaders should monitor five pipeline metrics weekly:"
      },
      {
        "kind": "bullet",
        "text": "Stage conversion rate, or the percentage of deals that advance from one stage to the next. Reviewing conversion rates helps managers identify stages where opportunities stop progressing. Compare results over a consistent reporting period to avoid overreacting to a small number of deals."
      },
      {
        "kind": "bullet",
        "text": "Pipeline velocity, or the amount of revenue a pipeline is expected to generate over a given period, based on the number of opportunities, average deal value, win rate, and sales cycle length. A decline can indicate fewer opportunities, lower deal values, weaker conversion, or longer sales cycles."
      },
      {
        "kind": "bullet",
        "text": "Stalled deals, or open opportunities with no logged activity or stage movement within a defined period, such as 14 or 30 days. Review these deals to determine whether they need follow-up, revised close dates, or disqualification."
      },
      {
        "kind": "bullet",
        "text": "Aging deals, or open opportunities that have spent longer than expected in their current stage or in the sales cycle overall. Unlike stalled deals, aging opportunities may still show recent activity but take longer to progress than comparable deals."
      },
      {
        "kind": "bullet",
        "text": "Forecast coverage, or the value of open pipeline expected to close within a defined period divided by the sales target for that period. Weekly monitoring helps managers see whether they have sufficient pipeline to support their goals."
      },
      {
        "kind": "paragraph",
        "text": "HubSpot Sales Hub provides pipeline reports and dashboards using CRM data, including deal stages, owners, close dates, and amounts. Teams can use these reports to monitor pipeline performance and build additional views for the metrics most relevant to their sales process."
      }
    ]
  },
  {
    "id": "spv-discipline",
    "title": "How to Improve Sales Pipeline Visibility With Better Stages and CRM Discipline",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "Visibility improves through three practices that reinforce each other: exit criteria that make stage assignments verifiable, deal hygiene that keeps open records current, and automation that removes manual updates that make records stale."
      },
      {
        "kind": "heading",
        "text": "Create strong exit criteria."
      },
      {
        "kind": "paragraph",
        "text": "Exit criteria are the specific conditions a deal must meet before it moves to the next stage, written as observable facts rather than rep judgment. “Budget confirmed by the economic buyer” is an exit criterion. “Prospect seems interested” is not, because two reps applying it may reach different conclusions."
      },
      {
        "kind": "paragraph",
        "text": "Written criteria address the interpretation problem that the audit surfaces. Once each stage has documented requirements, stage-conversion rates can reflect buyer progress more consistently, and managers can check whether a deal belongs in its assigned stage. HubSpot’s guide to common mistakes when planning deal stages covers additional problems, including stages based on internal sales activities rather than meaningful buyer progress."
      },
      {
        "kind": "paragraph",
        "text": "As a starting point, consider three to five criteria per stage, then adjust the number based on the sales process. The goal is to give reps enough guidance to make consistent decisions without adding unnecessary administrative steps."
      },
      {
        "kind": "heading",
        "text": "Focus on deal hygiene and activity capture."
      },
      {
        "kind": "paragraph",
        "text": "Deal hygiene is the routine of keeping open records accurate. Reviewing open deals weekly can surface outdated information before it accumulates and reduce the work required during quarterly cleanup."
      },
      {
        "kind": "paragraph",
        "text": "Connecting supported email, calendar, and calling tools can reduce manual activity logging, but what the CRM captures depends on the integration and account settings. Teams should check which interactions log automatically and which still require manual entry, then set expectations accordingly."
      },
      {
        "kind": "paragraph",
        "text": "Clean CRM data also gives sales managers more useful coaching information. When records include recent buyer interactions, realistic close dates, and specific next steps, managers can identify where a rep needs support. Making those benefits visible helps explain why accurate records matter beyond reporting requirements."
      },
      {
        "kind": "heading",
        "text": "Use AI for follow-up and task automation."
      },
      {
        "kind": "paragraph",
        "text": "AI and workflow automation can improve pipeline visibility by reducing manual updates and surfacing information that sales teams might otherwise miss. Rule-based workflows can advance deals when defined conditions are met, assign follow-up tasks, notify owners about past-due close dates, and flag deals without recent activity."
      },
      {
        "kind": "paragraph",
        "text": "Sales automation tools help manage these recurring tasks, while HubSpot’s AI tools can help teams analyze customer interactions. For example, Conversation Intelligence can transcribe and analyze recorded calls, making relevant conversation details available for review and coaching."
      },
      {
        "kind": "paragraph",
        "text": "Automation cannot establish every reason a deal has stalled. A workflow may identify missing activity, but sales reps still need to investigate whether the buyer’s budget changed, a champion left, or a competitor entered the process. The team can then update the deal record with the findings and next steps."
      },
      {
        "kind": "paragraph",
        "text": "Managing forecasting, stage governance, and reporting across multiple sales pipelines? Get a Sales Hub demo to explore how HubSpot supports more complex pipeline requirements."
      }
    ]
  },
  {
    "id": "spv-problems",
    "title": "Common Sales Pipeline Visibility Problems and Fixes",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "Three common sales pipeline visibility problems are stalled deals, lost context during handoffs, and inflated pipeline value. Each can make pipeline reporting appear healthier than the underlying opportunities warrant. Identifying these problems helps sales leaders focus their reviews on deals that need action."
      },
      {
        "kind": "heading",
        "text": "Stalled Deals and Silent Pipelines"
      },
      {
        "kind": "paragraph",
        "text": "A stalled deal is an open opportunity that has stopped making meaningful progress. It may have no recent buyer engagement, no stage changes, or an expected close date that continues to move. Without a way to spot those warning signs, stalled deals can keep contributing to pipeline totals and forecasts even as their likelihood of closing declines."
      },
      {
        "kind": "paragraph",
        "text": "Silent pipelines present the same problem across multiple opportunities. A pipeline may contain substantial open deal value but show little recent buyer activity or stage movement. Sales managers need to examine those signals alongside pipeline totals to understand how much of the reported opportunity value represents active sales conversations."
      },
      {
        "kind": "heading",
        "text": "Define a stall threshold and review against it weekly."
      },
      {
        "kind": "paragraph",
        "text": "Choose a stall threshold appropriate to the team’s sales cycle, such as 14 or 30 days without relevant activity or stage movement. Create a saved view that identifies deals crossing that threshold, and review it weekly to determine which opportunities need attention."
      },
      {
        "kind": "paragraph",
        "text": "A stalled deal needs a decision attached to it, not just a flag. The rep can re-engage the buyer with a specific next step, revise the expected close date when the buyer’s timeline changes, or close the opportunity as lost when it no longer qualifies. HubSpot’s guide to running a pipeline management coaching session covers how managers can work through these decisions with reps."
      },
      {
        "kind": "heading",
        "text": "Broken Handoffs and Inconsistent Stages"
      },
      {
        "kind": "paragraph",
        "text": "Broken handoffs occur when important deal information fails to transfer between owners or teams. An opportunity might move from a sales development representative (SDR) to an account executive, between reps during a territory change, or from sales to customer success after closing. Without a complete record, the new owner may need to reconstruct the buyer’s timeline, decision-making process, and outstanding objections."
      },
      {
        "kind": "paragraph",
        "text": "Visibility costs increase when the next owner has to work from incomplete information. According to HubSpot’s 2026 State of Sales research, 50% of leaders see increasingly blurred lines among sales, marketing, and customer service, making consistent customer information across teams more important."
      },
      {
        "kind": "paragraph",
        "text": "Inconsistent stage definitions add another problem. A deal marked “proposal” by one rep may not meet another rep’s criteria for that stage. Teams need shared stage definitions and documented buyer progress to understand what has happened before a handoff and what should happen next."
      },
      {
        "kind": "heading",
        "text": "Require a written deal summary at every ownership change."
      },
      {
        "kind": "paragraph",
        "text": "Make a short handoff summary part of the team’s ownership-transfer process. Include four items: the buying committee and the deal’s internal champion, what the buyer and seller have agreed to so far, unresolved objections, and the next agreed action with its due date."
      },
      {
        "kind": "paragraph",
        "text": "Workflow automation can support this process by creating a task when deal ownership changes and notifying the relevant team members. The team should also define who must complete the summary and when, so the new owner receives the information needed to continue the conversation."
      },
      {
        "kind": "heading",
        "text": "Inflated Pipeline"
      },
      {
        "kind": "paragraph",
        "text": "An inflated pipeline includes open opportunities that no longer have a realistic path to closing. These deals can overstate available pipeline value and make coverage ratios less useful for forecasting. For example, a team might report 4x coverage against its target while including deals with no active buyer or realistic close timeline. The ratio looks reassuring, but it doesn’t distinguish viable opportunities from those that need review or removal."
      },
      {
        "kind": "paragraph",
        "text": "Pipeline inflation can accumulate when teams leave inactive opportunities open instead of reassessing them. Early-stage deals can be hard to evaluate if qualification requirements are unclear or reps haven’t confirmed buyer interest."
      },
      {
        "kind": "heading",
        "text": "Set disqualification criteria and enforce them on a schedule."
      },
      {
        "kind": "paragraph",
        "text": "Disqualification criteria help reps determine when an opportunity should leave the active pipeline. Examples include a buyer who stops responding after a defined follow-up process, no confirmed budget by an agreed stage, no identified decision-maker, or a purchasing timeline that has passed without a revised commitment. Written criteria make those decisions more consistent."
      },
      {
        "kind": "paragraph",
        "text": "Review potential disqualifications during regular pipeline meetings and conduct a broader pipeline audit at least quarterly. Close opportunities as lost when they no longer meet the team’s qualification criteria, and document the reason. This prevents inactive deals from carrying over indefinitely and gives sales leaders a more reliable basis for forecasting."
      }
    ]
  },
  {
    "id": "spv-faq",
    "title": "Frequently Asked Questions About Sales Pipeline Visibility",
    "blocks": []
  },
  {
    "id": "spv-getting-started",
    "title": "How to Get Started With Sales Pipeline Visibility",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "Sales pipeline visibility improves when teams identify and address the problems affecting their reporting. Start by auditing deal records, stage definitions, activity capture, and reporting consistency to determine where information is missing or unreliable."
      },
      {
        "kind": "paragraph",
        "text": "The fixes follow from what the audit finds. Written exit criteria make stage assignments more consistent, regular deal maintenance keeps records current, and automation reduces the manual work required to maintain accurate pipeline data."
      },
      {
        "kind": "paragraph",
        "text": "Build dashboards around reliable information. A pipeline health dashboard, forecast dashboard, and sales activity dashboard help managers monitor opportunities, identify risks, and make decisions based on current deal information."
      },
      {
        "kind": "paragraph",
        "text": "The goal is to give sales leaders a more reliable basis for forecasting and make pipeline reviews more productive. Better visibility cannot eliminate uncertainty about which deals will close, but it can help teams identify problems earlier and respond with more confidence."
      },
      {
        "kind": "paragraph",
        "text": "HubSpot Sales Hub supports deal tracking, pipeline reporting, forecasting, and workflow automation, while Smart CRM provides a shared customer data foundation. Get started for free and begin with the pipeline audit."
      }
    ]
  }
];
const intro = [
  "Sales pipeline visibility is the ability to see exactly where every deal stands, how it got there, and what happens next. When that view is accurate, sales leaders forecast from evidence, not rep optimism. When it is not, the pipeline looks full right up until the quarter closes short.",
  "In HubSpot’s 2026 State of Sales report, 22% of sales leaders cite inconsistent pipeline visibility as one of their team’s top operational blockers.",
  "Most visibility problems are structural and respond better to process fixes than to more pipeline reviews. This guide covers how to audit sales pipeline visibility, which dashboards and reports surface the real picture, how stronger stage governance and CRM discipline keep it accurate, and where automation removes the admin work that causes the decay in the first place."
];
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


const faq = [
  ["How often should we review pipeline visibility?", "Review deal records and key metrics weekly, with a wider audit at least quarterly."],
  ["Which sales pipeline reports should a new sales team build first?", "Start with pipeline health, then add forecast coverage and sales activity dashboards."],
  ["How can we reduce admin while improving visibility?", "Connect supported communication tools and automate routine follow-up tasks, reminders and activity logging."],
  ["How do we align marketing pipeline with sales pipeline visibility?", "Agree on shared opportunity definitions, attribution rules, reporting periods and a common data source."],
  ["When should we adjust stage definitions or exit criteria?", "Review them when the audit reveals inconsistent assignments or when the buying process changes."]
];
const checks = ["Deal value, owner and stage recorded", "Close date and next action current", "Written stage exit criteria exist", "Representatives apply stages consistently", "Recent buyer activity reviewed", "Communication integrations checked", "Reports share a data source", "Report filters and definitions agree"];
const related = [
  ["Sales reporting dashboard: Metrics, examples, and what works", "Nov 24, 2026", "sales-reporting.webp", "/sales-reporting-dashboard"],
  ["How to choose the right forecasting technique [+ expert insight and data]", "Mar 20, 2026", "forecasting-technique.webp", null],
  ["I Explain Financial Forecasting Models & Methods Using Layman’s Terms", "Apr 30, 2025", "financial-forecasting.webp", null]
];
function Picture({file, alt}) {
  const [failed, setFailed] = useState(false);
  return failed ? <div className="ugsf-image-fallback"><span>▥</span><strong>{alt}</strong></div> : <img src={`${import.meta.env.BASE_URL}Sales Pipeline Visibility/${file}`} alt={alt} loading="lazy" onError={() => setFailed(true)} />;
}
function Promo() {
  return <div className="ugsf-template-banner"><div className="spv-deals">{["$14,000", "$700", "$28,500"].map(value => <div key={value}><small>New deal</small><strong>{value}</strong></div>)}</div><div className="ugsf-template-content"><h3>Free Sales Software</h3><p>Built for productivity, powered by relevance.</p><ul>{["Sales Automation", "Call Tracking", "Lead Prospecting", "And More!"].map(t => <li key={t}>✓ {t}</li>)}</ul><Link className="ugsf-btn ugsf-btn-orange" to="/sales">Get Free Sales Software</Link></div></div>;
}
export default function SalesPipelineVisibility() {
  const [contrast,setContrast]=useState(false);
  const [query,setQuery]=useState("");
  const [menu,setMenu]=useState(null);
  const [active,setActive]=useState(sections[0].id);
  const [checked,setChecked]=useState([]);
  const [slide,setSlide]=useState(0);
  const [modal,setModal]=useState(null);
  const [copied,setCopied]=useState(false);
  const [cookies,setCookies]=useState(()=>{try{return localStorage.getItem("spv-cookies")==="all";}catch{return false;}});
  useEffect(()=>{window.scrollTo(0,0);const onScroll=()=>{const current=[...sections].reverse().find(s=>document.getElementById(s.id)?.getBoundingClientRect().top<=150);setActive(current?.id||sections[0].id);};const onKey=e=>{if(e.key==="Escape"){setModal(null);setMenu(null);setQuery("");}};window.addEventListener("scroll",onScroll,{passive:true});window.addEventListener("keydown",onKey);return()=>{window.removeEventListener("scroll",onScroll);window.removeEventListener("keydown",onKey);};},[]);
  useEffect(()=>{if(!modal)return;const old=document.body.style.overflow;document.body.style.overflow="hidden";return()=>{document.body.style.overflow=old;};},[modal]);
  const jump=id=>{setActive(id);setQuery("");setMenu(null);document.getElementById(id)?.scrollIntoView({behavior:"smooth"});};
  const info=(title,text="This destination has not been connected yet.")=>setModal({title,text});
  const menus={Blogs:[["Marketing","/marketing"],["Sales","/sales"],["Service","/customer-service-metrics"],["Website","/content"]],Topics:[["Sales Forecasting","/ultimate-guide-sales-forecasting"],["Pipeline Visibility","#spv-definition"]],Insights:[["Sales Reporting Dashboard","/sales-reporting-dashboard"],["Pipeline Audit","#spv-audit"]],Products:[["Sales Hub","/sales"],["Smart CRM","/smartcrm"],["Forecasting Software","/forecasting-software"]]};
  const copy=async()=>{try{await navigator.clipboard.writeText(window.location.href);setCopied(true);}catch{info("Article link",window.location.href);}};
  const share=platform=>{const url=encodeURIComponent(window.location.href);const urls={Facebook:`https://www.facebook.com/sharer/sharer.php?u=${url}`,LinkedIn:`https://www.linkedin.com/sharing/share-offsite/?url=${url}`,X:`https://twitter.com/intent/tweet?url=${url}`};window.open(urls[platform],"_blank","noopener,noreferrer");};
  return <div className={`ugsf-page spv-page ${contrast?"ugsf-high-contrast":""}`}>
    <a className="ugsf-skip" href="#spv-main">Skip to content</a>
    <header className="ugsf-header"><div className="ugsf-container ugsf-topbar"><div className="ugsf-top-left"><select aria-label="Select a language" value="English" onChange={()=>info("Language","This article is available in English.")}>{["English","Deutsch","Español","Français","Português"].map(l=><option key={l}>{l}</option>)}</select><label className="ugsf-contrast-control"><input type="checkbox" checked={contrast} onChange={e=>setContrast(e.target.checked)}/><span className="ugsf-switch"/>High Contrast</label></div><button className="ugsf-login" onClick={()=>info("Log in","Authentication is not connected yet.")}>Log in</button></div>
    <div className="ugsf-nav-border"><nav className="ugsf-container ugsf-navbar"><Link className="ugsf-logo" to="/">Alchemize<span>✦</span></Link><div className="ugsf-nav-links">{Object.entries(menus).map(([name,items])=><div className="ugsf-dropdown" key={name}><button aria-expanded={menu===name} onClick={()=>setMenu(menu===name?null:name)}>{name} ⌄</button>{menu===name&&<div className="ugsf-dropdown-menu">{items.map(([label,path])=>path.startsWith("#")?<button key={label} onClick={()=>jump(path.slice(1))}>{label}</button>:<Link key={label} to={path}>{label}</Link>)}</div>}</div>)}</div><div className="ugsf-search-wrapper"><div className="ugsf-search"><input type="search" aria-label="Search this article" placeholder="Search this article" value={query} onChange={e=>setQuery(e.target.value)}/></div>{query.trim()&&<div className="ugsf-search-results">{sections.filter(s=>s.title.toLowerCase().includes(query.toLowerCase())).map(s=><button key={s.id} onClick={()=>jump(s.id)}>{s.title}</button>)}{!sections.some(s=>s.title.toLowerCase().includes(query.toLowerCase()))&&<p>No matching sections.</p>}</div>}</div><Link to="/signup" className="ugsf-btn ugsf-btn-orange">Get started free</Link></nav></div></header>
    <main id="spv-main"><div className="ugsf-container ugsf-breadcrumb"><Link to="/">Home</Link> › <Link to="/sales">Sales</Link> › <Link to="/ultimate-guide-sales-forecasting">Sales Forecasting</Link> › Sales pipeline visibility</div>
    <section className="ugsf-container ugsf-hero"><div className="ugsf-hero-content"><p className="ugsf-eyebrow">SALES FORECASTING</p><h1>Sales pipeline visibility problems (and how to fix them)</h1><p className="ugsf-author">Original article by: <strong>Jenny Bergen Clark</strong></p><small>Adapted from the supplied HubSpot article.</small></div><aside className="ugsf-hero-download"><div className="spv-deals">{["$14,000","$700","$28,500"].map(v=><div key={v}><small>New deal</small><strong>{v}</strong></div>)}</div><p className="ugsf-eyebrow">LEARN ABOUT SALES HUB</p><h3>Sales Software to Eliminate Friction at Every Step</h3><Link to="/sales" className="ugsf-btn ugsf-btn-orange">Learn More</Link></aside></section>
    <div className="ugsf-container ugsf-reading-layout"><aside className="ugsf-sidebar"><div className="ugsf-sticky-sidebar"><h3>Table of Contents</h3><nav aria-label="Table of Contents">{sections.map(s=><button key={s.id} className={active===s.id?"ugsf-toc-active":""} onClick={()=>jump(s.id)}>{s.title}</button>)}</nav><Link className="ugsf-text-link" to="/ultimate-guide-sales-forecasting">← Back to Sales Forecasting Guide</Link></div></aside>
    <article className="ugsf-article"><div className="ugsf-main-image"><Picture file="sales-pipeline-visibility.webp" alt="Sales pipeline visibility"/></div><p className="ugsf-updated">Updated: 11/10/26</p>{intro.map((t,i)=><React.Fragment key={i}><p>{t}</p>{i===0&&<Link className="ugsf-text-link" to="/sales">Get Started with Sales Software for Free →</Link>}</React.Fragment>)}<details className="ugsf-mobile-toc"><summary>Table of Contents</summary>{sections.map(s=><button key={s.id} onClick={()=>jump(s.id)}>{s.title}</button>)}</details>
    {sections.map(s=><section className="spv-section" key={s.id}><h2 id={s.id} className="ugsf-article-heading">{s.title}</h2>{s.blocks.map((b,i)=>b.kind==="heading"?<h3 key={i}>{b.text}</h3>:b.kind==="bullet"?<p className="spv-bullet" key={i}>• {b.text}</p>:<p key={i}>{b.text}</p>)}
    {s.id==="spv-audit"&&<div className="spv-checklist"><h3>Pipeline Visibility Health Check</h3><p>{checked.length} of {checks.length} checks completed</p><progress value={checked.length} max={checks.length}/>{checks.map((t,i)=><label key={t}><input type="checkbox" checked={checked.includes(i)} onChange={e=>setChecked(old=>e.target.checked?[...old,i]:old.filter(n=>n!==i))}/>{t}</label>)}<button className="ugsf-text-link" onClick={()=>setChecked([])}>Reset checklist</button></div>}
    {s.id==="spv-dashboards"&&<div className="spv-dashboard-links">{[["Pipeline Health","/deal-pipeline"],["Forecast and Coverage","/forecasting-software"],["Sales Activity","/sales-reporting-dashboard"]].map(([label,path])=><Link className="ugsf-btn ugsf-btn-outline" key={path} to={path}>{label} →</Link>)}</div>}
    {s.id==="spv-discipline"&&<div className="spv-dashboard-links"><Link className="ugsf-text-link" to="/sales-automation">Sales Automation →</Link><Link className="ugsf-text-link" to="/conversation-intelligence">Conversation Intelligence →</Link></div>}
    {s.id==="spv-faq"&&<div className="spv-faq">{faq.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>}
    {["spv-definition","spv-dashboards","spv-getting-started"].includes(s.id)&&<Promo/>}</section>)}
    <div className="ugsf-topics"><strong>Topics:</strong><Link className="ugsf-text-link" to="/ultimate-guide-sales-forecasting">Sales Forecasting</Link></div><section className="ugsf-share-section"><h3>Don't forget to share this post!</h3><div className="ugsf-share-buttons">{["Facebook","LinkedIn","X"].map(p=><button key={p} onClick={()=>share(p)}>{p}</button>)}<button onClick={copy}>{copied?"Copied ✓":"Copy link"}</button></div></section></article></div>
    <section className="ugsf-related-section"><div className="ugsf-container"><div className="ugsf-related-heading"><h2>Related Articles</h2><div className="ugsf-carousel-controls"><button aria-label="Previous" onClick={()=>setSlide(v=>(v+2)%3)}>←</button><button aria-label="Next" onClick={()=>setSlide(v=>(v+1)%3)}>→</button></div></div><div className="ugsf-related-grid">{[0,1,2].map(i=>{const [title,date,file,path]=related[(slide+i)%3];const body=<><div className="ugsf-related-image"><Picture file={file} alt={title}/></div><div className="ugsf-related-content"><h3>{title}</h3><small>{date}</small><span>Read more →</span></div></>;return path?<Link className="ugsf-related-card" key={title} to={path}>{body}</Link>:<button className="ugsf-related-card spv-card-button" key={title} onClick={()=>info(title,"The full article page has not been connected yet.")}>{body}</button>;})}</div></div></section><div className="ugsf-container ugsf-back"><Link className="ugsf-btn ugsf-btn-outline" to="/ultimate-guide-sales-forecasting">← Back to Ultimate Guide</Link></div></main>
    <footer className="ugsf-footer"><div className="ugsf-container"><div className="ugsf-footer-grid">{Object.entries(footerData).map(([title,links])=><div className="ugsf-footer-column" key={title}><h3>{title}</h3>{links.map(([name,path])=>path?<Link key={name} to={path}>{name}</Link>:<button key={name} onClick={()=>info(name)}>{name}</button>)}</div>)}</div><div className="ugsf-footer-social">{["Facebook","Instagram","YouTube","X","LinkedIn","Reddit","TikTok"].map((p,i)=><button key={p} aria-label={p} onClick={()=>info(p)}>{["f","◎","▶","𝕏","in","●","♪"][i]}</button>)}</div><div className="ugsf-footer-bottom"><Link className="ugsf-footer-logo" to="/">Alchemize<span>✦</span></Link><p>Copyright © {new Date().getFullYear()} Alchemize Technologies.</p><div className="ugsf-legal-links">{["Legal Center","Privacy Policy","Security","Website Accessibility"].map(t=><button key={t} onClick={()=>info(t)}>{t}</button>)}<button onClick={()=>setModal({title:"Manage Cookies",cookie:true})}>Manage Cookies</button></div></div></div></footer>
    <button className="ugsf-back-top" aria-label="Back to top" onClick={()=>window.scrollTo({top:0,behavior:"smooth"})}>↑</button>
    {modal&&<div className="ugsf-overlay" onClick={()=>setModal(null)}><section className="ugsf-modal" role="dialog" aria-modal="true" aria-label={modal.title} onClick={e=>e.stopPropagation()}><button className="ugsf-close" autoFocus aria-label="Close" onClick={()=>setModal(null)}>×</button><h2>{modal.title}</h2>{modal.cookie?<><label className="ugsf-cookie-row">Necessary cookies<input type="checkbox" checked disabled/></label><label className="ugsf-cookie-row">Optional cookies<input type="checkbox" checked={cookies} onChange={e=>setCookies(e.target.checked)}/></label><button className="ugsf-btn ugsf-btn-orange" onClick={()=>{try{localStorage.setItem("spv-cookies",cookies?"all":"necessary");}catch{}setModal(null);}}>Save preferences</button></>:<><p>{modal.text}</p><button className="ugsf-btn ugsf-btn-orange" onClick={()=>setModal(null)}>Close</button></>}</section></div>}
  </div>;
}
