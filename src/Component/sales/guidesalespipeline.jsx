import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import MarketingFooter from "../shared/MarketingFooter";

const contents = [
  ["gsp-definition", "What is a sales pipeline?"],
  ["gsp-build", "How to Build a Sales Pipeline"],
  ["gsp-review", "How to Run a Sales Pipeline Review"],
  ["gsp-clean", "How to Clean Up Your Sales Pipeline"],
  ["gsp-metrics", "Sales Pipeline Analysis: Key Sales Pipeline Metrics to Track"],
  ["gsp-template", "An Easy Sales Pipeline Template"],
  ["gsp-ready", "Ready for sales pipeline management?"]
];

const stages = [
  ["Prospecting", "Identify potential customers who may benefit from your product or service."],
  ["Lead Qualification", "Assess customer needs, budget, buying timeline, and decision-making authority."],
  ["Initial Contact", "Connect with qualified leads through email, phone, or social channels."],
  ["Proposal", "Present a tailored proposal including pricing, features, and business benefits."],
  ["Negotiation / Commitment", "Work through pricing, contracts, implementation timelines, and objections."],
  ["Closing (or Lost)", "Complete the sale or document why the opportunity was lost."]
];

const framework = [
  ["Lead Generation", "10%", "Identify early-stage prospects from events, trials, and marketing campaigns."],
  ["Lead Nurturing", "20%", "Build relationships and establish meaningful engagement."],
  ["Marketing Qualified", "30%", "Assess business needs using budget, authority, need, and timeline."],
  ["Sales Accepted", "40%", "Confirm customer fit and meaningful interest in the solution."],
  ["Sales Qualified", "50–75%", "Validate buying intent and work toward a formal proposal or agreement."],
  ["Closed", "100%", "Receive a purchase order, signed agreement, or payment."],
  ["Post-sales", "—", "Support onboarding, delivery, customer success, and future opportunities."]
];

const buildSteps = [
  ["Define the stages of your sales pipeline.", "Create stages around the buyer’s journey: awareness, consideration, and decision. Each stage should have objective exit criteria based on customer actions."],
  ["Identify how many opportunities continue through each stage.", "Review historical conversion rates to identify bottlenecks. Assign stage probabilities using actual sales performance."],
  ["Calculate the opportunities you need to hit your goals.", "Divide your revenue target by average deal size, then use the historical stage yield to calculate required opportunities."],
  ["Understand the commonalities between opportunities that convert.", "Analyze industry, company size, buyer engagement, decision-makers, trigger events, and successful use cases."],
  ["Create or adapt your sales process around this data.", "Use conversion insights to refine exit criteria, follow-up timing, CRM fields, and sales activities."],
  ["Continuously add leads to your pipeline.", "Reserve time for prospecting, establish weekly targets, and use multiple lead sources."],
  ["Maintain the health of your pipeline.", "Monitor time in stage, ensure every active deal has a dated next step, and maintain accurate CRM records."],
  ["Clean your sales pipeline regularly.", "Review stagnant deals, requalify opportunities, update stakeholders, and remove deals that no longer meet active pipeline criteria."]
];

const reviewSteps = [
  ["Gather relevant data.", "Review deal stage, owner, last contact, next step, amount, and expected close date."],
  ["Prepare a clear agenda and structure.", "Review recent changes, focus on stalled or closing deals, and assign clear follow-up actions."],
  ["Review key pipeline metrics.", "Track qualified leads, MQL-to-SQL conversion, win rate, average deal size, and sales cycle length."],
  ["Analyze deal movement and stagnation.", "Investigate slow follow-up, weak qualification, missing decision-makers, and unclear business value."],
  ["Update and adjust strategies.", "Select improvements, assign owners, define deadlines, and record decisions in your CRM."],
  ["Create an accountability mechanism.", "Assign every action to a responsible person with a deadline and review progress during the next meeting."]
];

const cleanSteps = [
  ["Review and remove stagnant leads.", "Identify deals with no recent activity, missing next steps, or excessive time in stage. Move suitable prospects to nurture and close out unqualified deals."],
  ["Requalify existing leads.", "Confirm customer fit, budget, business requirements, decision-makers, and timelines."],
  ["Update contact information.", "Refresh stakeholder details, opportunity amounts, expected close dates, and ownership."],
  ["Follow up with cold leads.", "Run a focused re-engagement campaign with relevant resources and a clear next action."],
  ["Streamline your pipeline stages.", "Combine redundant stages, define measurable exit criteria, and remove stages that do not represent meaningful buyer milestones."]
];

const metrics = [
  ["Number of Qualified Leads", "Track how many prospects meet your qualification criteria.", "Qualification rate = Qualified leads ÷ Total leads × 100"],
  ["MQL to SQL Conversion Rates", "Measure how many marketing-qualified leads become sales-qualified leads.", "Conversion rate = SQLs ÷ MQLs × 100"],
  ["Win Rate", "Measure the percentage of opportunities that result in successful deals.", "Win rate = Won deals ÷ Total opportunities × 100"],
  ["Average Deal Size", "Calculate the average revenue generated per closed deal.", "Average deal size = Total revenue ÷ Number of deals"],
  ["Sales Cycle Length", "Measure the average time required to close a deal.", "Sales cycle = Total closing days ÷ Number of deals"],
  ["Sales Pipeline Velocity", "Estimate daily revenue generation through your pipeline.", "Velocity = Opportunities × Win rate × Average deal size ÷ Sales cycle length"]
];

const related = [
  [
    "9 Essential Stages for Every B2B Pipeline",
    "Sales · Dan Tyre · 10/05/2023",
    null
  ],
  [
    "Sales pipeline stages: My blueprint for what to look for at each stage",
    "Sales · Mark Burdon · 08/03/2026",
    "/deal-pipeline"
  ],
  [
    "Sales pipeline visibility problems (and how to fix them)",
    "Sales · Jenny Bergen Clark · 11/10/2026",
    "/sales-pipeline-visibility"
  ]
];

function ImagePlaceholder({ label }) {
  return (
    <div className="gsp-image-placeholder">
      {/* Add your image here */}
      <span>{label}</span>
    </div>
  );
}

function PipelineSteps({ items }) {
  return (
    <div className="gsp-steps">
      {items.map(([title, description], index) => (
        <div className="gsp-step" key={title}>
          <h3>{index + 1}. {title}</h3>
          <p>{description}</p>
        </div>
      ))}
    </div>
  );
}

function downloadCsv(filename, rows) {
  const content = rows
    .map(row =>
      row.map(value =>
        `"${String(value).replace(/"/g, '""')}"`
      ).join(",")
    )
    .join("\r\n");

  const blob = new Blob(
    ["\uFEFF", content],
    { type: "text/csv;charset=utf-8;" }
  );

  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");

  anchor.href = url;
  anchor.download = filename;

  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();

  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function CalculatorCard({ onOpen }) {
  return (
    <div className="gsp-calculator-card">
      <div className="gsp-calculator-visual">
        <div className="gsp-calculator-screen">
          <span>Sales Metrics</span>
          <strong>120,000</strong>

          <div className="gsp-calculator-keys">
            {["7", "8", "9", "÷", "4", "5", "6", "×", "1", "2", "3", "+", "0", ".", "=", "−"].map(key => (
              <span key={key}>{key}</span>
            ))}
          </div>
        </div>
      </div>

      <div>
        <h2>Free Sales Metrics Calculator</h2>

        <p>
          A free, interactive template to calculate your sales KPIs.
        </p>

        <ul>
          <li>Average Deal Size</li>
          <li>Customer Acquisition Cost (CAC)</li>
          <li>Customer Lifetime Value (CLV)</li>
          <li>Sales Conversion Rate</li>
          <li>Sales Pipeline Velocity</li>
        </ul>

        <button className="gsp-btn" onClick={onOpen}>
          Get Your Free Template
        </button>

        <button className="gsp-text-btn" onClick={onOpen}>
          Learn more →
        </button>
      </div>
    </div>
  );
}

function SalesCalculator({ onClose }) {
  const [values, setValues] = useState({
    opportunities: 50,
    won: 20,
    revenue: 200000,
    cycle: 70,
    target: 200000,
    yield: 90,
    acquisitionCost: 10000,
    newCustomers: 20,
    customerValue: 1000,
    lifetime: 3
  });

  const update = (name, value) => {
    setValues(previous => ({
      ...previous,
      [name]: Math.max(0, Number(value) || 0)
    }));
  };

  const divide = (a, b) => b > 0 ? a / b : 0;

  const winRate = divide(values.won, values.opportunities);
  const averageDeal = divide(values.revenue, values.won);

  const velocity = divide(
    values.opportunities * winRate * averageDeal,
    values.cycle
  );

  const dealsNeeded = Math.ceil(
    divide(values.target, averageDeal)
  );

  const requiredOpportunities = Math.ceil(
    divide(values.target, averageDeal * values.yield / 100)
  );

  const cac = divide(values.acquisitionCost, values.newCustomers);
  const clv = values.customerValue * values.lifetime;

  const currency = number =>
    number.toLocaleString("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 2
    });

  const fields = [
    ["opportunities", "Total opportunities"],
    ["won", "Deals won"],
    ["revenue", "Total won revenue ($)"],
    ["cycle", "Average sales cycle (days)"],
    ["target", "Revenue target ($)"],
    ["yield", "Stage yield (%)"],
    ["acquisitionCost", "Customer acquisition spend ($)"],
    ["newCustomers", "New customers acquired"],
    ["customerValue", "Annual revenue per customer ($)"],
    ["lifetime", "Average customer lifetime (years)"]
  ];

  const valid =
    values.opportunities > 0 &&
    values.won > 0 &&
    values.won <= values.opportunities &&
    values.revenue > 0 &&
    values.cycle > 0 &&
    values.yield > 0 &&
    values.yield <= 100 &&
    values.newCustomers > 0;

  const results = [
    ["Win rate", `${(winRate * 100).toFixed(2)}%`],
    ["Average deal size", currency(averageDeal)],
    ["Daily pipeline velocity", currency(velocity)],
    ["Deals needed", dealsNeeded],
    ["Required opportunities", requiredOpportunities],
    ["Customer acquisition cost", currency(cac)],
    ["Estimated customer lifetime revenue", currency(clv)]
  ];

  return (
    <div className="gsp-overlay" onClick={onClose}>
      <section
        className="gsp-modal gsp-calculator-modal"
        role="dialog"
        aria-modal="true"
        aria-label="Sales metrics calculator"
        onClick={event => event.stopPropagation()}
      >
        <button
          className="gsp-close"
          aria-label="Close calculator"
          onClick={onClose}
          autoFocus
        >
          ×
        </button>

        <h2>Free Sales Metrics Calculator</h2>

        <p>Enter your sales data to calculate pipeline performance.</p>

        <div className="gsp-input-grid">
          {fields.map(([name, label]) => (
            <label key={name}>
              {label}

              <input
                type="number"
                min="0"
                max={name === "yield" ? 100 : undefined}
                value={values[name]}
                onChange={event => update(name, event.target.value)}
              />
            </label>
          ))}
        </div>

        {!valid && (
          <p role="alert" className="gsp-error">
            Enter positive denominators, a valid stage yield
            between 0 and 100, and a won-deal count that does
            not exceed total opportunities.
          </p>
        )}

        {valid && (
          <div className="gsp-result-grid">
            {results.map(([label, value]) => (
              <div key={label}>
                <span>{label}</span>
                <strong>{value}</strong>
              </div>
            ))}
          </div>
        )}

        <button
          className="gsp-btn"
          disabled={!valid}
          onClick={() => downloadCsv(
            "sales-metrics.csv",
            [
              ["Metric", "Value"],
              ...results
            ]
          )}
        >
          Download Results CSV
        </button>

        <small>
          Lifetime revenue is a simplified estimate before costs
          and margins. Calculator values are illustrative.
        </small>
      </section>
    </div>
  );
}

export default function GuideSalesPipeline() {
  const [contrast, setContrast] = useState(false);
  const [search, setSearch] = useState("");
  const [calculator, setCalculator] = useState(false);
  const [notice, setNotice] = useState("");
  const [copied, setCopied] = useState(false);
  const [showContents, setShowContents] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const handleEscape = event => {
      if (event.key === "Escape") {
        setCalculator(false);
        setNotice("");
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () =>
      window.removeEventListener("keydown", handleEscape);
  }, []);

  useEffect(() => {
    if (!copied) return;

    const timer = setTimeout(() => setCopied(false), 2000);

    return () => clearTimeout(timer);
  }, [copied]);

  const searchResults = contents.filter(([, title]) =>
    title.toLowerCase().includes(search.toLowerCase().trim())
  );

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
    } catch {
      setNotice("Unable to copy automatically. Copy the URL from your browser.");
    }
  };

  const downloadPipeline = () => {
    downloadCsv("sales-pipeline-template.csv", [
      [
        "Deal Name",
        "Contact",
        "Owner",
        "Stage",
        "Expected Value",
        "Close Probability",
        "Weighted Value",
        "Expected Close Date",
        "Next Step"
      ],
      [
        "Example deal",
        "",
        "",
        "Sales Qualified",
        "10000",
        "60%",
        "=E2*F2",
        "",
        "Schedule follow-up"
      ]
    ]);
  };

  return (
    <div className={`gsp-page ${contrast ? "gsp-contrast" : ""}`}>
      <a className="gsp-skip" href="#gsp-main">
        Skip to content
      </a>

      {/* ================= HEADER ================= */}

      <header className="gsp-header">
        <div className="gsp-wrap gsp-topbar">
          <span>English</span>

          <button
            aria-pressed={contrast}
            onClick={() => setContrast(value => !value)}
          >
            High Contrast
          </button>

          <button onClick={() => setNotice("Login page is not connected yet.")}>
            Log in
          </button>
        </div>

        <nav className="gsp-wrap gsp-nav">
          <Link to="/" className="gsp-logo">Alchemize</Link>

          <a href="#gsp-main">Blogs</a>
          <a href="#gsp-definition">Topics</a>
          <a href="#gsp-metrics">Insights</a>

          <Link to="/fullyintegratedsmartcrm">Products</Link>

          <div className="gsp-search">
            <input
              type="search"
              placeholder="Search HubSpot's blog"
              aria-label="Search article topics"
              value={search}
              onChange={event => setSearch(event.target.value)}
            />

            {search.trim() && (
              <div className="gsp-search-results">
                {searchResults.length ? (
                  searchResults.map(([id, title]) => (
                    <a
                      key={id}
                      href={`#${id}`}
                      onClick={() => setSearch("")}
                    >
                      {title}
                    </a>
                  ))
                ) : (
                  <p>No matching article sections.</p>
                )}
              </div>
            )}
          </div>

          <Link
            to="/fullyintegratedsmartcrm"
            className="gsp-btn"
          >
            Get started free
          </Link>
        </nav>
      </header>

      <main id="gsp-main">
        {/* ================= BREADCRUMB ================= */}

        <nav className="gsp-wrap gsp-breadcrumb">
          <Link to="/">Home</Link>
          <span>›</span>
          <Link to="/sales">Sales</Link>
          <span>›</span>
          <Link to="/deals">Deals</Link>
          <span>›</span>
          <span>Sales pipelines</span>
        </nav>

        {/* ================= BLOG HERO ================= */}

        <section className="gsp-hero">
          <div className="gsp-wrap gsp-hero-grid">
            <div>
              <div className="gsp-tags">
                <span>Sales Enablement</span>
                <span>Sales Pipeline</span>
              </div>

              <h1>
                Sales pipelines: A comprehensive walkthrough
                for sales leaders and reps
              </h1>

              <div className="gsp-author">
                <div className="gsp-avatar">MB</div>

                <div>
                  <strong>By: Mark Burdon</strong>
                  <p>Updated: 12/04/25</p>
                </div>
              </div>

              <div className="gsp-share">
                <button onClick={copyLink}>
                  {copied ? "✓ Copied" : "Copy article link"}
                </button>

                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                </a>
              </div>
            </div>

            <div className="gsp-hero-card">
              <div className="gsp-hero-chart">
                {[45, 65, 50, 80, 95].map((height, index) => (
                  <div
                    key={index}
                    style={{ height: `${height}%` }}
                  />
                ))}
              </div>

              <h3>SALES CONVERSION AND CLOSE RATE CALCULATOR</h3>

              <p>Track your sales pipeline with this free template.</p>

              <button
                className="gsp-btn"
                onClick={() => setCalculator(true)}
              >
                Access Now
              </button>
            </div>
          </div>
        </section>

        {/* ================= ARTICLE LAYOUT ================= */}

        <div className="gsp-wrap gsp-layout">
          <aside className="gsp-sidebar">
            <div className="gsp-sidebar-box">
              <button
                className="gsp-toc-title"
                aria-expanded={showContents}
                onClick={() => setShowContents(value => !value)}
              >
                Table of Contents
                <span>{showContents ? "−" : "+"}</span>
              </button>

              {showContents && (
                <nav aria-label="Table of contents">
                  {contents.map(([id, title]) => (
                    <a key={id} href={`#${id}`}>
                      {title}
                    </a>
                  ))}
                </nav>
              )}
            </div>

            <div className="gsp-sidebar-box">
              <h3>Related Reading</h3>

              {related.map(([title, details, path]) => (
                <div className="gsp-related-small" key={title}>
                  {path ? (
                    <Link to={path}>{title}</Link>
                  ) : (
                    <button onClick={() => setNotice(title)}>
                      {title}
                    </button>
                  )}

                  <small>{details}</small>
                </div>
              ))}
            </div>
          </aside>

          <article className="gsp-article">
            <p>
              A reliable sales pipeline is more than a list of
              opportunities. Buyer-aligned stages, accurate CRM
              records, and consistent reviews help sales teams
              understand which deals are progressing and which
              need additional attention.
            </p>

            <p>
              This guide explores how to build, review, clean,
              and improve a sales pipeline so that forecasts
              reflect actual customer progress.
            </p>

            <button
              className="gsp-text-btn"
              onClick={() => setCalculator(true)}
            >
              Download the Sales Metrics & KPI Calculator →
            </button>

            <CalculatorCard onOpen={() => setCalculator(true)} />

            {/* ================= DEFINITION ================= */}

            <section id="gsp-definition">
              <h2>What is a sales pipeline?</h2>

              <p>
                A sales pipeline is a visual snapshot of where
                deals are in the sales process. It helps teams
                track, organize, and move opportunities forward,
                from the first interaction through closing.
              </p>

              <p>
                Different businesses may require different pipeline
                stages. A well-designed pipeline reflects how
                customers actually make purchasing decisions.
              </p>

              <h3>Typical Sales Pipeline Stages</h3>

              <div className="gsp-stage-grid">
                {stages.map(([title, description], index) => (
                  <div className="gsp-stage-card" key={title}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <h4>{title}</h4>
                    <p>{description}</p>
                  </div>
                ))}
              </div>

              <div className="gsp-tip">
                <strong>Pro tip:</strong>

                <p>
                  Use reverse qualification to identify unsuitable
                  opportunities early and focus on prospects who
                  have a genuine need and purchasing potential.
                </p>
              </div>

              <h3>Sales Pipeline vs. Sales Forecast vs. Sales Funnel</h3>

              <div className="gsp-comparison">
                <div>
                  <h4>Sales Pipeline</h4>
                  <p>Tracks individual deals and their current sales stages.</p>
                </div>

                <div>
                  <h4>Sales Forecast</h4>
                  <p>Estimates future sales revenue during a specific period.</p>
                  <Link to="/forecasting-software">
                    Explore forecasting software →
                  </Link>
                </div>

                <div>
                  <h4>Sales Funnel</h4>
                  <p>Represents the reduction in prospects as they progress toward a purchase.</p>
                </div>
              </div>

              <ImagePlaceholder label="Sales pipeline vs. sales funnel illustration" />
            </section>

            {/* ================= BUILD PIPELINE ================= */}

            <section id="gsp-build">
              <h2>How to Build a Sales Pipeline</h2>

              <p>
                Build a system that reflects the buyer’s journey
                and gives your team a clear, actionable view of
                how opportunities progress.
              </p>

              <div className="gsp-journey">
                {["Awareness", "Consideration", "Decision"].map((stage, index) => (
                  <div key={stage}>
                    <span>{index + 1}</span>
                    <strong>{stage}</strong>
                  </div>
                ))}
              </div>

              <PipelineSteps items={buildSteps.slice(0, 1)} />

              <h3>My Sales Pipeline Framework</h3>

              <div className="gsp-table-wrap">
                <table className="gsp-table">
                  <thead>
                    <tr>
                      <th>Stage</th>
                      <th>Close Probability</th>
                      <th>Description</th>
                    </tr>
                  </thead>

                  <tbody>
                    {framework.map(([stage, probability, description]) => (
                      <tr key={stage}>
                        <th scope="row">{stage}</th>
                        <td>{probability}</td>
                        <td>{description}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="gsp-caption">
                Example stage probabilities from the supplied
                article. Your actual probabilities may differ.
              </p>

              {buildSteps.slice(1).map(([title, description], index) => (
                <div className="gsp-step" key={title}>
                  <h3>{index + 2}. {title}</h3>
                  <p>{description}</p>

                  {index === 1 && (
                    <div className="gsp-formula">
                      <strong>Deals needed</strong>
                      <p>Revenue target ÷ Average deal size</p>

                      <code>$200,000 ÷ $5,000 = 40 deals</code>

                      <strong>Required opportunities at a stage</strong>

                      <p>
                        Revenue target ÷ (Average deal size × Stage yield)
                      </p>

                      <code>40 ÷ 0.90 ≈ 45 opportunities</code>

                      <button
                        className="gsp-btn"
                        onClick={() => setCalculator(true)}
                      >
                        Calculate your sales targets
                      </button>
                    </div>
                  )}
                </div>
              ))}

              <CalculatorCard onOpen={() => setCalculator(true)} />
            </section>

            {/* ================= PIPELINE REVIEW ================= */}

            <section id="gsp-review">
              <h2>How to Run a Sales Pipeline Review</h2>

              <p>
                A pipeline review should focus on real deal
                movement, potential roadblocks, and clear
                responsibilities for the next action.
              </p>

              <PipelineSteps items={reviewSteps} />

              <h3>Sales Pipeline Reviews vs. Sales Forecast Reviews</h3>

              <div className="gsp-comparison">
                <div>
                  <h4>Pipeline Review</h4>
                  <p>Focuses on deal momentum, quality, bottlenecks, and next actions.</p>
                </div>

                <div>
                  <h4>Forecast Review</h4>
                  <p>Focuses on expected revenue, closing dates, and confidence in projected sales.</p>
                </div>
              </div>

              <div className="gsp-tip">
                <strong>Remember:</strong>
                <p>
                  Pipeline reviews determine how opportunities
                  move forward. Forecast reviews estimate what
                  the business expects to close.
                </p>
              </div>
            </section>

            {/* ================= PIPELINE CLEANUP ================= */}

            <section id="gsp-clean">
              <h2>How to Clean Up Your Sales Pipeline</h2>

              <p>
                Keep your CRM as a reliable source of information.
                Regular cleanup helps ensure deal values, stages,
                contacts, and expected closing dates reflect reality.
              </p>

              <ImagePlaceholder label="Sales pipeline cleanup checklist" />

              <PipelineSteps items={cleanSteps} />

              <div className="gsp-tip">
                <strong>Pro tip:</strong>
                <p>
                  Use automation to support follow-up reminders,
                  data entry, re-engagement sequences, and tasks
                  for opportunities without a scheduled next step.
                </p>

                <Link to="/sales-automation">
                  Explore Sales Automation →
                </Link>
              </div>
            </section>

            {/* ================= PIPELINE METRICS ================= */}

            <section id="gsp-metrics">
              <h2>
                Sales Pipeline Analysis: Key Sales Pipeline Metrics to Track
              </h2>

              <p>
                These six key indicators help sales teams measure
                pipeline health, improve performance, and prepare
                more reliable forecasts.
              </p>

              {metrics.map(([title, description, formula], index) => (
                <div className="gsp-metric" key={title}>
                  <h3>{index + 1}. {title}</h3>
                  <p>{description}</p>
                  <div className="gsp-metric-formula">
                    {formula}
                  </div>
                </div>
              ))}

              <div className="gsp-formula">
                <h3>Sales Pipeline Velocity Example</h3>

                <p>Number of opportunities: 50</p>
                <p>Win rate: 40%</p>
                <p>Average deal size: $10,000</p>
                <p>Sales cycle length: 70 days</p>

                <strong>
                  {(50 * 0.4 * 10000 / 70).toLocaleString("en-US", {
                    style: "currency",
                    currency: "USD"
                  })} per day
                </strong>

                <button
                  className="gsp-btn"
                  onClick={() => setCalculator(true)}
                >
                  Open Sales Metrics Calculator
                </button>
              </div>

              <CalculatorCard onOpen={() => setCalculator(true)} />
            </section>

            {/* ================= PIPELINE TEMPLATE ================= */}

            <section id="gsp-template">
              <h2>An Easy Sales Pipeline Template</h2>

              <p>
                A sales pipeline template helps you organize
                opportunities, expected deal values, close
                probabilities, owners, and next steps.
              </p>

              <div className="gsp-table-wrap">
                <table className="gsp-table gsp-template-table">
                  <thead>
                    <tr>
                      <th>Deal</th>
                      <th>Stage</th>
                      <th>Value</th>
                      <th>Probability</th>
                      <th>Weighted Value</th>
                    </tr>
                  </thead>

                  <tbody>
                    {[
                      ["Northstar Analytics", "Qualified", 10000, 60],
                      ["Juniper Works", "Proposal", 15000, 75],
                      ["Atlas Freight", "Negotiation", 20000, 90]
                    ].map(([deal, stage, value, probability]) => (
                      <tr key={deal}>
                        <td>{deal}</td>
                        <td>{stage}</td>
                        <td>${value.toLocaleString("en-US")}</td>
                        <td>{probability}%</td>
                        <td>
                          ${(value * probability / 100).toLocaleString("en-US")}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <button
                className="gsp-btn"
                onClick={downloadPipeline}
              >
                Download Free Sales Pipeline Template
              </button>

              <h3>Sales Pipeline Report</h3>

              <p>A useful sales pipeline report includes:</p>

              <ul>
                <li>Number of opportunities in the pipeline.</li>
                <li>Expected opportunity values.</li>
                <li>Estimated close date for each opportunity.</li>
                <li>Pipeline performance and growth over time.</li>
              </ul>

              <Link to="/dashboard-reporting">
                Explore Dashboard & Reporting Software →
              </Link>
            </section>

            {/* ================= CONCLUSION ================= */}

            <section id="gsp-ready">
              <h2>Ready for sales pipeline management?</h2>

              <p>
                Build pipeline stages around customer decisions,
                maintain accurate CRM data, conduct focused
                reviews, and regularly clean up opportunities.
                A healthy pipeline supports better coaching,
                clearer priorities, and more dependable forecasts.
              </p>

              <p className="gsp-editor-note">
                Editor's note: The reference article was originally
                published in June 2017 and subsequently updated.
                This page is an adapted version of the supplied article.
              </p>

              <CalculatorCard onOpen={() => setCalculator(true)} />
            </section>

            {/* ================= AUTHOR ================= */}

            <section className="gsp-author-box">
              <div className="gsp-avatar gsp-avatar-large">MB</div>

              <div>
                <small>AUTHOR</small>
                <h3>Mark Burdon</h3>

                <p>
                  Mark Burdon combines sales experience with
                  writing about CRM, sales technology, AI,
                  telecommunications, fintech, and cloud computing.
                  His background includes sales roles at IBM
                  and other technology companies.
                </p>
              </div>
            </section>

            <div className="gsp-end-share">
              <h3>Don't forget to share this post!</h3>

              <button className="gsp-btn" onClick={copyLink}>
                {copied ? "✓ Link copied" : "Copy article link"}
              </button>

              <Link to="/deals" className="gsp-text-btn">
                ← Back to Deals
              </Link>
            </div>
          </article>
        </div>

        {/* ================= RELATED READING ================= */}

        <section className="gsp-related-section">
          <div className="gsp-wrap">
            <h2>Related Reading</h2>

            <div className="gsp-related-grid">
              {related.map(([title, details, path]) => (
                <article className="gsp-related-card" key={title}>
                  <ImagePlaceholder label="Article image" />

                  <div className="gsp-related-body">
                    <h3>
                      {path ? (
                        <Link to={path}>{title}</Link>
                      ) : (
                        <button onClick={() => setNotice(title)}>
                          {title}
                        </button>
                      )}
                    </h3>

                    <p>{details}</p>

                    {path ? (
                      <Link to={path}>Read more →</Link>
                    ) : (
                      <button
                        className="gsp-text-btn"
                        onClick={() => setNotice(title)}
                      >
                        Read more →
                      </button>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <MarketingFooter />

      {/* ================= CALCULATOR MODAL ================= */}

      {calculator && (
        <SalesCalculator onClose={() => setCalculator(false)} />
      )}

      {/* ================= INFORMATION MODAL ================= */}

      {notice && (
        <div className="gsp-overlay" onClick={() => setNotice("")}>
          <section
            className="gsp-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Information"
            onClick={event => event.stopPropagation()}
          >
            <button
              className="gsp-close"
              aria-label="Close"
              onClick={() => setNotice("")}
              autoFocus
            >
              ×
            </button>

            <h2>Information</h2>
            <p>{notice}</p>

            <button
              className="gsp-btn"
              onClick={() => setNotice("")}
            >
              Close
            </button>
          </section>
        </div>
      )}
    </div>
  );
}