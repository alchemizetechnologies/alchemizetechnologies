import { Link } from "react-router-dom";
import MarketingFooter from "../shared/MarketingFooter";

const contents = [
  ["Before you get started", "cpq-guide-start"],
  ["Product library", "cpq-guide-products"],
  ["Quotes", "cpq-guide-quotes"],
  ["Quote approvals", "cpq-guide-approvals"],
  ["A sales team workflow", "cpq-guide-workflow"],
  ["Set up, create, and manage quotes", "cpq-guide-manage"],
  ["Related content", "cpq-guide-related"]
];

const quoteCapabilities = [
  {
    title: "AI-assisted drafting",
    description:
      "Use available AI tools to prepare a draft from deal details, selected line items, and instructions supplied by the seller."
  },
  {
    title: "Branded templates",
    description:
      "Create reusable layouts with your team's visual style and commonly used sections, such as cover letters, terms, and payment details."
  },
  {
    title: "Quote editor and line items",
    description:
      "Review quote content in a single editing workflow, add or adjust products, and configure applicable discounts or billing terms."
  },
  {
    title: "Attachments and buyer acceptance",
    description:
      "Include relevant documents and configure the supported acceptance method, such as electronic signature or click-to-accept."
  },
  {
    title: "Payments and activity history",
    description:
      "Set payment details where available, and review quote engagement such as views, downloads, or prints in activity records."
  }
];

const setupSteps = [
  {
    title: "Organize your products.",
    description:
      "Add the products and services sellers commonly quote. Give items clear names and select pricing options that fit the way your business sells."
  },
  {
    title: "Prepare a quote template.",
    description:
      "Choose the layout, standard modules, terms, and acceptance details your team needs. Review how each template appears to buyers."
  },
  {
    title: "Confirm access and approvals.",
    description:
      "Check user seats and permissions, then decide which quote changes should require review before a seller can share them."
  },
  {
    title: "Test a complete quote.",
    description:
      "Use a sample deal to confirm product selection, calculated pricing, required approvals, buyer acceptance, and the resulting activity history."
  }
];

function CpqSetupGuide() {
  return (
    <>
      <main className="cpq-setup-guide-page">
        <div className="pa-breadcrumb">
          <div className="pa-container">
            <Link to="/">Home</Link>
            <span aria-hidden="true">›</span>
            <Link to="/revenue">Revenue Hub</Link>
            <span aria-hidden="true">›</span>
            <Link to="/cpq-revenue-hub">CPQ</Link>
            <span aria-hidden="true">›</span>
            <span>Understand CPQ</span>
          </div>
        </div>

        <header className="dl-article-header">
          <div className="pa-container">
            <p className="pa-eyebrow">KNOWLEDGE BASE · REVENUE · CPQ</p>
            <h1>Understand CPQ</h1>
            <p className="dl-article-deck">
              Learn how product catalogs, quote creation, approvals, and buyer
              activity fit into a connected configure, price, and quote process.
            </p>
            <div className="dl-article-meta">
              <span>Last updated: October 12, 2026</span>
              <span>Some features depend on subscription, seats, and permissions</span>
            </div>
          </div>
        </header>

        <div className="pa-container dl-article-layout">
          <aside className="dl-toc">
            <strong>On this page</strong>
            <nav aria-label="Guide contents">
              {contents.map(([label, id]) => (
                <a href={`#${id}`} key={id}>{label}</a>
              ))}
            </nav>
          </aside>

          <article className="dl-article">
            <p className="dl-article-lead">
              Configure, price, and quote (CPQ) tools help sales teams assemble
              products and services, prepare customer-ready quotes, and manage
              the review process. Buyers can review and respond to quotes
              through supported acceptance and payment options.
            </p>
            <div className="dl-callout">
              <strong>Availability can vary by account.</strong>
              <p>
                CPQ access and individual tools may require a qualifying
                Revenue Hub subscription, an assigned seat, or specific user
                permissions. Check your account's current plan and access
                settings before configuring advanced features.
              </p>
            </div>

            <section id="cpq-guide-start">
              <p className="pa-eyebrow">BEFORE YOU GET STARTED</p>
              <h2>Confirm your team's access and quoting needs.</h2>
              <p>
                Decide which teams will create and approve quotes, identify
                the products and pricing options they need, and confirm who
                can configure templates or approval rules.
              </p>
              <div className="dl-choice-grid">
                <article>
                  <span>ACCOUNT ACCESS</span>
                  <h3>Check subscriptions and seats</h3>
                  <p>
                    Some catalog pricing and quote editing features may be
                    limited to particular subscription levels or assigned
                    seats.
                  </p>
                </article>
                <article>
                  <span>USER PERMISSIONS</span>
                  <h3>Identify administrators</h3>
                  <p>
                    Approval settings and advanced configuration may require
                    elevated permissions. Decide who will own these settings.
                  </p>
                </article>
              </div>
            </section>

            <section id="cpq-guide-products">
              <p className="pa-eyebrow">PRODUCT LIBRARY</p>
              <h2>Keep products and pricing options organized.</h2>
              <p>
                The product library contains the items your organization sells.
                Sellers can use those entries as line items on deals and quotes,
                helping buyers understand what is included.
              </p>
              <p>
                Depending on your configuration, products may use flat-rate,
                tiered, or step-based pricing. Price books can also help teams
                apply the appropriate catalog for a market or sales group.
                Choose a model that reflects how each product is actually sold.
              </p>
              <div className="dl-instruction-card">
                <strong>Examples of catalog organization</strong>
                <div><span>1</span> Keep subscription tiers and their included services distinct.</div>
                <div><span>2</span> Use regional catalogs when prices differ across markets.</div>
                <div><span>3</span> Separate one-time implementation work from recurring services.</div>
                <div><span>4</span> Review product names and pricing regularly with their owners.</div>
              </div>
            </section>

            <section id="cpq-guide-quotes">
              <p className="pa-eyebrow">QUOTE CREATION</p>
              <h2>Prepare buyer-ready quotes from reusable building blocks.</h2>
              <p>
                Quote tools bring customer and deal information together with
                products, terms, and reusable content. Teams can standardize
                common quote details while tailoring the proposal to the
                opportunity.
              </p>
              <div className="dl-capability-list">
                {quoteCapabilities.map((capability, index) => (
                  <article key={capability.title}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <div>
                      <h3>{capability.title}</h3>
                      <p>{capability.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section id="cpq-guide-approvals">
              <p className="pa-eyebrow">QUOTE APPROVALS</p>
              <h2>Route nonstandard terms to the right reviewers.</h2>
              <p>
                Approval workflows can help maintain pricing consistency.
                Depending on the tools available in your account, a quote may
                need review from one or more designated approvers before it
                can be shared.
              </p>
              <div className="dl-choice-grid">
                <article>
                  <span>STANDARD REVIEW</span>
                  <h3>Set approvers for quotes</h3>
                  <p>
                    Configure whether any designated approver or every
                    designated approver must sign off.
                  </p>
                </article>
                <article>
                  <span>RULE-BASED REVIEW</span>
                  <h3>Build criteria for exceptions</h3>
                  <p>
                    Where supported, base review paths on quote details such
                    as discount levels, contract length, or amount.
                  </p>
                </article>
              </div>
              <p>
                Quote rules can also guide sellers while they prepare a quote.
                Use warnings or publishing requirements to flag information
                that needs correction or review.
              </p>
            </section>

            <section id="cpq-guide-workflow">
              <p className="pa-eyebrow">A COMMON SALES WORKFLOW</p>
              <h2>Reduce friction from first draft to buyer response.</h2>
              <p>
                When product data, pricing checks, and quote documents live
                in separate tools, reps may need to re-enter information and
                chase approvals manually. This can create delays, inconsistent
                proposals, and gaps in visibility for sales leaders.
              </p>
              <p>
                A connected workflow can use deal context to help draft a
                quote, apply configured pricing rules, route exceptions for
                review, and capture buyer activity. This gives sellers and
                managers a clearer record of progress while keeping the buyer
                experience in view.
              </p>
            </section>

            <section id="cpq-guide-manage">
              <p className="pa-eyebrow">SET UP, CREATE, AND MANAGE QUOTES</p>
              <h2>Start with a repeatable quote process.</h2>
              <ol className="dl-steps">
                {setupSteps.map((step, index) => (
                  <li key={step.title}>
                    <span>{index + 1}</span>
                    <div><h3>{step.title}</h3><p>{step.description}</p></div>
                  </li>
                ))}
              </ol>
              <h3>Track engagement and follow up thoughtfully.</h3>
              <p>
                Use the quote activity history, where available, to review
                interactions such as viewing, downloading, or printing. Treat
                those signals as context for a relevant follow-up rather than
                as a substitute for checking in with the buyer.
              </p>
              <div className="dl-instruction-card">
                <strong>After a quote is sent</strong>
                <div><span>1</span> Confirm the buyer has the correct quote and attachments.</div>
                <div><span>2</span> Review questions, approval status, and recent activity.</div>
                <div><span>3</span> Agree on a useful next step with the buyer.</div>
                <div><span>4</span> Update quote details if pricing or requirements change.</div>
              </div>
            </section>

            <section id="cpq-guide-related">
              <p className="pa-eyebrow">RELATED CONTENT</p>
              <h2>Explore more about CPQ.</h2>
              <div className="dl-choice-grid">
                <article>
                  <span>REVENUE HUB</span>
                  <h3>Explore CPQ features</h3>
                  <p>
                    See how connected product configuration, pricing, and
                    quoting can support your revenue workflow.
                  </p>
                  <Link to="/cpq-revenue-hub">Explore CPQ</Link>
                </article>
                <article>
                  <span>PRODUCT PRICING</span>
                  <h3>Review product pricing tips</h3>
                  <p>
                    Read practical guidance for selecting a product pricing
                    approach for your sales team.
                  </p>
                  <a
                    href="https://blog.hubspot.com/sales/how-to-price-a-product"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Read the pricing article
                  </a>
                </article>
              </div>
            </section>

            <section className="dl-article-cta">
              <p className="pa-eyebrow">NEXT STEP</p>
              <h2>Bring your quoting workflow together.</h2>
              <p>
                Learn how Revenue Hub connects products, quotes, and
                downstream revenue activity.
              </p>
              <Link className="pa-button pa-button-primary" to="/cpq-revenue-hub">
                Explore Revenue Hub CPQ
              </Link>
            </section>
          </article>
        </div>
      </main>
      <MarketingFooter />
    </>
  );
}

export default CpqSetupGuide;