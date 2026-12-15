import { useState } from "react";
import { Link } from "react-router-dom";
import MarketingFooter from "../shared/MarketingFooter";

const contents = [
  ["How deal scores work", "score-calculation"],
  ["Signals used in scoring", "buying-signals"],
  ["When scores refresh", "score-refresh"],
  ["Find a deal score", "view-deal-scores"],
  ["Review factors and history", "score-history"],
  ["Common questions", "deal-score-questions"]
];

const scoreGroups = [
  {
    title: "Deal details",
    points: [
      "Deal amount and changes to its value",
      "Creation date, expected close date, and movement of that date",
      "Current stage and how long the deal has stayed there",
      "Current probability and any changes to it"
    ]
  },
  {
    title: "Activity and engagement",
    points: [
      "Calls, emails, and meetings logged or associated with contacts",
      "Recent buyer email engagement and inbound calls",
      "Upcoming meetings, overdue tasks, and recent rep activity",
      "Time since the next step was updated"
    ]
  },
  {
    title: "Ownership and momentum",
    points: [
      "How long the deal has been without an owner",
      "Changes to the assigned owner",
      "Time since meaningful engagement or deal progress"
    ]
  }
];

const refreshExamples = [
  {
    trigger: "A new deal is created",
    timing: "The first score appears after relevant data is processed; this may take around 36 hours and can take longer during busy periods."
  },
  {
    trigger: "A key property changes",
    timing: "Fast signals can trigger a recalculation. A meaningful change may take several hours to show."
  },
  {
    trigger: "Engagement history changes",
    timing: "Some activity signals are processed in batches and may take up to 48 hours."
  },
  {
    trigger: "Deal data stays unchanged",
    timing: "Scores may be refreshed periodically even when relevant properties have not recently changed."
  }
];

const questions = [
  [
    "What does a deal score represent?",
    "It is a model-generated estimate, expressed as a percentage, of the likelihood that an open deal will be won. It is a guide, not a guarantee."
  ],
  [
    "Why has a deal score not changed?",
    "A score may remain the same if the recalculated value is close to the prior one, if signals are still processing, or if the deal is closed."
  ],
  [
    "Do closed deals continue to get scores?",
    "Scoring stops once the deal stage is set to a closed-won or closed-lost stage. Changing only the probability field does not mark a deal as closed."
  ],
  [
    "Can a reopened deal receive a new score?",
    "Reopened deals may not receive another score. When a new sales opportunity exists, a separate deal record may provide a cleaner history."
  ],
  [
    "Why can't I see score factors or history?",
    "Factor and history details may require an assigned sales seat and are available only for scores generated after the relevant feature became available."
  ]
];

function DealScoring() {
  const [feedback, setFeedback] = useState("");

  return (
    <>
      <main className="deal-scoring-page">
        <div className="pa-breadcrumb">
          <div className="pa-container">
            <Link to="/">Home</Link>
            <span aria-hidden="true">›</span>
            <Link to="/sales">Sales</Link>
            <span aria-hidden="true">›</span>
            <span>Deal Scoring</span>
          </div>
        </div>

        <section className="ds-article-hero">
          <div className="pa-container">
            <p className="pa-eyebrow">KNOWLEDGE BASE · CRM RECORDS</p>
            <span className="ds-category-label">DEAL MANAGEMENT</span>
            <h1>Use deal scores to understand pipeline likelihood.</h1>
            <div className="ds-meta">
              <span>Updated November 2026</span>
              <span aria-hidden="true">·</span>
              <span>Deal scoring guide</span>
            </div>
            <p>
              Learn what can influence a deal score, when it may refresh,
              and where to review its supporting factors and history.
            </p>
            <div className="ds-access-note">
              <strong>Availability</strong>
              <span>
                Deal score features may require an eligible sales or CRM
                subscription. Factor details and score history can have
                additional seat requirements.
              </span>
            </div>
          </div>
        </section>

        <section className="ds-overview-band">
          <div className="pa-container ds-overview-grid">
            <div>
              <p className="pa-eyebrow">A PRIORITIZATION SIGNAL</p>
              <h2>Use the score as context—not as the whole decision.</h2>
            </div>
            <p>
              Predictive scoring looks at deal properties and activity to
              estimate win likelihood. Pair the estimate with customer
              conversations, deal knowledge, and your team's judgment.
            </p>
          </div>
        </section>

        <section className="ds-article-section">
          <div className="pa-container ds-article-layout">
            <aside className="ds-toc" aria-label="Table of contents">
              <strong>On this page</strong>
              <nav>
                {contents.map(([label, id]) => (
                  <a key={id} href={`#${id}`}>{label}</a>
                ))}
              </nav>
            </aside>

            <article className="ds-article">
              <div className="ds-intro">
                <p>
                  A deal score summarizes signals that may be associated
                  with winning an open opportunity. It can help teams decide
                  where to focus, but it may not reflect every detail of a
                  buyer's situation.
                </p>
                <div className="ds-caution-callout">
                  <strong>Use scores thoughtfully.</strong>
                  <p>
                    A model estimate can be incomplete or incorrect. Do not
                    use it as the sole basis for forecasts, resource
                    allocation, or customer decisions.
                  </p>
                </div>
              </div>

              <section id="score-calculation">
                <p className="pa-eyebrow">WHAT INFLUENCES A SCORE</p>
                <h2>How deal scores are calculated</h2>
                <p>
                  The scoring model combines information from the deal record
                  with activity connected to the deal and its contacts. The
                  signals considered can include:
                </p>
                <div className="ds-factor-grid">
                  {scoreGroups.map((group) => (
                    <div className="ds-factor-card" key={group.title}>
                      <h3>{group.title}</h3>
                      <ul>{group.points.map((point) => <li key={point}>{point}</li>)}</ul>
                    </div>
                  ))}
                </div>
                <p>
                  Scores are shown on a percentage scale. A higher number
                  indicates a stronger model estimate, not a promise that
                  the deal will close.
                </p>
              </section>

              <section id="buying-signals">
                <p className="pa-eyebrow">BUYING SIGNALS</p>
                <h2>Activity adds context to deal properties</h2>
                <p>
                  When buying signals are enabled, activity helps describe
                  how a deal is progressing. Scoring can consider both seller
                  actions and buyer engagement alongside core deal details.
                </p>
                <div className="ds-signal-list">
                  <div><strong>Deal properties</strong><span>Amount, expected close, creation date, stage, and probability.</span></div>
                  <div><strong>Rep activity</strong><span>Open tasks, scheduled meetings, calls, and ownership changes.</span></div>
                  <div><strong>Buyer engagement</strong><span>Contact email interactions and incoming calls where available.</span></div>
                  <div><strong>Deal momentum</strong><span>Next-step updates and signs that an opportunity may be stalled.</span></div>
                </div>
              </section>

              <section id="score-refresh">
                <p className="pa-eyebrow">REFRESH TIMING</p>
                <h2>When scores update</h2>
                <p>
                  Score refreshes depend on the kind of signal and whether
                  the new estimate differs enough from the previous score.
                  Processing is not always immediate.
                </p>
                <div className="ds-refresh-table">
                  {refreshExamples.map((item) => (
                    <div key={item.trigger}>
                      <strong>{item.trigger}</strong>
                      <p>{item.timing}</p>
                    </div>
                  ))}
                </div>
                <div className="ds-caution-callout">
                  <strong>Closed deals and reopened records</strong>
                  <p>
                    A deal is treated as closed based on its stage. Closed
                    deals stop receiving score updates; changing only the
                    probability value does not close the record. Reopened
                    deals may not be scored again.
                  </p>
                </div>
              </section>

              <section id="view-deal-scores">
                <p className="pa-eyebrow">FIND THE SCORE</p>
                <h2>View deal scores in your CRM</h2>
                <ol className="ds-step-list">
                  <li><span>1</span><p>Open the Deals workspace and switch to the table view.</p></li>
                  <li><span>2</span><p>Use view settings to add the Deal Score column, then apply the change.</p></li>
                  <li><span>3</span><p>Sort the table by score or open a deal record for more detail.</p></li>
                  <li><span>4</span><p>Use the score field in supported views or deal-based segments to organize records.</p></li>
                </ol>
                <p>
                  Some score details may require a qualifying subscription
                  and an assigned sales seat.
                </p>
              </section>

              <section id="score-history">
                <p className="pa-eyebrow">UNDERSTAND THE BREAKDOWN</p>
                <h2>Review score factors and history</h2>
                <p>
                  Open the score card on a deal record to review the current
                  value, key positive or negative signals, and how the
                  estimate has changed over time. The history view can help
                  explain what changed between updates.
                </p>
                <div className="ds-history-grid">
                  <div><strong>Current estimate</strong><span>See the latest score and when it was refreshed.</span></div>
                  <div><strong>Key factors</strong><span>Review signals that most affected the current estimate.</span></div>
                  <div><strong>Score trend</strong><span>Track recorded score changes over time.</span></div>
                </div>
                <p>
                  Factor and history details may not be available for older
                  scores or for users without the required seat access.
                </p>
              </section>

              <section id="deal-score-questions">
                <p className="pa-eyebrow">HELP AND TROUBLESHOOTING</p>
                <h2>Common questions</h2>
                <div className="ds-faq-list">
                  {questions.map(([question, answer]) => (
                    <details key={question}>
                      <summary>{question}</summary>
                      <p>{answer}</p>
                    </details>
                  ))}
                </div>
              </section>

              <section className="ds-feedback" aria-label="Article feedback">
                <h2>Was this guide helpful?</h2>
                {feedback ? (
                  <p role="status">Thanks for your feedback.</p>
                ) : (
                  <div>
                    <button type="button" onClick={() => setFeedback("yes")}>Yes</button>
                    <button type="button" onClick={() => setFeedback("no")}>No</button>
                  </div>
                )}
                <small>Feedback is for this guide only.</small>
              </section>
            </article>
          </div>
        </section>

        <section className="ds-related-section">
          <div className="pa-container">
            <p className="pa-eyebrow">RELATED SALES TOOLS</p>
            <h2>Explore more ways to manage deals</h2>
            <div className="ds-related-grid">
              <Link to="/sales">
                <span>DEAL PIPELINES</span>
                <strong>Organize and monitor deal progress</strong>
                <small>Explore Sales Hub pipeline tools →</small>
              </Link>
              <Link to="/buying-groups">
                <span>BUYING GROUPS</span>
                <strong>Understand the people in a deal</strong>
                <small>Explore stakeholder context →</small>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <MarketingFooter />
    </>
  );
}

export default DealScoring;