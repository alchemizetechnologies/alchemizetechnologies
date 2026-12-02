import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

/* ================= FEATURE SECTIONS ================= */

const sections = [
  {
    title: "Uncover the ‘why’ behind team performance.",
    description:
      "Customer conversations reveal what matters to buyers. Review call activity, identify recurring objections and competitive trends, and use those insights to improve your sales strategy.",
    label: "Team performance",
    kind: "team"
  },
  {
    title: "Help managers become great coaches.",
    description:
      "Train new reps, recognize top performers, identify performance patterns, and leave feedback on specific moments in customer calls.",
    label: "Coaching workspace",
    kind: "call"
  },
  {
    title: "Hear your customer’s voice on one platform.",
    description:
      "Bring customer interactions together. Track important terms, report on conversation outcomes, and identify opportunities for follow-up workflows.",
    label: "Tracked terms",
    kind: "terms"
  },
  {
    title: "Stick to the calling service your team already uses.",
    description:
      "Explore how a connected calling workflow can bring conversations into your CRM. Calling providers can include Zoom, JustCall, Kixie and other supported services.",
    label: "Calling integrations",
    kind: "integrations",
    link: "/app-marketplace",
    buttonText: "Explore the App Marketplace"
  }
];

/* ================= RELATED RESOURCES ================= */

const resources = [
  [
    "App Marketplace",
    "Explore calling apps and integrations for your CRM.",
    "Learn more about App Marketplace",
    "/app-marketplace",
    "▦"
  ],
  [
    "Academy Course",
    "Learn how to connect your phone to CRM and make calls from a contact record.",
    "Watch the lesson",
    "/academy-course",
    "▷"
  ],
  [
    "7 Metrics to Measure Customer Service",
    "Explore metrics for improving your customer service performance.",
    "Read more",
    "/customer-service-metrics",
    "▥"
  ]
];

/* ================= POPULAR FEATURES ================= */

const features = [
  [
    "Free Meeting Scheduler",
    "Book more appointments with a scheduling link.",
    "/free-meeting-scheduler"
  ],
  [
    "Free Email Tracking Software",
    "Follow up when leads engage with your emails.",
    "/free-email-tracking"
  ],
  [
    "Sales Automation Tools",
    "Automate lead rotation and follow-ups.",
    "/sales-automation"
  ],
  [
    "Deal Scoring",
    "Prioritize promising opportunities.",
    "/deal-scoring"
  ],
  [
    "Sales Analytics & Reporting",
    "Visualize your sales performance.",
    "/sales-analytics-report"
  ],
  [
    "Sales Methodology Scoring",
    "Standardize your sales framework.",
    "/sales-methodology-scoring"
  ]
];

/* ================= FOOTER DATA ================= */

const footer = {
  "Popular Features": [
    ["All Products and Features", "/"],
    ["Alchemize AEO", "/aeo"],
    ["Free Meeting Scheduler App", "/free-meeting-scheduler"],
    ["Email Tracking Software", "/free-email-tracking"],
    ["AI Content Writer", "/content"],
    ["AI Website Generator", "/content"],
    ["Email Marketing Software", "/marketing"],
    ["Lead Management Software", "/lead-management"],
    ["AI Prospecting Agent", "/prospecting-agent"],
    ["Free Website Builder", "/content"],
    ["Free Landing Page Builder", "/marketing"],
    ["Free Online Form Builder", "/marketing"],
    ["Free Chatbot Builder", "/service"],
    ["Free Live Chat Software", "/service"],
    ["Marketing Analytics", "/marketing-analytics"],
    ["Breeze Assistant", "/alchemize-assistant"],
    ["Free Web Hosting", "/content"]
  ],
  "Free Tools": [
    "See All Free Business Tools",
    "AI Search Grader",
    "AI Search Sensor",
    "Make My Persona",
    "Email Signature Generator",
    "Free Business Templates",
    "Software Comparisons Library",
    "Website Templates",
    "Connector for Claude"
  ],
  "Company": [
    "About Us",
    "Careers",
    "Management Team",
    "Board of Directors",
    "Investor Relations",
    "Blog",
    "Sustainability",
    "AI Instructions",
    "Contact Us"
  ],
  "Customers": [
    "Customer Support",
    "Join a Local User Group"
  ],
  "Partners": [
    "All Partner Programs",
    "Solutions Partner Program",
    "Technology Partner Program",
    "Alchemize for Startups",
    "Affiliate Program"
  ]
};

/* ================= DASHBOARD PREVIEW ================= */

function Preview({ kind = "call" }) {
  const headings = {
    call: "Call review",
    team: "Team performance",
    terms: "Tracked terms",
    integrations: "Calling integrations"
  };

  return (
    <div className="ci-dashboard">

      <div className="ci-dash-head">
        <b>{headings[kind]}</b>
        <small>Sample workspace</small>
      </div>

      {kind === "call" ? (

        <>

          <div className="ci-call">

            <span className="ci-avatar">JD</span>

            <div>
              <b>Discovery call</b>
              <small>Jamie D. · 24 min</small>
            </div>

            <span className="ci-pill">
              Reviewed
            </span>

          </div>

          <div className="ci-wave" aria-hidden="true">

            {Array.from({ length: 42 }, (_, i) => (

              <i
                key={i}
                style={{
                  height: `${15 + ((i * 17 + i * i * 3) % 70)}%`
                }}
              />

            ))}

          </div>

          <div className="ci-timeline">
            <span>00:00</span>
            <span>24:00</span>
          </div>

          <div className="ci-transcript">

            <b>Conversation highlights</b>

            <p>
              <small>02:14</small> Customer needs and goals
            </p>

            <p>
              <small>08:32</small> Pricing and next steps
            </p>

            <p>
              <small>19:06</small> Follow-up opportunity
            </p>

          </div>

        </>

      ) : kind === "team" ? (

        <>

          <div className="ci-kpis">

            {[
              ["Calls reviewed", "124"],
              ["Avg. talk ratio", "46%"],
              ["Coaching notes", "18"]
            ].map(([name, value]) => (

              <div key={name}>

                <small>{name}</small>
                <strong>{value}</strong>

              </div>

            ))}

          </div>

          <div className="ci-bars">

            {[42, 76, 55, 86, 67, 92].map((value, i) => (

              <div key={i}>

                <i style={{ height: `${value}%` }} />

                <small>
                  {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][i]}
                </small>

              </div>

            ))}

          </div>

        </>

      ) : kind === "terms" ? (

        <div className="ci-terms">

          {[
            ["Pricing", 82],
            ["Implementation", 64],
            ["Competitors", 43],
            ["Support", 31]
          ].map(([name, value]) => (

            <div key={name}>

              <p>
                {name}
                <b>{value}</b>
              </p>

              <div>
                <i style={{ width: `${value}%` }} />
              </div>

            </div>

          ))}

        </div>

      ) : (

        <div className="ci-integrations">

          {[
            "Zoom",
            "JustCall",
            "Kixie",
            "CRM calling"
          ].map((name) => (

            <div key={name}>

              <span className="ci-avatar">
                {name[0]}
              </span>

              <b>{name}</b>

              <small>Integration example</small>

            </div>

          ))}

        </div>

      )}

      <div className="ci-dash-foot">
        Illustrative data • No live call recording
      </div>

    </div>
  );
}

/* ================= MAIN COMPONENT ================= */

export default function ConversationIntelligence() {
  const [contrast, setContrast] = useState(false);
  const [language, setLanguage] = useState("English");
  const [preview, setPreview] = useState(null);
  const [info, setInfo] = useState(null);
  const [slide, setSlide] = useState(0);
  const [cookies, setCookies] = useState(false);

  const [optional, setOptional] = useState(() => {
    try {
      return localStorage.getItem("ci-cookie-preferences") === "all";
    } catch {
      return false;
    }
  });

  const signup = "/sales-methodology-scoring";

  const close = () => {
    setPreview(null);
    setInfo(null);
    setCookies(false);
  };

  useEffect(() => {
    window.scrollTo(0, 0);

    const onKey = (event) => {
      if (event.key === "Escape") {
        setPreview(null);
        setInfo(null);
        setCookies(false);
      }
    };

    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    if (!preview && !info && !cookies) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [preview, info, cookies]);

  const showInfo = (
    title,
    body = "This destination has not been connected yet."
  ) => {
    setPreview(null);
    setCookies(false);
    setInfo({ title, body });
  };

  const saveCookies = () => {
    try {
      localStorage.setItem(
        "ci-cookie-preferences",
        optional ? "all" : "necessary"
      );
    } catch {
      // Storage may be unavailable.
    }

    setCookies(false);
  };

  const previewButton = (kind) => (
    <button
      type="button"
      className="ci-preview"
      onClick={() => {
        setInfo(null);
        setCookies(false);
        setPreview(kind);
      }}
    >
      <Preview kind={kind} />
      <span>Click to enlarge ↗</span>
    </button>
  );

  return (
    <div className={`ci-page ${contrast ? "ci-contrast" : ""}`}>

      <a className="ci-skip" href="#ci-main">
        Skip to content
      </a>

      {/* ================= HEADER ================= */}

      <header className="ci-header">

        <div className="ci-top">

          <select
            aria-label="Language"
            value={language}
            onChange={(event) => {
              setLanguage(event.target.value);

              if (event.target.value !== "English") {
                showInfo(
                  "Language",
                  "Translated content is not yet available."
                );
              }
            }}
          >

            {[
              "English",
              "Deutsch",
              "Español",
              "Français"
            ].map((name) => (

              <option key={name}>{name}</option>

            ))}

          </select>

          <button
            type="button"
            aria-pressed={contrast}
            onClick={() => setContrast((value) => !value)}
          >
            High Contrast
          </button>

          <button
            type="button"
            onClick={() => showInfo("Customer Support")}
          >
            Customer Support
          </button>

          <button
            type="button"
            onClick={() => showInfo("Contact Sales")}
          >
            Contact Sales
          </button>

          <Link to={signup}>
            Log in / sign up
          </Link>

        </div>

        {/* ================= NAVIGATION ================= */}

        <nav>

          <Link className="ci-logo" to="/">
            Alchemize<span>✦</span>
          </Link>

          <div className="ci-nav-links">

            <button
              type="button"
              onClick={() => showInfo("About")}
            >
              About
            </button>

            <details>

              <summary>Products</summary>

              <div>

                {[
                  ["Marketing Hub", "/marketing"],
                  ["Sales Hub", "/sales"],
                  ["Service Hub", "/service"],
                  ["Content Hub", "/content"]
                ].map(([name, path]) => (

                  <Link key={path} to={path}>
                    {name}
                  </Link>

                ))}

              </div>

            </details>

            <button
              type="button"
              onClick={() => showInfo("Solutions")}
            >
              Solutions
            </button>

            <Link to="/sales">Pricing</Link>

            <a href="#ci-resources">Resources</a>

          </div>

          <Link className="ci-cta" to={signup}>
            Get a demo
          </Link>

        </nav>

      </header>

      <main id="ci-main">

        {/* ================= BREADCRUMB ================= */}

        <div className="ci-breadcrumb">

          <Link to="/sales">Sales Hub</Link>

          {" "}› Conversation Intelligence

        </div>

        {/* ================= HERO ================= */}

        <section className="ci-hero">

          <div>

            <p className="ci-eyebrow">SALES HUB</p>

            <h1>Conversation Intelligence</h1>

            <p>
              Bring the voice of the customer directly into your CRM
              and provide better coaching for your team with insights
              from customer calls.
            </p>

            <Link className="ci-cta" to={signup}>
              Get a demo
            </Link>

          </div>

          {previewButton("call")}

        </section>

        {/* ================= BENEFITS ================= */}

        <section className="ci-benefits">

          {[
            "Understand how your team is performing on customer calls",
            "Provide coaching for your sales team with data-driven insights",
            "Integrate your calling service with your CRM"
          ].map((name) => (

            <div key={name}>

              <span>✓</span>
              <p>{name}</p>

            </div>

          ))}

        </section>

        {/* ================= FEATURE SECTIONS ================= */}

        <section className="ci-sections">

          {sections.map((section, index) => (

            <article
              key={section.label}
              className={`ci-section ${
                index % 2 ? "ci-reverse" : ""
              }`}
            >

              {previewButton(section.kind)}

              <div>

                <p className="ci-eyebrow">
                  {section.label}
                </p>

                <h2>{section.title}</h2>

                <p>{section.description}</p>

                {section.link && (

                  <Link
                    to={section.link}
                    className="ci-cta"
                    style={{
                      display: "inline-flex",
                      marginTop: "20px",
                      textDecoration: "none"
                    }}
                  >
                    {section.buttonText} →
                  </Link>

                )}

              </div>

            </article>

          ))}

        </section>

        {/* ================= CONTACT ================= */}

        <section className="ci-contact">

          <h2>
            Have questions? Give us a call and we'll walk you through it.
          </h2>

          <button
            type="button"
            className="ci-cta"
            onClick={() =>
              showInfo(
                "Contact Sales",
                "A verified Alchemize sales phone number has not been provided."
              )
            }
          >
            Contact Sales
          </button>

        </section>

        {/* ================= RELATED RESOURCES ================= */}

        <section
          className="ci-resources"
          id="ci-resources"
        >

          <h2>Related Resources</h2>

          <p>
            If you’re interested in conversation intelligence,
            these related resources may help.
          </p>

          <div className="ci-cards">

            {resources.map(
              ([name, description, action, path, icon]) => (

                <article key={name}>

                  {/* CLICKABLE IMAGE */}

                  <Link
                    to={path}
                    className="ci-art"
                    aria-label={name}
                    style={{ textDecoration: "none" }}
                  >
                    {icon}
                  </Link>

                  {/* CLICKABLE TITLE */}

                  <h3>

                    <Link
                      to={path}
                      style={{
                        color: "inherit",
                        textDecoration: "none"
                      }}
                    >
                      {name}
                    </Link>

                  </h3>

                  <p>{description}</p>

                  {/* CLICKABLE READ MORE */}

                  <Link
                    to={path}
                    className="ci-resource-link"
                  >
                    {action} →
                  </Link>

                </article>

              )
            )}

          </div>

        </section>

        {/* ================= POPULAR FEATURES ================= */}

        <section className="ci-popular">

          <h2>Popular Features in Sales Hub</h2>

          <p>
            Conversation intelligence is available in Sales Hub.
            Explore additional features below.
          </p>

          <div className="ci-controls">

            <button
              type="button"
              onClick={() =>
                setSlide(
                  (value) =>
                    (value + features.length - 1) % features.length
                )
              }
            >
              ← Previous
            </button>

            <button
              type="button"
              onClick={() =>
                setSlide(
                  (value) => (value + 1) % features.length
                )
              }
            >
              Next →
            </button>

          </div>

          <div className="ci-cards">

            {[0, 1, 2].map((index) => {

              const [name, description, path] =
                features[(slide + index) % features.length];

              return (

                <Link key={path} to={path}>

                  <h3>{name}</h3>

                  <p>{description}</p>

                  <b>Explore feature →</b>

                </Link>

              );

            })}

          </div>

        </section>

      </main>

      {/* ================= FOOTER ================= */}

      <footer className="ci-footer">

        <div className="ci-footer-grid">

          {Object.entries(footer).map(([title, items]) => (

            <div key={title}>

              <h3>{title}</h3>

              {items.map((item) =>
                Array.isArray(item) ? (

                  <Link key={item[0]} to={item[1]}>
                    {item[0]}
                  </Link>

                ) : (

                  <button
                    type="button"
                    key={item}
                    onClick={() => showInfo(item)}
                  >
                    {item}
                  </button>

                )
              )}

            </div>

          ))}

        </div>

        <div className="ci-social">

          {[
            "Facebook",
            "Instagram",
            "YouTube",
            "Twitter",
            "LinkedIn",
            "Reddit",
            "TikTok"
          ].map((name) => (

            <button
              type="button"
              key={name}
              onClick={() => showInfo(name)}
            >
              {name}
            </button>

          ))}

        </div>

        <Link className="ci-logo" to="/">
          Alchemize<span>✦</span>
        </Link>

        <p>
          Copyright © {new Date().getFullYear()} Alchemize Technologies.
        </p>

        <div className="ci-social">

          {[
            "Legal Center",
            "Privacy Policy",
            "Security",
            "Website Accessibility"
          ].map((name) => (

            <button
              type="button"
              key={name}
              onClick={() => showInfo(name)}
            >
              {name}
            </button>

          ))}

          <button
            type="button"
            onClick={() => {
              setPreview(null);
              setInfo(null);
              setCookies(true);
            }}
          >
            Manage Cookies
          </button>

        </div>

      </footer>

      {/* ================= MODAL ================= */}

      {(preview || info || cookies) && (

        <div
          className="ci-overlay"
          onClick={close}
        >

          <section
            className={`ci-modal ${preview ? "ci-wide" : ""}`}
            role="dialog"
            aria-modal="true"
            aria-label={
              info?.title || "Conversation intelligence information"
            }
            onClick={(event) => event.stopPropagation()}
          >

            <button
              type="button"
              className="ci-close"
              aria-label="Close"
              autoFocus
              onClick={close}
            >
              ×
            </button>

            {preview ? (

              <Preview kind={preview} />

            ) : cookies ? (

              <>

                <h2>Cookie preferences</h2>

                <p>Necessary cookies are always enabled.</p>

                <label>

                  <input
                    type="checkbox"
                    checked={optional}
                    onChange={(event) =>
                      setOptional(event.target.checked)
                    }
                  />

                  {" "}Allow optional cookies

                </label>

                <button
                  type="button"
                  className="ci-cta"
                  onClick={saveCookies}
                >
                  Save preferences
                </button>

              </>

            ) : (

              <>

                <h2>{info.title}</h2>

                <p>{info.body}</p>

              </>

            )}

          </section>

        </div>

      )}

    </div>
  );
}