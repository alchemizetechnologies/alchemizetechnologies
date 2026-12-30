import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const features = [
  [
    "Import and associate all of the data that's important to your business.",
    "You do business with more than just contacts. You’re also engaging with companies, closing deals, and resolving tickets. Maybe you even have a custom object or two. Regardless of how you track your data, import enables you to quickly reflect your business processes in Alchemize Technologies. Associate your data across objects to provide additional context and give your team the full picture of who you’re doing business with."
  ],
  [
    "Make data mapping and error validation easy.",
    "Alchemize Technologies’s import tool works up front to auto-map your data to existing properties and surface errors in your spreadsheet before you finish your import. This way, your data can be clean and actionable from the start."
  ],
  [
    "Take action on your data immediately.",
    "Auto-fill missing contact or company information using AI. Fix small formatting issues with data quality tools. Create filtered views for specific reps or spin up automations to take the busy work out of managing your data. Focus less on data management and more on growing your business."
  ]
];

const objects = [
  [
    "Objects",
    "Objects are the primary pieces of information you track in the CRM, including contacts, companies, deals and custom objects. Each object contains individual records — the rows in your spreadsheet. Properties are represented by columns.",
    "Each object has specific properties needed to create new records or find and update existing records. These properties are highlighted in the import mapping guide."
  ],
  [
    "Associations",
    "Associations show relationships between records and give your team additional context across the CRM.",
    "To associate contacts with companies in a single file, include company information on the same row as the contact. For two files, use a common column to create the association. You can also add a label describing the relationship."
  ],
  [
    "Activities",
    "Activities are engagements with CRM records, such as notes on deals, meetings with companies or calls to prospective customers.",
    "You can create and associate activities using the import tool. Once imported, use activities to report on team productivity and identify top performers."
  ]
];

const resources = [
  [
    "Import records and activities",
    "Step-by-step instructions for importing records and activities."
  ],
  [
    "Review and troubleshoot import errors",
    "Learn how to review and resolve import errors."
  ],
  [
    "Imports API",
    "Explore developer documentation for automated imports."
  ]
];

/* ================= UPDATED METHODS ================= */

const methods = [
  [
    "Data Sync",
    "Create a recurring sync between Alchemize Technologies and another tool so data stays up to date across your systems.",
    null
  ],
  [
    "Third-Party Integrations",
    "Platforms such as Import2 and SyncMatters can help migrate data from other CRMs and support more nuanced migration projects.",
    "/thirdpartyintegration"
  ],
  [
    "Alchemize Technologies Technical Consultant",
    "Work with a consultant to navigate your data migration, develop custom solutions and follow best practices.",
    "/technicalconsultant"
  ],
  [
    "API Endpoints",
    "Use APIs to automate data migration and customize ingestion to meet your specific needs.",
    "/apiendpoints"
  ]
];

const faqs = [
  [
    "What data can I migrate into Alchemize Technologies?",
    "Supported objects, properties, associations and activities can be imported, depending on the import type and account capabilities."
  ],
  [
    "Is my data secure during import?",
    "Review the provider’s security documentation, access permissions and data handling policies before importing sensitive information."
  ],
  [
    "Can I import data from multiple CRM systems?",
    "Yes, data from multiple systems can be prepared and mapped to a common CRM structure. Review identifiers and duplicates first."
  ],
  [
    "How long does data import take?",
    "Timing depends on data volume, file preparation, associations and validation requirements."
  ],
  [
    "What happens if I have duplicate records?",
    "Use supported unique identifiers to match existing records and review duplicates before importing."
  ]
];

function Blank({ label }) {
  return (
    <div
      className="crmi-blank"
      role="img"
      aria-label={label}
    >
      {/* Add screenshot here */}
    </div>
  );
}

export default function CrmImport() {
  const [active, setActive] = useState(null);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (!notice) return;

    const key = (e) => {
      if (e.key === "Escape") setNotice("");
    };

    window.addEventListener("keydown", key);

    return () => window.removeEventListener("keydown", key);
  }, [notice]);

  const action = (title) =>
    setNotice(`${title}: this destination has not been connected yet.`);

  const buttons = (
    <div className="crmi-actions">
      <button
        className="crmi-btn"
        onClick={() => window.location.assign("/signup")}
      >
        Get started free
      </button>

      <button
        className="crmi-btn crmi-outline"
        onClick={() => window.location.assign("/demo")}
      >
        Get a demo
      </button>
    </div>
  );

  return (
    <main className="crmi-page">

      {/* ================= BREADCRUMB ================= */}

      <nav
        className="crmi-wrap crmi-breadcrumb"
        aria-label="Breadcrumb"
      >
        <Link to="/">Home</Link>

        <span>›</span>

        <Link to="/fullyintegratedsmartcrm">
          Free CRM
        </Link>

        <span>›</span>

        <span>Importing Data Into Alchemize Technologies</span>
      </nav>

      {/* ================= HERO ================= */}

      <section className="crmi-hero">
        <div className="crmi-wrap crmi-center">
          <p className="crmi-eyebrow">
            Importing Data Into Alchemize Technologies
          </p>

          <h1>
            Import Your CRM Data to Alchemize Technologies in Hours, Not Weeks
          </h1>

          <p>
            Your data moves as fast as your business.
            Migrate contacts, deals, and companies from
            Excel, Salesforce, or another CRM with our
            smart import tools, so you can keep growing
            without missing any opportunities.
          </p>

          {buttons}
        </div>
      </section>

      {/* ================= FEATURES ================= */}

      <section className="crmi-section">
        <div className="crmi-wrap">
          <div className="crmi-center crmi-intro">
            <h2>Why Import into Alchemize Technologies?</h2>

            <p>
              As you work to adopt Alchemize Technologies, one of your first
              tasks will be bringing your data into the CRM.
              Whether you previously ran your business out
              of Excel or used a legacy CRM, import tools
              help move your data quickly and give your team
              accurate, actionable information.
            </p>
          </div>

          {features.map(([title, body], i) => (
            <article
              className={`crmi-feature ${i % 2 ? "crmi-reverse" : ""}`}
              key={title}
            >
              <Blank label={`${title} screenshot space`} />

              <div>
                <h2>{title}</h2>
                <p>{body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ================= IMPORT OBJECTS ================= */}

      <section className="crmi-section crmi-soft">
        <div className="crmi-wrap">
          <div className="crmi-center crmi-intro">
            <h2>What can I import into Alchemize Technologies?</h2>

            <p>
              Understand the data model to match your existing
              business processes to the CRM. For help formatting
              files, review the import instructions and example files.
            </p>
          </div>

          {objects.map(([title, a, b], i) => (
            <article
              className={`crmi-feature ${i % 2 ? "crmi-reverse" : ""}`}
              key={title}
            >
              <Blank label={`${title} illustration space`} />

              <div>
                <h2>{title}</h2>
                <p>{a}</p>
                <p>{b}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ================= RELATED RESOURCES ================= */}

      <section className="crmi-section">
        <div className="crmi-wrap">
          <div className="crmi-center crmi-intro">
            <h2>Related Resources</h2>

            <p>
              Moving to a new CRM might seem intimidating.
              Preserve your organization's vital historical
              data with these helpful import resources.
            </p>
          </div>

          <div className="crmi-cards">
            {resources.map(([title, body]) => (
              <article className="crmi-card" key={title}>
                <h3>{title}</h3>

                <p>{body}</p>

                <button
                  className="crmi-text"
                  onClick={() => action(title)}
                >
                  Read more →
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================= UPDATED MIGRATION METHODS ================= */}

      <section className="crmi-section crmi-soft">
        <div className="crmi-wrap">
          <div className="crmi-center crmi-intro">
            <h2>
              Other methods for migrating your data into Alchemize Technologies.
            </h2>

            <p>
              Consider your technical resources, where data
              currently resides, and whether you need to sync
              between systems when choosing a migration method.
            </p>
          </div>

          <div className="crmi-methods">
            {methods.map(([title, body, path]) => (
              <article
                className="crmi-card"
                key={title}
              >
                <h3>
                  {path ? (
                    <Link
                      to={path}
                      className="crmi-method-title"
                    >
                      {title}
                    </Link>
                  ) : (
                    title
                  )}
                </h3>

                <p>{body}</p>

                {path ? (
                  <Link
                    className="crmi-text"
                    to={path}
                  >
                    Learn more →
                  </Link>
                ) : (
                  <button
                    className="crmi-text"
                    onClick={() => action(title)}
                  >
                    Learn more →
                  </button>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FAQs ================= */}

      <section className="crmi-section">
        <div className="crmi-wrap">
          <h2 className="crmi-center">
            Frequently Asked Questions
          </h2>

          <div className="crmi-faq">
            {faqs.map(([q, a], i) => (
              <article key={q}>
                <button
                  type="button"
                  aria-expanded={active === i}
                  aria-controls={`crmi-answer-${i}`}
                  onClick={() =>
                    setActive(active === i ? null : i)
                  }
                >
                  {q}

                  <span>
                    {active === i ? "−" : "+"}
                  </span>
                </button>

                <div
                  id={`crmi-answer-${i}`}
                  hidden={active !== i}
                >
                  <p>{a}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="crmi-center crmi-intro">
            <p>
              Our import tools are designed to handle everything
              from simple contact lists to complex multi-system
              migrations.
            </p>

            <p>
              Need help with your specific import situation?{" "}

              <button
                className="crmi-text"
                onClick={() => action("Import knowledge base")}
              >
                Visit our import knowledge base.
              </button>
            </p>
          </div>
        </div>
      </section>

      {/* ================= BOTTOM CTA ================= */}

      <section className="crmi-section crmi-hero crmi-center">
        <div className="crmi-wrap">
          <h2>Get started with CRM import</h2>

          {buttons}

          <Link
            className="crmi-text"
            to="/fullyintegratedsmartcrm"
          >
            ← Back to Free CRM
          </Link>
        </div>
      </section>

      {/* ================= MODAL ================= */}

      {notice && (
        <div
          className="crmi-overlay"
          onClick={() => setNotice("")}
        >
          <section
            className="crmi-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Information"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              autoFocus
              onClick={() => setNotice("")}
              aria-label="Close"
            >
              ×
            </button>

            <p>{notice}</p>
          </section>
        </div>
      )}
    </main>
  );
}