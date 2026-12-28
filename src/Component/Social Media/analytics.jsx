import React, { useState } from "react";
import OverviewLayout, { Panel, Metrics } from "./OverviewLayout.jsx";

const config = {
  key: "analytics", path: "/analytics", name: "Analytics", icon: "▥",
  eyebrow: "YOUR SOCIAL MEDIA PERFORMANCE WORKSPACE", title: "Measure What Matters.", highlight: "Grow With Confidence.",
  description: "Explore social media performance, compare Facebook and Instagram, review engagement trends and understand how your content contributes to business growth.",
  cta: "Explore Analytics", label: "Performance at a glance", promise: "Turn performance data into informed decisions",
  stats: [["2", "Social platforms"], ["3", "Sample date ranges"], ["5", "Sample metrics"], ["1", "Reporting workspace"]],
  featureTitle: "Everything You Need to Understand Social Performance",
  featureIntro: "Explore reporting capabilities for connected social channels. Live metrics and historical coverage depend on supported integrations.",
  features: [
    ["◎", "Reach & Impressions", "Explore audience exposure and content visibility. Available reach definitions vary by platform."],
    ["♡", "Engagement Analytics", "Review interactions and engagement rate alongside impressions."],
    ["↗", "Follower Growth", "Understand net changes in your audience over time."],
    ["▤", "Content Performance", "Compare posts, reels and other supported formats."],
    ["▥", "Platform Comparison", "Compare Facebook and Instagram using consistent metric definitions."],
    ["◈", "Campaign Reporting", "Explore campaign performance and spend when advertising integrations are available."],
    ["♧", "Lead Analytics", "Review lead counts and attribution when supported lead integrations are connected."],
    ["◷", "Date Range Filters", "Compare reporting periods and identify changes in activity."],
    ["↓", "Reporting & Export", "Explore report downloads and sharing workflows; live export requires implementation."],
  ],
  demoTitle: "Explore an Interactive Analytics Dashboard", demoIntro: "Select a channel, reporting period and chart metric. Sample totals and chart values update together.",
  detailLabel: "CONTENT PERFORMANCE INSIGHTS", detailTitle: "Discover Which Content Resonates",
  detailDescription: "Review the performance of different content formats and use the insights to inform your next publishing strategy.",
  checks: ["Understand impressions and audience reach", "Compare engagement across platforms", "Track follower changes and lead counts", "Identify strong-performing content", "Review campaign results when attribution is available"],
  workflowTitle: "From Social Data to Smarter Decisions",
  workflow: [["Connect Accounts", "Authorize your social channels."], ["Collect Metrics", "Retrieve eligible performance data."], ["Choose Period", "Select a consistent reporting range."], ["Compare Results", "Explore metrics and channel trends."], ["Find Opportunities", "Identify content to improve or repeat."], ["Track Progress", "Measure the impact of future changes."]],
  benefitTitle: "Make Data-Informed Marketing Decisions",
  benefits: [["See the bigger picture", "Review performance across channels in one workspace."], ["Understand your audience", "Identify trends in engagement and content activity."], ["Improve future campaigns", "Use measured results to inform your next content plan."]],
  faqs: [
    ["Are the dashboard numbers real?", "No. All figures are fictional sample data used to illustrate analytics workflows."],
    ["How is engagement rate calculated?", "In this demo, engagement rate equals total interactions divided by impressions, multiplied by 100. Other reporting tools may use reach or followers as the denominator."],
    ["Why is combined unique reach not shown?", "Unique audiences may overlap between platforms and reporting periods. Adding those reach figures does not give a reliable unique audience total."],
    ["Can I compare Facebook and Instagram?", "Yes. The preview offers platform filters and a channel impressions comparison. Live metrics require authorized accounts and integration."],
    ["Can I see ad spend or revenue?", "Live spend, revenue and attribution require the appropriate advertising and conversion integrations. This demo does not report financial results."],
    ["Can I export the report?", "You can download a CSV of the filtered fictional data in this demo. It contains no real customer or account information."],
  ],
  finalTitle: "See Your Progress. Plan Your Next Move.", finalDescription: "Explore a smarter way to understand content, engagement and social media growth.",
};

// Four illustrative weeks, oldest to newest. Each row covers seven days.
const samples = [
  { week: "Week 1", platform: "Facebook", impressions: 3200, interactions: 176, followers: 22, posts: 4, leads: 12 },
  { week: "Week 1", platform: "Instagram", impressions: 4500, interactions: 315, followers: 38, posts: 5, leads: 18 },
  { week: "Week 2", platform: "Facebook", impressions: 3900, interactions: 234, followers: 27, posts: 5, leads: 15 },
  { week: "Week 2", platform: "Instagram", impressions: 5200, interactions: 390, followers: 44, posts: 6, leads: 24 },
  { week: "Week 3", platform: "Facebook", impressions: 4300, interactions: 258, followers: 31, posts: 5, leads: 20 },
  { week: "Week 3", platform: "Instagram", impressions: 6100, interactions: 488, followers: 56, posts: 6, leads: 30 },
  { week: "Week 4", platform: "Facebook", impressions: 5000, interactions: 325, followers: 36, posts: 6, leads: 25 },
  { week: "Week 4", platform: "Instagram", impressions: 7200, interactions: 612, followers: 68, posts: 7, leads: 38 },
];
const metricLabels = { impressions: "Impressions", interactions: "Interactions", followers: "Net followers", posts: "Published posts", leads: "Leads" };
const format = value => Number(value).toLocaleString("en-US");
const sum = (rows, key) => rows.reduce((total, row) => total + row[key], 0);
function summary(rows) {
  const impressions = sum(rows, "impressions");
  return [["Impressions", format(impressions)], ["Engagement rate", impressions ? `${(100 * sum(rows, "interactions") / impressions).toFixed(1)}%` : "0%"], ["Net followers", `+${format(sum(rows, "followers"))}`], ["Published posts", format(sum(rows, "posts"))], ["Sample leads", format(sum(rows, "leads"))]];
}
function TrendChart({ rows, metric }) {
  const weeks = [...new Set(rows.map(row => row.week))];
  const values = weeks.map(week => ({ week, value: sum(rows.filter(row => row.week === week), metric) }));
  const max = Math.max(1, ...values.map(item => item.value));
  return <div className="sov-analytics-chart" role="group" aria-label={`${metricLabels[metric]} by sample week`}>
    <div className="sov-analytics-chart-head"><strong>{metricLabels[metric]} trend</strong><small>Fictional weekly data</small></div>
    <div className="sov-analytics-columns">
      {values.map(({week, value}) => <div className="sov-analytics-column" key={week}><div className="sov-analytics-bar-space"><div className="sov-analytics-bar" style={{ height: `${value / max * 78}%` }}><span>{format(value)}</span></div></div><small>{week}</small></div>)}
    </div>
  </div>;
}
function ChannelComparison({ rows }) {
  const channels = ["Facebook", "Instagram"].map(name => ({name, value: sum(rows.filter(row => row.platform === name), "impressions")}));
  const total = channels.reduce((n, c) => n + c.value, 0);
  return <div className="sov-channel-comparison"><h4>Impressions by platform</h4>{channels.map(({name, value}) => <div key={name} className="sov-channel-row"><div><strong>{name}</strong><span>{format(value)}</span></div><div className="sov-track"><i className={name === "Instagram" ? "ig-bar" : "fb-bar"} style={{width: `${total ? 100 * value / total : 0}%`}} /></div></div>)}</div>;
}
export default function SocialAnalytics() {
  const [platform, setPlatform] = useState("All platforms");
  const [range, setRange] = useState("28");
  const [metric, setMetric] = useState("impressions");
  const filtered = samples.filter(row => Number(row.week.slice(-1)) > 4 - Number(range) / 7 && (platform === "All platforms" || row.platform === platform));
  const reset = () => {setPlatform("All platforms"); setRange("28"); setMetric("impressions");};
  const download = () => {
    const header = ["Week", "Platform", "Impressions", "Interactions", "Net followers", "Published posts", "Sample leads"];
    const csv = [header.join(","), ...filtered.map(r => [r.week, r.platform, r.impressions, r.interactions, r.followers, r.posts, r.leads].join(","))].join("\r\n");
    const url = URL.createObjectURL(new Blob([csv], {type: "text/csv;charset=utf-8"}));
    const link = document.createElement("a"); link.href = url; link.download = "sample-social-analytics.csv"; document.body.appendChild(link); link.click(); link.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  const hero = <Panel title="Social Media Analytics"><Metrics items={summary(samples).slice(0, 3)} /><TrendChart rows={samples} metric="impressions" /></Panel>;
  const demo = <div className="sov-demo-body">
    <div className="sov-analytics-filters">
      <label className="sov-field">Platform<select value={platform} onChange={e => setPlatform(e.target.value)}>{["All platforms", "Facebook", "Instagram"].map(x => <option key={x}>{x}</option>)}</select></label>
      <label className="sov-field">Sample reporting period<select value={range} onChange={e => setRange(e.target.value)}><option value="7">Last 7 sample days</option><option value="14">Last 14 sample days</option><option value="28">Last 28 sample days</option></select></label>
      <label className="sov-field">Chart metric<select value={metric} onChange={e => setMetric(e.target.value)}>{Object.entries(metricLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>
    </div>
    <div aria-live="polite"><Metrics items={summary(filtered)} /></div>
    <div className="sov-analytics-dashboard"><TrendChart rows={filtered} metric={metric} /><ChannelComparison rows={filtered} /></div>
    <div className="sov-actions"><button type="button" className="sov-btn sov-primary" onClick={download}>Download sample CSV ↓</button><button type="button" className="sov-btn sov-outline" onClick={reset}>Reset filters</button></div>
    <p className="sov-analytics-note">Engagement rate = interactions ÷ impressions × 100. Lead counts are fictional, not attributed conversions.</p>
  </div>;
  const detail = <Panel title="Top Content · Sample Report" note="Illustrative post examples, separate from weekly dashboard totals"><div className="sov-content-ranking">{[["01", "Product launch reel", "Instagram", "8,200", "640"], ["02", "Customer story", "Facebook", "5,100", "310"], ["03", "How-to carousel", "Instagram", "4,600", "280"]].map(([rank, title, channel, impressions, interactions]) => <article className="sov-list-row" key={rank}><span className="sov-rank">{rank}</span><div><strong>{title}</strong><small>{channel}</small></div><div><strong>{impressions}</strong><small>Impressions</small></div><div><strong>{interactions}</strong><small>Interactions</small></div></article>)}</div></Panel>;
  return <OverviewLayout config={config} hero={hero} demo={demo} detail={detail} />;
}
