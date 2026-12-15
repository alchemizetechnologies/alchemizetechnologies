import { useEffect } from "react";
import { Link } from "react-router-dom";
import MarketingFooter from "../shared/MarketingFooter";

const outcomes = [
  {
    title: "Spot the next action",
    description: "Turn recent customer interactions into practical follow-up suggestions."
  },
  {
    title: "Keep records current",
    description: "Review proposed CRM updates based on deal conversations."
  },
  {
    title: "Protect deal momentum",
    description: "Coordinate next steps across reps, managers, and buyers."
  }
];

const questions = [
  [
    "What is deal progression?",
    "Deal progression uses sales conversations and CRM context to surface possible next actions and help teams keep deal information current."
  ],
  [
    "How does deal progression work?",
    "It can analyze supported email, call, and meeting information to suggest follow-ups, tasks, and record changes for a rep to review."
  ],
  [
    "Which plans include deal progression?",
    "Availability depends on your Sales or Service Hub subscription and account configuration. Check your plan details for current eligibility."
  ],
  [
    "Can I change AI-generated suggestions?",
    "Yes. Suggestions are intended for rep review. Edit or dismiss them when they do not reflect the customer conversation."
  ],
  [
    "Does deal progression work with other sales tools?",
    "It can work alongside compatible meeting capture, CRM, and deal planning features, depending on your setup."
  ],
  [
    "How can deal progression help productivity?",
    "By bringing summaries, possible CRM updates, and next-step suggestions together, it can reduce repetitive post-conversation admin."
  ]
];

const resources = [
  {
    label: "DEAL PLANS",
    title: "Create a shared path to close.",
    description:
      "Keep milestones, owners, and target dates visible to the people moving a deal forward.",
    href: "/deal-pipeline",
    action: "Explore deal pipelines"
  },
  {
    label: "NOTETAKER",
    title: "Capture customer conversations.",
    description:
      "Prepare for meetings, review conversation notes, and organize follow-up after the call.",
    href: "/notetaker",
    action: "Learn about Notetaker"
  },
  {
    label: "PROSPECTING AGENT",
    title: "Find and prepare for relevant prospects.",
    description:
      "Explore tools for researching potential customers and preparing outreach for review.",
    href: "/prospecting-agent",
    action: "Explore Prospecting Agent"
  }
];

function DealProgression() {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  return (
    <>
      <main className="deal-progression-page">
        <div className="pa-breadcrumb">
          <div className="pa-container">
            <Link to="/">Home</Link>
            <span aria-hidden="true">›</span>
            <Link to="/fullyintegratedsmartcrm">Fully Integrated Smart CRM</Link>
            <span aria-hidden="true">›</span>
            <span>Deal Progression (Beta)</span>
          </div>
        </div>

        <section className="dpr-hero">
          <div className="pa-container dpr-hero-layout">
            <div className="dpr-hero-copy">
              <p className="pa-eyebrow">SALES HUB · DEAL PROGRESSION</p>
              <h1>Keep deals moving between conversations.</h1>
              <p>
                Turn buyer interactions into reviewed next steps and clearer
                deal records, helping reps maintain momentum without adding
                another round of manual cleanup.
              </p>
              <div className="pa-actions">
                <Link className="pa-button pa-button-primary" to="/sales">Get a demo</Link>
                <a className="pa-button pa-button-secondary" href="#features">Explore deal progression</a>
              </div>
            </div>
            <div className="dpr-hero-visual" role="img" aria-label="Deal workspace with suggested next steps and CRM updates">
              <div className="dpr-workspace">
                <div className="dpr-workspace-head">
                  <div><span className="pa-status-dot" />Deal activity</div>
                  <span>Northstar Analytics</span>
                </div>
                <div className="dpr-deal-summary">
                  <strong>Enterprise rollout</strong>
                  <span>Evaluation · $48,000</span>
                </div>
                <div className="dpr-suggestion">
                  <span>RECOMMENDED NEXT STEP</span>
                  <strong>Share the phased rollout outline</strong>
                  <small>Based on the latest meeting discussion</small>
                  <b>Review suggestion</b>
                </div>
                <div className="dpr-update-list">
                  <div><i />Decision timeline <b>Review update</b></div>
                  <div><i />Follow-up task <b>Due Thursday</b></div>
                </div>
                <div className="dpr-workspace-footer">
                  <span>Conversation context</span><span>Seller approval</span>
                </div>
              </div>
              <div className="dpr-hero-chip">Buyer signals → suggested actions → deal momentum</div>
            </div>
          </div>
        </section>

        <section className="dpr-proof-band" aria-label="Deal progression outcomes">
          <div className="pa-container dpr-proof-grid">
            {outcomes.map((item) => (
              <div key={item.title}>
                <strong>{item.title}</strong>
                <span>{item.description}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="dpr-intro-section">
          <div className="pa-container dpr-intro-layout">
            <p className="pa-eyebrow">CLOSE THE GAP AFTER EVERY INTERACTION</p>
            <div>
              <h2>Make it easier to follow through while the details are fresh.</h2>
              <p>
                After a call or meeting, reps need to capture what happened,
                decide what comes next, and keep the CRM useful for everyone.
                When those steps get delayed, follow-ups can slip and deal
                records may no longer match the buyer's situation.
              </p>
              <p>
                Deal progression uses conversation context to help surface
                follow-up drafts, possible record updates, and next actions.
                Reps stay in control of what gets sent or saved.
              </p>
            </div>
          </div>
        </section>

        <section className="dpr-feature-section" id="features">
          <div className="pa-container dpr-feature-layout">
            <div className="dpr-feature-visual">
              <div className="dpr-next-steps-card">
                <span className="dpr-small-label">AFTER THE CONVERSATION</span>
                <h3>Suggested follow-up</h3>
                <div className="dpr-next-step"><b>01</b><span>Send a tailored recap</span><em>Draft ready</em></div>
                <div className="dpr-next-step"><b>02</b><span>Confirm evaluation timeline</span><em>Review</em></div>
                <div className="dpr-next-step"><b>03</b><span>Schedule stakeholder review</span><em>Add task</em></div>
              </div>
            </div>
            <div className="dpr-feature-copy">
              <p className="pa-eyebrow">REP-READY NEXT STEPS</p>
              <h2>Help reps know what to do next.</h2>
              <p>
                Review key points from emails, calls, and meetings alongside
                deal context. Use suggested actions to start a follow-up,
                create a task, or plan the next customer touchpoint.
              </p>
              <ul>
                <li>Surface possible next actions based on buyer interactions.</li>
                <li>Start contextual follow-up drafts for rep review.</li>
                <li>Keep the final send and task decisions with the seller.</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="dpr-feature-section dpr-feature-alt">
          <div className="pa-container dpr-feature-layout dpr-feature-reverse">
            <div className="dpr-feature-visual">
              <div className="dpr-record-card">
                <div className="dpr-record-head"><span>CRM UPDATE SUGGESTIONS</span><b>3 to review</b></div>
                <div><span>Budget range</span><strong>Discussed with buyer</strong><button type="button">Review</button></div>
                <div><span>Decision timeline</span><strong>Targeting this quarter</strong><button type="button">Review</button></div>
                <div><span>Key stakeholders</span><strong>Operations + Finance</strong><button type="button">Review</button></div>
                <small>Suggestions need seller approval before applying.</small>
              </div>
            </div>
            <div className="dpr-feature-copy">
              <p className="pa-eyebrow">ACCURATE DEAL RECORDS</p>
              <h2>Keep your pipeline closer to what buyers actually said.</h2>
              <p>
                Conversation details can clarify budget, timing, decision
                makers, and objections. Review suggested property changes and
                apply the ones that accurately reflect the discussion.
              </p>
              <ul>
                <li>Identify deal details mentioned in supported interactions.</li>
                <li>Review recommended property changes in context.</li>
                <li>Help managers and teammates work from fresher information.</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="dpr-feature-section">
          <div className="pa-container dpr-feature-layout">
            <div className="dpr-feature-visual dpr-ecosystem-visual">
              <div className="dpr-flow-card">
                <div><span>01</span><strong>Notetaker</strong><small>Prepare · capture · recap</small></div>
                <b aria-hidden="true">↓</b>
                <div><span>02</span><strong>Deal progression</strong><small>Suggest updates · tasks · follow-up</small></div>
                <b aria-hidden="true">↓</b>
                <div><span>03</span><strong>Deal plan</strong><small>Align owners · milestones · dates</small></div>
              </div>
            </div>
            <div className="dpr-feature-copy">
              <p className="pa-eyebrow">CONNECTED SALES WORKFLOWS</p>
              <h2>Bring conversations, deal updates, and plans together.</h2>
              <p>
                Meeting capture can provide the conversation recap. Deal
                progression can use that context to suggest next actions and
                CRM changes, while a shared deal plan helps the team and buyer
                stay aligned on milestones.
              </p>
              <ul>
                <li>Prepare for calls and capture discussions with Notetaker.</li>
                <li>Review suggested actions and deal changes after interactions.</li>
                <li>Keep shared milestones aligned with current deal context.</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="dpr-resources-section">
          <div className="pa-container">
            <div className="pa-section-heading">
              <p className="pa-eyebrow">RELATED RESOURCES</p>
              <h2>Connect every conversation to the way your team sells.</h2>
            </div>
            <div className="pa-resource-grid">
              {resources.map((resource) => (
                <article className="pa-resource-card" key={resource.label}>
                  <span>{resource.label}</span>
                  <h3>{resource.title}</h3>
                  <p>{resource.description}</p>
                  <Link to={resource.href}>{resource.action} <span aria-hidden="true">→</span></Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="pa-section pa-faq-section">
          <div className="pa-container pa-faq-layout">
            <div>
              <p className="pa-eyebrow">FREQUENTLY ASKED QUESTIONS</p>
              <h2>Questions about deal progression?</h2>
              <p>Learn how suggested actions can help teams keep deals moving.</p>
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

        <section className="dpr-cta-section">
          <div className="pa-container">
            <p className="pa-eyebrow">SALES HUB · DEAL PROGRESSION</p>
            <h2>Help every interaction create forward motion.</h2>
            <p>
              Explore how reviewed suggestions and connected deal context can
              reduce admin work and support better follow-through.
            </p>
            <Link className="pa-button pa-button-primary" to="/sales">Get a demo</Link>
          </div>
        </section>
      </main>
      <MarketingFooter />
    </>
  );
}

export default DealProgression;
