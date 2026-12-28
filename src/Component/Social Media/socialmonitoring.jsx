import React, { useState } from "react";
import OverviewLayout, { Panel, Metrics, Bars, Platform } from "./OverviewLayout.jsx";

const config = {
  key: "monitoring", path: "/social-monitoring", name: "Social Monitoring", icon: "◎",
  eyebrow: "YOUR SOCIAL LISTENING WORKSPACE", title: "Stay Connected.", highlight: "Understand Every Conversation.",
  description: "Explore a unified workspace for tracking social conversations, comments, brand mentions and customer feedback across Facebook and Instagram.",
  cta: "Start Monitoring", label: "Your social conversations in one place", promise: "Discover what matters to your audience",
  stats: [["2", "Social platforms"], ["3", "Sentiment categories"], ["4", "Sample activity types"], ["1", "Unified workspace"]],
  featureTitle: "Listen, Understand and Respond With Confidence",
  featureIntro: "Explore monitoring workflows for authorized social accounts. Coverage depends on platform permissions and integration availability.",
  features: [
    ["◉", "Brand Mentions", "Review accessible mentions of your brand and products."],
    ["▤", "Comment Monitoring", "Organize comments from eligible Facebook and Instagram content."],
    ["#", "Keyword Filters", "Find relevant conversations within collected social activity."],
    ["☺", "Sentiment Overview", "Explore positive, neutral and negative sentiment categories; automated analysis requires integration."],
    ["!", "Priority Conversations", "Identify feedback or concerns that need attention."],
    ["↗", "Response Management", "Review, prioritize and prepare appropriate replies."],
    ["◎", "Customer Feedback", "Discover recurring questions and product feedback."],
    ["▥", "Activity Trends", "Compare activity patterns across connected channels."],
    ["♧", "Team Collaboration", "Explore workflows for assigning and resolving conversations."],
  ],
  demoTitle: "Explore Your Social Activity Inbox",
  demoIntro: "Filter fictional conversations by platform, sentiment, status or keyword. Mark sample items as reviewed.",
  detailLabel: "TURN CONVERSATIONS INTO INSIGHTS", detailTitle: "Understand Your Audience Beyond the Numbers",
  detailDescription: "Bring eligible comments and mentions together to discover feedback, prioritize questions and identify content opportunities.",
  checks: ["Monitor authorized comments and mentions", "Filter activity by channel and keyword", "Review sentiment classifications", "Prioritize customer concerns", "Track review status and identify trends"],
  workflowTitle: "From Social Listening to Meaningful Action",
  workflow: [["Connect Accounts", "Authorize eligible social accounts."], ["Collect Activity", "Retrieve activity supported by platform permissions."], ["Filter Conversations", "Find relevant comments and mentions."], ["Review Sentiment", "Check context before interpreting feedback."], ["Take Action", "Prepare a response or assign a follow-up."], ["Measure Trends", "Review activity over time."]],
  benefitTitle: "Build Stronger Customer Relationships",
  benefits: [["Stay organized", "Bring eligible social activity into one workspace."], ["Respond thoughtfully", "Identify feedback that needs human attention."], ["Improve your strategy", "Use recurring audience questions to guide future content."]],
  faqs: [
    ["What is Social Monitoring?", "It is a workspace concept for reviewing social activity, comments and accessible mentions across connected accounts."],
    ["Can I monitor every public Facebook or Instagram post?", "No. Live coverage is limited by account authorization, platform APIs, permissions and supported activity types."],
    ["Is sentiment analysis live in this demo?", "No. The sample conversations use predefined sentiment labels. Live AI analysis needs a separate integration and human review."],
    ["Can I reply directly from the demo?", "No. Marking an item reviewed changes local demo state only. Actual replies require authentication and supported API permissions."],
    ["Can I search by keyword?", "Yes, the demo filters sample text, names and activity types. It does not search the live internet."],
    ["Do I need to log in to explore the page?", "No. This public overview is available before login; real account data requires authentication."],
  ],
  finalTitle: "Listen Better. Build Better Connections.", finalDescription: "Explore a more organized approach to social conversations and customer feedback.",
};

const initialActivity = [
  { id: 1, name: "Sample customer A", platform: "Instagram", type: "Comment", text: "Love the new collection! When will it launch?", sentiment: "Positive", time: "10:15 AM", reviewed: false },
  { id: 2, name: "Sample customer B", platform: "Facebook", type: "Mention", text: "Is international delivery available?", sentiment: "Neutral", time: "10:02 AM", reviewed: false },
  { id: 3, name: "Sample customer C", platform: "Instagram", type: "Feedback", text: "My order arrived later than expected.", sentiment: "Negative", time: "9:48 AM", reviewed: false },
  { id: 4, name: "Sample customer D", platform: "Facebook", type: "Reaction", text: "Really enjoyed your latest product announcement.", sentiment: "Positive", time: "9:30 AM", reviewed: true },
  { id: 5, name: "Sample customer E", platform: "Instagram", type: "Mention", text: "Where can I find the pricing details?", sentiment: "Neutral", time: "9:10 AM", reviewed: false },
  { id: 6, name: "Sample customer F", platform: "Facebook", type: "Comment", text: "The tutorial was really helpful, thank you!", sentiment: "Positive", time: "8:50 AM", reviewed: true },
];

function ActivityCard({ item, onReview }) {
  return (
    <article className="sov-monitor-item">
      <div className="sov-monitor-top">
        <Platform name={item.platform} />
        <span className={`sov-sentiment ${item.sentiment.toLowerCase()}`}>{item.sentiment}</span>
      </div>
      <strong>{item.name}</strong>
      <p>{item.text}</p>
      <div className="sov-monitor-bottom">
        <small>{item.type} · {item.time}</small>
        {onReview && <button type="button" className="sov-mini-action" onClick={() => onReview(item.id)}>{item.reviewed ? "Reopen" : "Mark reviewed"}</button>}
        {item.reviewed && <small className="sov-reviewed">✓ Reviewed</small>}
      </div>
    </article>
  );
}

export default function SocialMonitoring() {
  const [activity, setActivity] = useState(initialActivity);
  const [platform, setPlatform] = useState("All platforms");
  const [sentiment, setSentiment] = useState("All sentiments");
  const [status, setStatus] = useState("All activity");
  const [keyword, setKeyword] = useState("");
  const filtered = activity.filter(item =>
    (platform === "All platforms" || item.platform === platform) &&
    (sentiment === "All sentiments" || item.sentiment === sentiment) &&
    (status === "All activity" || item.reviewed === (status === "Reviewed")) &&
    `${item.name} ${item.text} ${item.type}`.toLowerCase().includes(keyword.trim().toLowerCase())
  );
  const review = id => setActivity(items => items.map(item => item.id === id ? { ...item, reviewed: !item.reviewed } : item));
  const reset = () => { setPlatform("All platforms"); setSentiment("All sentiments"); setStatus("All activity"); setKeyword(""); setActivity(initialActivity); };
  const hero = <Panel title="Social Activity Inbox"><Metrics items={[["Sample activity", "6"], ["Needs review", "4"], ["Positive", "50%"]]} /><div className="sov-monitor-list">{initialActivity.slice(0, 2).map(item => <ActivityCard key={item.id} item={item} />)}</div></Panel>;
  const demo = <div className="sov-demo-grid">
    <div className="sov-controls">
      <h4>Filter sample activity</h4>
      <label className="sov-field">Platform<select value={platform} onChange={e => setPlatform(e.target.value)}>{["All platforms", "Facebook", "Instagram"].map(x => <option key={x}>{x}</option>)}</select></label>
      <label className="sov-field">Sentiment<select value={sentiment} onChange={e => setSentiment(e.target.value)}>{["All sentiments", "Positive", "Neutral", "Negative"].map(x => <option key={x}>{x}</option>)}</select></label>
      <label className="sov-field">Review status<select value={status} onChange={e => setStatus(e.target.value)}>{["All activity", "Needs review", "Reviewed"].map(x => <option key={x}>{x}</option>)}</select></label>
      <label className="sov-field">Search sample conversations<input value={keyword} onChange={e => setKeyword(e.target.value)} placeholder="Try: delivery, collection, comment" maxLength={100} /></label>
      <Metrics items={[["Total", activity.length], ["Needs review", activity.filter(x => !x.reviewed).length], ["Reviewed", activity.filter(x => x.reviewed).length]]} />
      <button type="button" className="sov-btn sov-outline" onClick={reset}>Reset demo</button>
    </div>
    <div className="sov-demo-preview">
      <h4 aria-live="polite">Activity inbox · {filtered.length} matching results</h4>
      <div className="sov-monitor-list">{filtered.length ? filtered.map(item => <ActivityCard key={item.id} item={item} onReview={review} />) : <div className="sov-empty"><span>◎</span><strong>No matching conversations</strong><p>Try changing your filters or search.</p></div>}</div>
    </div>
  </div>;
  const detail = <Panel title="Sample Sentiment Breakdown" note="6 fictional conversations · percentages rounded"><Bars items={[["Positive", 50], ["Neutral", 33.3], ["Negative", 16.7]]} /><div className="sov-result"><strong>Sample insight</strong><p>Product launch questions and delivery feedback are opportunities for helpful follow-up.</p></div></Panel>;
  return <OverviewLayout config={config} hero={hero} demo={demo} detail={detail} />;
}
