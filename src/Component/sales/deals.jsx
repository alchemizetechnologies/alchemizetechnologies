import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const benefits = [
  "Close more deals with a bird’s-eye view of your sales pipeline",
  "Accelerate deal closure with integrated quotes and automated workflows",
  "Increase sales win rates using intelligent pipeline insights"
];

const features = [
  [
    "Track and optimize your sales process.",
    "Use the sales dashboard to get total visibility into individual and team performance. View key sales activities, track how prospects are moving through your pipeline, and identify and remove roadblocks to close more deals.",
    "Deals dashboard organized by stage"
  ],
  [
    "Customize your sales pipeline.",
    "Your sales process adapts to your prospects’ needs, and so should your tools. With HubSpot’s pipeline management software, you can customize your ideal pipeline without help from IT.",
    "Organize deals by stage name",
    "Add, edit, and delete deal stages, and move deals forward by assigning tasks to your team. Then drag and drop deals between stages as they progress."
  ],
  [
    "Create and close deals in record time.",
    "Stop wasting time on manual data entry. Instead, send more deals, make more dials, and hit quota faster.",
    "Create deals form on dashboard",
    "Add new deals to your pipeline directly from a contact or company record, and save time by auto-filling the deal’s record with the most up-to-date information."
  ],
  [
    "Manage your sales pipeline’s health.",
    "Don’t let a single deal fall through the cracks. With full visibility into team and individual performance, you can easily identify where potential revenue is getting blocked, make corrections and rally your team around the most profitable deals.",
    "Deal forecast on sales dashboard"
  ]
];

/* ================= UPDATED RESOURCES ================= */

const resources = [
  [
    "Explore Customized Deal Pipelines",
    "Read the knowledge base article to set up and customize your deal pipelines and deal stages in HubSpot.",
    "Learn how to get started",
    "/deal-pipeline"
  ],
  [
    "A Guide on Sales Pipelines",
    "Everything you need to know about sales pipeline management, analytics, and how to drive sales revenue.",
    "Read the ultimate guide",
    "/guidesalespipeline"
  ],
  [
    "7 Daily Habits to Keep Your Pipeline Full",
    "Read our blog post to learn tactics to keep the top of your pipeline full at all times.",
    "Learn how to fill your pipeline",
    "/pipelinefull"
  ]
];

const faqs = [
  [
    "What is a sales pipeline?",
    "A sales pipeline is a visual representation of the stages a prospect moves through during the sales process, from initial contact to a closed deal."
  ],
  [
    "How much does HubSpot’s sales pipeline tools cost?",
    "HubSpot provides free CRM and pipeline management tools. Additional features and limits depend on the selected subscription."
  ],
  [
    "What makes HubSpot’s sales pipeline software popular?",
    "It combines deal tracking, contact management, sales activities, reporting, and automation within a connected CRM."
  ],
  [
    "How much time does it take to implement a sales pipeline?",
    "Implementation depends on your existing sales process, data volume, pipeline requirements, and integrations."
  ],
  [
    "How does HubSpot's pipeline management help close more deals?",
    "Pipeline management helps sales teams prioritize opportunities, identify roadblocks, assign follow-up tasks, and monitor deal progress."
  ],
  [
    "Does pipeline management work with other sales tools?",
    "Supported integrations can connect pipeline management with email, calendars, reporting, communication, and other business applications."
  ],
  [
    "How do you measure sales pipeline health?",
    "Common metrics include win rate, conversion rate, average deal size, sales cycle length, pipeline coverage, and deal velocity."
  ],
  [
    "What should I look for in pipeline management software?",
    "Consider customizable stages, CRM integration, reporting, automation, ease of use, collaboration, and scalability."
  ]
];

const popular = [
  [
    "Free Live Chat Software",
    "Connect with website visitors in real time to convert leads, close deals, and provide support.",
    null
  ],
  [
    "Contact Management Software",
    "Keep your CRM records up to date with ease. Add contacts and log activity with a single click.",
    "/contactmanagement"
  ],
  [
    "Free Pipeline Management Software",
    "Visualize your entire sales cycle in an easy-to-follow pipeline to prioritize leads and close more deals.",
    "/deals"
  ],
  [
    "Free Meeting Scheduler",
    "Schedule meetings and connect with customers more efficiently.",
    "/free-meeting-scheduler"
  ],
  [
    "Dashboard & Reporting Software",
    "Track performance using reporting and analytics tools.",
    "/dashboard-reporting"
  ],
  [
    "Sales Automation",
    "Automate repetitive sales tasks and improve productivity.",
    "/sales-automation"
  ]
];

const assistants = [
  ["ChatGPT", "https://chatgpt.com/", "AI"],
  ["Perplexity", "https://www.perplexity.ai/", "P"],
  ["Claude", "https://claude.ai/", "C"],
  ["Gemini", "https://gemini.google.com/", "✦"],
  ["Grok", "https://grok.com/", "G"]
];

const footerGroups = [
  [
    "Popular Features",
    [
      ["All Products and Features", "/customerplatform"],
      ["HubSpot AEO", "/aeo"],
      ["Free Meeting Scheduler App", "/free-meeting-scheduler"],
      ["Email Tracking Software", "/free-email-tracking"],
      ["AI Content Writer", null],
      ["AI Website Generator", null],
      ["Email Marketing Software", "/marketing"],
      ["Lead Management Software", "/lead-management"],
      ["AI Prospecting Agent", "/prospecting-agent"],
      ["Free Website Builder", "/content"],
      ["Free Landing Page Builder", "/content"],
      ["Free Online Form Builder", "/marketing"],
      ["Free Chatbot Builder", null],
      ["Free Live Chat Software", null],
      ["Marketing Analytics", "/marketing-analytics"],
      ["Breeze Assistant", "/alchemize-assistant"],
      ["Free Web Hosting", null]
    ]
  ],
  [
    "Free Tools",
    [
      ["See All Free Business Tools", "/fullyintegratedsmartcrm"],
      ["AI Search Grader", null],
      ["AI Search Sensor", null],
      ["Make My Persona", null],
      ["Email Signature Generator", null],
      ["Free Business Templates", null],
      ["Software Comparisons Library", null],
      ["Website Templates", null],
      ["Connector for Claude", "/thirdpartyintegration"]
    ]
  ],
  [
    "Company",
    [
      ["About Us", null],
      ["Careers", null],
      ["Management Team", null],
      ["Board of Directors", null],
      ["Investor Relations", null],
      ["Blog", null],
      ["Sustainability", null],
      ["AI Instructions", null],
      ["Contact Us", null]
    ]
  ],
  [
    "Customers",
    [
      ["Customer Support", null],
      ["Join a Local User Group", null]
    ]
  ],
  [
    "Partners",
    [
      ["All Partner Programs", null],
      ["Solutions Partner Program", null],
      ["Technology Partner Program", null],
      ["HubSpot for Startups", null],
      ["Affiliate Program", null]
    ]
  ]
];

function Blank({ className = "", label }) {
  return (
    <div
      className={`dl-blank ${className}`}
      role="img"
      aria-label={label}
    >
      {/* Add your image here */}
    </div>
  );
}

export default function Deals() {
  const [activeFaq, setActiveFaq] = useState(null);
  const [slide, setSlide] = useState(0);
  const [visible, setVisible] = useState(3);
  const [modal, setModal] = useState(null);
  const [contrast, setContrast] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);

    const resize = () => {
      setVisible(
        window.innerWidth < 600
          ? 1
          : window.innerWidth < 900
          ? 2
          : 3
      );

      setSlide(0);
    };

    resize();

    window.addEventListener("resize", resize);

    return () => {
      window.removeEventListener("resize", resize);
    };
  }, []);

  useEffect(() => {
    if (!modal) return;

    const close = (e) => {
      if (e.key === "Escape") {
        setModal(null);
      }
    };

    window.addEventListener("keydown", close);

    return () => {
      window.removeEventListener("keydown", close);
    };
  }, [modal]);

  const unavailable = (title) => {
    setModal({
      title,
      text: "This destination has not been connected yet."
    });
  };

  const preview = (title) => {
    setModal({
      title,
      preview: true
    });
  };

  const freeButton = (
    <button
      type="button"
      className="dl-btn"
      onClick={() => window.location.assign("/signup")}
    >
      Get started free
    </button>
  );

  const maxSlide = popular.length - visible;

  return (
    <div className={`dl-page ${contrast ? "dl-contrast" : ""}`}>

      <a className="dl-skip" href="#dl-main">
        Skip to content
      </a>

      {/* ================= HEADER ================= */}

      <header className="dl-header">

        <div className="dl-wrap dl-topbar">

          <span>English</span>

          <button
            type="button"
            aria-pressed={contrast}
            onClick={() => setContrast((v) => !v)}
          >
            High Contrast
          </button>

          <button
            type="button"
            onClick={() => unavailable("Customer Support")}
          >
            Customer Support
          </button>

          <button
            type="button"
            onClick={() => unavailable("Contact Sales")}
          >
            Contact Sales
          </button>

          <button
            type="button"
            onClick={() => unavailable("Log in")}
          >
            Log in
          </button>

        </div>

        <nav className="dl-wrap dl-nav">

          <Link to="/" className="dl-logo">
            Alchemize
          </Link>

          <button
            type="button"
            onClick={() => unavailable("About")}
          >
            About
          </button>

          <Link to="/fullyintegratedsmartcrm">
            Products
          </Link>

          <Link to="/customerplatform">
            Solutions
          </Link>

          <button
            type="button"
            onClick={() => unavailable("Pricing")}
          >
            Pricing
          </button>

          <a href="#dl-resources">
            Resources
          </a>

          {freeButton}

        </nav>

      </header>

      <main id="dl-main">

        {/* ================= BREADCRUMB ================= */}

        <nav
          className="dl-wrap dl-breadcrumb"
          aria-label="Breadcrumb"
        >

          <Link to="/fullyintegratedsmartcrm">
            HubSpot CRM
          </Link>

          <span>›</span>

          <span>Free Pipeline Management Software</span>

        </nav>

        {/* ================= HERO ================= */}

        <section className="dl-hero">

          <div className="dl-wrap dl-grid">

            <div className="dl-hero-content">

              <p className="dl-eyebrow">
                Free Pipeline Management Software
              </p>

              <h1>
                Free Pipeline Management Software Free
              </h1>

              <p>
                Visualize your entire sales cycle using
                pipeline management software to prioritize
                leads and close more deals.
              </p>

              {freeButton}

            </div>

            <Blank
              className="dl-hero-image"
              label="Sales dashboard"
            />

          </div>

        </section>

        {/* ================= BENEFITS ================= */}

        <section className="dl-wrap dl-benefits">

          {benefits.map((text) => (
            <div className="dl-benefit" key={text}>

              <span aria-hidden="true">✓</span>

              <p>{text}</p>

            </div>
          ))}

        </section>

        {/* ================= INTRODUCTION ================= */}

        <section className="dl-section dl-soft">

          <div className="dl-wrap dl-grid">

            <div>

              <Blank
                className="dl-image"
                label="Deal pipeline waterfall summary"
              />

              <button
                type="button"
                className="dl-text-btn"
                onClick={() =>
                  preview("Deal pipeline waterfall summary")
                }
              >
                Click to enlarge ↗
              </button>

            </div>

            <div>

              <h2>Take control of your sales pipeline.</h2>

              <p>
                Tracking your sales process can be time-consuming,
                especially as you scale. When your team needs
                multiple tools to perform key activities, track
                prospects, and progress towards quota, they are
                left with little time to engage leads.
              </p>

              <p>
                With HubSpot’s free pipeline management software,
                organize and track your entire sales cycle in one
                place. Easily identify roadblocks, track performance,
                and zero in on the most lucrative deals from the
                sales dashboard.
              </p>

              <p>
                Use that data to customize your process and
                multiply your revenue.
              </p>

            </div>

          </div>

        </section>

        {/* ================= AI ASSISTANTS ================= */}

        <section className="dl-wrap dl-ai">

          <h3>
            Let AI summarize this page in seconds.
            Choose your favorite AI assistant below:
          </h3>

          <div className="dl-ai-links">

            {assistants.map(([name, url, icon]) => (

              <a
                key={name}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                title={name}
              >

                <span className="dl-ai-icon">
                  {icon}
                </span>

                {name}

              </a>

            ))}

          </div>

          <small>
            Open your preferred assistant and paste the
            page content to request a summary.
          </small>

        </section>

        {/* ================= FEATURES ================= */}

        {features.map(([title, text, image, extra], i) => (

          <section
            className={`dl-section ${i % 2 ? "dl-soft" : ""}`}
            key={title}
          >

            <div
              className={`dl-wrap dl-grid ${
                i % 2 ? "dl-reverse" : ""
              }`}
            >

              <div>

                <h2>{title}</h2>

                <p>{text}</p>

                {extra && <p>{extra}</p>}

              </div>

              <div>

                <Blank
                  className="dl-image"
                  label={image}
                />

                <button
                  type="button"
                  className="dl-text-btn"
                  onClick={() => preview(image)}
                >
                  Click to enlarge ↗
                </button>

              </div>

            </div>

          </section>

        ))}

        {/* ================= CONTACT CTA ================= */}

        <section className="dl-section dl-dark dl-center">

          <div className="dl-wrap">

            <h2>
              Have questions? Give us a call and
              we'll walk you through it.
            </h2>

            <a
              className="dl-phone"
              href="tel:+18884827768"
            >
              +1 888 482 7768
            </a>

          </div>

        </section>

        {/* ================= UPDATED RELATED RESOURCES ================= */}

        <section className="dl-section" id="dl-resources">

          <div className="dl-wrap">

            <div className="dl-heading">

              <h2>Related Resources</h2>

              <p>
                If you’re interested in pipeline management
                software, these related resources may help.
              </p>

            </div>

            <div className="dl-three">

              {resources.map(([title, desc, action, path]) => (

                <article className="dl-card" key={title}>

                  {path ? (

                    <Link
                      to={path}
                      aria-label={title}
                    >

                      <Blank
                        className="dl-resource-image"
                        label={title}
                      />

                    </Link>

                  ) : (

                    <Blank
                      className="dl-resource-image"
                      label={title}
                    />

                  )}

                  <div className="dl-card-body">

                    <h3>

                      {path ? (

                        <Link
                          className="dl-title-btn"
                          to={path}
                        >
                          {title}
                        </Link>

                      ) : (

                        <button
                          type="button"
                          className="dl-title-btn"
                          onClick={() => unavailable(title)}
                        >
                          {title}
                        </button>

                      )}

                    </h3>

                    <p>{desc}</p>

                    {path ? (

                      <Link
                        className="dl-text-btn"
                        to={path}
                      >
                        {action} →
                      </Link>

                    ) : (

                      <button
                        type="button"
                        className="dl-text-btn"
                        onClick={() => unavailable(title)}
                      >
                        {action} →
                      </button>

                    )}

                  </div>

                </article>

              ))}

            </div>

          </div>

        </section>

        {/* ================= FAQ ================= */}

        <section className="dl-section dl-soft">

          <div className="dl-wrap">

            <div className="dl-heading">

              <h2>Frequently Asked Questions</h2>

              <p>
                Get answers to common questions about
                HubSpot's free pipeline management software.
              </p>

            </div>

            <div className="dl-faq">

              {faqs.map(([question, answer], i) => (

                <article className="dl-faq-item" key={question}>

                  <button
                    type="button"
                    aria-expanded={activeFaq === i}
                    aria-controls={`dl-faq-answer-${i}`}
                    onClick={() =>
                      setActiveFaq(
                        activeFaq === i ? null : i
                      )
                    }
                  >

                    {question}

                    <span>
                      {activeFaq === i ? "−" : "+"}
                    </span>

                  </button>

                  <div
                    id={`dl-faq-answer-${i}`}
                    hidden={activeFaq !== i}
                  >

                    <p>{answer}</p>

                  </div>

                </article>

              ))}

            </div>

          </div>

        </section>

        {/* ================= POPULAR FEATURES ================= */}

        <section className="dl-section">

          <div className="dl-wrap">

            <div className="dl-heading">

              <h2>
                Popular Features in HubSpot's Smart CRM
              </h2>

              <p>
                Pipeline management software is available in
                HubSpot's customer platform. Explore additional
                features below.
              </p>

            </div>

            <div className="dl-controls">

              <button
                type="button"
                onClick={() =>
                  setSlide((v) =>
                    v === 0 ? maxSlide : v - 1
                  )
                }
              >
                ← Previous
              </button>

              <button
                type="button"
                onClick={() =>
                  setSlide((v) =>
                    v >= maxSlide ? 0 : v + 1
                  )
                }
              >
                Next →
              </button>

            </div>

            <div className="dl-window">

              <div
                className="dl-track"
                style={{
                  transform: `translateX(-${slide * 100 / visible}%)`
                }}
              >

                {popular.map(([title, desc, path]) => (

                  <div
                    className="dl-slide"
                    style={{
                      flexBasis: `${100 / visible}%`
                    }}
                    key={title}
                  >

                    {path ? (

                      <Link
                        className="dl-card dl-popular"
                        to={path}
                      >

                        <h3>{title}</h3>

                        <p>{desc}</p>

                        <strong>Learn more →</strong>

                      </Link>

                    ) : (

                      <button
                        type="button"
                        className="dl-card dl-popular"
                        onClick={() => unavailable(title)}
                      >

                        <h3>{title}</h3>

                        <p>{desc}</p>

                        <strong>Learn more →</strong>

                      </button>

                    )}

                  </div>

                ))}

              </div>

            </div>

          </div>

        </section>

      </main>

      {/* ================= FOOTER ================= */}

      <footer className="dl-footer">

        <div className="dl-wrap dl-footer-grid">

          {footerGroups.map(([title, items]) => (

            <div key={title}>

              <h3>{title}</h3>

              {items.map(([name, path]) =>

                path ? (

                  <Link key={name} to={path}>
                    {name}
                  </Link>

                ) : (

                  <button
                    key={name}
                    type="button"
                    onClick={() => unavailable(name)}
                  >
                    {name}
                  </button>

                )

              )}

            </div>

          ))}

        </div>

        <div className="dl-wrap dl-social">

          {[
            ["Facebook", "https://www.facebook.com/hubspot"],
            ["Instagram", "https://www.instagram.com/hubspot"],
            ["YouTube", "https://www.youtube.com/user/HubSpot"],
            ["LinkedIn", "https://www.linkedin.com/company/hubspot"],
            ["Reddit", "https://www.reddit.com/r/hubspot/"],
            ["TikTok", "https://www.tiktok.com/@hubspot"]
          ].map(([name, url]) => (

            <a
              key={name}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {name}
            </a>

          ))}

        </div>

        <div className="dl-wrap dl-footer-bottom">

          <Link className="dl-logo" to="/">
            Alchemize
          </Link>

          <p>
            Copyright © {new Date().getFullYear()}
            {" "}Alchemize Technologies.
          </p>

          <div className="dl-legal">

            {[
              "Legal Center",
              "Privacy Policy",
              "Security",
              "Website Accessibility",
              "Manage Cookies"
            ].map((name) => (

              <button
                type="button"
                key={name}
                onClick={() => unavailable(name)}
              >
                {name}
              </button>

            ))}

          </div>

          <Link
            className="dl-back"
            to="/fullyintegratedsmartcrm"
          >
            ← Back to Smart CRM
          </Link>

        </div>

      </footer>

      {/* ================= MODAL ================= */}

      {modal && (

        <div
          className="dl-overlay"
          onClick={() => setModal(null)}
        >

          <section
            className="dl-modal"
            role="dialog"
            aria-modal="true"
            aria-label={modal.title}
            onClick={(e) => e.stopPropagation()}
          >

            <button
              type="button"
              autoFocus
              className="dl-close"
              aria-label="Close"
              onClick={() => setModal(null)}
            >
              ×
            </button>

            <h2>{modal.title}</h2>

            {modal.preview ? (

              <>
                <Blank
                  className="dl-modal-image"
                  label={modal.title}
                />

                <p>Image placeholder</p>
              </>

            ) : (

              <p>{modal.text}</p>

            )}

          </section>

        </div>

      )}

    </div>
  );
}