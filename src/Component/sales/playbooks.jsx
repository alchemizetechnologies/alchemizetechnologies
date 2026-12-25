import { Link } from "react-router-dom";
import MarketingFooter from "../shared/MarketingFooter";

const outcomes = [
  {
    title: "Know when content gets attention",
    description: "See document engagement signals and follow up with better timing."
  },
  {
    title: "Share approved materials",
    description: "Give reps a central place to find current sales documents."
  },
  {
    title: "Learn what resonates",
    description: "Use content performance patterns to improve your sales library."
  }
];

const questions = [
  [
    "What is document tracking?",
    "Document tracking helps teams see when a shared sales document is opened or forwarded, providing context for a relevant follow-up."
  ],
  [
    "How can a shared document library help a sales team?",
    "A central library makes approved materials easier to find and helps teams share the latest version with prospects."
  ],
  [
    "Can documents be shared from an email inbox?",
    "Available sharing options depend on the connected email tools and account setup. Supported integrations can make approved content accessible while composing a message."
  ],
  [
    "How can document reporting help?",
    "Engagement and usage patterns can help teams understand which materials are being shared and which content may support deal conversations."
  ],
  [
    "How much does document tracking cost?",
    "Availability and pricing depend on the selected Sales Hub plan and account configuration. Check your plan details for current information."
  ]
];

const resources = [
  {
    label: "DOCUMENT LIBRARY",
    title: "Make sales content easier to find and share.",
    description:
      "Learn how a curated library can help teams share consistent, up-to-date materials.",
    href: "/document-library",
    action: "Read the article"
  },
  {
    label: "SALES DOCUMENT ARTICLE",
    title: "Upload and share document",
    description:
      "Learn how to upload, manage, and share documents with contacts from your sales workspace.",
    href: "/sales-document-article",
    action: "Explore sales document article"
  },
  {
    label: "SALES CONTENT TOOLS",
    title: "Saleshub content tool",
    description:
      "Learn how to configure Sales Hub outreach and content tools around your team's sales process.",
    href: "/sales-content-tools",
    action: "Explore sales content tool"
  }
];

function Playbooks() {
  return (
    <>
      <main className="playbooks-page">
        <div className="pa-breadcrumb">
          <div className="pa-container">
            <Link to="/">Home</Link>
            <span aria-hidden="true">›</span>
            <Link to="/sales">Sales Hub</Link>
            <span aria-hidden="true">›</span>
            <span>Playbooks &amp; Document Tracking</span>
          </div>
        </div>

        <section className="pb-hero">
          <div className="pa-container pb-hero-layout">
            <div className="pb-hero-copy">
              <p className="pa-eyebrow">SALES HUB · PLAYBOOKS &amp; DOCUMENTS</p>
              <h1>Share the right sales content—and know when buyers engage.</h1>
              <p>
                Keep approved documents easy to find, share sales materials
                from connected inboxes, and use engagement signals to guide
                thoughtful follow-up.
              </p>
              <div className="pa-actions">
                <Link className="pa-button pa-button-primary" to="/signup">Get started free</Link>
                <Link className="pa-button pa-button-secondary" to="/demo">Get a demo</Link>
              </div>
            </div>
            <div className="pb-hero-visual" role="img" aria-label="Sales document library and buyer engagement activity">
              <div className="pb-library-window">
                <div className="pb-library-header">
                  <div><span className="pa-status-dot" />Sales content library</div>
                  <span>Shared with team</span>
                </div>
                <div className="pb-library-search">⌕ <span>Search approved content</span></div>
                <div className="pb-document-row">
                  <span className="pb-file-icon">PDF</span>
                  <div><strong>Customer overview</strong><small>Product guide · Updated recently</small></div>
                  <b>Share</b>
                </div>
                <div className="pb-document-row">
                  <span className="pb-file-icon pb-file-ppt">PPT</span>
                  <div><strong>Implementation roadmap</strong><small>Presentation · Team approved</small></div>
                  <b>Share</b>
                </div>
                <div className="pb-engagement-card">
                  <span>RECENT DOCUMENT ACTIVITY</span>
                  <strong>Implementation roadmap</strong>
                  <div><i /> Opened by a contact <small>Today · 10:42 AM</small></div>
                  <div><i /> Shared with a colleague <small>Today · 10:49 AM</small></div>
                </div>
                <div className="pb-library-footer"><span>Content library</span><span>Engagement insights</span><span>Team sharing</span></div>
              </div>
              <div className="pb-hero-chip">Share → understand engagement → follow up</div>
            </div>
          </div>
        </section>

        <section className="pb-proof-band" aria-label="Document tracking benefits">
          <div className="pa-container pb-proof-grid">
            {outcomes.map((item) => (
              <div key={item.title}>
                <strong>{item.title}</strong>
                <span>{item.description}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="pb-intro-section">
          <div className="pa-container pb-intro-layout">
            <p className="pa-eyebrow">CONTENT THAT SUPPORTS CONVERSATIONS</p>
            <div>
              <h2>Make every document you share part of a more useful sales process.</h2>
              <p>
                Sales content can answer questions, explain a solution, and
                help buyers compare options. A shared library helps reps find
                current materials, while document engagement can provide
                helpful context for the next conversation.
              </p>
              <p>
                Keep the workflow simple: choose approved content, share it
                through supported tools, and use available activity insights
                to decide when a personal follow-up makes sense.
              </p>
            </div>
          </div>
        </section>

        <section className="pb-feature-section" id="tracking">
          <div className="pa-container pb-feature-layout">
            <div className="pb-feature-visual pb-activity-visual">
              <div className="pb-activity-card">
                <span className="pb-small-label">DOCUMENT ENGAGEMENT</span>
                <h3>Customer overview.pdf</h3>
                <div className="pb-activity-stat"><strong>Opened</strong><span>Today · 10:42 AM</span><i /></div>
                <div className="pb-activity-stat"><strong>Viewed</strong><span>4 pages · 2 min</span><i /></div>
                <div className="pb-activity-stat"><strong>Forwarded</strong><span>Shared with a colleague</span><i /></div>
                <div className="pb-follow-up-tip">Consider a relevant follow-up</div>
              </div>
            </div>
            <div className="pb-feature-copy">
              <p className="pa-eyebrow">DOCUMENT ENGAGEMENT</p>
              <h2>Follow up when a buyer is actively exploring your content.</h2>
              <p>
                Learn when a prospect opens or shares a tracked document. Use
                those signals alongside the wider relationship to choose a
                useful next step, prioritize follow-up, or decide which
                material to share next.
              </p>
              <ul>
                <li>Get visibility into document opens and sharing activity.</li>
                <li>Use engagement as context—not as a substitute for buyer conversation.</li>
                <li>Connect relevant content activity with timely follow-up.</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="pb-feature-section pb-feature-alt" id="library">
          <div className="pa-container pb-feature-layout pb-feature-reverse">
            <div className="pb-feature-visual pb-library-visual">
              <div className="pb-folder-card">
                <div className="pb-folder-heading"><span>TEAM CONTENT LIBRARY</span><b>12 documents</b></div>
                <div><i className="pb-folder-icon" /><span><strong>Product guides</strong><small>4 approved files</small></span><b>›</b></div>
                <div><i className="pb-folder-icon" /><span><strong>Customer stories</strong><small>3 approved files</small></span><b>›</b></div>
                <div><i className="pb-folder-icon" /><span><strong>Implementation</strong><small>5 approved files</small></span><b>›</b></div>
                <small className="pb-library-note">Shared resources for the sales team</small>
              </div>
            </div>
            <div className="pb-feature-copy">
              <p className="pa-eyebrow">SHARED CONTENT LIBRARY</p>
              <h2>Help every rep find the latest approved material.</h2>
              <p>
                Bring useful sales documents into a central team library.
                Organized materials are easier to locate and share, helping
                reps use consistent content in customer conversations.
              </p>
              <ul>
                <li>Organize sales content for team-wide access.</li>
                <li>Make current resources easier to choose while composing an email.</li>
                <li>Reduce the risk of sharing outdated or duplicate files.</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="pb-feature-section">
          <div className="pa-container pb-feature-layout">
            <div className="pb-feature-visual pb-report-visual">
              <div className="pb-report-card">
                <span className="pb-small-label">CONTENT PERFORMANCE</span>
                <h3>Shared content this month</h3>
                <div className="pb-bar-row"><span>Product guide</span><i><b style={{ width: "82%" }} /></i><strong>82</strong></div>
                <div className="pb-bar-row"><span>Customer story</span><i><b style={{ width: "64%" }} /></i><strong>64</strong></div>
                <div className="pb-bar-row"><span>Implementation plan</span><i><b style={{ width: "46%" }} /></i><strong>46</strong></div>
                <div className="pb-report-footer">Use engagement patterns to improve your content mix.</div>
              </div>
            </div>
            <div className="pb-feature-copy">
              <p className="pa-eyebrow">CONTENT INSIGHTS</p>
              <h2>Learn which materials help move conversations forward.</h2>
              <p>
                Review how your team uses sales documents and how prospects
                engage with them. Use patterns to identify useful resources,
                spot gaps in the library, and refine content for future deals.
              </p>
              <ul>
                <li>Understand what content reps share most often.</li>
                <li>Compare engagement across available documents.</li>
                <li>Use findings to improve sales materials and enablement.</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="pb-resources-section">
          <div className="pa-container">
            <div className="pa-section-heading">
              <p className="pa-eyebrow">RELATED RESOURCES</p>
              <h2>Give your team more ways to work with sales content.</h2>
            </div>
            <div className="pa-resource-grid">
              {resources.map((resource) => (
                <article className="pa-resource-card" key={resource.label}>
                  <span>{resource.label}</span>
                  <h3>{resource.title}</h3>
                  <p>{resource.description}</p>
                  {resource.href.startsWith("#") ? (
                    <a href={resource.href}>{resource.action} <span aria-hidden="true">→</span></a>
                  ) : (
                    <Link to={resource.href}>{resource.action} <span aria-hidden="true">→</span></Link>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="pa-section pa-faq-section">
          <div className="pa-container pa-faq-layout">
            <div>
              <p className="pa-eyebrow">FREQUENTLY ASKED QUESTIONS</p>
              <h2>Questions about document tracking?</h2>
              <p>Learn how a shared content library and engagement signals can support your sales team.</p>
            </div>
            <div className="pa-faq-list">
              {questions.map(([question, answer]) => (
                <details key={question}>
                  <summary>{question}</summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="pb-cta-section">
          <div className="pa-container">
            <p className="pa-eyebrow">SALES HUB · PLAYBOOKS &amp; DOCUMENT TRACKING</p>
            <h2>Make your best sales content easier to use.</h2>
            <p>
              Keep trusted materials close to your team's workflow and use
              document engagement to guide relevant follow-up.
            </p>
            <Link className="pa-button pa-button-primary" to="/signup">Get started free</Link>
          </div>
        </section>
      </main>
      <MarketingFooter />
    </>
  );
}

export default Playbooks;