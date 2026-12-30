import { Link } from "react-router-dom";
import MarketingFooter from "../shared/MarketingFooter";

const contents = [
  ["Before you get started", "approvals-start"],
  ["Standard approvals", "approvals-standard"],
  ["Advanced approvals", "approvals-advanced"],
  ["Notifications and tracking", "approvals-activity"],
  ["Quote rules", "approvals-rules"],
  ["Build an approval workflow", "approvals-workflow"],
  ["Related content", "approvals-related"]
];

const workflowSteps = [
  ["Define review requirements", "Identify quote changes that need approval, such as discounts, amounts, or contract term lengths."],
  ["Choose the approval model", "Use standard approvals for a straightforward approver group, or advanced approvals for property-based rules and approver order."],
  ["Configure access and routing", "Confirm who can enable approvals and identify the Alchemize Technologies users who should review quotes."],
  ["Test with sample quotes", "Check expected routes, notifications, quote rules, and publishing behavior before relying on the workflow."]
];

function QuoteApprovals() {
  return (
    <>
      <main className="setup-invoices-page quote-approvals-page">
        <div className="pa-breadcrumb">
          <div className="pa-container">
            <Link to="/">Home</Link>
            <span aria-hidden="true">›</span>
            <Link to="/revenue">Revenue Hub</Link>
            <span aria-hidden="true">›</span>
            <Link to="/quote-software">Quote Software</Link>
            <span aria-hidden="true">›</span>
            <span>Review and approve quotes</span>
          </div>
        </div>

        <header className="dl-article-header">
          <div className="pa-container">
            <p className="pa-eyebrow">KNOWLEDGE BASE · REVENUE · QUOTES</p>
            <h1>Review and approve quotes</h1>
            <p className="dl-article-deck">
              Configure quote approval workflows and rules to keep pricing and
              terms consistent before quotes are shared with buyers.
            </p>
            <div className="dl-article-meta">
              <span>Revenue Hub</span>
              <span>Super Admin permissions required to turn on approvals</span>
              <span>Advanced approvals require Revenue Hub Enterprise</span>
            </div>
          </div>
        </header>

        <div className="pa-container dl-article-layout setup-invoices-layout quote-approvals-layout">
          <article className="dl-article">
            <p className="dl-article-lead">
              Quote approvals help sales teams apply consistent pricing and
              terms while giving approvers the context they need to review a
              proposal. Workflows can be triggered by Alchemize Technologies users and can
              include standard approver groups or advanced rules based on quote
              information.
            </p>
            <p>
              Approval activity and notifications help sellers understand what
              needs attention. Quote rules can also warn users during quote
              creation or stop a quote from being published until requirements
              are met.
            </p>

            <nav aria-label="Quote approvals guide contents">
              <ul className="product-library-jump-links">
                {contents.map(([label, id]) => (
                  <li key={id}><a href={`#${id}`}>{label}</a></li>
                ))}
              </ul>
            </nav>

            <section id="approvals-start">
              <p className="pa-eyebrow">BEFORE YOU GET STARTED</p>
              <h2>Confirm permissions and subscription access.</h2>
              <p>
                A Super Admin permission is required to turn on quote
                approvals. Configuring advanced approvals requires a Revenue
                Hub Enterprise subscription. Review the current subscription,
                seats, and user permissions for your account before
                configuration.
              </p>
              <div className="dl-callout">
                <strong>Plan the rules before enabling them.</strong>
                <p>
                  Agree on which quote changes require review, who can approve
                  them, and what sellers should do when a quote does not meet
                  the configured requirements.
                </p>
              </div>
            </section>

            <section id="approvals-standard">
              <p className="pa-eyebrow">STANDARD APPROVALS</p>
              <h2>Choose whether any or all approvers must review.</h2>
              <p>
                Standard approvals let teams route a quote to selected
                approvers and choose whether approval from any one approver or
                all selected approvers is required. This provides a
                straightforward review step for teams with consistent
                approval needs.
              </p>
              <div className="dl-choice-grid">
                <article>
                  <span>ANY APPROVER</span>
                  <h3>Allow approval by one reviewer</h3>
                  <p>
                    Use this option when any member of the selected approver
                    group can provide the required decision.
                  </p>
                </article>
                <article>
                  <span>ALL APPROVERS</span>
                  <h3>Require every selected reviewer</h3>
                  <p>
                    Use this option when the quote must be reviewed by each
                    selected approver before it proceeds.
                  </p>
                </article>
              </div>
            </section>

            <section id="approvals-advanced">
              <p className="pa-eyebrow">ADVANCED APPROVALS</p>
              <h2>Build rules around quote properties.</h2>
              <p>
                Advanced approvals support customized workflows based on quote
                properties. Rules can use details such as discounts, amounts,
                and term lengths, and can define the order in which approvers
                review a quote.
              </p>
              <p>
                Use rule conditions to match the review process to the
                business decision being made—for example, routing a quote for
                review when its discount or commercial terms meet a defined
                condition.
              </p>
              <p>
                Keep rules easy for sellers and approvers to understand.
                Document why a condition triggers review and what information
                should be checked before approval.
              </p>
            </section>

            <section id="approvals-activity">
              <p className="pa-eyebrow">APPROVAL NOTIFICATIONS AND TRACKING</p>
              <h2>Keep approvers and sellers informed.</h2>
              <p>
                Approvers receive notifications when their review is needed.
                Approval activity is recorded in the quote activity log,
                providing visibility into the review process and its status.
              </p>
              <p>
                Sellers can use the activity history to identify the next step
                and respond to feedback. If the quote needs changes, update
                the relevant details and follow the configured review process
                again.
              </p>
            </section>

            <section id="approvals-rules">
              <p className="pa-eyebrow">QUOTE RULES</p>
              <h2>Show warnings or prevent publishing.</h2>
              <p>
                Quote rules can display warnings while users build quotes or
                prevent publishing until specified requirements are met. They
                help surface issues before a quote reaches a buyer and can
                support more consistent pricing and terms.
              </p>
              <ul>
                <li>Use clear rules that reflect your pricing and approval policies.</li>
                <li>Explain the action sellers should take when a warning appears.</li>
                <li>Test that blocking rules prevent publishing only when the intended conditions are met.</li>
                <li>Review rules periodically as products, pricing, and sales processes change.</li>
              </ul>
            </section>

            <section id="approvals-workflow">
              <p className="pa-eyebrow">SET UP A REVIEW PROCESS</p>
              <h2>Build and test an approval workflow.</h2>
              <div className="dl-example-grid">
                {workflowSteps.map(([title, description]) => (
                  <article key={title}>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </article>
                ))}
              </div>
              <p>
                Test a range of sample quotes, including quotes that should
                trigger approval and quotes that should proceed without it.
                Confirm routing, approver order, notifications, activity
                history, and publishing controls.
              </p>
            </section>

            <section id="approvals-related">
              <p className="pa-eyebrow">RELATED CONTENT</p>
              <h2>Continue exploring quote workflows.</h2>
              <div className="dl-example-grid">
                <article>
                  <h3>Create and share quotes</h3>
                  <p>Prepare branded quotes with product details, terms, and buyer acceptance options.</p>
                  <Link to="/create-share-quotes">Read the quote guide →</Link>
                </article>
                <article>
                  <h3>Understand Alchemize Technologies CPQ</h3>
                  <p>Review how the product library, quotes, and approvals fit into CPQ.</p>
                  <Link to="/product-library">Read the CPQ guide →</Link>
                </article>
                <article>
                  <h3>Quote Software</h3>
                  <p>Explore quote creation, approvals, buyer experience, and tracking.</p>
                  <Link to="/quote-software">Explore Quote Software →</Link>
                </article>
              </div>
            </section>
          </article>
        </div>
      </main>
      <MarketingFooter />
    </>
  );
}

export default QuoteApprovals;