import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import MarketingFooter from "../shared/MarketingFooter";

/* ================= BENEFITS ================= */

const benefits = [
  "Stay inside your CRM instead of switching tools",
  "Make a to-do list and take action directly within HubSpot",
  "Review upcoming meetings and easily build customer relationships"
];

/* ================= TRUSTED BRANDS ================= */

const brands = [
  "frontify",
  "VMware",
  "Loom",
  "monday.com",
  "Trello",
  "Momentive"
];

/* ================= FEATURES ================= */

const features = [
  {
    title: "Stay in sync without slowing down.",
    description:
      "HubSpot’s task management software makes seeing all your prospect details in one place easy. Sync your calendar and connect to meetings quickly and directly from HubSpot. See a live feed of prospects as they open emails, browse web pages, or browse sales collateral.",
    image: "Sync calendar with task",
    reverse: false
  },
  {
    title: "Optimize your process for faster selling.",
    description:
      "Flow from one task to the next with all the information you need in your task queue. Add new tasks from HubSpot workflows, your email inbox, or your to-do list. Call and email prospects, or connect over social, all without leaving HubSpot.",
    image: "Prioritizing tasks using queues",
    reverse: true
  },
  {
    title: "Focus on tasks that matter.",
    description:
      "Embedded reporting allows reps to easily track their activity and pipeline progress to stay focused throughout the day. View insights on past task performance, such as deals created, calls made, and activities completed.",
    image: "Crossing tasks off to-do list",
    reverse: false
  }
];

/* ================= RELATED RESOURCES ================= */

const resources = [
  [
    "10+ Ways to Increase Your Productivity At Work and At Home",
    "Discover low-effort ways to boost your productivity – whether you’re working from home or heading to the office.",
    "Read 10+ ways to be productive",
    "/increaseproductivity"
  ],
  [
    "Task Management: The Ultimate Guide",
    "Read the guide that can help you handle one-off and recurring tasks with minimal time and effort.",
    "Read the task management guide",
    "/taskmanagementguide"
  ],
  [
    "Get More Done in Less Time With These 11 Task Management Tools",
    "We’ve curated a list for you that separates the solid ones from the rest.",
    "See 11 best to-do list tools",
    "/taskmanagementtools"
  ]
];

/* ================= FAQ ================= */

const faqs = [
  [
    "What is task management software?",
    "Task management software helps individuals and teams create, organize, assign, prioritize, and track tasks. It provides a central workspace for managing daily activities, deadlines, and customer follow-ups."
  ],
  [
    "What are popular task management software features?",
    "Popular features include task lists, reminders, due dates, task queues, activity tracking, calendar integration, team assignments, workflow automation, and reporting."
  ],
  [
    "How much does HubSpot’s task management software cost?",
    "HubSpot offers task management capabilities within its free CRM tools. Additional automation, reporting, and advanced features may depend on your subscription."
  ],
  [
    "Can I access tasks on my mobile device?",
    "CRM mobile applications can help users access and manage tasks, customer records, and upcoming activities while away from their desks. Available capabilities depend on the application and account configuration."
  ],
  [
    "Can I connect tasks to my email?",
    "Supported email integrations can help you manage follow-up activities and connect customer communication with your CRM tasks."
  ],
  [
    "Can I create tasks for my team?",
    "Task management tools can support assigning tasks to team members, setting deadlines, and tracking progress, subject to account permissions and available features."
  ]
];

/* ================= POPULAR FEATURES ================= */

const popularFeatures = [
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
    "Schedule meetings with prospects and customers without unnecessary back-and-forth emails.",
    "/free-meeting-scheduler"
  ],
  [
    "Email Tracking Software",
    "Track email engagement and follow up with prospects at the right time.",
    "/free-email-tracking"
  ],
  [
    "Sales Automation",
    "Automate repetitive sales activities and spend more time building customer relationships.",
    "/sales-automation"
  ],
  [
    "Lead Management Software",
    "Organize your leads and manage follow-up activities from a connected workspace.",
    "/lead-management"
  ],
  [
    "Dashboard & Reporting Software",
    "Monitor sales activities and understand your team's performance.",
    "/dashboard-reporting"
  ]
];

/* ================= IMAGE PLACEHOLDER ================= */

function Blank({ className = "", label }) {
  return (
    <div
      className={`ta-blank ${className}`}
      role="img"
      aria-label={label}
    >
      {/* Add your image here */}
    </div>
  );
}

/* ================= TASK MANAGEMENT PAGE ================= */

export default function TaskActivities() {
  const [activeFaq, setActiveFaq] = useState(null);
  const [slide, setSlide] = useState(0);
  const [visible, setVisible] = useState(3);
  const [modal, setModal] = useState(null);
  const [contrast, setContrast] = useState(false);
  const [language, setLanguage] = useState("English");

  /* ================= SCROLL AND RESPONSIVE CAROUSEL ================= */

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

  /* ================= CLOSE MODAL ================= */

  useEffect(() => {
    if (!modal) return;

    const handleEscape = event => {
      if (event.key === "Escape") {
        setModal(null);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, [modal]);

  /* ================= MODAL FUNCTIONS ================= */

  const unavailable = title => {
    setModal({
      title,
      text: "This destination has not been connected yet."
    });
  };

  const preview = title => {
    setModal({
      title,
      preview: true
    });
  };

  /* ================= BUTTONS ================= */

  const freeButton = (
    <button
      type="button"
      className="ta-btn ta-btn-primary"
      onClick={() => window.location.assign("/signup")}
    >
      Get started free
    </button>
  );

  const demoButton = (
    <button
      type="button"
      className="ta-btn ta-btn-secondary"
      onClick={() => window.location.assign("/demo")}
    >
      Get a demo
    </button>
  );

  const maxSlide = Math.max(
    0,
    popularFeatures.length - visible
  );

  return (
    <div
      className={`ta-page ${
        contrast ? "ta-contrast" : ""
      }`}
    >

      <a className="ta-skip" href="#ta-main">
        Skip to content
      </a>

      {/* ================= HEADER ================= */}

      <header className="ta-header">

        <div className="ta-wrap ta-topbar">

          <select
            className="ta-language"
            aria-label="Select a language"
            value={language}
            onChange={event => {
              const selected = event.target.value;

              setLanguage(selected);

              if (selected !== "English") {
                setModal({
                  title: selected,
                  text: "Translation is not available yet. This page currently displays English content."
                });
              }
            }}
          >

            <option value="English">English</option>
            <option value="Deutsch">Deutsch</option>
            <option value="Español">Español</option>
            <option value="Français">Français</option>
            <option value="日本語">日本語</option>
            <option value="Português">Português</option>

          </select>

          <button
            type="button"
            aria-pressed={contrast}
            onClick={() =>
              setContrast(value => !value)
            }
          >
            High Contrast
          </button>

          <button
            type="button"
            onClick={() =>
              unavailable("Customer Support")
            }
          >
            Customer Support
          </button>

          <button
            type="button"
            onClick={() =>
              unavailable("Contact Sales")
            }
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

        {/* ================= MAIN NAVIGATION ================= */}

        <nav className="ta-wrap ta-nav">

          <Link to="/" className="ta-logo">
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

          <a href="#ta-resources">
            Resources
          </a>

          <div className="ta-nav-actions">

            {freeButton}

            {demoButton}

          </div>

        </nav>

      </header>

      <main id="ta-main">

        {/* ================= BREADCRUMB ================= */}

        <nav
          className="ta-wrap ta-breadcrumb"
          aria-label="Breadcrumb"
        >

          <Link to="/fullyintegratedsmartcrm">
            All Products
          </Link>

          <span aria-hidden="true">›</span>

          <span>Task Management Software</span>

        </nav>

        {/* ================= HERO SECTION ================= */}

        <section className="ta-hero">

          <div className="ta-wrap ta-grid">

            <div className="ta-hero-content">

              <p className="ta-eyebrow">
                Task Management Software
              </p>

              <h1>Task Management Software</h1>

              <p>
                Store, track, manage, and report on the
                tasks and activities that build customer
                relationships and streamline your sales process.
              </p>

              <div className="ta-actions">

                {freeButton}

                {demoButton}

              </div>

            </div>

            <Blank
              className="ta-hero-image"
              label="Tasks completed"
            />

          </div>

        </section>

        {/* ================= BENEFITS ================= */}

        <section className="ta-wrap ta-benefits">

          {benefits.map(text => (

            <div className="ta-benefit" key={text}>

              <span aria-hidden="true">✓</span>

              <p>{text}</p>

            </div>

          ))}

        </section>

        {/* ================= INTRODUCTION ================= */}

        <section className="ta-section ta-soft">

          <div className="ta-wrap ta-grid">

            <div className="ta-visual">

              <Blank
                className="ta-image"
                label="Creating a follow-up task"
              />

              <button
                type="button"
                className="ta-text-btn"
                onClick={() =>
                  preview("Creating a follow-up task")
                }
              >
                Click to enlarge ↗
              </button>

            </div>

            <div className="ta-copy">

              <h2>
                Streamline your to-do list with
                task management software.
              </h2>

              <p>
                When talking to prospects, how much time
                do you spend moving between inboxes,
                calendars, spreadsheets, and CRM?
              </p>

              <p>
                Rather than juggling tabs, keep track of
                all your to-dos in one place. HubSpot’s
                task dashboard gives you a personalized
                command center with all your tasks,
                meetings, and contact details in one place.
              </p>

              <p>
                No more scrambling between different tools.
                Track your prospects, scale your outreach,
                and build relationships with ease.
              </p>

            </div>

          </div>

        </section>

        {/* ================= TRUSTED BRANDS ================= */}

        <section className="ta-trusted">

          <div className="ta-wrap">

            <p className="ta-trusted-label">
              TRUSTED BY
            </p>

            <div className="ta-brand-grid">

              {brands.map((brand, index) => (

                <div
                  className={`ta-brand ta-brand-${index + 1}`}
                  key={brand}
                >

                  {/* Replace text with brand logo if available */}

                  <span>{brand}</span>

                </div>

              ))}

            </div>

          </div>

        </section>

        {/* ================= FEATURE SECTIONS ================= */}

        {features.map((feature, index) => (

          <section
            className={`ta-section ${
              index % 2 ? "ta-soft" : ""
            }`}
            key={feature.title}
          >

            <div
              className={`ta-wrap ta-grid ${
                feature.reverse ? "ta-reverse" : ""
              }`}
            >

              <div className="ta-copy">

                <h2>{feature.title}</h2>

                <p>{feature.description}</p>

              </div>

              <div className="ta-visual">

                <Blank
                  className="ta-image"
                  label={feature.image}
                />

                <button
                  type="button"
                  className="ta-text-btn"
                  onClick={() =>
                    preview(feature.image)
                  }
                >
                  Click to enlarge ↗
                </button>

              </div>

            </div>

          </section>

        ))}

        {/* ================= CONTACT SECTION ================= */}

        <section className="ta-section ta-dark">

          <div className="ta-wrap ta-center">

            <h2>
              Have questions? Give us a call and
              we'll walk you through it.
            </h2>

            <a
              className="ta-phone"
              href="tel:+18884827768"
            >
              +1 888 482 7768
            </a>

          </div>

        </section>

        {/* ================= RELATED RESOURCES ================= */}

        <section
          className="ta-section"
          id="ta-resources"
        >

          <div className="ta-wrap">

            <div className="ta-heading">

              <h2>Related Resources</h2>

              <p>
                If you’re interested in task management
                software, these related resources may help.
              </p>

            </div>

            <div className="ta-three">

              {resources.map(
                ([title, description, action, path]) => (

                  <article
                    className="ta-card"
                    key={title}
                  >

                    {path ? (

                      <Link
                        to={path}
                        aria-label={title}
                      >

                        <Blank
                          className="ta-resource-image"
                          label={title}
                        />

                      </Link>

                    ) : (

                      <Blank
                        className="ta-resource-image"
                        label={title}
                      />

                    )}

                    <div className="ta-card-body">

                      <h3>

                        {path ? (

                          <Link
                            className="ta-title-btn"
                            to={path}
                          >
                            {title}
                          </Link>

                        ) : (

                          <button
                            type="button"
                            className="ta-title-btn"
                            onClick={() =>
                              unavailable(title)
                            }
                          >
                            {title}
                          </button>

                        )}

                      </h3>

                      <p>{description}</p>

                      {path ? (

                        <Link
                          className="ta-text-btn"
                          to={path}
                        >
                          {action} →
                        </Link>

                      ) : (

                        <button
                          type="button"
                          className="ta-text-btn"
                          onClick={() =>
                            unavailable(title)
                          }
                        >
                          {action} →
                        </button>

                      )}

                    </div>

                  </article>

                )
              )}

            </div>

          </div>

        </section>

        {/* ================= FAQ SECTION ================= */}

        <section className="ta-section ta-soft">

          <div className="ta-wrap">

            <div className="ta-heading">

              <h2>Frequently Asked Questions</h2>

            </div>

            <div className="ta-faq">

              {faqs.map(
                ([question, answer], index) => (

                  <article
                    className="ta-faq-item"
                    key={question}
                  >

                    <button
                      type="button"
                      aria-expanded={
                        activeFaq === index
                      }
                      aria-controls={
                        `ta-faq-answer-${index}`
                      }
                      onClick={() =>
                        setActiveFaq(previous =>
                          previous === index
                            ? null
                            : index
                        )
                      }
                    >

                      {question}

                      <span aria-hidden="true">

                        {activeFaq === index
                          ? "−"
                          : "+"}

                      </span>

                    </button>

                    <div
                      id={`ta-faq-answer-${index}`}
                      hidden={activeFaq !== index}
                    >

                      <p>{answer}</p>

                    </div>

                  </article>

                )
              )}

            </div>

          </div>

        </section>

        {/* ================= POPULAR FEATURES ================= */}

        <section className="ta-section">

          <div className="ta-wrap">

            <div className="ta-heading">

              <h2>Popular Features in HubSpot</h2>

              <p>
                Task management software is available
                for free. Explore additional HubSpot
                features below.
              </p>

            </div>

            {/* ================= CAROUSEL CONTROLS ================= */}

            <div className="ta-controls">

              <button
                type="button"
                aria-label="Previous features"
                onClick={() =>
                  setSlide(previous =>
                    previous === 0
                      ? maxSlide
                      : previous - 1
                  )
                }
              >
                ← Previous
              </button>

              <button
                type="button"
                aria-label="Next features"
                onClick={() =>
                  setSlide(previous =>
                    previous >= maxSlide
                      ? 0
                      : previous + 1
                  )
                }
              >
                Next →
              </button>

            </div>

            {/* ================= CAROUSEL TRACK ================= */}

            <div className="ta-window">

              <div
                className="ta-track"
                style={{
                  transform: `translateX(-${
                    slide * 100 / visible
                  }%)`
                }}
              >

                {popularFeatures.map(
                  ([title, description, path], index) => (

                    <div
                      className="ta-slide"
                      key={title}
                      style={{
                        flexBasis: `${100 / visible}%`
                      }}
                      aria-hidden={
                        index < slide ||
                        index >= slide + visible
                      }
                    >

                      {path ? (

                        <Link
                          className="ta-card ta-popular"
                          to={path}
                          tabIndex={
                            index >= slide &&
                            index < slide + visible
                              ? 0
                              : -1
                          }
                        >

                          <h3>{title}</h3>

                          <p>{description}</p>

                          <strong>Learn more →</strong>

                        </Link>

                      ) : (

                        <button
                          type="button"
                          className="ta-card ta-popular"
                          tabIndex={
                            index >= slide &&
                            index < slide + visible
                              ? 0
                              : -1
                          }
                          onClick={() =>
                            unavailable(title)
                          }
                        >

                          <h3>{title}</h3>

                          <p>{description}</p>

                          <strong>Learn more →</strong>

                        </button>

                      )}

                    </div>

                  )
                )}

              </div>

            </div>

            {/* ================= CAROUSEL DOTS ================= */}

            <div className="ta-carousel-dots">

              {Array.from(
                { length: maxSlide + 1 },
                (_, index) => (

                  <button
                    type="button"
                    key={index}
                    className={
                      slide === index
                        ? "ta-dot ta-dot-active"
                        : "ta-dot"
                    }
                    aria-label={`Go to slide ${index + 1}`}
                    aria-current={slide === index}
                    onClick={() => setSlide(index)}
                  />

                )
              )}

            </div>

          </div>

        </section>

        {/* ================= BACK TO SMART CRM ================= */}

        <section className="ta-bottom">

          <div className="ta-wrap ta-center">

            <Link
              className="ta-btn ta-btn-secondary"
              to="/fullyintegratedsmartcrm"
            >
              ← Back to Smart CRM
            </Link>

          </div>

        </section>

      </main>

      {/* ================= COMMON FOOTER ================= */}

      <MarketingFooter />

      {/* ================= IMAGE / INFORMATION MODAL ================= */}

      {modal && (

        <div
          className="ta-overlay"
          onClick={() => setModal(null)}
        >

          <section
            className={`ta-modal ${
              modal.preview ? "ta-modal-large" : ""
            }`}
            role="dialog"
            aria-modal="true"
            aria-label={modal.title}
            onClick={event =>
              event.stopPropagation()
            }
          >

            <button
              type="button"
              className="ta-close"
              aria-label="Close"
              autoFocus
              onClick={() => setModal(null)}
            >
              ×
            </button>

            <h2>{modal.title}</h2>

            {modal.preview ? (

              <>

                <Blank
                  className="ta-modal-image"
                  label={modal.title}
                />

                <p>
                  Image placeholder
                </p>

              </>

            ) : (

              <>

                <p>{modal.text}</p>

                <button
                  type="button"
                  className="ta-btn ta-btn-primary"
                  onClick={() => setModal(null)}
                >
                  Close
                </button>

              </>

            )}

          </section>

        </div>

      )}

    </div>
  );
}