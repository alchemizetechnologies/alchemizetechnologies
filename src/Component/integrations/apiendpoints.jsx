import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const apiGroups = [
  ["Getting Started", ["Overview", "Authentication", "API Versioning"]],
  ["CRM APIs", ["Contacts", "Companies", "Deals", "Tickets", "Associations", "Properties", "Imports"]],
  ["Marketing APIs", ["Emails", "Forms", "Campaigns"]],
  ["Automation APIs", ["Workflows"]],
  ["Developer Resources", ["Developer Changelog", "Documentation Index"]]
];

const sections = [
  ["api-overview", "2026-09 API reference"],
  ["api-versioning", "Date-based API versioning"],
  ["api-example", "Example endpoint"],
  ["api-base-url", "API base URL"],
  ["api-version-selector", "Switching API versions"]
];

function CodeExample({ code, language = "text" }) {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setCopyError(false);
    } catch {
      setCopyError(true);
    }
  };

  useEffect(() => {
    if (!copied) return;

    const timeout = setTimeout(() => setCopied(false), 1800);

    return () => clearTimeout(timeout);
  }, [copied]);

  return (
    <div className="aep-code">
      <div className="aep-code-header">
        <span>{language}</span>

        <button type="button" onClick={copyCode}>
          {copied ? "✓ Copied" : "Copy"}
        </button>
      </div>

      <pre>
        <code>{code}</code>
      </pre>

      {copyError && (
        <p className="aep-copy-error">
          Unable to copy automatically. Please select the code manually.
        </p>
      )}
    </div>
  );
}

export default function ApiEndpoints() {
  const [version, setVersion] = useState("2026-09");
  const [search, setSearch] = useState("");
  const [dark, setDark] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const docsUrl =
    "https://developers.hubspot.com/docs/api-reference/2026-09/overview";

  const changeVersion = (value) => {
    setVersion(value);

    if (value !== "2026-09") {
      window.location.href =
        `https://developers.hubspot.com/docs/api-reference/${value}/overview`;
    }
  };

  const getDocumentationLink = (item) => {
    if (item === "Developer Changelog") {
      return "https://developers.hubspot.com/changelog";
    }

    if (item === "Documentation Index") {
      return "https://developers.hubspot.com/docs/llms.txt";
    }

    return "https://developers.hubspot.com/docs";
  };

  return (
    <div className={`aep-page ${dark ? "aep-dark" : ""}`}>
      <a href="#aep-main" className="cim-skip">
        Skip to content
      </a>

      <header className="aep-header">
        <div className="aep-header-left">
          <Link className="aep-logo" to="/">
            Alchemize
          </Link>

          <span className="aep-developer-label">Developers</span>
        </div>

        <div className="aep-header-right">
          <a href="https://developers.hubspot.com/docs">
            Documentation
          </a>

          <a href="https://developers.hubspot.com/changelog">
            Changelog
          </a>

          <a href="https://community.hubspot.com/">
            Community
          </a>

          <button
            className="aep-theme-btn"
            onClick={() => setDark(!dark)}
            aria-label="Toggle dark mode"
          >
            {dark ? "☀" : "☾"}
          </button>

          <a
            className="cim-btn"
            href="https://app.hubspot.com/login"
          >
            Log in
          </a>
        </div>
      </header>

      <div className="aep-toolbar">
        <div className="aep-toolbar-left">
          <button
            className="aep-mobile-toggle"
            aria-expanded={mobileMenu}
            onClick={() => setMobileMenu(!mobileMenu)}
          >
            ☰ Menu
          </button>

          <span>API Reference</span>

          <select
            aria-label="API version"
            value={version}
            onChange={(e) => changeVersion(e.target.value)}
          >
            <option value="2026-09">2026-09</option>
            <option value="2026-03">2026-03</option>
          </select>
        </div>

        <div className="aep-search">
          <input
            type="search"
            placeholder="Search documentation..."
            aria-label="Search documentation"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              if (e.target.value) setMobileMenu(true);
            }}
          />
        </div>
      </div>

      <div className="aep-layout">
        <aside className={`aep-sidebar ${mobileMenu ? "aep-sidebar-open" : ""}`}>
          <Link to="/crmimport" className="aep-back-link">
            ← Back to CRM Import
          </Link>

          {apiGroups.map(([group, items]) => {
            const filtered = items.filter((item) =>
              item.toLowerCase().includes(search.toLowerCase())
            );

            if (!filtered.length) return null;

            return (
              <div className="aep-sidebar-group" key={group}>
                <h4>{group}</h4>

                {filtered.map((item) => (
                  <a
                    className={item === "Overview" ? "aep-active" : ""}
                    key={item}
                    href={
                      item === "Overview"
                        ? "#api-overview"
                        : item === "API Versioning"
                        ? "#api-versioning"
                        : getDocumentationLink(item)
                    }
                    onClick={() => setMobileMenu(false)}
                  >
                    {item}
                  </a>
                ))}
              </div>
            );
          })}

          {search &&
            !apiGroups.some(([, items]) =>
              items.some((item) =>
                item.toLowerCase().includes(search.toLowerCase())
              )
            ) && <p>No matching documentation topics.</p>}
        </aside>

        <main className="aep-content" id="aep-main">
          <nav className="aep-breadcrumb">
            <Link to="/">Home</Link>
            <span>›</span>
            <span>API Reference</span>
            <span>›</span>
            <span>2026-09</span>
          </nav>

          <div className="aep-doc-note">
            <h3>Documentation Index</h3>

            <p>
              Fetch the complete documentation index at:
            </p>

            <a
              href="https://developers.hubspot.com/docs/llms.txt"
              target="_blank"
              rel="noreferrer"
            >
              https://developers.hubspot.com/docs/llms.txt
            </a>

            <p>
              Use this file to discover all available pages
              before exploring further.
            </p>
          </div>

          <section id="api-overview">
            <span className="aep-label">API REFERENCE</span>

            <h1>2026-09 API reference</h1>

            <p className="aep-description">
              Reference documentation for HubSpot's 2026-09 APIs
            </p>
          </section>

          <section id="api-versioning">
            <h2>Date-based API versioning</h2>

            <p>
              The 2026-09 APIs use a date-based versioning
              scheme (e.g., <code>/crm/2026-09/</code>) that
              follows the previous{" "}
              <a href="https://developers.hubspot.com/docs/api-reference/2026-03/overview">
                2026-03 API version
              </a>.
            </p>

            <p>
              All endpoints in this section follow the pattern:
            </p>

            <CodeExample
              language="text"
              code="/api-name/2026-09/resource"
            />
          </section>

          <section id="api-example">
            <h2>Example endpoint</h2>

            <p>For example, to retrieve all contacts:</p>

            <CodeExample
              language="bash"
              code="GET /crm/objects/2026-09/contacts"
            />
          </section>

          <section id="api-base-url">
            <h2>API base URL</h2>

            <p>
              All APIs, whether legacy, new, or beta,
              use the same root path as before:
            </p>

            <CodeExample
              language="text"
              code="https://api.hubapi.com/"
            />

            <p>
              This versioning model gives HubSpot the ability
              to ship updates on a predictable schedule.
              When a new date version is released, the
              previous version continues to work until its
              end-of-life date, giving you time to migrate.
            </p>

            <p>
              For new integrations, use the latest supported
              date version.
            </p>

            <p>
              Learn more about this change on{" "}
              <a
                href="https://developers.hubspot.com/changelog/introducing-date-based-api-versioning"
                target="_blank"
                rel="noreferrer"
              >
                HubSpot's Developer Changelog
              </a>.
            </p>
          </section>

          <section id="api-version-selector">
            <h2>Switching API versions</h2>

            <p>
              Across the API reference section, use the versioning
              dropdown menu in the top bar to switch versions.
            </p>

            <p>
              If there's an equivalent endpoint to the one
              you're currently viewing, you'll automatically
              be sent there. Otherwise, you'll land on that
              version's home page in the official documentation.
            </p>

            <figure className="aep-image">
              <img
                src="https://www.hubspot.com/hubfs/Knowledge_Base_2023-24-25/developer/api-reference-overview-2026-09-dropdown.png"
                alt="Using the version selector in the developer docs to explore HubSpot API versions"
                loading="lazy"
              />

              <figcaption>
                Using the version selector in the developer
                documentation to explore API versions.
              </figcaption>
            </figure>
          </section>

          <div className="aep-info">
            <strong>Developer note</strong>

            <p>
              This page provides reference documentation.
              It does not send authenticated API requests or
              connect directly to your CRM account.
            </p>
          </div>

          <div className="aep-bottom-links">
            <Link to="/crmimport">
              ← CRM Import
            </Link>

            <a
              href={docsUrl}
              target="_blank"
              rel="noreferrer"
            >
              Full API documentation →
            </a>
          </div>

          <footer className="aep-footer">
            <p>© 2026 Alchemize Technologies.</p>

            <a href="https://legal.hubspot.com/privacy-policy">
              Privacy Policy
            </a>
          </footer>
        </main>

        <aside className="aep-toc">
          <h4>On this page</h4>

          {sections.map(([id, title]) => (
            <a href={`#${id}`} key={id}>
              {title}
            </a>
          ))}

          <hr />

          <a
            href="https://developers.hubspot.com/docs/llms.txt"
            target="_blank"
            rel="noreferrer"
          >
            Documentation Index ↗
          </a>
        </aside>
      </div>
    </div>
  );
}