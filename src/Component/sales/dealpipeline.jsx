import { useEffect } from "react";
import { Link } from "react-router-dom";
import MarketingFooter from "../shared/MarketingFooter";

const outcomes = [
  {
    title: "See progress",
    description:
      "Review deals and stages in a shared pipeline view."
  },
  {
    title: "Spot friction",
    description:
      "Find stalled work and stage bottlenecks sooner."
  },
  {
    title: "Move forward",
    description:
      "Keep owners and next actions clear as deals advance."
  }
];

const capabilities = [
  {
    label: "PIPELINE VISIBILITY",
    title: "Understand how opportunities are moving.",
    description:
      "Bring deal stages, ownership, and next-step context into a single view. Teams can review individual opportunities alongside overall pipeline activity and notice where progress needs attention.",
    points: [
      "Review active deals by stage and owner.",
      "Track key activity and upcoming follow-up.",
      "Use consistent information to support team reviews."
    ],
    image: "/images/Sales%20Hub.webp",
    alt: "Sales workspace with deal pipeline and sales activity",
    reverse: false
  },
  {
    label: "PIPELINE THAT FITS YOUR PROCESS",
    title: "Shape stages around the way your team sells.",
    description:
      "A well-defined pipeline reflects meaningful steps in your sales process. Adjust stages and the information captured at each step so reps know what progress looks like and managers can review deals more consistently.",
    points: [
      "Set stages that reflect your team's process.",
      "Clarify the information needed to move a deal forward.",
      "Review stage definitions as your process changes."
    ],
    image: "/images/Deal%20Scores.webp",
    alt: "Sales pipeline stages and opportunity overview",
    reverse: true
  },
  {
    label: "DEAL CREATION AND UPDATES",
    title: "Spend less time keeping opportunity records current.",
    description:
      "Create deals from related contact or company context where available. Use connected record details to reduce duplicate entry, then keep owners, amounts, dates, and next steps up to date as the opportunity develops.",
    points: [
      "Create deals from relevant CRM records.",
      "Keep associated contacts and companies connected.",
      "Update deal details as new information becomes available."
    ],
    image: "/images/Prospecting%20Agent.webp",
    alt: "Sales workspace with prospect and deal details",
    reverse: false
  },
  {
    label: "PIPELINE HEALTH",
    title: "Focus team attention where deals need it.",
    description:
      "Review deal movement and activity to identify stalled opportunities, uneven workloads, or stages where progress slows. Combine pipeline reporting with direct customer context before deciding what action to take.",
    points: [
      "Look for deals with overdue or missing next steps.",
      "Compare activity and movement across stages.",
      "Use pipeline reviews to agree on clear follow-up."
    ],
    image: "/images/Deal%20Scores.webp",
    alt: "Pipeline reporting with deal health information",
    reverse: true
  }
];

const resources = [
  {
    label: "DEAL SCORING",
    title: "Add predictive context to pipeline reviews.",
    description:
      "Learn how deal scores can help teams prioritize opportunities alongside their own judgment.",
    href: "/deal-scoring",
    action: "Explore Deal Scoring"
  },
  {
    label: "LEAD MANAGEMENT",
    title: "Keep lead activity connected to sales work.",
    description:
      "Review tools for organizing leads, prospect context, and follow-up.",
    href: "/lead-management",
    action: "Explore Lead Management"
  },
  {
    label: "SALES AUTOMATION",
    title: "Reduce repetitive pipeline tasks.",
    description:
      "See ways to support consistent workflows as opportunities progress.",
    href: "/sales-automation",
    action: "Explore Sales Automation"
  }
];

const questions = [
  [
    "What is sales pipeline management?",
    "It is the practice of organizing opportunities into meaningful stages, tracking activity, and coordinating the work needed to move deals forward."
  ],
  [
    "Can a team customize its pipeline stages?",
    "Pipeline stages can often be configured to reflect a team's sales process. Available controls depend on account permissions and product setup."
  ],
  [
    "How can teams identify a stalled deal?",
    "Review stage duration, recent customer engagement, and whether a clear next action is recorded. Use that information with direct account context."
  ],
  [
    "Can deals be created from contact records?",
    "Some CRM workflows let users create a deal from a contact or company record and associate the relevant information."
  ],
  [
    "How do pipeline tools support forecasting?",
    "Pipeline stages, amounts, close dates, and activity can provide useful context for forecasts. Keep records accurate and treat estimates as planning inputs."
  ],
  [
    "How long does pipeline setup take?",
    "Setup time depends on how many stages, fields, workflows, and integrations your team needs. Begin with the core process and refine it with real usage."
  ]
];

const popularFeatures = [
  {
    title: "Deal Scoring",
    description:
      "Use deal signals to help prioritize open opportunities.",
    href: "/deal-scoring"
  },
  {
    title: "Buying Groups",
    description:
      "Keep track of stakeholders involved in complex deals.",
    href: "/buying-groups"
  },
  {
    title: "Sales Automation",
    description:
      "Coordinate repeatable tasks across the sales process.",
    href: "/sales-automation"
  }
];

function DealPipeline() {

  /* ================= SCROLL TO TOP ================= */

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <main className="deal-pipeline-page">

        {/* ================= UPDATED BREADCRUMB ================= */}

        <div className="pa-breadcrumb">

          <div className="pa-container">

            <Link to="/">Home</Link>

            <span aria-hidden="true">›</span>

            <Link to="/sales">
              Sales Hub
            </Link>

            <span aria-hidden="true">›</span>

            <Link to="/deals">
              Deals
            </Link>

            <span aria-hidden="true">›</span>

            <span>Deal Pipelines</span>

          </div>

        </div>

        {/* ================= HERO SECTION ================= */}

        <section className="pa-hero">

          <div className="pa-container pa-hero-layout">

            <div className="pa-hero-copy">

              <p className="pa-eyebrow">
                SALES HUB · DEAL PIPELINES
              </p>

              <h1>
                See your sales pipeline clearly and keep deals moving.
              </h1>

              <p>
                Organize opportunities into a process your team
                understands. Track progress, find bottlenecks,
                and coordinate useful next actions from one
                connected sales workspace.
              </p>

              <div className="pa-actions">

                <Link
                  className="pa-button pa-button-primary"
                  to="/sales"
                >
                  Get a demo
                </Link>

                <a
                  className="pa-button pa-button-secondary"
                  href="#features"
                >
                  Explore pipeline management
                </a>

              </div>

            </div>

            {/* ================= PIPELINE DASHBOARD ================= */}

            <div
              className="pa-hero-visual dp-hero-visual"
              role="img"
              aria-label="Illustration of deals moving through a sales pipeline"
            >

              <div className="dp-dashboard">

                <div className="dp-dashboard-head">

                  <div>

                    <span className="pa-status-dot" />

                    Sales pipeline

                  </div>

                  <span>This quarter</span>

                </div>

                <div className="dp-stage-grid">

                  <div className="dp-stage">

                    <strong>Qualify</strong>

                    <small>4 deals</small>

                    <article>

                      <b>Northstar Analytics</b>

                      <span>Review requirements</span>

                    </article>

                    <article>

                      <b>Fieldstone Group</b>

                      <span>Confirm next call</span>

                    </article>

                  </div>

                  <div className="dp-stage">

                    <strong>Evaluate</strong>

                    <small>3 deals</small>

                    <article>

                      <b>Juniper Works</b>

                      <span>Share proposal</span>

                    </article>

                    <article>

                      <b>Harbor &amp; Pine</b>

                      <span>Team review</span>

                    </article>

                  </div>

                  <div className="dp-stage">

                    <strong>Decision</strong>

                    <small>2 deals</small>

                    <article>

                      <b>Atlas Freight</b>

                      <span>Confirm timeline</span>

                    </article>

                  </div>

                </div>

                <div className="dp-dashboard-footer">

                  <span>Owners</span>

                  <span>Next steps</span>

                  <span>Stage movement</span>

                </div>

              </div>

              <div className="pa-hero-chip">
                Pipeline view → informed next steps
              </div>

            </div>

          </div>

        </section>

        {/* ================= OUTCOMES ================= */}

        <section
          className="pa-proof-band"
          aria-label="Pipeline management outcomes"
        >

          <div className="pa-container pa-proof-grid">

            {outcomes.map((item) => (

              <div key={item.title}>

                <strong>{item.title}</strong>

                <span>{item.description}</span>

              </div>

            ))}

          </div>

        </section>

        {/* ================= INTRODUCTION ================= */}

        <section className="pa-intro-section">

          <div className="pa-container pa-intro-layout">

            <p className="pa-eyebrow">
              A SHARED VIEW OF THE SALES CYCLE
            </p>

            <div>

              <h2>
                Make pipeline work easier to follow as your team grows.
              </h2>

              <p>
                When opportunity details are spread across tools,
                it takes extra effort to understand what is moving
                and what needs attention. A shared pipeline brings
                stages, activity, and ownership into a view the
                team can use together.
              </p>

              <p>
                Use those insights to improve your process,
                coordinate follow-up, and focus on deals with
                clear next steps—without relying on a dashboard
                alone to make decisions.
              </p>

            </div>

          </div>

        </section>

        {/* ================= FEATURES ================= */}

        <section className="lm-features" id="features">

          {capabilities.map((feature) => (

            <section
              className={`lm-detail-section${
                feature.reverse
                  ? " lm-detail-section-reverse"
                  : ""
              }`}
              key={feature.label}
            >

              <div className="pa-container lm-detail-layout">

                <div className="lm-detail-copy">

                  <p className="pa-eyebrow">
                    {feature.label}
                  </p>

                  <h2>{feature.title}</h2>

                  <p>{feature.description}</p>

                  <ul>

                    {feature.points.map((point) => (

                      <li key={point}>
                        {point}
                      </li>

                    ))}

                  </ul>

                </div>

                <div className="lm-detail-visual">

                  <img
                    src={feature.image}
                    alt={feature.alt}
                    loading="lazy"
                  />

                </div>

              </div>

            </section>

          ))}

        </section>

        {/* ================= RELATED RESOURCES ================= */}

        <section className="dp-resources-section">

          <div className="pa-container">

            <div className="pa-section-heading">

              <p className="pa-eyebrow">
                RELATED RESOURCES
              </p>

              <h2>
                Build a stronger opportunity workflow.
              </h2>

              <p>
                Explore tools that can help your team prioritize
                deals and coordinate activity.
              </p>

            </div>

            <div className="pa-resource-grid">

              {resources.map((resource) => (

                <article
                  className="pa-resource-card"
                  key={resource.label}
                >

                  <span>{resource.label}</span>

                  <h3>{resource.title}</h3>

                  <p>{resource.description}</p>

                  <Link to={resource.href}>

                    {resource.action}

                    {" "}

                    <span aria-hidden="true">→</span>

                  </Link>

                </article>

              ))}

            </div>

          </div>

        </section>

        {/* ================= FAQ SECTION ================= */}

        <section
          className="pa-section pa-faq-section"
          id="faqs"
        >

          <div className="pa-container pa-faq-layout">

            <div>

              <p className="pa-eyebrow">
                FREQUENTLY ASKED QUESTIONS
              </p>

              <h2>
                Questions about deal pipelines?
              </h2>

              <p>
                Get a clearer view of how pipeline management
                fits your sales process.
              </p>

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

        {/* ================= POPULAR FEATURES ================= */}

        <section className="pa-section dp-popular-section">

          <div className="pa-container">

            <div className="pa-section-heading">

              <p className="pa-eyebrow">
                POPULAR SALES FEATURES
              </p>

              <h2>
                Explore more ways to manage your pipeline.
              </h2>

            </div>

            <div className="pa-resource-grid">

              {popularFeatures.map((feature) => (

                <article
                  className="pa-resource-card"
                  key={feature.title}
                >

                  <h3>{feature.title}</h3>

                  <p>{feature.description}</p>

                  <Link to={feature.href}>

                    Learn more

                    {" "}

                    <span aria-hidden="true">→</span>

                  </Link>

                </article>

              ))}

            </div>

          </div>

        </section>

        {/* ================= UPDATED FINAL CTA ================= */}

        <section className="pa-final-cta">

          <div className="pa-container">

            <p className="pa-eyebrow">
              SALES HUB · DEAL PIPELINES
            </p>

            <h2>
              Make pipeline progress easier for everyone to see.
            </h2>

            <p>
              Explore how a connected deal pipeline can help
              your team track opportunities and plan the work ahead.
            </p>

            <div className="dp-final-actions">

              <Link
                className="pa-button pa-button-primary"
                to="/sales"
              >
                Get a demo
              </Link>

              <Link
                className="pa-button pa-button-secondary"
                to="/deals"
              >
                ← Back to Deals
              </Link>

            </div>

          </div>

        </section>

      </main>

      <MarketingFooter />

    </>
  );
}

export default DealPipeline;