import { Link } from "react-router-dom";
import MarketingFooter from "../shared/MarketingFooter";

const outcomes = [
  {
    title: "Start from a template",
    description: "Give reps an admin-prepared foundation they can adapt to each deal."
  },
  {
    title: "Agree on the close path",
    description: "Make milestones, owners, and target dates clear to all participants."
  },
  {
    title: "Keep buyers in the loop",
    description: "Share plan progress with customers through supported portal tools."
  }
];

const questions = [
  [
    "What are deal plans?",
    "Deal plans outline the key milestones, responsibilities, and target dates involved in moving a deal toward close."
  ],
  [
    "How do deal plans work?",
    "Teams can start from an administrator-created template, customize the plan for an opportunity, and manage it alongside deal information."
  ],
  [
    "Can buyers see a deal plan?",
    "Depending on account setup and available portal features, a plan can be shared with customers so both sides can follow progress."
  ],
  [
    "How do deal plans work with deal progression?",
    "Deal progression can surface suggested changes after customer interactions. Reps should review recommendations and update milestones or owners as appropriate."
  ],
  [
    "Does a deal plan stay current automatically?",
    "Some connected workflows can suggest updates based on deal activity. Review and confirm changes so the plan reflects what both sides agreed."
  ],
  [
    "Which plans include deal plans?",
    "Availability depends on your Sales or Service Hub subscription and account configuration. Check your plan details for current eligibility."
  ]
];

const resources = [
  {
    label: "DEAL PROGRESSION",
    title: "Keep next steps connected to buyer activity.",
    description:
      "Review how meeting, call, and email context can inform suggested tasks and deal updates.",
    href: "/deal-progression",
    action: "Learn about deal progression"
  },
  {
    label: "CLOSE PLAN WORKFLOW",
    title: "Build a collaborative close plan.",
    description:
      "Learn how to align buyer and seller around priorities, decision steps, owners, and target dates.",
    href: "/close-plan-workflow",
    action: "Explore close plan workflow"
  },
  {
    label: "MEETING NOTETAKER",
    title: "Bring meeting context into deal planning.",
    description:
      "Capture conversations and review suggested follow-up to help maintain an accurate plan.",
    href: "/notetaker",
    action: "Explore Notetaker"
  }
];

function DealPlans() {
  return (
    <>
      <main className="deal-plans-page">
        <div className="pa-breadcrumb">
          <div className="pa-container">
            <Link to="/">Home</Link>
            <span aria-hidden="true">›</span>
            <Link to="/sales">Sales Hub</Link>
            <span aria-hidden="true">›</span>
            <span>Deal Plans</span>
          </div>
        </div>

        <section className="dpl-hero">
          <div className="pa-container dpl-hero-layout">
            <div className="dpl-hero-copy">
              <p className="pa-eyebrow">SALES HUB · DEAL PLANS</p>
              <h1>Give every deal a clear path to close.</h1>
              <p>
                Align your team and your buyer around shared milestones,
                owners, and target dates—all in the context of the deal.
              </p>
              <div className="pa-actions">
                <Link className="pa-button pa-button-primary" to="/sales">Get a demo</Link>
                <a className="pa-button pa-button-secondary" href="#plan-features">Explore deal plans</a>
              </div>
            </div>
            <div className="dpl-hero-visual" role="img" aria-label="Shared deal plan with milestones, owners, and due dates">
              <div className="dpl-plan-window">
                <div className="dpl-plan-header">
                  <div><span className="pa-status-dot" />Enterprise rollout plan</div>
                  <span>Northstar Analytics</span>
                </div>
                <div className="dpl-plan-summary">
                  <strong>Path to decision</strong>
                  <small>Shared milestones · Updated this week</small>
                </div>
                <div className="dpl-milestone dpl-milestone-done">
                  <span>✓</span><div><b>Confirm requirements</b><small>Owner: Morgan Lee · Complete</small></div><i>Done</i>
                </div>
                <div className="dpl-milestone">
                  <span>02</span><div><b>Review implementation outline</b><small>Owner: Alex Rivera · Dec 04</small></div><i>In progress</i>
                </div>
                <div className="dpl-milestone">
                  <span>03</span><div><b>Align on final approval</b><small>Owner: Both teams · Dec 11</small></div><i>Upcoming</i>
                </div>
                <div className="dpl-plan-footer"><span>Milestones</span><span>Owners</span><span>Buyer-visible plan</span></div>
              </div>
              <div className="dpl-hero-chip">Shared milestones → clear ownership → aligned close</div>
            </div>
          </div>
        </section>

        <section className="dpl-proof-band" aria-label="Deal plan benefits">
          <div className="pa-container dpl-proof-grid">
            {outcomes.map((item) => (
              <div key={item.title}>
                <strong>{item.title}</strong>
                <span>{item.description}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="dpl-intro-section">
          <div className="pa-container dpl-intro-layout">
            <p className="pa-eyebrow">A SHARED CLOSE PATH</p>
            <div>
              <h2>Keep the close plan where your team manages the deal.</h2>
              <p>
                When a deal has no agreed path forward, sellers may rely on
                memory and managers have limited visibility into what is
                actually happening. A deal plan brings actions, owners, and
                timing into the opportunity workflow.
              </p>
              <p>
                Admin-built templates give reps a repeatable starting point.
                Teams can then tailor the milestones to the buyer and keep the
                plan connected to the deal record.
              </p>
            </div>
          </div>
        </section>

        <section className="dpl-feature-section" id="plan-features">
          <div className="pa-container dpl-feature-layout">
            <div className="dpl-feature-visual">
              <div className="dpl-template-card">
                <span className="dpl-small-label">ADMIN-BUILT TEMPLATE</span>
                <h3>New business close plan</h3>
                <div><b>01</b><span>Confirm goals and success measures</span><i>Buyer + rep</i></div>
                <div><b>02</b><span>Review solution and requirements</span><i>Rep owner</i></div>
                <div><b>03</b><span>Complete stakeholder approval</span><i>Buyer owner</i></div>
                <div><b>04</b><span>Agree on launch timing</span><i>Both teams</i></div>
              </div>
            </div>
            <div className="dpl-feature-copy">
              <p className="pa-eyebrow">REPEATABLE STARTING POINTS</p>
              <h2>Let each rep begin with a proven framework.</h2>
              <p>
                Administrators can prepare templates with common stages and
                expected actions. Reps use the framework as a starting point,
                then adapt it to the goals and timing of a specific buyer.
              </p>
              <ul>
                <li>Give teams a consistent foundation for planning.</li>
                <li>Include milestones, accountable owners, and target dates.</li>
                <li>Adapt the plan as the customer's needs become clearer.</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="dpl-feature-section dpl-feature-alt" id="create-shared-plan">
          <div className="pa-container dpl-feature-layout dpl-feature-reverse">
            <div className="dpl-feature-visual">
              <div className="dpl-progress-card">
                <div className="dpl-progress-head"><span>PLAN PROGRESS</span><b>2 of 4 complete</b></div>
                <div className="dpl-progress-bar"><span /></div>
                <div className="dpl-progress-item dpl-progress-complete"><i>✓</i><span>Confirm requirements</span><small>Complete</small></div>
                <div className="dpl-progress-item"><i>2</i><span>Review proposed approach</span><small>This week</small></div>
                <div className="dpl-progress-item"><i>3</i><span>Validate decision process</span><small>Next step</small></div>
              </div>
            </div>
            <div className="dpl-feature-copy">
              <p className="pa-eyebrow">A PLAN THAT CAN EVOLVE</p>
              <h2>Keep milestones aligned as the deal changes.</h2>
              <p>
                Plans need attention as conversations happen and priorities
                shift. Connected deal activity can help surface possible
                milestone or ownership changes. Reps review suggestions and
                confirm updates so the plan reflects current agreements.
              </p>
              <ul>
                <li>Review progress and ownership in the deal context.</li>
                <li>Use conversation details to consider changes to the plan.</li>
                <li>Confirm updates instead of relying on stale assumptions.</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="dpl-feature-section">
          <div className="pa-container dpl-feature-layout">
            <div className="dpl-feature-visual dpl-portal-visual">
              <div className="dpl-portal-card">
                <div className="dpl-portal-header"><span>SHARED CUSTOMER PLAN</span><b>Northstar Analytics</b></div>
                <h3>What happens next</h3>
                <div><span className="dpl-check">✓</span><p><strong>Confirm goals</strong><small>Completed together</small></p></div>
                <div><span>02</span><p><strong>Review rollout outline</strong><small>Due this week · Alex Rivera</small></p></div>
                <div><span>03</span><p><strong>Approve launch timeline</strong><small>Target: Dec 11 · Both teams</small></p></div>
                <small className="dpl-portal-note">A shared view for buyer and seller</small>
              </div>
            </div>
            <div className="dpl-feature-copy">
              <p className="pa-eyebrow">BUYER COLLABORATION</p>
              <h2>Make expectations visible on both sides.</h2>
              <p>
                When portal sharing is available in your account, customers
                can view plan milestones and progress. A shared roadmap helps
                both teams understand responsibilities and upcoming decisions.
              </p>
              <ul>
                <li>Share relevant milestones and target dates with buyers.</li>
                <li>Clarify who owns each action and what happens next.</li>
                <li>Keep the customer-facing plan aligned with deal progress.</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="dpl-resources-section">
          <div className="pa-container">
            <div className="pa-section-heading">
              <p className="pa-eyebrow">RELATED RESOURCES</p>
              <h2>Connect your plan to the wider sales workflow.</h2>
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
              <h2>Questions about deal plans?</h2>
              <p>Learn how shared milestones can help teams and buyers stay aligned.</p>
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

        <section className="dpl-cta-section">
          <div className="pa-container">
            <p className="pa-eyebrow">SALES HUB · DEAL PLANS</p>
            <h2>Give your next opportunity a shared roadmap.</h2>
            <p>
              Explore how templates, clear ownership, and buyer visibility can
              support a more coordinated path to close.
            </p>
            <Link className="pa-button pa-button-primary" to="/sales">Get a demo</Link>
          </div>
        </section>
      </main>
      <MarketingFooter />
    </>
  );
}

export default DealPlans;