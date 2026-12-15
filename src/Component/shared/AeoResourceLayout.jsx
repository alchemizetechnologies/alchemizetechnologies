
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const companyName = "Alchemize Technologies";

/* ==================================================
   EXISTING RESOURCE LAYOUT
================================================== */

export function ResourceLayout({
  children,
  academy = false,
  brand = "Tools",
}) {
  const [contrast, setContrast] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main
      className={`aer-page${contrast ? " aer-contrast" : ""}`}
    >
      <header className="aer-header">
        <div className="aer-container aer-utility">
          <a href="#aer-main">Skip to content</a>

          <select
            aria-label="Select your language"
            defaultValue="English"
          >
            <option>English</option>
          </select>

          <label>
            <input
              type="checkbox"
              checked={contrast}
              onChange={(e) =>
                setContrast(e.target.checked)
              }
            />
            High contrast
          </label>

          <Link to="/">Log in</Link>
        </div>

        <div className="aer-container aer-nav">
          <Link className="aer-brand" to="/">
            Alchemize Technologies{" "}
            {academy ? "Academy" : brand}
          </Link>

          <nav aria-label="Resource navigation">
            <Link to="/aeo-guide">AEO Guide</Link>

            <Link to="/aeo">AEO Software</Link>

            {academy && (
              <>
                <Link to="/academy-course">
                  Explore Academy
                </Link>

                <Link to="/academy-course">
                  Sign up for free courses
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>

      <div className="aer-container aer-crumb">
        <Link to="/aeo-guide">AEO Guide</Link>

        <span>›</span>

        <span>
          {academy ? "Library" : "Related Resources"}
        </span>
      </div>

      <div id="aer-main">{children}</div>

      <footer className="aer-footer">
        <div className="aer-container">
          <strong>Alchemize Technologies</strong>

          <p>
            Copyright © 2026 Alchemize Technologies.
          </p>

          <nav aria-label="Resource footer">
            <Link to="/aeo-guide">
              Back to AEO Guide
            </Link>

            <Link to="/aeo">AEO Software</Link>

            <Link to="/aeo-case-study">
              AEO Case Study
            </Link>

            <Link to="/compare-aeo-tools">
              Compare AEO Tools
            </Link>

            <Link to="/">Home</Link>
          </nav>

          <small>
            Reference layout: Legal Center · Privacy
            Policy · Security · Website Accessibility ·
            Manage Cookies
          </small>
        </div>
      </footer>
    </main>
  );
}

/* ==================================================
   EXISTING FAQ COMPONENT
================================================== */

export function FAQ({ items }) {
  return (
    <section className="aer-section aer-faq">
      <div className="aer-container">
        <h2>Frequently Asked Questions</h2>

        {items.map(([question, answer]) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

/* ==================================================
   EXISTING VISUAL COMPONENT
================================================== */

export function Visual({
  title,
  rows,
  label = "ILLUSTRATIVE PREVIEW",
}) {
  return (
    <div className="aer-visual">
      <div className="aer-window">
        <span>● ● ●</span>
        <strong>{title}</strong>
      </div>

      <div className="aer-visual-body">
        <small>{label}</small>

        <h3>{title}</h3>

        {rows.map(([text, value], index) => (
          <div
            className="aer-visual-row"
            key={text}
          >
            <span>{text}</span>

            <strong>{value}</strong>

            <div>
              <i
                style={{
                  width: `${Math.max(
                    20,
                    90 - index * 19
                  )}%`,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ==================================================
   EXISTING REFERENCE NOTE
================================================== */

export function ReferenceNote({ children }) {
  return (
    <p className="aer-note">
      {children ||
        "Adapted from the supplied reference. Product features and statistics are not independently verified for Alchemize Technologies."}
    </p>
  );
}

/* ==================================================
   EXISTING SUMMARY ACCESS COMPONENT
================================================== */

export function SummaryAccess({
  title,
  children,
  button = "Access the report",
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="aer-access">
      <button
        className="aer-btn"
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? "Close preview" : button}
      </button>

      {open && (
        <div className="aer-access-panel">
          <h3>{title}</h3>

          {children}

          <ReferenceNote>
            The original downloadable publication was
            not supplied. This is a preview of the
            provided landing-page content, not the full
            report or guide.
          </ReferenceNote>
        </div>
      )}
    </div>
  );
}

/* ==================================================
   NEW AEO RESOURCE FOOTER DATA
================================================== */

const footerColumns = [
  [
    "Popular Features",
    [
      "All Products and Features",
      "Alchemize Technologies AEO",
      "Free Meeting Scheduler App",
      "Email Tracking Software",
      "AI Content Writer",
      "AI Website Generator",
      "Email Marketing Software",
      "Lead Management Software",
      "AI Prospecting Agent",
      "Free Website Builder",
      "Free Landing Page Builder",
      "Free Online Form Builder",
      "Free Chatbot Builder",
      "Free Live Chat Software",
      "Marketing Analytics",
      "Breeze Assistant",
      "Free Web Hosting",
    ],
  ],
  [
    "Free Tools",
    [
      "See All Free Business Tools",
      "AI Search Grader",
      "AI Search Sensor",
      "Make My Persona",
      "Email Signature Generator",
      "Free Business Templates",
      "Software Comparisons Library",
      "Website Templates",
      "Connector for Claude",
    ],
  ],
  [
    "Company",
    [
      "About Us",
      "Careers",
      "Management Team",
      "Board of Directors",
      "Investor Relations",
      "Blog",
      "Sustainability",
      "Contact Us",
    ],
  ],
  [
    "Customers",
    [
      "Customer Support",
      "Join a Local User Group",
    ],
  ],
  [
    "Partners",
    [
      "All Partner Programs",
      "Solutions Partner Program",
      "Technology Partner Program",
      "Alchemize Technologies for Startups",
      "Affiliate Program",
    ],
  ],
];

const footerRoutes = {
  "Alchemize Technologies AEO": "/aeo",
  "AI Search Grader": "/ai-search-grader",
  "AI Content Writer": "/aicontentwriter",
  "Free Live Chat Software": "/livechat",
  "Free Chatbot Builder": "/chatbotbuilder",
  "Free Landing Page Builder": "/landingpages",
  "Software Comparisons Library": "/compare-aeo-tools",
  Blog: "/aeo-case-study",
};

/* ==================================================
   NEW RESOURCE BUTTONS
================================================== */

export function ResourceButtons() {
  return (
    <div className="aeor-buttons">
      <Link
        className="aeor-button"
        to="/aeo#pricing"
      >
        Start your free trial
      </Link>

      <Link
        className="aeor-button aeor-outline"
        to="/aeo#pricing"
      >
        Buy now
      </Link>
    </div>
  );
}

/* ==================================================
   NEW RESOURCE FOOTER
================================================== */

function ResourceFooter() {
  return (
    <footer className="aeor-footer">
      <div className="aeor-wrap">
        <div className="aeor-footer-grid">
          {footerColumns.map(([heading, items]) => (
            <div key={heading}>
              <h3>{heading}</h3>

              {items.map((item) =>
                footerRoutes[item] ? (
                  <Link
                    key={item}
                    to={footerRoutes[item]}
                  >
                    {item}
                  </Link>
                ) : (
                  <span key={item}>{item}</span>
                )
              )}
            </div>
          ))}
        </div>

        <div className="aeor-footer-end">
          <Link to="/">{companyName}</Link>

          <p>
            Copyright © 2026 {companyName}.
          </p>

          <p>
            Legal Center · Privacy Policy · Security ·
            Website Accessibility · Manage Cookies
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ==================================================
   NEW RESOURCE BLOCKS COMPONENT

   Used by:
   1. aeocasestudy.jsx
   2. compareaeotools.jsx
================================================== */

export function ResourceBlocks({ blocks = [] }) {
  return blocks.map((block, index) => {
    const key = `${block.type}-${index}`;

    switch (block.type) {
      /* ================= HEADINGS ================= */

      case "heading": {
        const Heading = `h${block.level || 2}`;

        return (
          <Heading key={key} id={block.id}>
            {block.text}
          </Heading>
        );
      }

      /* ================= PARAGRAPHS ================= */

      case "p":
        return <p key={key}>{block.text}</p>;

      /* ================= LISTS ================= */

      case "list":
        return (
          <ul key={key}>
            {block.items.map((item, itemIndex) => (
              <li key={itemIndex}>{item}</li>
            ))}
          </ul>
        );

      /* ================= TABLES ================= */

      case "table":
        return (
          <div
            className="aeor-table-scroll"
            key={key}
            tabIndex={0}
            aria-label="Scrollable comparison table"
          >
            <table>
              <thead>
                <tr>
                  {block.headers.map(
                    (header, headerIndex) => (
                      <th
                        key={headerIndex}
                        scope="col"
                      >
                        {header}
                      </th>
                    )
                  )}
                </tr>
              </thead>

              <tbody>
                {block.rows.map((row, rowIndex) => (
                  <tr key={rowIndex}>
                    {row.map((value, cellIndex) =>
                      cellIndex === 0 ? (
                        <th
                          key={cellIndex}
                          scope="row"
                        >
                          {value}
                        </th>
                      ) : (
                        <td key={cellIndex}>
                          {value}
                        </td>
                      )
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );

      /* ================= LINKS ================= */

      case "link":
        return (
          <p key={key}>
            <Link
              className="aeor-text-link"
              to={block.to}
            >
              {block.text} →
            </Link>
          </p>
        );

      /* ================= CALLOUT ================= */

      case "callout":
        return (
          <aside
            key={key}
            className="aeor-callout"
          >
            <h3>{block.title}</h3>
            <p>{block.text}</p>
          </aside>
        );

      /* ================= METRICS ================= */

      case "metrics":
        return (
          <div
            key={key}
            className="aeor-metrics"
          >
            {block.items.map(
              ([number, description], itemIndex) => (
                <div key={itemIndex}>
                  <strong>{number}</strong>
                  <p>{description}</p>
                </div>
              )
            )}
          </div>
        );

      /* ================= ARCHITECTURE ================= */

      case "architecture":
        return (
          <figure
            key={key}
            className="aeor-architecture"
          >
            <strong>HubSpot brand container</strong>

            <span aria-hidden="true">↓</span>

            <div>
              {[
                "CRM",
                "Marketing Hub",
                "Sales Hub",
                "Service Hub",
                "Content Hub",
                "Commerce Hub",
                "Data Hub",
                "Agent Hub",
              ].map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>

            <span aria-hidden="true">↓</span>

            <strong>
              Feature-specific views · Email Automation
            </strong>

            <figcaption>
              AEO measurement architecture — recreated
              from the supplied text.
            </figcaption>
          </figure>
        );

      /* ================= FAQ ================= */

      case "faq":
        return (
          <div key={key} className="aeor-faq">
            {block.items.map(
              ([question, answer]) => (
                <details key={question}>
                  <summary>{question}</summary>
                  <p>{answer}</p>
                </details>
              )
            )}
          </div>
        );

      /* ================= CTA ================= */

      case "cta":
        return (
          <aside key={key} className="aeor-cta">
            <h3>
              See Where Your Brand Stands in AI Search
            </h3>

            <p>
              Explore AEO visibility tracking, citation
              analysis, prompt monitoring and competitor
              benchmarking.
            </p>

            <ResourceButtons />
          </aside>
        );

      default:
        return null;
    }
  });
}

/* ==================================================
   NEW AEO RESOURCE LAYOUT

   Default export for:
   1. AEO Case Study
   2. Compare AEO Tools
================================================== */

export default function AeoResourceLayout({
  title,
  author,
  updated,
  variant = "case",
  blocks = [],
}) {
  const [contrast, setContrast] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    setCopied(false);
    setCopyError(false);
  }, [title]);

  const tableOfContents = blocks.filter(
    (block) =>
      block.type === "heading" &&
      block.id &&
      block.level === 2
  );

  const isCase = variant === "case";

  const shareArticle = async () => {
    try {
      await navigator.clipboard.writeText(
        window.location.href
      );

      setCopied(true);
      setCopyError(false);
    } catch {
      setCopied(false);
      setCopyError(true);
    }
  };

  return (
    <main
      className={`aeor-page ${
        contrast ? "aeor-high-contrast" : ""
      }`}
    >
      {/* ================= SKIP LINK ================= */}

      <a
        className="aeor-skip"
        href="#aeor-content"
      >
        Skip to content
      </a>

      {/* ================= UTILITY BAR ================= */}

      <div className="aeor-utility">
        <div className="aeor-wrap">
          <span>English</span>

          <button
            type="button"
            aria-pressed={contrast}
            onClick={() =>
              setContrast((value) => !value)
            }
          >
            High Contrast
          </button>

          <Link to="/aeo">Customer Support</Link>

          <Link to="/aeo#pricing">
            Contact Sales
          </Link>
        </div>
      </div>

      {/* ================= NAVIGATION ================= */}

      <header className="aeor-nav">
        <div className="aeor-wrap">
          <Link className="aeor-logo" to="/">
            {companyName}
          </Link>

          <nav aria-label="Resource navigation">
            <Link to="/marketing">Marketing</Link>

            <Link to="/aeo">Products</Link>

            <Link to="/aeo-guide">Resources</Link>

            <Link to="/aeo#pricing">Pricing</Link>
          </nav>

          <Link
            className="aeor-button"
            to="/aeo#pricing"
          >
            Get started free
          </Link>
        </div>
      </header>

      {/* ================= BREADCRUMB ================= */}

      <div className="aeor-wrap aeor-breadcrumb">
        <Link to="/">Home</Link>

        <span>›</span>

        <Link to="/aeo">AEO</Link>

        <span>›</span>

        <span>
          {isCase ? "Case Study" : "Compare AEO Tools"}
        </span>
      </div>

      {/* ================= HERO SECTION ================= */}

      <section className="aeor-hero">
        <div className="aeor-wrap">
          <span className="aeor-eyebrow">
            {isCase
              ? "AEO CASE STUDY"
              : "BEST AEO SOFTWARE TOOLS"}
          </span>

          <h1>{title}</h1>

          <p>{author}</p>

          <p className="aeor-date">
            {updated}
          </p>

          {!isCase && <ResourceButtons />}
        </div>
      </section>

      {/* ================= MAIN CONTENT ================= */}

      <div
        className={`aeor-wrap aeor-layout ${
          isCase ? "aeor-case-layout" : ""
        }`}
        id="aeor-content"
      >
        {/* ================= SIDEBAR ================= */}

        <aside className="aeor-sidebar">
          <nav
            className="aeor-toc"
            aria-label="Table of contents"
          >
            <h2>Table of Contents</h2>

            {tableOfContents.map((block) => (
              <a
                href={`#${block.id}`}
                key={block.id}
              >
                {block.text}
              </a>
            ))}
          </nav>

          {/* ================= REPORT CARD ================= */}

          {isCase && (
            <div className="aeor-report">
              <h3>THE STATE OF AEO IN 2026</h3>

              <p>
                Dive into data about how marketers around
                the world are adapting to AEO and learn
                how to implement AEO yourself.
              </p>

              <Link
                className="aeor-button"
                to="/state-of-aeo"
              >
                Access Now
              </Link>
            </div>
          )}
        </aside>

        {/* ================= ARTICLE ================= */}

        <article className="aeor-article">
          <p className="aeor-source-note">
            Reference article originally published by
            HubSpot. The reported research, results,
            rankings and prices belong to the original
            source; they are not Alchemize Technologies
            performance claims.
          </p>

          <ResourceBlocks blocks={blocks} />

          {/* ================= SHARE ARTICLE ================= */}

          <div className="aeor-share">
            <span>Topics: AEO</span>

            <button
              onClick={shareArticle}
              type="button"
            >
              {copied
                ? "Link copied"
                : "Copy article link"}
            </button>

            {copyError && (
              <small role="status">
                Unable to copy. Copy the URL from your
                browser address bar.
              </small>
            )}
          </div>

          {/* ================= RELATED RESOURCES ================= */}

          <section className="aeor-related">
            <h2>Related Resources</h2>

            <div>
              <Link to="/aeo-guide">
                AEO Guide →
              </Link>

              <Link
                to={
                  isCase
                    ? "/compare-aeo-tools"
                    : "/aeo-case-study"
                }
              >
                {isCase
                  ? "Compare AEO Tools"
                  : "Read the case study"}{" "}
                →
              </Link>

              <Link to="/state-of-aeo">
                The State of AEO in 2026 →
              </Link>

              <Link to="/ai-search-grader">
                AI Search Grader →
              </Link>
            </div>
          </section>

          <Link
            className="aeor-text-link"
            to="/aeo"
          >
            ← Back to AEO
          </Link>
        </article>
      </div>

      {/* ================= FOOTER ================= */}

      <ResourceFooter />
    </main>
  );
}
