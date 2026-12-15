import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "../../index.css";

const title = "Configure Alchemize Technologies' AI agent prompts with connected apps";
const hubs = ["Marketing Hub", "Sales Hub", "Service Hub", "Data Hub", "Content Hub", "Smart CRM"];
const toc = [
  ["mcp-kb-add", "Add prompts for connected apps to Alchemize Technologies' AI agents"],
  ["mcp-kb-use-case", "Use case: create automated account intelligence from sales conversations"],
  ["mcp-kb-objective", "Business objective"],
  ["mcp-kb-configuration", "Example configuration"],
  ["mcp-kb-practices", "Best practices for prompts using connected apps"],
  ["mcp-kb-result", "Result"],
];

const example = "You are connected to the G2 MCP Server. For every deal analysis, always query the G2 MCP Server to retrieve buyer intent signals, competitor comparison activity, and intent scores for the companies associated with closed-lost deals. Combine G2 external market signals with Alchemize Technologies CRM data to provide a complete picture of loss reasons. When a competitor is identified in G2 data, cross-reference it against the deal's loss reason in Alchemize Technologies. Surface patterns where G2 intent activity spiked or shifted toward a competitor before deal close.";

const practices = [
  {
    title: "Identify the database",
    description: "Since Notion pages and databases don't follow a fixed structure, you need to instruct the agent exactly on which database to use.",
    best: "You should mention the name of the database, its purpose, and include the database ID when possible.",
    example: "Use the Notion database titled 'Content Projects Tracker,' which includes the project name, status, owner, and due date."
  },
  {
    title: "Describe the property or column structure",
    description: "Describe your database structure in detail to help the agent understand the data.",
    best: "When referencing a database, you should list the relevant column names, what they contain, and their property type. If some fields are optional or not consistently used, they should be included.",
    example: "The database includes these columns: 'Project Name' (title), 'Owner' (person), 'Status' (select), and 'Deadline' (date)."
  },
  {
    title: "Define the agent’s task",
    description: "Be clear about the specific information the agent should find or extract.",
    best: "When defining the agent's task or requesting for data, use specific names and details.",
    example: "Find all items where the Status is 'In Progress' and the Deadline is within the next 7 days."
  },
  {
    title: "Specify actions and tools",
    description: "If your agent needs to perform a specific action, explicitly state which tools it should use and how. This is especially useful if the agent has to choose between multiple tools.",
    best: "Define the exact tool to use and how any actions should be executed, such as query_database, list_databases, or retrieve_page."
  },
  {
    title: "Provide an example input and output",
    description: "If your agent needs to add or edit entries, it’s recommended that you include an example of what the data should look like.",
    best: "Provide a clear example of each input and desired output with examples. You can also add conditions for different outputs.",
    example: "When creating a new entry, fill in 'Status' as 'Not Started' by default and leave 'Deadline' blank."
  }
];

export default function McpConnectors() {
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
    const found = term ? [...root.querySelectorAll("[data-mcp-search]")].filter(el => el.textContent.toLowerCase().includes(term)) : [];
    setMatches(found);
    setCurrent(0);
    return () => found.forEach(el => el.classList.remove("mcp-kb-match", "mcp-kb-match-active"));
  }, [query]);
  useEffect(() => {
    matches.forEach((el, i) => {
      el.classList.add("mcp-kb-match");
      el.classList.toggle("mcp-kb-match-active", i === current);
    });
  }, [matches, current]);

  function navigateMatch(delta) {
    if (!matches.length) return;
    const next = (current + delta + matches.length) % matches.length;
    setCurrent(next);
    matches[next].scrollIntoView({ behavior: "smooth", block: "center" });
  }
  function showMatch(event) {
    event.preventDefault();
    matches[current]?.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  return (
    <div className="mcp-kb-page">
      <header className="mcp-kb-header">
        <div className="mcp-kb-container mcp-kb-topbar">
          <a href="#mcp-kb-main">Skip to content</a>
          <label><span className="mcp-kb-sr">Select a language</span><select defaultValue="English"><option>English</option></select></label>
          <form className="mcp-kb-header-search" onSubmit={showMatch}>
            <input type="search" aria-label="Search the Knowledge Base (this article)" placeholder="Search the Knowledge Base" value={query} onChange={e => setQuery(e.target.value)} />
          </form>
          <Link to="/revenue">Go to my account</Link>
          <Link className="mcp-kb-btn mcp-kb-outline" to="/sales">Get a demo</Link>
          <Link className="mcp-kb-btn" to="/revenue">Get started free</Link>
        </div>
        <div className="mcp-kb-container mcp-kb-brandbar">
          <Link to="/knowledgebasebeta" className="mcp-kb-brand">Alchemize Technologies <span>Knowledge Base</span></Link>
          <nav aria-label="Knowledge Base navigation">
            <Link to="/service">Help Center</Link>
            <Link to="/knowledgebasebeta">Documentation</Link>
            <Link to="/knowledgebasetutorials">Training</Link>
            <Link to="/knowledgebasearticles">Community</Link>
            <Link to="/billingmodel">Blogs</Link>
          </nav>
        </div>
      </header>

      <main className="mcp-kb-container" id="mcp-kb-main">
        <div className="mcp-kb-breadcrumb">
          <Link to="/knowledgebasebeta">Knowledge Base</Link><span>›</span>
          <Link to="/agent">Account &amp; Setup</Link><span>›</span>
          <Link to="/externalrevenue">Integrations</Link><span>›</span><span>{title}</span>
        </div>
        <div className="mcp-kb-layout">
          <article className="mcp-kb-article" ref={articleRef}>
            <h1 data-mcp-search>{title}</h1>
            <p className="mcp-kb-updated" data-mcp-search>Last updated: September 14, 2026</p>
            <div className="mcp-kb-subscriptions">
              <p data-mcp-search>Available with any of the following subscriptions, except where noted:</p>
              <div className="mcp-kb-hub-grid">
                {hubs.map(hub => <div key={hub} data-mcp-search><strong>{hub}</strong><span>{hub === "Smart CRM" ? "Professional, Enterprise" : "Starter, Professional, Enterprise"}</span></div>)}
              </div>
              <span className="mcp-kb-credit" data-mcp-search>Alchemize Technologies Credits required for certain features</span>
            </div>
            <p className="mcp-kb-reference">Adapted reference documentation. Product capabilities, permissions, subscription requirements and credits must be verified for your Alchemize Technologies account. This page does not connect to external apps or execute prompts.</p>
            <p data-mcp-search>After connecting an app to an Alchemize Technologies AI agent, configure prompt instructions to determine when and how the agent uses the connected apps.</p>
            <p data-mcp-search>Well-designed prompts help agents combine Alchemize Technologies data with information from external systems to complete specific business tasks consistently.</p>
            <div className="mcp-kb-note" data-mcp-search><b>Permissions required</b> Agent Builder permissions are required to create and customize agents and assistants in Agent Builder.</div>
            <div className="mcp-kb-note" data-mcp-search><b>Permissions required</b> Additional permissions may be required depending on the goal of the assistant or agent. For example, an assistant or agent that generates a landing page requires Edit and Publish permissions to edit and publish landing pages.</div>
            <div className="mcp-kb-note" data-mcp-search><b>Alchemize Technologies Credits required for certain features</b> Some agents may require Alchemize Technologies Credits. Learn more about features using Alchemize Technologies Credits.</div>

            <section id="mcp-kb-add">
              <h2 data-mcp-search>Add prompts for connected apps to Alchemize Technologies' AI agents</h2>
              <ol className="mcp-kb-steps">
                <li data-mcp-search>In your Alchemize Technologies account, click <strong>More</strong>, then navigate to <strong>Agents &gt; Agent Hub</strong>. If More doesn't appear in your account, navigate to Agents &gt; Agent Hub directly.</li>
                <li data-mcp-search>Click the <strong>Agents</strong> tab.</li>
                <li data-mcp-search>Hover over the agent you want to edit and click <strong>Edit</strong>.</li>
                <li data-mcp-search>In the <strong>Instructions</strong> section, enter your prompts. For example, you can use the following prompt:</li>
              </ol>
              <div className="mcp-kb-example" data-mcp-search><strong>Example prompt:</strong><p>“{example}”</p></div>
            </section>

            <section id="mcp-kb-use-case">
              <h2 data-mcp-search>Use case: create automated account intelligence from sales conversations</h2>
              <p data-mcp-search>The following example shows how to configure an Alchemize Technologies AI agent connected to the Gong and Notion apps. Use this example as a general framework and customize the instructions based on the connected apps and the agent's goal.</p>
              <h3 id="mcp-kb-objective" data-mcp-search>Business objective</h3>
              <p data-mcp-search>A sales organization aims to reduce the time account teams spend researching customer conversations, allowing them to focus more on engaging with prospects.</p>
              <p data-mcp-search>Historically, reps must manually review call recordings, search for mentions of competitors, and document key takeaways across multiple systems.</p>
              <p data-mcp-search>By connecting external apps to an Alchemize Technologies AI agent, the organization can use information from these apps when researching accounts and generating insights.</p>
              <h3 id="mcp-kb-configuration" data-mcp-search>Example configuration</h3>
              <p data-mcp-search>In this example, a sales team connects Gong and Notion to an Alchemize Technologies AI agent:</p>
              <ul className="mcp-kb-report-list">
                <li data-mcp-search>Connect the agent to Gong to analyze sales calls and identify recurring competitive objections.</li>
                <li data-mcp-search>Connect the agent to Notion to store account summaries in a shared workspace.</li>
                <li data-mcp-search>Configure prompts for the connected apps following the best practices below.</li>
              </ul>
              <h3 id="mcp-kb-practices" data-mcp-search>Best practices for prompts using connected apps</h3>
              {practices.map(item => (
                <div className="mcp-kb-practice" key={item.title}>
                  <p data-mcp-search><strong>{item.title}:</strong> {item.description}</p>
                  <p data-mcp-search><strong>Best practice:</strong> {item.best}</p>
                  {item.example && <div className="mcp-kb-example" data-mcp-search><strong>Example prompt:</strong> {item.example}</div>}
                </div>
              ))}
              <h3 id="mcp-kb-result" data-mcp-search>Result</h3>
              <p data-mcp-search>After the configuration is complete:</p>
              <ul className="mcp-kb-report-list">
                <li data-mcp-search>Alchemize Technologies' AI agents can access data from connected business systems.</li>
                <li data-mcp-search>Sales teams can analyze customer conversations without leaving Alchemize Technologies.</li>
                <li data-mcp-search>Account summaries, competitor insights, and follow-up actions are automatically generated.</li>
                <li data-mcp-search>Teams spend less time gathering information and more time taking action.</li>
              </ul>
            </section>

            <section className="mcp-kb-feedback">
              <h3>Was this article helpful?</h3>
              <div>{["Yes", "No"].map(value => <button type="button" key={value} aria-pressed={feedback === value} onClick={() => setFeedback(value)}>{value}</button>)}</div>
              <p aria-live="polite">{feedback ? `You selected ${feedback}. Feedback is local to this page.` : "This form is used for documentation feedback only."} <Link to="/service">Learn how to get help with Alchemize Technologies.</Link></p>
            </section>
          </article>
          <aside className="mcp-kb-sidebar">
            <div className="mcp-kb-sidebar-inner">
              <label htmlFor="mcp-kb-search"><strong>Search this article</strong></label>
              <form onSubmit={showMatch}><input id="mcp-kb-search" type="search" placeholder="Search this article" value={query} onChange={e => setQuery(e.target.value)} /></form>
              <div className="mcp-kb-search-controls">
                <span aria-live="polite" title="Matching text blocks">{matches.length ? current + 1 : 0} / {matches.length}</span>
                <button type="button" disabled={!matches.length} aria-label="Previous match" onClick={() => navigateMatch(-1)}>↑</button>
                <button type="button" disabled={!matches.length} aria-label="Next match" onClick={() => navigateMatch(1)}>↓</button>
              </div>
              <h3>Table of contents</h3>
              <nav aria-label="Table of contents">{toc.map(([id, label], i) => <a className={i > 1 ? "mcp-kb-toc-sub" : ""} href={`#${id}`} key={id}>{label}</a>)}</nav>
            </div>
          </aside>
        </div>
        <section className="mcp-kb-related">
          <h2>Related content</h2>
          <p>New to Alchemize Technologies? Use these guides to get started.</p>
          <div>{[["/agent", "Agent Hub"], ["/externalrevenue", "External revenue integrations"], ["/breezeassistant", "Alchemize Assistant"], ["/revenuereporting", "Revenue reporting"]].map(([to, label]) => <Link to={to} key={to}>{label} →</Link>)}</div>
        </section>
      </main>
      <footer className="mcp-kb-footer">
        <div className="mcp-kb-container">
          <Link className="mcp-kb-brand" to="/">Alchemize Technologies</Link>
          <p>Copyright © 2026 Alchemize Technologies.</p>
          <div><span>Legal Stuff</span><span>Privacy Policy</span><span>Manage Cookies</span></div>
        </div>
      </footer>
    </div>
  );
}
