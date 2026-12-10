import React, { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";

const brand = "Alchemize Technologies";

const title = `Connect ${brand} and Snowflake Data Share`;

// =====================================
// TABLE OF CONTENTS
// =====================================

const sections = [
  ["before", "Before you get started"],
  ["regions", "Supported regions"],
  ["connect", `Connect ${brand} and Snowflake`],
  ["database", "Create a database in Snowflake"],
  ["next", "Next steps"]
];

// =====================================
// SUPPORTED REGIONS
// =====================================

const regions = [
  [
    "Amazon Web Services (AWS)",
    [
      "North America: US East (N. Virginia) (us-east-1), US East (Ohio) (us-east-2), US West (Oregon) (us-west-2), and Canada (Central) (ca-central-1).",

      "South America: São Paulo (sa-east-1).",

      "Europe: Ireland (eu-west-1), London (eu-west-2), Paris (eu-west-3), Frankfurt (eu-central-1), and Stockholm (eu-north-1).",

      "Asia Pacific: Mumbai (ap-south-1), Singapore (ap-southeast-1), Sydney (ap-southeast-2), Tokyo (ap-northeast-1), Seoul (ap-northeast-2), and Osaka (ap-northeast-3)."
    ]
  ],

  [
    "Microsoft Azure",
    [
      "North America: East US 2 (eastus2), Central US (centralus), South Central US (southcentralus), West US 2 (westus2), and Canada Central (canadacentral).",

      "Europe: North Europe (northeurope), West Europe (westeurope), UK South (uksouth), and Switzerland North (switzerlandnorth).",

      "Middle East: UAE North (uaenorth).",

      "Asia Pacific: Central India (centralindia), Southeast Asia (southeastasia), Japan East (japaneast), and Australia East (australiaeast)."
    ]
  ],

  [
    "Google Cloud Platform (GCP)",
    [
      "North America: Iowa (us-central1) and N. Virginia (us-east4).",

      "Europe: London (europe-west2) and Netherlands (europe-west4)."
    ]
  ]
];

// =====================================
// SCREENSHOT COMPONENT
// =====================================

function Screenshot({ file, alt }) {

  const [failed, setFailed] = useState(false);

  return (

    <figure className="dsh-shot">

      {failed ? (

        <div role="img" aria-label={alt}>
          {alt}
        </div>

      ) : (

        <img
          src={`/DataSharing/${file}`}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
        />

      )}

      <figcaption>{alt}</figcaption>

    </figure>

  );

}

// =====================================
// MAIN DATA SHARING PAGE
// =====================================

export default function DataSharing() {

  const article = useRef(null);
  const hits = useRef([]);

  const [query, setQuery] = useState("");
  const [count, setCount] = useState(0);
  const [active, setActive] = useState(0);
  const [search, setSearch] = useState("");
  const [searched, setSearched] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [dialog, setDialog] = useState("");
  const [copied, setCopied] = useState("");
  const [analytics, setAnalytics] = useState(false);

  useEffect(() => {

    window.scrollTo(0, 0);

  }, []);

  // =====================================
  // SEARCH THIS ARTICLE
  // =====================================

  useEffect(() => {

    const nodes = [
      ...(
        article.current?.querySelectorAll(
          "h1,h2,h3,p,li,pre,figcaption"
        ) || []
      )
    ].filter(
      node =>
        !node.querySelector("p,li,pre,h2,h3")
    );

    nodes.forEach(node =>
      node.classList.remove(
        "dsh-match",
        "dsh-current"
      )
    );

    const term = query.trim().toLowerCase();

    hits.current = term
      ? nodes.filter(node =>
          node.textContent
            .toLowerCase()
            .includes(term)
        )
      : [];

    hits.current.forEach(node =>
      node.classList.add("dsh-match")
    );

    setCount(hits.current.length);
    setActive(0);

    return () =>
      nodes.forEach(node =>
        node.classList.remove(
          "dsh-match",
          "dsh-current"
        )
      );

  }, [query]);

  function jump(step) {

    if (!hits.current.length) return;

    const next =
      (
        active +
        step +
        hits.current.length
      ) % hits.current.length;

    hits.current.forEach(node =>
      node.classList.remove("dsh-current")
    );

    hits.current[next].classList.add(
      "dsh-current"
    );

    hits.current[next].scrollIntoView({
      block: "center",
      behavior: "smooth"
    });

    setActive(next);

  }

  // =====================================
  // COPY SQL COMMAND
  // =====================================

  async function copy(text) {

    try {

      await navigator.clipboard.writeText(text);

      setCopied(text);

    } catch {

      setCopied(
        "Copy unavailable; select the SQL manually."
      );

    }

  }

  function sql(text) {

    return (

      <div className="dsh-code">

        <pre>{text}</pre>

        <button
          type="button"
          onClick={() => copy(text)}
        >

          {copied === text
            ? "Copied"
            : "Copy SQL"}

        </button>

      </div>

    );

  }

  return (

    <div className="dsh-page">

      <a
        className="dsh-skip"
        href="#dsh-main"
      >
        Skip to content
      </a>

      {/* =====================================
          HEADER
      ===================================== */}

      <header className="dsh-header">

        <div className="dsh-wrap dsh-top">

          <select aria-label="Select a language">
            <option>English</option>
          </select>

          <form
            className="dsh-kbsearch"
            onSubmit={e => {

              e.preventDefault();

              setSearched(true);
              setQuery(search);

            }}
          >

            <input
              type="search"
              placeholder="Search the Knowledge Base"
              aria-label="Search the Knowledge Base"
              value={search}
              onChange={e => {

                setSearch(e.target.value);
                setSearched(false);

              }}
            />

            <button type="submit">
              Search
            </button>

          </form>

          <Link to="/whyintegrate">
            Go to my account
          </Link>

          <button
            onClick={() => setDialog("Get a demo")}
          >
            Get a demo
          </button>

          <button
            className="dsh-primary"
            onClick={() =>
              setDialog("Get started free")
            }
          >
            Get started free
          </button>

        </div>

        {searched && (

          <div
            className="dsh-wrap dsh-searchnotice"
            role="status"
          >

            Search is limited to this article.
            {" "}{count} matching text blocks.

          </div>

        )}

        {/* KNOWLEDGE BASE NAVIGATION */}

        <nav
          className="dsh-wrap dsh-nav"
          aria-label="Knowledge Base navigation"
        >

          <Link
            className="dsh-brand"
            to="/"
          >
            {brand} Knowledge Base
          </Link>

          <Link to="/helpdesk">
            Help Center
          </Link>

          <Link to="/developerquickstartguide">
            Documentation
          </Link>

          <Link to="/datatraining">
            Training
          </Link>

          <button
            onClick={() => setDialog("Community")}
          >
            Community
          </button>

          <Link to="/videotips-data">
            Blogs
          </Link>

        </nav>

      </header>

      <main
        className="dsh-wrap"
        id="dsh-main"
      >

        {/* =====================================
            BREADCRUMB
        ===================================== */}

        <div className="dsh-breadcrumb">

          <Link to="/data">
            Knowledge Base
          </Link>

          {" › Account & Setup › "}

          <Link to="/cloudstoragedata">
            Integrations
          </Link>

          {" › "}

          {title}

        </div>

        <div className="dsh-layout">

          {/* =====================================
              ARTICLE CONTENT
          ===================================== */}

          <article
            className="dsh-article"
            ref={article}
          >

            <h1>{title}</h1>

            <p className="dsh-muted">

              Last updated: October 30, 2026

            </p>

            {/* SUBSCRIPTION */}

            <div className="dsh-plan">

              <p>
                Available with any of the following
                subscriptions, except where noted:
              </p>

              <strong>Data Hub</strong>

              <span>Enterprise</span>

            </div>

            <p className="dsh-note">

              Adapted from the supplied Snowflake
              integration documentation. Subscription,
              security and region details describe
              the reference integration and are
              not verified capabilities of this frontend.

            </p>

            <p>

              {brand}'s integration with Snowflake
              allows you to access all your {brand}
              {" "}data directly within Snowflake,
              where you can then query it using SQL.
              Learn more about querying {brand} data
              in Snowflake. The integration enables
              you and your team to retrieve valuable
              insights by combining {brand} data
              with other datasets in Snowflake.

            </p>

            <ul>

              <li>

                <strong>Marketing Teams:</strong>

                {" "}they can use the data share to gain
                a deeper understanding of their
                campaigns and customer engagement.

              </li>

              <li>

                <strong>Sales Teams:</strong>

                {" "}they can use the data share to get
                a complete view of their leads and
                prospects, measuring conversion
                events and gaining insights into
                buyer behaviors.

              </li>

              <li>

                <strong>Service Teams:</strong>

                {" "}service and success teams can use
                the data share to analyze customer
                relationships, measure success
                health, and improve service quality.

              </li>

              <li>

                <strong>Analytics Teams:</strong>

                {" "}analytics teams can create powerful
                cross-departmental reports and insights.

              </li>

              <li>

                <strong>Content Teams:</strong>

                {" "}content teams can use the data share
                to understand their content engagement
                and audience preferences.

              </li>

            </ul>

            {/* =====================================
                BEFORE YOU GET STARTED
            ===================================== */}

            <h2 id="before">
              Before you get started
            </h2>

            <div className="dsh-permission">

              <p>

                <strong>
                  Permissions required:
                </strong>

                {" "}You must be a Super Admin or
                have App Marketplace permissions
                in your {brand} account to install
                the integration.

              </p>

            </div>

            <ul>

              <li>

                You must have an active Snowflake
                account. If you don't currently have
                an account, you can sign up for one
                on{" "}

                <a
                  href="https://www.snowflake.com/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Snowflake's website
                </a>

                . You'll be responsible for all
                Snowflake costs incurred while
                accessing {brand}’s Data Share.
                Please see Snowflake’s Terms of
                Service for more information and
                pricing details.

              </li>

              <li>

                If your {brand} account has HIPAA
                turned on and you want to use the
                {" "}{brand} Snowflake integration
                (Snowflake Data Share), you'll need
                to use a Snowflake Business Critical
                account.

                If you're an existing user of the
                integration and want to turn on
                HIPAA for your {brand} account,
                you'll need to reinstall the
                Snowflake integration to connect
                your Snowflake Business Critical
                account.

              </li>

            </ul>

            {/* =====================================
                SUPPORTED REGIONS
            ===================================== */}

            <h2 id="regions">
              Supported regions
            </h2>

            <p>

              Snowflake Data Share is available for
              Snowflake accounts in the following
              regions. To check your Snowflake
              account's region, run the following
              in Snowflake.

            </p>

            {sql("SELECT CURRENT_REGION();")}

            {regions.map(([name, items]) => (

              <section key={name}>

                <h3>{name}</h3>

                <ul>

                  {items.map(item => (

                    <li key={item}>
                      {item}
                    </li>

                  ))}

                </ul>

              </section>

            ))}

            {/* =====================================
                CONNECT SNOWFLAKE
            ===================================== */}

            <h2 id="connect">

              Connect {brand} and Snowflake

            </h2>

            <ol>

              <li>

                In your {brand} account, click the
                Marketplace icon in the top navigation
                bar, then select{" "}

                <Link to="/app-marketplace">
                  {brand} Marketplace
                </Link>

                .

              </li>

              <li>

                Click the search bar and enter{" "}

                <strong>Snowflake Data Share</strong>.

              </li>

              <li>

                Click Snowflake Data Share from
                the listing page.

              </li>

              <li>Click Install.</li>

              <li>

                Click the Snowflake account region
                dropdown menu and select your
                Snowflake account's region
                (e.g. AWS_US_EAST_1).

                To find your account region, run:

                {" "}

                <code>SELECT CURRENT_REGION();</code>

              </li>

              <li>

                Enter your Snowflake account name,
                using the format{" "}

                <code>
                  {"<org_name>.<account_name>"}
                </code>

                . You can find this by running:

                {sql(
                  "SELECT CONCAT(CURRENT_ORGANIZATION_NAME(),'.',CURRENT_ACCOUNT_NAME());"
                )}

              </li>

              <li>Click Install.</li>

            </ol>

            <Screenshot
              file="snowflake-account.webp"
              alt="Snowflake data sharing page to select the Snowflake account region and account name"
            />

            <p>

              On the dialog box for {brand} is
              requesting permission to share
              your data with Snowflake, click{" "}

              <strong>Allow and install</strong>.

            </p>

            <Screenshot
              file="snowflake-permission.webp"
              alt="Snowflake Data Share permission to share data"
            />

            <p>

              Once the app has been installed,
              you'll receive an email from Snowflake
              with the subject line "A data product
              is ready for your Snowflake account!".

            </p>

            {/* =====================================
                CREATE DATABASE
            ===================================== */}

            <h2 id="database">

              Create a database in Snowflake

            </h2>

            <p>

              Once connected, you can create a
              database in Snowflake for your
              {" "}{brand} data.

            </p>

            <ol>

              <li>

                In your Snowflake account, in the
                left sidebar menu navigate to{" "}

                <strong>
                  Data Sharing &gt; External Sharing
                </strong>.

              </li>

              <li>

                On the Shared with you tab, you'll
                find your share either in the
                Privately shared listings section
                or the Direct shares section.

              </li>

              <li>

                The available shares will show
                as follows:

                <ul>

                  <li>

                    Privately shared listings:{" "}

                    <code>
                      {"<PRIVATE_HUB_PortalID>"}
                    </code>

                  </li>

                  <li>

                    Direct shares:{" "}

                    <code>
                      {"<HUB_PortalID>"}
                    </code>

                  </li>

                </ul>

              </li>

              <li>

                Click Get to create a database
                and query your {brand} data.

              </li>

            </ol>

            <div className="dsh-permission">

              <p>

                <strong>Please note:</strong>

                {" "}if you have a large amount
                of data, this process may take longer.

              </p>

            </div>

            {/* =====================================
                NEXT STEPS
            ===================================== */}

            <h2 id="next">
              Next steps
            </h2>

            <p>

              Learn how to set up your Snowflake
              environment and query your {brand}
              {" "}data in Snowflake.

            </p>

            {/* =====================================
                ARTICLE FEEDBACK
            ===================================== */}

            <div className="dsh-feedback">

              <h3>
                Was this article helpful?
              </h3>

              {["Yes", "No"].map(value => (

                <button
                  key={value}
                  aria-pressed={feedback === value}
                  onClick={() =>
                    setFeedback(value)
                  }
                >

                  {value}

                </button>

              ))}

              {feedback && (

                <p role="status">

                  Your selection: {feedback}.
                  Feedback is not submitted
                  to a server.

                </p>

              )}

              <p>

                This form is used for documentation
                feedback only.{" "}

                <Link to="/helpdesk">

                  Learn how to get help with {brand}.

                </Link>

              </p>

            </div>

          </article>

          {/* =====================================
              RIGHT SIDEBAR
          ===================================== */}

          <aside
            className="dsh-sidebar"
            aria-label="Article navigation"
          >

            <label htmlFor="dsh-query">

              Search this article

            </label>

            <input
              id="dsh-query"
              type="search"
              value={query}
              onChange={e =>
                setQuery(e.target.value)
              }
              placeholder="Find in article"
            />

            <div className="dsh-find">

              <span>

                {count ? active + 1 : 0}
                {" / "}
                {count}

              </span>

              <button
                disabled={!count}
                onClick={() => jump(-1)}
                aria-label="Previous matching block"
              >
                ↑
              </button>

              <button
                disabled={!count}
                onClick={() => jump(1)}
                aria-label="Next matching block"
              >
                ↓
              </button>

            </div>

            <h3>Table of contents</h3>

            {sections.map(([id, label]) => (

              <a
                key={id}
                href={`#${id}`}
              >

                {label}

              </a>

            ))}

            <h3>Related content</h3>

            <Link to="/datatraining">
              Data Hub Training
            </Link>

            <Link to="/datastudio">
              Data Studio
            </Link>

            <Link to="/cloudstoragedata">

              Cloud Data Storage Integrations

            </Link>

            <p>

              New to {brand}?
              Use these guides to get started.

            </p>

            <Link to="/whyintegrate">
              Why Integrate?
            </Link>

          </aside>

        </div>

      </main>

      {/* =====================================
          FOOTER
      ===================================== */}

      <footer className="dsh-footer">

        <div className="dsh-wrap">

          <Link
            className="dsh-brand"
            to="/"
          >
            {brand}
          </Link>

          <p>

            Copyright © 2026 {brand}.

          </p>

          {[
            "Legal Stuff",
            "Privacy Policy",
            "Manage Cookies"

          ].map(name => (

            <button
              key={name}
              onClick={() => setDialog(name)}
            >

              {name}

            </button>

          ))}

        </div>

      </footer>

      {/* =====================================
          INFORMATION AND COOKIE MODAL
      ===================================== */}

      {dialog && (

        <div
          className="dsh-overlay"
          onClick={() => setDialog("")}
        >

          <section
            className="dsh-dialog"
            role="dialog"
            aria-modal="true"
            aria-label={dialog}
            onClick={e => e.stopPropagation()}
          >

            <h2>{dialog}</h2>

            {dialog === "Manage Cookies" ? (

              <>

                <label>

                  <input
                    type="checkbox"
                    checked
                    disabled
                  />

                  {" "}Essential cookies

                </label>

                <label>

                  <input
                    type="checkbox"
                    checked={analytics}
                    onChange={e =>
                      setAnalytics(
                        e.target.checked
                      )
                    }
                  />

                  {" "}Analytics preference
                  (local preview)

                </label>

                <button
                  onClick={() => {

                    try {

                      localStorage.setItem(
                        "dsh-analytics",
                        String(analytics)
                      );

                    } catch {}

                    setDialog("");

                  }}
                >

                  Save preferences

                </button>

              </>

            ) : (

              <p>
                This destination is not configured yet.
              </p>

            )}

            <button
              onClick={() => setDialog("")}
            >

              Close

            </button>

          </section>

        </div>

      )}

    </div>

  );

}