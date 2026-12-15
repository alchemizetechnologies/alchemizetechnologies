import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import MarketingFooter from "../shared/MarketingFooter";

const habits = [
  {
    id: "pf-prospecting",
    title: "Block time for prospecting every day.",
    description:
      "A healthy sales pipeline starts with consistent prospecting. Set aside dedicated time each day to identify new opportunities and connect with potential customers. Do not let end-of-month closing activities completely replace prospecting.",
    points: [
      "Reserve a dedicated time slot for prospecting.",
      "Identify prospects that match your ideal customer profile.",
      "Use outbound, inbound, referrals, and partner channels.",
      "Track new qualified opportunities."
    ],
    tip:
      "Treat prospecting as a regular part of your working day rather than an activity you only do when the pipeline is empty.",
    link: "/prospecting-agent",
    action: "Explore AI Prospecting Agent"
  },
  {
    id: "pf-qualification",
    title: "Qualify your leads before moving them forward.",
    description:
      "Not every prospect is a suitable opportunity. Review customer needs, budget, buying authority, and expected timelines before adding prospects to your active sales pipeline.",
    points: [
      "Confirm the prospect's business requirements.",
      "Identify decision-makers and budget owners.",
      "Use BANT qualification criteria.",
      "Move unsuitable or early-stage prospects into nurture."
    ],
    tip:
      "Focus your time on customers who have a genuine business need and a realistic path toward purchasing.",
    link: "/lead-management",
    action: "Explore Lead Management"
  },
  {
    id: "pf-followup",
    title: "Follow up with prospects consistently.",
    description:
      "Consistent follow-up helps maintain momentum and prevents opportunities from becoming stagnant. Every interaction should provide value and help move the customer toward a meaningful next step.",
    points: [
      "Respond to inbound inquiries promptly.",
      "Use a combination of email, phone, and social channels.",
      "Share useful case studies and relevant resources.",
      "Agree on a specific next action and date."
    ],
    tip:
      "Avoid sending repetitive messages that provide no new information. Make each follow-up useful to the customer.",
    link: "/sales-automation",
    action: "Explore Sales Automation"
  },
  {
    id: "pf-crm",
    title: "Keep your CRM records up to date.",
    description:
      "Accurate CRM information gives sales representatives and managers a reliable view of their pipeline. Update customer records as new information becomes available instead of relying on outdated notes.",
    points: [
      "Update contact and company information.",
      "Record the latest customer interactions.",
      "Review deal amounts and expected closing dates.",
      "Keep deal ownership and next steps accurate."
    ],
    tip:
      "Maintain your CRM as a single source of truth for customer information and sales opportunities.",
    link: "/contactmanagement",
    action: "Explore Contact Management"
  },
  {
    id: "pf-priorities",
    title: "Prioritize high-value opportunities.",
    description:
      "Balance your time between smaller opportunities that can close quickly and larger opportunities that require a longer sales cycle. Review deal quality, engagement, and customer readiness before deciding where to focus.",
    points: [
      "Identify deals with realistic closing timelines.",
      "Review opportunities with the strongest buying signals.",
      "Address important customer objections early.",
      "Balance immediate wins with long-term opportunities."
    ],
    tip:
      "Use deal scores and pipeline insights alongside your own understanding of the customer.",
    link: "/deal-scoring",
    action: "Explore Deal Scoring"
  },
  {
    id: "pf-cleanup",
    title: "Review and clean your pipeline regularly.",
    description:
      "A large pipeline is not necessarily a healthy pipeline. Review stagnant opportunities, missing next steps, and deals that no longer meet your qualification requirements.",
    points: [
      "Identify opportunities without recent activity.",
      "Review deals that remain in one stage for too long.",
      "Requalify prospects when circumstances change.",
      "Move inactive opportunities to nurture or close them out."
    ],
    tip:
      "Do not keep an opportunity active simply because you hope it will close. Use customer actions and clear stage criteria.",
    link: "/deal-pipeline",
    action: "Explore Customized Deal Pipelines"
  },
  {
    id: "pf-metrics",
    title: "Track your sales activities and pipeline metrics.",
    description:
      "Monitoring sales activities helps you understand whether your daily work supports your revenue targets. Use meaningful metrics to identify bottlenecks, improve conversion rates, and plan future activities.",
    points: [
      "Track newly qualified leads and opportunities.",
      "Monitor conversion rates and sales win rates.",
      "Review average deal size and sales cycle length.",
      "Measure pipeline coverage and opportunity movement."
    ],
    tip:
      "Focus on measurable activities you can control and use weekly reviews to improve your sales process.",
    link: "/guidesalespipeline",
    action: "Read the Sales Pipeline Guide"
  }
];

const relatedReading = [
  {
    title: "A Guide on Sales Pipelines",
    description:
      "Learn how to build, review, and maintain a healthy sales pipeline.",
    category: "Sales Pipeline",
    path: "/guidesalespipeline"
  },
  {
    title: "Explore Customized Deal Pipelines",
    description:
      "Understand how to organize opportunities and customize deal stages.",
    category: "Sales Management",
    path: "/deal-pipeline"
  },
  {
    title: "Sales Pipeline Visibility",
    description:
      "Identify pipeline bottlenecks and improve visibility into sales activities.",
    category: "Sales Analytics",
    path: "/sales-pipeline-visibility"
  }
];

const metrics = [
  [
    "Qualified Leads",
    "Track the number of new prospects that meet your qualification criteria."
  ],
  [
    "Conversion Rate",
    "Measure how many prospects advance through your sales stages."
  ],
  [
    "Win Rate",
    "Understand the percentage of opportunities that become successful sales."
  ],
  [
    "Average Deal Size",
    "Measure the average revenue generated per won deal."
  ],
  [
    "Sales Cycle Length",
    "Monitor how long opportunities take to become customers."
  ],
  [
    "Pipeline Velocity",
    "Estimate how quickly revenue moves through your sales pipeline."
  ]
];

const checklistItems = [
  "Complete your daily prospecting activities.",
  "Qualify new leads and verify customer fit.",
  "Follow up with active prospects.",
  "Update CRM records and next steps.",
  "Prioritize opportunities that need attention.",
  "Review stagnant deals and pipeline health.",
  "Review sales activity and performance metrics."
];

const storageKey = "alchemize-pipeline-full-checklist";

function getLocalDate() {
  const now = new Date();

  return [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0")
  ].join("-");
}

function getSavedChecklist() {
  try {
    const saved = JSON.parse(
      localStorage.getItem(storageKey) || "null"
    );

    if (
      saved &&
      saved.date === getLocalDate() &&
      Array.isArray(saved.items)
    ) {
      return [...new Set(saved.items)].filter(
        index =>
          Number.isInteger(index) &&
          index >= 0 &&
          index < checklistItems.length
      );
    }

    return [];
  } catch {
    return [];
  }
}

function Blank({ label, className = "" }) {
  return (
    <div
      className={`pf-blank ${className}`}
      role="img"
      aria-label={label}
    >
      {/* Add your image here */}
      <span>{label}</span>
    </div>
  );
}

function downloadChecklist() {
  const text = [
    "DAILY SALES PIPELINE CHECKLIST",
    "",
    ...checklistItems.map(
      (item, index) => `[ ] ${index + 1}. ${item}`
    )
  ].join("\n");

  const blob = new Blob(
    [text],
    { type: "text/plain;charset=utf-8" }
  );

  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");

  anchor.href = url;
  anchor.download = "daily-sales-pipeline-checklist.txt";

  document.body.appendChild(anchor);

  anchor.click();
  anchor.remove();

  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function PipelineFull() {
  const [contrast, setContrast] = useState(false);
  const [search, setSearch] = useState("");
  const [showContents, setShowContents] = useState(true);
  const [checked, setChecked] = useState(getSavedChecklist);
  const [copied, setCopied] = useState(false);
  const [modal, setModal] = useState("");
  const [activeSection, setActiveSection] = useState(
    "pf-introduction"
  );

  const contents = [
    ["pf-introduction", "Introduction"],

    ...habits.map((habit, index) => [
      habit.id,
      `${index + 1}. ${habit.title}`
    ]),

    ["pf-checklist", "Daily Sales Pipeline Checklist"],
    ["pf-performance", "Sales Pipeline Metrics"],
    ["pf-conclusion", "Keep your sales pipeline full"]
  ];

  const progress = Math.round(
    checked.length / checklistItems.length * 100
  );

  const searchResults = contents.filter(([, title]) =>
    title.toLowerCase().includes(
      search.toLowerCase().trim()
    )
  );

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(
        storageKey,
        JSON.stringify({
          date: getLocalDate(),
          items: checked
        })
      );
    } catch {
      // Checklist still works if storage is unavailable.
    }
  }, [checked]);

  useEffect(() => {
    const close = event => {
      if (event.key === "Escape") {
        setModal("");
      }
    };

    window.addEventListener("keydown", close);

    return () => {
      window.removeEventListener("keydown", close);
    };
  }, []);

  useEffect(() => {
    if (!copied) return;

    const timer = setTimeout(
      () => setCopied(false),
      2000
    );

    return () => clearTimeout(timer);
  }, [copied]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-15% 0px -65% 0px",
        threshold: 0
      }
    );

    document
      .querySelectorAll(".pf-article section[id]")
      .forEach(section => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const toggleChecklist = index => {
    setChecked(previous =>
      previous.includes(index)
        ? previous.filter(item => item !== index)
        : [...previous, index]
    );
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(
        window.location.href
      );

      setCopied(true);
    } catch {
      setModal(
        "Unable to copy automatically. Please copy the URL from your browser."
      );
    }
  };

  const scrollToChecklist = () => {
    document
      .getElementById("pf-checklist")
      ?.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
  };

  return (
    <div
      className={`pf-page ${
        contrast ? "pf-contrast" : ""
      }`}
    >

      <a href="#pf-main" className="pf-skip">
        Skip to content
      </a>

      {/* ================= HEADER ================= */}

      <header className="pf-header">

        <div className="pf-wrap pf-topbar">

          <span>English</span>

          <button
            type="button"
            aria-pressed={contrast}
            onClick={() => setContrast(value => !value)}
          >
            High Contrast
          </button>

          <button
            type="button"
            onClick={() =>
              setModal("Login page is not connected yet.")
            }
          >
            Log in
          </button>

        </div>

        <nav className="pf-wrap pf-nav">

          <Link to="/" className="pf-logo">
            Alchemize
          </Link>

          <a href="#pf-main">Blogs</a>

          <a href="#pf-introduction">Topics</a>

          <a href="#pf-performance">Insights</a>

          <Link to="/fullyintegratedsmartcrm">
            Products
          </Link>

          <div className="pf-search">

            <input
              type="search"
              placeholder="Search HubSpot's blog"
              aria-label="Search article sections"
              value={search}
              onChange={event =>
                setSearch(event.target.value)
              }
            />

            {search.trim() && (

              <div className="pf-search-results">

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
            className="pf-btn"
          >
            Get started free
          </Link>

        </nav>

      </header>

      <main id="pf-main">

        {/* ================= BREADCRUMB ================= */}

        <nav
          className="pf-wrap pf-breadcrumb"
          aria-label="Breadcrumb"
        >

          <Link to="/">Home</Link>

          <span>›</span>

          <Link to="/sales">Sales</Link>

          <span>›</span>

          <Link to="/deals">Deals</Link>

          <span>›</span>

          <span>Daily Sales Pipeline Habits</span>

        </nav>

        {/* ================= HERO ================= */}

        <section className="pf-hero">

          <div className="pf-wrap pf-hero-grid">

            <div className="pf-hero-content">

              <div className="pf-tags">

                <span>Sales Enablement</span>

                <span>Sales Pipeline</span>

              </div>

              <h1>
                7 Daily Habits to Keep Your Pipeline Full
              </h1>

              <p className="pf-hero-description">
                Build consistent sales habits, maintain a
                healthy pipeline, and create more opportunities
                to close deals.
              </p>

              <div className="pf-author">

                <div className="pf-avatar">A</div>

                <div>

                  <strong>Alchemize Sales Resources</strong>

                  <p>
                    Adapted from the supplied sales pipeline guide
                  </p>

                </div>

              </div>

              <div className="pf-share">

                <button
                  type="button"
                  onClick={copyLink}
                >
                  {copied ? "✓ Copied" : "Copy article link"}
                </button>

                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                    window.location.href
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Share on LinkedIn
                </a>

              </div>

            </div>

            <div className="pf-hero-card">

              <div className="pf-dashboard">

                <div className="pf-dashboard-header">

                  <strong>Sales Pipeline</strong>

                  <span>Example overview</span>

                </div>

                {[
                  ["Prospecting", 95],
                  ["Qualified", 75],
                  ["Proposal", 55],
                  ["Negotiation", 38],
                  ["Closed Won", 25]
                ].map(([title, value]) => (

                  <div
                    className="pf-dashboard-row"
                    key={title}
                  >

                    <span>{title}</span>

                    <div className="pf-dashboard-track">

                      <div
                        style={{ width: `${value}%` }}
                      />

                    </div>

                  </div>

                ))}

              </div>

              <h3>FREE DAILY SALES CHECKLIST</h3>

              <p>
                Create a consistent routine to manage
                your sales activities.
              </p>

              <button
                type="button"
                className="pf-btn"
                onClick={scrollToChecklist}
              >
                Access Now
              </button>

            </div>

          </div>

        </section>

        {/* ================= ARTICLE LAYOUT ================= */}

        <div className="pf-wrap pf-layout">

          {/* ================= SIDEBAR ================= */}

          <aside className="pf-sidebar">

            <div className="pf-sidebar-box">

              <button
                type="button"
                className="pf-toc-title"
                aria-expanded={showContents}
                onClick={() =>
                  setShowContents(value => !value)
                }
              >

                Table of Contents

                <span>
                  {showContents ? "−" : "+"}
                </span>

              </button>

              {showContents && (

                <nav aria-label="Table of contents">

                  {contents.map(([id, title]) => (

                    <a
                      key={id}
                      className={
                        activeSection === id
                          ? "pf-toc-active"
                          : ""
                      }
                      href={`#${id}`}
                      onClick={() => setActiveSection(id)}
                    >
                      {title}
                    </a>

                  ))}

                </nav>

              )}

            </div>

            <div className="pf-sidebar-box">

              <h3>Related Reading</h3>

              {relatedReading.map(item => (

                <div
                  className="pf-sidebar-resource"
                  key={item.title}
                >

                  <Link to={item.path}>
                    {item.title}
                  </Link>

                  <small>{item.category}</small>

                </div>

              ))}

            </div>

            <div className="pf-sidebar-cta">

              <h3>Keep your pipeline moving.</h3>

              <p>
                Build productive daily sales habits
                with a practical checklist.
              </p>

              <button
                type="button"
                className="pf-btn"
                onClick={scrollToChecklist}
              >
                Start Checklist
              </button>

            </div>

          </aside>

          {/* ================= ARTICLE ================= */}

          <article className="pf-article">

            <section id="pf-introduction">

              <p>
                Keeping a sales pipeline full requires more
                than adding opportunities whenever sales
                activity slows down. Consistency, effective
                qualification, and accurate CRM information
                help create a healthier sales process.
              </p>

              <p>
                When sales representatives focus only on
                closing current deals, prospecting can become
                a lower priority. This can leave the next
                month or quarter with fewer opportunities.
              </p>

              <p>
                The following seven habits bring together
                practical recommendations from the supplied
                sales pipeline guide.
              </p>

              <Blank
                label="Sales pipeline management"
                className="pf-main-image"
              />

              <div className="pf-summary-box">

                <h2>7 Daily Sales Habits</h2>

                <ol>

                  {habits.map(habit => (

                    <li key={habit.id}>

                      <a href={`#${habit.id}`}>
                        {habit.title}
                      </a>

                    </li>

                  ))}

                </ol>

              </div>

            </section>

            {/* ================= SEVEN HABITS ================= */}

            {habits.map((habit, index) => (

              <section
                id={habit.id}
                className="pf-habit-section"
                key={habit.id}
              >

                <div className="pf-habit-number">

                  {String(index + 1).padStart(2, "0")}

                </div>

                <h2>
                  {index + 1}. {habit.title}
                </h2>

                <p>{habit.description}</p>

                <h3>What you should do:</h3>

                <ul className="pf-point-list">

                  {habit.points.map(point => (

                    <li key={point}>

                      <span aria-hidden="true">✓</span>

                      <span>{point}</span>

                    </li>

                  ))}

                </ul>

                <div className="pf-tip">

                  <strong>Pro tip:</strong>

                  <p>{habit.tip}</p>

                </div>

                <Link
                  to={habit.link}
                  className="pf-text-btn"
                >

                  {habit.action} →

                </Link>

                {index === 2 && (

                  <div className="pf-inline-cta">

                    <div className="pf-cta-icon">✓</div>

                    <div>

                      <h3>Stay consistent with your sales activities.</h3>

                      <p>
                        Use the free daily sales checklist
                        to organize your work.
                      </p>

                      <button
                        type="button"
                        className="pf-btn"
                        onClick={scrollToChecklist}
                      >
                        Get Your Free Checklist
                      </button>

                    </div>

                  </div>

                )}

              </section>

            ))}

            {/* ================= DAILY CHECKLIST ================= */}

            <section id="pf-checklist">

              <h2>Daily Sales Pipeline Checklist</h2>

              <p>
                Track your daily sales habits and monitor
                how many activities you have completed.
              </p>

              <div className="pf-checklist">

                <div className="pf-checklist-head">

                  <div>

                    <h3>Today's sales activities</h3>

                    <p>
                      {checked.length} of {checklistItems.length}
                      {" "}activities completed
                    </p>

                  </div>

                  <strong>{progress}%</strong>

                </div>

                <div
                  className="pf-progress"
                  role="progressbar"
                  aria-label="Checklist completion"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={progress}
                >

                  <div
                    style={{ width: `${progress}%` }}
                  />

                </div>

                <div className="pf-checklist-items">

                  {checklistItems.map((item, index) => (

                    <label
                      key={item}
                      className={
                        checked.includes(index)
                          ? "pf-checked"
                          : ""
                      }
                    >

                      <input
                        type="checkbox"
                        checked={checked.includes(index)}
                        onChange={() =>
                          toggleChecklist(index)
                        }
                      />

                      <span>{item}</span>

                    </label>

                  ))}

                </div>

                {progress === 100 && (

                  <div
                    className="pf-completed"
                    role="status"
                  >
                    ✓ All daily activities completed!
                  </div>

                )}

                <div className="pf-checklist-actions">

                  <button
                    type="button"
                    className="pf-btn"
                    onClick={downloadChecklist}
                  >
                    Download Checklist
                  </button>

                  <button
                    type="button"
                    className="pf-outline-btn"
                    onClick={() => setChecked([])}
                  >
                    Reset Checklist
                  </button>

                </div>

                <small>
                  Progress is saved locally in your browser.
                  A fresh checklist loads on a new day.
                </small>

              </div>

            </section>

            {/* ================= SALES METRICS ================= */}

            <section id="pf-performance">

              <h2>Sales Pipeline Metrics to Track</h2>

              <p>
                Use these metrics to understand the quality
                of your pipeline and whether your sales
                activities support your business goals.
              </p>

              <div className="pf-metrics-grid">

                {metrics.map(([title, description], index) => (

                  <article
                    className="pf-metric-card"
                    key={title}
                  >

                    <span className="pf-metric-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <h3>{title}</h3>

                    <p>{description}</p>

                  </article>

                ))}

              </div>

              <div className="pf-inline-cta">

                <div className="pf-cta-icon">%</div>

                <div>

                  <h3>Free Sales Metrics Calculator</h3>

                  <p>
                    Calculate average deal size, win rate,
                    pipeline velocity, and revenue targets.
                  </p>

                  <Link
                    className="pf-btn"
                    to="/guidesalespipeline"
                  >
                    Access Sales Metrics Calculator
                  </Link>

                </div>

              </div>

            </section>

            {/* ================= CONCLUSION ================= */}

            <section id="pf-conclusion">

              <h2>Keep your sales pipeline full.</h2>

              <p>
                Maintaining a healthy sales pipeline depends
                on consistent prospecting, accurate records,
                effective follow-up, and regular reviews.
                Focus on meaningful customer progress rather
                than simply increasing the number of deals.
              </p>

              <p>
                Build these activities into your routine and
                use pipeline insights to understand where
                your sales process needs improvement.
              </p>

              <div className="pf-final-cta">

                <h2>Take control of your sales pipeline.</h2>

                <p>
                  Explore tools to manage opportunities,
                  track sales activities, and close more deals.
                </p>

                <Link
                  to="/deals"
                  className="pf-btn"
                >
                  Explore Pipeline Management Software
                </Link>

              </div>

              <p className="pf-editor-note">
                This article is an original seven-habit
                adaptation of the supplied comprehensive
                sales pipeline guide, rather than a reproduction
                of a separate seven-habits article.
              </p>

            </section>

            {/* ================= AUTHOR ================= */}

            <section className="pf-author-box">

              <div className="pf-avatar pf-avatar-large">
                A
              </div>

              <div>

                <small>SALES RESOURCES</small>

                <h3>Alchemize Sales Resources</h3>

                <p>
                  Practical guides about sales processes,
                  CRM, lead management, automation, and
                  pipeline performance.
                </p>

              </div>

            </section>

            <div className="pf-end-share">

              <h3>Don't forget to share this post!</h3>

              <button
                type="button"
                className="pf-btn"
                onClick={copyLink}
              >
                {copied ? "✓ Link copied" : "Copy article link"}
              </button>

              <Link
                className="pf-text-btn"
                to="/deals"
              >
                ← Back to Deals
              </Link>

            </div>

          </article>

        </div>

        {/* ================= RELATED READING ================= */}

        <section className="pf-related-section">

          <div className="pf-wrap">

            <h2>Related Reading</h2>

            <div className="pf-related-grid">

              {relatedReading.map(item => (

                <article
                  className="pf-related-card"
                  key={item.title}
                >

                  <Link
                    to={item.path}
                    aria-label={item.title}
                  >

                    <Blank
                      label={item.category}
                      className="pf-related-image"
                    />

                  </Link>

                  <div className="pf-related-body">

                    <span className="pf-category">
                      {item.category}
                    </span>

                    <h3>

                      <Link to={item.path}>
                        {item.title}
                      </Link>

                    </h3>

                    <p>{item.description}</p>

                    <Link
                      className="pf-text-btn"
                      to={item.path}
                    >
                      Read more →
                    </Link>

                  </div>

                </article>

              ))}

            </div>

          </div>

        </section>

      </main>

      {/* ================= FOOTER ================= */}

      <MarketingFooter />

      {/* ================= INFORMATION MODAL ================= */}

      {modal && (

        <div
          className="pf-overlay"
          onClick={() => setModal("")}
        >

          <section
            className="pf-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Information"
            onClick={event => event.stopPropagation()}
          >

            <button
              type="button"
              autoFocus
              aria-label="Close"
              className="pf-close"
              onClick={() => setModal("")}
            >
              ×
            </button>

            <h2>Information</h2>

            <p>{modal}</p>

            <button
              type="button"
              className="pf-btn"
              onClick={() => setModal("")}
            >
              Close
            </button>

          </section>

        </div>

      )}

    </div>
  );
}