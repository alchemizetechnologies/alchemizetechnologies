
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const articles = [
  {
    title: "7 Ways You Can Use Auto-Response Emails",
    date: "Oct 08, 2025",
    image: "auto-response.webp",
    path: "/auto-response-emails",
  },
  {
    title: "How to Use Manual Lead Scoring in HubSpot",
    date: "Apr 04, 2025",
    image: "lead-scoring.webp",
    path: "/manual-lead-scoring",
  },
  {
    title: "Granting User Permissions to HubSpot Using Roles",
    date: "Apr 04, 2025",
    image: "user-permissions.webp",
    path: "/user-permissions",
  },
  {
    title: "How to Create Health Checks and Improve Retention Using Service Hub",
    date: "Apr 04, 2025",
    image: "health-check.webp",
    path: null,
  },
];

const menus = {
  Blogs: [
    ["Marketing", "/marketing"],
    ["Sales", "/sales"],
    ["Service", "/service"],
    ["Content", "/content"],
  ],
  Topics: [
    ["Auto Response Emails", "/auto-response-emails"],
    ["Lead Scoring", "/manual-lead-scoring"],
    ["User Permissions", "/user-permissions"],
  ],
  Insights: [
    ["Sales Forecasting", "/sales-forecasting-crm"],
    ["Sales Reporting", "/sales-reporting-dashboard"],
    ["Pipeline Visibility", "/sales-pipeline-visibility"],
  ],
  Products: [
    ["Marketing Hub", "/marketing"],
    ["Sales Hub", "/sales"],
    ["Service Hub", "/service"],
    ["Smart CRM", "/smartcrm"],
    ["Content Hub", "/content"],
  ],
};

const footerData = {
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
    ["Free Web Hosting", "/content"],
  ],
  "Free Tools": [
    ["See All Free Business Tools", null],
    ["AI Search Grader", null],
    ["AI Search Sensor", null],
    ["Make My Persona", null],
    ["Email Signature Generator", null],
    ["Free Business Templates", null],
    ["Software Comparisons Library", null],
    ["Website Templates", null],
    ["Connector for Claude", null],
  ],
  Company: [
    ["About Us", null],
    ["Careers", null],
    ["Management Team", null],
    ["Board of Directors", null],
    ["Investor Relations", null],
    ["Blog", "/sales-forecasting-crm"],
    ["Sustainability", null],
    ["Contact Us", null],
  ],
  Customers: [
    ["Customer Support", "/service"],
    ["Join a Local User Group", null],
  ],
  Partners: [
    ["All Partner Programs", null],
    ["Solutions Partner Program", null],
    ["Technology Partner Program", null],
    ["Alchemize for Startups", null],
    ["Affiliate Program", null],
  ],
};

export function BlogImage({ file, alt }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [file]);

  return failed ? (
    <div className="cbl-image-fallback">
      <span>▧</span>
      <strong>{alt}</strong>
    </div>
  ) : (
    <img
      className="cbl-image"
      src={`${import.meta.env.BASE_URL}Sales Forecasting CRM/${file}`}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}

export function downloadMarketingPlan() {
  const csv =
    "Objective,Audience,Channel,Budget,Owner,Deadline,KPI\r\n" +
    "Example campaign,Target customers,Email,1000,Marketing team,,Leads\r\n";

  const blob = new Blob([csv], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "marketing-plan-template.csv";

  document.body.appendChild(link);
  link.click();
  link.remove();

  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function CustomerBlogLayout({
  title,
  author,
  authorImage,
  date,
  currentPath,
  topics = ["Tool Overview"],
  children,
}) {
  const [contrast, setContrast] = useState(false);
  const [menu, setMenu] = useState(null);
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(null);
  const [slide, setSlide] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    setSlide(0);
    setSearch("");
    setMenu(null);
    setCopied(false);
  }, [currentPath]);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") {
        setModal(null);
        setMenu(null);
        setSearch("");
      }
    };

    window.addEventListener("keydown", onKey);

    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!modal) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previous;
    };
  }, [modal]);

  const related = articles.filter(
    (article) => article.path !== currentPath
  );

  const orderedRelated = [
    ...related.slice(slide),
    ...related.slice(0, slide),
  ];

  const searchResults = articles.filter((article) =>
    article.title.toLowerCase().includes(search.toLowerCase())
  );

  const showInfo = (heading, description) => {
    setModal({
      title: heading,
      description:
        description || "This destination has not been connected yet.",
    });
  };

  const share = (platform) => {
    const url = encodeURIComponent(window.location.href);

    const urls = {
      Facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
      LinkedIn: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
      X: `https://twitter.com/intent/tweet?url=${url}`,
    };

    window.open(
      urls[platform],
      "_blank",
      "noopener,noreferrer"
    );
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
    } catch {
      showInfo("Article link", window.location.href);
    }
  };

  return (
    <div className={`cbl-page ${contrast ? "cbl-contrast" : ""}`}>
      <a className="cbl-skip" href="#cbl-main">
        Skip to content
      </a>

      {/* HEADER */}

      <header className="cbl-header">
        <div className="cbl-container cbl-topbar">
          <div className="cbl-top-left">
            <select
              aria-label="Select a language"
              value="English"
              onChange={() =>
                showInfo(
                  "Language",
                  "This article is currently available in English."
                )
              }
            >
              <option>English</option>
              <option>Deutsch</option>
              <option>Español</option>
              <option>Français</option>
              <option>Português</option>
            </select>

            <label className="cbl-toggle">
              <input
                type="checkbox"
                checked={contrast}
                onChange={(event) => setContrast(event.target.checked)}
              />
              <span className="cbl-switch"></span>
              High Contrast
            </label>
          </div>

          <button
            onClick={() =>
              showInfo("Log in", "Authentication is not connected yet.")
            }
          >
            Log in
          </button>
        </div>

        <div className="cbl-nav-border">
          <nav className="cbl-container cbl-navbar">
            <Link className="cbl-logo" to="/">
              Alchemize<span>✦</span>
            </Link>

            <div className="cbl-nav-links">
              {Object.entries(menus).map(([name, items]) => (
                <div className="cbl-dropdown" key={name}>
                  <button
                    aria-expanded={menu === name}
                    onClick={() => setMenu(menu === name ? null : name)}
                  >
                    {name} ⌄
                  </button>

                  {menu === name && (
                    <div className="cbl-dropdown-menu">
                      {items.map(([label, path]) => (
                        <Link
                          key={label}
                          to={path}
                          onClick={() => setMenu(null)}
                        >
                          {label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="cbl-search">
              <input
                type="search"
                placeholder="Search Alchemize's blog"
                aria-label="Search blog"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />

              {search.trim() && (
                <div className="cbl-search-results">
                  {searchResults.length ? (
                    searchResults.map((article) =>
                      article.path ? (
                        <Link
                          key={article.title}
                          to={article.path}
                          onClick={() => setSearch("")}
                        >
                          {article.title}
                        </Link>
                      ) : (
                        <button
                          key={article.title}
                          onClick={() => showInfo(article.title)}
                        >
                          {article.title}
                        </button>
                      )
                    )
                  ) : (
                    <p>No matching articles found.</p>
                  )}
                </div>
              )}
            </div>

            <Link className="cbl-primary-btn" to="/marketing">
              Get started free
            </Link>
          </nav>
        </div>
      </header>

      {/* BREADCRUMB */}

      <main id="cbl-main">
        <div className="cbl-container cbl-breadcrumb">
          <Link to="/">Home</Link>
          <span>›</span>
          <Link to="/sales-forecasting-crm">Customers</Link>
          <span>›</span>
          <span>{title}</span>
        </div>

        {/* ARTICLE HERO */}

        <section className="cbl-hero">
          <div className="cbl-article-width">
            <h1>{title}</h1>

            <button
              className="cbl-download-link"
              onClick={downloadMarketingPlan}
            >
              Download Now: Free Marketing Plan Template →
            </button>

            <div className="cbl-author">
              <div className="cbl-author-image">
                <BlogImage
                  file={authorImage}
                  alt={author}
                />
              </div>

              <div>
                <strong>{author}</strong>
                <p>Updated: {date}</p>
              </div>
            </div>
          </div>
        </section>

        {/* MAIN CONTENT */}

        <article className="cbl-article-width cbl-article">
          {children}

          <div className="cbl-topics">
            <strong>Topics:</strong>

            {topics.map((topic) => (
              <button
                key={topic}
                onClick={() =>
                  showInfo(topic, `Explore more articles about ${topic}.`)
                }
              >
                {topic}
              </button>
            ))}
          </div>

          {/* SOCIAL SHARING */}

          <div className="cbl-share">
            <strong>Don't forget to share this post!</strong>

            <div className="cbl-share-buttons">
              <button onClick={() => share("Facebook")}>
                f
              </button>
              <button onClick={() => share("LinkedIn")}>
                in
              </button>
              <button onClick={() => share("X")}>
                𝕏
              </button>
              <button onClick={copyLink}>
                {copied ? "Copied!" : "Copy link"}
              </button>
            </div>
          </div>
        </article>

        {/* RELATED ARTICLES */}

        <section className="cbl-related">
          <div className="cbl-container">
            <div className="cbl-section-heading">
              <h2>Related Articles</h2>

              <div className="cbl-arrows">
                <button
                  aria-label="Previous article"
                  onClick={() =>
                    setSlide(
                      (slide - 1 + related.length) % related.length
                    )
                  }
                >
                  ←
                </button>

                <button
                  aria-label="Next article"
                  onClick={() =>
                    setSlide((slide + 1) % related.length)
                  }
                >
                  →
                </button>
              </div>
            </div>

            <div className="cbl-related-grid">
              {orderedRelated.map((article) => {
                const content = (
                  <>
                    <div className="cbl-card-image">
                      <BlogImage
                        file={article.image}
                        alt={article.title}
                      />
                    </div>

                    <div className="cbl-card-content">
                      <h3>{article.title}</h3>
                      <p>{article.date}</p>
                      <span>Read article →</span>
                    </div>
                  </>
                );

                return article.path ? (
                  <Link
                    className="cbl-card"
                    to={article.path}
                    key={article.title}
                  >
                    {content}
                  </Link>
                ) : (
                  <button
                    className="cbl-card"
                    key={article.title}
                    onClick={() => showInfo(article.title)}
                  >
                    {content}
                  </button>
                );
              })}
            </div>

            <div className="cbl-back">
              <Link to="/sales-forecasting-crm">
                ← Back to Sales Forecasting in Smart CRM
              </Link>
            </div>
          </div>
        </section>

        {/* MARKETING TEMPLATE BANNER */}

        <section className="cbl-template">
          <div className="cbl-container cbl-template-inner">
            <div className="cbl-template-image">
              <BlogImage
                file="marketing-plan.webp"
                alt="Free Marketing Plan Template"
              />
            </div>

            <div>
              <span className="cbl-eyebrow">DOWNLOAD NOW</span>

              <h2>FREE MARKETING PLAN TEMPLATE</h2>

              <p>
                Create an effective marketing strategy, organize your
                campaigns, and track your business goals.
              </p>

              <button
                className="cbl-primary-btn"
                onClick={downloadMarketingPlan}
              >
                Download free template
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}

      <footer className="cbl-footer">
        <div className="cbl-container">
          <div className="cbl-footer-grid">
            {Object.entries(footerData).map(([heading, links]) => (
              <div key={heading} className="cbl-footer-column">
                <h3>{heading}</h3>

                {links.map(([label, path]) =>
                  path ? (
                    <Link key={label} to={path}>
                      {label}
                    </Link>
                  ) : (
                    <button
                      key={label}
                      onClick={() => showInfo(label)}
                    >
                      {label}
                    </button>
                  )
                )}
              </div>
            ))}
          </div>

          <div className="cbl-footer-social">
            {[
              ["Facebook", "f"],
              ["Instagram", "◎"],
              ["YouTube", "▶"],
              ["X", "𝕏"],
              ["LinkedIn", "in"],
              ["Reddit", "●"],
              ["TikTok", "♪"],
            ].map(([name, icon]) => (
              <button
                key={name}
                aria-label={name}
                onClick={() =>
                  ["Facebook", "LinkedIn", "X"].includes(name)
                    ? share(name)
                    : showInfo(name)
                }
              >
                {icon}
              </button>
            ))}
          </div>

          <div className="cbl-footer-bottom">
            <Link to="/" className="cbl-footer-logo">
              Alchemize<span>✦</span>
            </Link>

            <p>
              Copyright © {new Date().getFullYear()} Alchemize Technologies.
            </p>

            <div className="cbl-legal">
              {[
                "Legal Center",
                "Privacy Policy",
                "Security",
                "Website Accessibility",
                "Manage Cookies",
              ].map((label) => (
                <button
                  key={label}
                  onClick={() => showInfo(label)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {/* MODAL */}

      {modal && (
        <div
          className="cbl-modal-overlay"
          onClick={() => setModal(null)}
        >
          <div
            className="cbl-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cbl-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="cbl-modal-close"
              aria-label="Close dialog"
              onClick={() => setModal(null)}
            >
              ×
            </button>

            <h2 id="cbl-modal-title">{modal.title}</h2>
            <p>{modal.description}</p>

            <button
              className="cbl-primary-btn"
              onClick={() => setModal(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
