import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

const title =
  "Create contracts automatically from accepted quotes";

/* ================= TABLE OF CONTENTS ================= */

const contents = [
  ["before-start", "Before you get started"],
  ["requirements", "Understand requirements"],
  ["limitations", "Understand limitations and considerations"],
  ["create-contracts", "Create contracts from accepted quotes"],
  ["before-contract", "Before you create a contract"],
  ["from-quotes", "Create contracts from quotes"],
  ["next-steps", "Next steps"],
];

/* ================= SEARCH HIGHLIGHT ================= */

function Highlight({ text, query }) {
  const term = query.trim();

  if (!term) return text;

  const escaped = term.replace(
    /[.*+?^${}()|[\]\\]/g,
    "\\$&"
  );

  return text
    .split(new RegExp(`(${escaped})`, "gi"))
    .map((part, i) =>
      i % 2 ? <mark key={i}>{part}</mark> : part
    );
}

/* ================= MAIN COMPONENT ================= */

export default function Contracts() {
  const [query, setQuery] = useState("");
  const [current, setCurrent] = useState(0);
  const [total, setTotal] = useState(0);
  const [feedback, setFeedback] = useState(null);

  const articleRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  /* ================= SEARCH FUNCTIONALITY ================= */

  useEffect(() => {
    const marks = Array.from(
      articleRef.current?.querySelectorAll("mark") || []
    );

    setTotal(marks.length);

    marks.forEach((mark, i) =>
      mark.classList.toggle(
        "ct-current",
        i === current
      )
    );

    marks[current]?.scrollIntoView({
      block: "center",
      behavior: "auto",
    });
  }, [query, current]);

  const changeQuery = (value) => {
    setQuery(value);
    setCurrent(0);
  };

  const paragraph = (text) => (
    <p>
      <Highlight text={text} query={query} />
    </p>
  );

  const heading = (id, text, level = 2) => {
    const Tag = level === 3 ? "h3" : "h2";

    return (
      <Tag id={id}>
        <Highlight text={text} query={query} />
      </Tag>
    );
  };

  const list = (items) => (
    <ul>
      {items.map((text) => (
        <li key={text}>
          <Highlight text={text} query={query} />
        </li>
      ))}
    </ul>
  );

  return (
    <div className="ct-page">

      {/* ================= HEADER ================= */}

      <header className="ct-header">
        <div className="ct-container ct-topbar">
          <a href="#ct-main">
            Skip to content
          </a>

          <select
            aria-label="Select a language"
            defaultValue="English"
          >
            <option>English</option>
          </select>

          <input
            type="search"
            aria-label="Search this knowledge base article"
            placeholder="Search the Knowledge Base"
            value={query}
            onChange={(e) =>
              changeQuery(e.target.value)
            }
          />

          <span>Go to my account</span>

          <Link
            className="ct-outline"
            to="/revenue"
          >
            Get a demo
          </Link>

          <Link
            className="ct-button"
            to="/revenue"
          >
            Get started free
          </Link>
        </div>

        {/* ================= KNOWLEDGE BASE NAVIGATION ================= */}

        <nav
          className="ct-container ct-nav"
          aria-label="Knowledge Base navigation"
        >
          <Link
            className="ct-logo"
            to="/revenue"
          >
            Alchemize Technologies Knowledge Base
          </Link>

          <div>
            <Link to="/knowledgebasesoftware">
              Help Center
            </Link>

            <Link to="/cpq-setup-guide">
              Documentation
            </Link>

            <Link to="/datatraining">
              Training
            </Link>

            <span>Community</span>

            <span>Blogs</span>
          </div>
        </nav>
      </header>

      {/* ================= MAIN CONTENT ================= */}

      <main
        id="ct-main"
        className="ct-container"
      >

        {/* ================= BREADCRUMB ================= */}

        <nav
          className="ct-breadcrumb"
          aria-label="Breadcrumb"
        >
          <Link to="/knowledgebasesoftware">
            Knowledge Base
          </Link>

          <span>›</span>

          <Link to="/revenue">
            Revenue
          </Link>

          <span>›</span>

          <span>Contracts</span>

          <span>›</span>

          <span>{title}</span>
        </nav>

        <div className="ct-layout">

          {/* ================= ARTICLE ================= */}

          <article
            className="ct-article"
            ref={articleRef}
          >
            <h1>
              <Highlight
                text={title}
                query={query}
              />
            </h1>

            <p className="ct-updated">
              <Highlight
                text="Last updated: November 23, 2026"
                query={query}
              />
            </p>

            {/* ================= SUBSCRIPTION ================= */}

            <div className="ct-subscription">
              {paragraph(
                "Available with any of the following subscriptions, except where noted:"
              )}

              <div className="ct-plan">
                <span>
                  <Highlight
                    text="Revenue Hub"
                    query={query}
                  />
                </span>

                <strong>
                  <Highlight
                    text="Professional, Enterprise"
                    query={query}
                  />
                </strong>
              </div>

              <small>
                ◉{" "}
                <Highlight
                  text="Seats required"
                  query={query}
                />
              </small>
            </div>

            <p className="ct-reference">
              Reference guide: verify subscription,
              permissions and billing behavior against
              your actual platform configuration.
            </p>

            {/* ================= INTRODUCTION ================= */}

            {paragraph(
              "Contracts are the centralized source of truth for committed revenue in Alchemize Technologies. By managing contracts in Alchemize Technologies, you can record and manage existing contract agreements, manually record payments or automatically bill buyers, make updates over the duration of a contract, renew contracts, and accurately report revenue."
            )}

            {paragraph(
              "After setting up contracts, learn how to create contracts from accepted quotes. If you'd prefer to directly create contracts without the buyer accepting a quote, learn more about directly creating contracts (BETA). Learn more about how contracts are used in Alchemize Technologies."
            )}

            {/* ================= DEVELOPER RESOURCES ================= */}

            <div className="ct-developer">
              <strong>
                <Highlight
                  text="Developer resources"
                  query={query}
                />
              </strong>

              <p>
                <Highlight
                  text="Learn more about building custom solutions using the Contracts API."
                  query={query}
                />

                {" "}

                <Link to="/apiendpoints">
                  API resources →
                </Link>
              </p>
            </div>

            {/* ================= BEFORE YOU GET STARTED ================= */}

            {heading(
              "before-start",
              "Before you get started"
            )}

            {heading(
              "requirements",
              "Understand requirements",
              3
            )}

            {paragraph(
              "Accepted quotes can create contracts whether the billing setting is turned on or not. If the setting is off, payment collection remains tied to the existing quote or standalone invoice experience. If the setting is on, contracts are used to manage ongoing billing, invoice creation, and payment collection."
            )}

            {/* ================= LIMITATIONS ================= */}

            {heading(
              "limitations",
              "Understand limitations and considerations",
              3
            )}

            {paragraph(
              "It isn't possible to migrate subscriptions to contracts at this time."
            )}

            {/* ================= CREATE CONTRACTS ================= */}

            {heading(
              "create-contracts",
              "Create contracts from accepted quotes"
            )}

            <div className="ct-requirements">
              {[
                [
                  "Subscription required",
                  "A Revenue Hub subscription is required to create contracts from accepted quotes.",
                ],
                [
                  "Seats required",
                  "An assigned Revenue seat is required to create contracts from accepted quotes.",
                ],
                [
                  "Permissions required",
                  "Super Admin or Create permissions for contracts are required to create contracts.",
                ],
              ].map(([label, text]) => (
                <p key={label}>
                  <strong>
                    <Highlight
                      text={label}
                      query={query}
                    />
                  </strong>

                  {" "}

                  <Highlight
                    text={text}
                    query={query}
                  />
                </p>
              ))}
            </div>

            {paragraph(
              "Create contracts from accepted quotes when a buyer needs to review and accept a quote before a contract is created."
            )}

            <p>
              <Link to="/cpqsoftware">
                <Highlight
                  text="Learn more about managing CPQ and end-to-end revenue in Alchemize Technologies."
                  query={query}
                />
              </Link>
            </p>

            {/* ================= BEFORE CREATING CONTRACT ================= */}

            {heading(
              "before-contract",
              "Before you create a contract",
              3
            )}

            {paragraph(
              "The contract record includes key contract details, such as contact and company information, visibility into committed revenue, and associations to other records."
            )}

            {paragraph(
              "Before creating a contract, keep the following details in mind:"
            )}

            {list([
              "If a line item is automatically renewed until canceled, a contract end date isn’t set.",

              "If all line items have a fixed term, the end date will be set to the latest line item’s end date.",

              "If the contract only has one-time line items, a contract end date isn’t set.",
            ])}

            {/* ================= CREATE CONTRACTS FROM QUOTES ================= */}

            {heading(
              "from-quotes",
              "Create contracts from quotes",
              3
            )}

            <ol>
              <li>
                <Link to="/create-share-quotes">
                  <Highlight
                    text="Create and build the quote."
                    query={query}
                  />
                </Link>
              </li>

              <li>
                <Highlight
                  text="Share the quote."
                  query={query}
                />
              </li>

              <li>
                <Highlight
                  text="After the quote is accepted or signed:"
                  query={query}
                />

                {list([
                  "A contract will automatically be created and associated with the quote, along with the deal, contact, and company associated with the quote.",

                  "If the billing setting is turned on, the first invoice is also generated and sent to the buyer immediately after quote acceptance, regardless of its scheduled invoice date or due date.",

                  "An order is also created, and associated with the contract.",
                ])}
              </li>

              <li>
                <Highlight
                  text="To view the contract:"
                  query={query}
                />

                <ol type="a">
                  <li>
                    <Highlight
                      text="In your Alchemize Technologies account, click More, then navigate to Revenue > Quotes. If More doesn't appear in your account, navigate to Revenue > Quotes directly."
                      query={query}
                    />
                  </li>

                  <li>
                    <Highlight
                      text="Hover over the quote, then click Preview."
                      query={query}
                    />
                  </li>

                  <li>
                    <Highlight
                      text="In the right panel, scroll to the Contracts card and click the contract name. If the Contracts card isn't appearing by default, you can manually add the card to your record."
                      query={query}
                    />
                  </li>
                </ol>
              </li>
            </ol>

            {/* ================= CONTRACT PREVIEW ================= */}

            <figure className="ct-preview">
              <figcaption>
                Illustrative quote preview
              </figcaption>

              <div className="ct-preview-inner">
                <strong>
                  Quote details
                </strong>

                <span className="ct-status">
                  Accepted
                </span>
              </div>

              <div className="ct-preview-inner">
                <strong>
                  Contracts (1)
                </strong>

                <span>
                  View contract →
                </span>
              </div>

              <div className="ct-preview-inner">
                <span>
                  Associated records
                </span>

                <span>
                  Deal · Contact · Company
                </span>
              </div>
            </figure>

            {paragraph(
              "Contracts can also be viewed on the contract index page."
            )}

            {/* ================= NEXT STEPS ================= */}

            {heading(
              "next-steps",
              "Next steps"
            )}

            {list([
              "Learn more about configuring billing settings.",

              "Learn more about creating change and renewal quote templates.",

              "Learn more about viewing and managing contracts, including how to edit and renew quotes, terminate, delete, and export contracts, and associate contracts with other records.",
            ])}
          </article>

          {/* ================= RIGHT SIDEBAR ================= */}

          <aside className="ct-sidebar">

            {/* ================= SEARCH ARTICLE ================= */}

            <div className="ct-search">
              <label htmlFor="ct-search">
                Search this article
              </label>

              <input
                id="ct-search"
                type="search"
                value={query}
                onChange={(e) =>
                  changeQuery(e.target.value)
                }
                placeholder="Search this article"
              />

              <div className="ct-search-controls">
                <span aria-live="polite">
                  {total ? current + 1 : 0} / {total}
                </span>

                <button
                  type="button"
                  aria-label="Previous match"
                  disabled={!total}
                  onClick={() =>
                    setCurrent(
                      (i) => (i + total - 1) % total
                    )
                  }
                >
                  ↑
                </button>

                <button
                  type="button"
                  aria-label="Next match"
                  disabled={!total}
                  onClick={() =>
                    setCurrent(
                      (i) => (i + 1) % total
                    )
                  }
                >
                  ↓
                </button>
              </div>
            </div>

            {/* ================= TABLE OF CONTENTS ================= */}

            <h3>Table of contents</h3>

            {contents.map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
              >
                {label}
              </a>
            ))}

            {/* ================= RELATED CONTENT ================= */}

            <h3>Related content</h3>

            <Link to="/cpq-setup-guide">
              Set up quotes
            </Link>

            <Link to="/create-share-quotes">
              Manage quotes
            </Link>

            <Link to="/cpqsoftware">
              Set up and use the deal closing agent
              (CPQ overview)
            </Link>

            <div className="ct-new">
              <strong>
                New to Alchemize Technologies?
              </strong>

              <p>
                Use these guides to get started.
              </p>

              <Link to="/revenue">
                Explore Revenue Hub →
              </Link>
            </div>
          </aside>

          {/* ================= ARTICLE FEEDBACK ================= */}

          <section className="ct-feedback">
            <h3>
              Was this article helpful?
            </h3>

            <div className="ct-feedback-actions">
              {["Yes", "No"].map((value) => (
                <button
                  type="button"
                  key={value}
                  aria-pressed={feedback === value}
                  className={
                    feedback === value
                      ? "ct-selected"
                      : ""
                  }
                  onClick={() =>
                    setFeedback(value)
                  }
                >
                  {value}
                </button>
              ))}
            </div>

            {feedback && (
              <p role="status">
                Your feedback is selected locally.
                It has not been submitted to a server.
              </p>
            )}

            <p>
              This form is used for documentation
              feedback only.{" "}

              <Link to="/knowledgebasesoftware">
                Learn how to get help with
                Alchemize Technologies.
              </Link>
            </p>
          </section>
        </div>
      </main>

      {/* ================= FOOTER ================= */}

      <footer className="ct-footer">
        <Link
          className="ct-logo"
          to="/"
        >
          Alchemize Technologies
        </Link>

        <p>
          Copyright © 2026 Alchemize Technologies.
        </p>

        <div>
          <span>Legal Stuff</span>

          <span>Privacy Policy</span>

          <span>Manage Cookies</span>
        </div>
      </footer>
    </div>
  );
}