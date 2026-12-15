import { Link } from "react-router-dom";
import MarketingFooter from "../shared/MarketingFooter";

const contents = [
  ["What is a close plan?", "close-plan-basics"],
  ["Why use a shared plan?", "close-plan-benefits"],
  ["Steps to create your plan", "close-plan-steps"],
  ["A practical plan outline", "close-plan-template"],
  ["When to introduce the plan", "close-plan-timing"],
  ["Frequently asked questions", "close-plan-faqs"]
];

const planSteps = [
  {
    title: "Learn what the buyer needs to accomplish.",
    description:
      "Clarify the most important outcome and why it matters to the customer. Use that goal to decide which activities belong in the plan."
  },
  {
    title: "Map the customer's decision process.",
    description:
      "Ask about evaluation steps, procurement, security, legal review, and internal approvals. Confirm realistic timing with the people who own each step."
  },
  {
    title: "Identify the people involved.",
    description:
      "Document decision makers, subject matter experts, approvers, and the contacts responsible for moving tasks forward."
  },
  {
    title: "Agree on milestones, owners, and dates.",
    description:
      "Turn important actions into specific milestones. Assign an owner on the buyer or seller side and agree on a target date."
  },
  {
    title: "Address open questions and risks.",
    description:
      "Capture outstanding requirements, concerns, and potential blockers. Add follow-up actions so both parties know how they will be resolved."
  },
  {
    title: "Review and adjust together.",
    description:
      "Revisit the plan after key conversations. Update dates and responsibilities when the customer's process changes."
  }
];

const checklist = [
  "Buyer goals and success criteria",
  "Evaluation and approval stages",
  "Key stakeholders and responsibilities",
  "Requirements, risks, and open questions",
  "Milestones with owners and target dates",
  "Agreed next meeting or review point"
];

function ClosePlanWorkflow() {
  return (
    <>
      <main className="close-plan-workflow-page">
        <div className="pa-breadcrumb">
          <div className="pa-container">
            <Link to="/">Home</Link>
            <span aria-hidden="true">›</span>
            <Link to="/sales">Sales Hub</Link>
            <span aria-hidden="true">›</span>
            <Link to="/deal-plans">Deal Plans</Link>
            <span aria-hidden="true">›</span>
            <span>Close Plan Workflow</span>
          </div>
        </div>

        <header className="dl-article-header">
          <div className="pa-container">
            <p className="pa-eyebrow">SALES PROCESS · CLOSE PLANNING</p>
            <h1>Build a collaborative close plan for your next deal</h1>
            <p className="dl-article-deck">
              A practical framework for aligning buyer and seller around
              priorities, decision steps, owners, and target dates.
            </p>
            <div className="dl-article-meta">
              <span>Sales enablement guide</span>
              <span>For complex and high-value opportunities</span>
            </div>
          </div>
        </header>

        <div className="pa-container dl-article-layout">
          <aside className="dl-toc">
            <strong>In this guide</strong>
            <nav aria-label="Guide contents">
              {contents.map(([label, id]) => (
                <a href={`#${id}`} key={id}>{label}</a>
              ))}
            </nav>
          </aside>

          <article className="dl-article">
            <p className="dl-article-lead">
              A close plan is a shared outline of the work required to move a
              buying decision forward. It captures actions, questions, owners,
              and timing so both sides have a clearer view of what comes next.
            </p>
            <div className="dl-callout">
              <strong>Make it a mutual plan.</strong>
              <p>
                The most useful close plans reflect the buyer's actual
                decision process. Build the plan with your customer, not just
                for your internal forecast.
              </p>
            </div>

            <section id="close-plan-basics">
              <p className="pa-eyebrow">START WITH SHARED CLARITY</p>
              <h2>What is a sales close plan?</h2>
              <p>
                Also called a deal plan or mutual action plan, a close plan
                describes the steps a seller and prospective customer expect
                to complete before making a decision and beginning the
                relationship. It can cover buyer tasks, seller follow-up,
                unresolved questions, and agreed dates.
              </p>
              <p>
                Each opportunity is different, so treat a template as a
                starting point. The plan should match the customer's needs,
                stakeholders, and purchasing process.
              </p>
            </section>

            <section id="close-plan-benefits">
              <p className="pa-eyebrow">WHY PLANS HELP</p>
              <h2>Use a plan to keep both sides aligned.</h2>
              <p>
                A shared roadmap helps teams make complex decisions easier to
                navigate. It can clarify the work ahead, reduce last-minute
                surprises, and make progress easier to discuss.
              </p>
              <div className="dl-choice-grid">
                <article>
                  <span>ALIGNMENT</span>
                  <h3>One view of the process</h3>
                  <p>Buyers and sellers can see the same milestones and responsibilities.</p>
                </article>
                <article>
                  <span>ACCOUNTABILITY</span>
                  <h3>Clear ownership</h3>
                  <p>Each action has a person responsible and a timeframe to revisit.</p>
                </article>
                <article>
                  <span>MOMENTUM</span>
                  <h3>Fewer unknowns</h3>
                  <p>Open questions and potential blockers become visible earlier.</p>
                </article>
                <article>
                  <span>QUALIFICATION</span>
                  <h3>Mutual commitment</h3>
                  <p>Participation helps the team understand whether the buyer's process is progressing.</p>
                </article>
              </div>
            </section>

            <section id="close-plan-steps">
              <p className="pa-eyebrow">A REPEATABLE WORKFLOW</p>
              <h2>Steps to create a collaborative close plan.</h2>
              <p>
                Begin with discovery, then work with the buyer to turn their
                decision process into a realistic set of actions.
              </p>
              <ol className="dl-steps">
                {planSteps.map((step, index) => (
                  <li key={step.title}>
                    <span>{index + 1}</span>
                    <div><h3>{step.title}</h3><p>{step.description}</p></div>
                  </li>
                ))}
              </ol>
            </section>

            <section id="close-plan-template">
              <p className="pa-eyebrow">STARTING CHECKLIST</p>
              <h2>A practical outline for your plan.</h2>
              <p>
                Keep the document focused on details that help the buyer and
                seller make progress. Add or remove sections based on the
                opportunity.
              </p>
              <div className="dl-instruction-card">
                <strong>Close plan essentials</strong>
                {checklist.map((item, index) => (
                  <div key={item}><span>{index + 1}</span>{item}</div>
                ))}
              </div>
            </section>

            <section id="close-plan-timing">
              <p className="pa-eyebrow">WHEN TO INTRODUCE IT</p>
              <h2>Start early, and revisit when the deal changes.</h2>
              <p>
                Introduce close planning while learning how the customer will
                evaluate and approve a solution. Early discussion helps reveal
                who needs to be involved and what success looks like.
              </p>
              <p>
                A close plan can also help when an opportunity loses momentum.
                Reconfirm the buyer's priorities, ask what has changed, and
                agree on a realistic next action instead of relying on an old
                timeline.
              </p>
            </section>

            <section id="close-plan-faqs">
              <p className="pa-eyebrow">COMMON QUESTIONS</p>
              <h2>Frequently asked questions.</h2>
              <h3>Is a close plan the same as a sales plan?</h3>
              <p>
                A sales plan is often an internal view of how a rep intends to
                manage an opportunity. A close plan is shared with the buyer
                and focuses on the mutually agreed work needed to reach a
                decision.
              </p>
              <h3>Who should own the close plan?</h3>
              <p>
                Both parties contribute. The seller can organize and maintain
                the plan, while the buyer confirms decision steps,
                responsibilities, and timing.
              </p>
              <h3>What should I do if a milestone slips?</h3>
              <p>
                Revisit the plan with the buyer, understand what changed, and
                agree on a new owner or date. Keep the plan aligned with the
                current process rather than preserving an outdated forecast.
              </p>
            </section>

            <section className="dl-article-cta">
              <p className="pa-eyebrow">PUT THE PLAN INTO PRACTICE</p>
              <h2>Keep milestones and owners connected to the deal.</h2>
              <p>
                Explore how Deal Plans can give your team a consistent
                starting point and a shared view of the path to close.
              </p>
              <Link className="pa-button pa-button-primary" to="/deal-plans">Explore Deal Plans</Link>
            </section>
          </article>
        </div>
      </main>
      <MarketingFooter />
    </>
  );
}

export default ClosePlanWorkflow;