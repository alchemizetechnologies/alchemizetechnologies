import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

/* ================= ARTICLE DATA ================= */

const mainArticle = {
  id: "journey-map",
  title: "What is a customer journey map? The complete overview [examples]",
  description:
    "Get the exact process for building customer journey maps that drive results.",
  author: "Diego Alamir",
  date: "12/3/25",
  image: "customer-journey.jpg",
  icon: "◎"
};

const featuredArticles = [
  {
    id: "ai-problems",
    title: "I found 8 problems AI can solve in customer service. [New Data]",
    author: "Flori Needle",
    date: "11/5/24",
    image: "ai-customer-service.jpg",
    icon: "✦"
  },
  {
    id: "customer-insights",
    title: "Customer Insights: How to Use Feedback to Improve Experience",
    author: "Robyn Collinge",
    date: "6/26/25",
    image: "customer-insights.jpg",
    icon: "▥"
  },
  {
    id: "service-companies",
    title: "How the 15 biggest customer service companies build trust and loyalty",
    author: "Alana Chinn",
    date: "1/22/26",
    image: "customer-service-companies.jpg",
    icon: "♧"
  }
];

const latestArticles = [
  {
    id: "ticket-deflection",
    title: "Knowledge base software for ticket deflection: 11 best tools",
    author: "Ashley Valadez",
    date: "11/25/26",
    image: "ticket-deflection.jpg",
    icon: "▤"
  },
  {
    id: "enterprise-knowledge",
    title: "Enterprise knowledge base: What it is and how it works",
    author: "Diego Alamir",
    date: "10/29/26",
    image: "enterprise-knowledge.jpg",
    icon: "▥"
  },
  {
    id: "customer-portal",
    title: "What is a customer portal? Features, benefits, and examples",
    author: "Margaret Cousino",
    date: "10/23/26",
    image: "customer-portal.jpg",
    icon: "▣"
  },
  {
    id: "contact-automation",
    title: "Contact center automation: Common fails to avoid",
    author: "Kasia Kowalska",
    date: "10/15/26",
    image: "contact-center.jpg",
    icon: "⚙"
  },
  {
    id: "support-analytics",
    title: "Customer support analytics: Metrics that actually matter",
    author: "Margaret Cousino",
    date: "10/9/26",
    image: "support-analytics.jpg",
    icon: "▥"
  },
  {
    id: "ai-agents",
    title: "AI agents for customer support: How to resolve more tickets",
    author: "HubSpot Staff",
    date: "10/6/26",
    image: "ai-support.jpg",
    icon: "✦"
  }
];

const experienceArticles = [
  latestArticles[1],
  latestArticles[2],
  latestArticles[4],
  {
    id: "sla-management",
    title: "SLA management: What it is and how to do it right",
    author: "Diego Alamir",
    date: "10/2/26",
    image: "sla-management.jpg",
    icon: "◷"
  }
];

const retentionArticles = [
  {
    id: "churn-rate",
    title: "How to calculate churn rate in 5 easy steps [definition + formula]",
    author: "Rami El-Abidin",
    date: "9/9/25",
    image: "churn-rate.jpg",
    icon: "%"
  },
  {
    id: "engagement",
    title: "I Dove Deep Into the 10 Best Customer Engagement Platforms",
    author: "Kayla Schilthuis-Ihrig",
    date: "12/12/24",
    image: "customer-engagement.jpg",
    icon: "♧"
  },
  {
    id: "referral-slogans",
    title: "75 Catchy Referral Slogans & How to Write Your Own",
    author: "Diego Alamir",
    date: "10/8/25",
    image: "referral-slogans.jpg",
    icon: "✎"
  },
  {
    id: "acquisition",
    title: "7 Customer Acquisition Challenges You Might Face This Year",
    author: "Tristen Taylor",
    date: "5/7/25",
    image: "customer-acquisition.jpg",
    icon: "↗"
  }
];

const feedbackArticles = [
  {
    id: "service-philosophy",
    title: "Customer service philosophy: Creating one that your team believes in",
    author: "Ashley Valadez",
    date: "9/14/26",
    image: "service-philosophy.jpg",
    icon: "◎"
  },
  {
    id: "feedback-management",
    title: "Customer Feedback Management — Turning Desperate Comments Into Insights",
    author: "Sarah Chambers",
    date: "8/28/26",
    image: "feedback-management.jpg",
    icon: "▤"
  },
  {
    id: "thank-you-letter",
    title: "How to Write a Thank You Letter for Customer Feedback [Templates]",
    author: "Rami El-Abidin",
    date: "10/15/24",
    image: "thank-you-letter.jpg",
    icon: "✉"
  },
  {
    id: "ai-feedback",
    title: "How Experts Use AI for Customer Feedback Analysis and What They Learned",
    author: "Rachael Nicholson",
    date: "6/10/26",
    image: "ai-feedback.jpg",
    icon: "✦"
  }
];

const metricsArticle = {
  id: "customer-success-metrics",
  title: "The 15 customer success metrics that actually matter in 2026",
  description:
    "Discover key customer success metrics to boost retention and growth, complete with dashboards, KPIs, and calculation methods.",
  author: "",
  date: "",
  image: "customer-success-metrics.jpg",
  icon: "▥"
};

/* ================= NEWSLETTERS ================= */

const newsletters = [
  {
    name: "The Hustle",
    description: "The latest in business & tech",
    icon: "H"
  },
  {
    name: "Marketing Against The Grain",
    description: "Actionable advice from actual marketers",
    icon: "M"
  },
  {
    name: "The Science of Scaling",
    description:
      "Data-backed sales tactics and proven scripts to book more meetings and grow revenue",
    icon: "S"
  },
  {
    name: "Mindstream",
    description: "Daily dose of bite-sized AI news and actionable tips",
    icon: "✦"
  },
  {
    name: "Starter Story",
    description: "Find the business ideas that actually make money.",
    icon: "S"
  }
];

/* ================= FOOTER DATA ================= */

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
    ["Free Web Hosting", "/content"]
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
    ["Connector for Claude", null]
  ],
  "Company": [
    ["About Us", null],
    ["Careers", null],
    ["Management Team", null],
    ["Board of Directors", null],
    ["Investor Relations", null],
    ["Blog", null],
    ["Sustainability", null],
    ["Contact Us", null]
  ],
  "Customers": [
    ["Customer Support", null],
    ["Join a Local User Group", null]
  ],
  "Partners": [
    ["All Partner Programs", null],
    ["Solutions Partner Program", null],
    ["Technology Partner Program", null],
    ["Alchemize for Startups", null],
    ["Affiliate Program", null]
  ]
};

/* ================= ALL UNIQUE ARTICLES ================= */

const allArticles = Array.from(
  new Map(
    [
      mainArticle,
      ...featuredArticles,
      ...latestArticles,
      ...experienceArticles,
      ...retentionArticles,
      ...feedbackArticles,
      metricsArticle
    ].map((article) => [article.id, article])
  ).values()
);

const PAGE_SIZE = 6;

/* ================= ARTICLE IMAGE ================= */

function ArticleImage({ article }) {
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [article.image]);

  if (imageError || !article.image) {
    return (
      <div className="csm-image-placeholder">
        <span>{article.icon || "▤"}</span>
        <small>Customer Service</small>
      </div>
    );
  }

  return (
    <img
      src={`${import.meta.env.BASE_URL}Customer Service/${article.image}`}
      alt={article.title}
      className="csm-article-image"
      loading="lazy"
      onError={() => setImageError(true)}
    />
  );
}

/* ================= ARTICLE CARD ================= */

function ArticleCard({ article, onOpen }) {
  return (
    <article className="csm-article-card">
      <button
        type="button"
        className="csm-image-button"
        onClick={() => onOpen(article)}
        aria-label={`Read ${article.title}`}
      >
        <ArticleImage article={article} />
      </button>

      <div className="csm-card-content">
        <h3>
          <button
            type="button"
            className="csm-title-button"
            onClick={() => onOpen(article)}
          >
            {article.title}
          </button>
        </h3>

        {article.description && (
          <p className="csm-card-description">
            {article.description}
          </p>
        )}

        <div className="csm-article-meta">
          {article.author && <span>{article.author}</span>}

          {article.date && (
            <small>Updated {article.date}</small>
          )}
        </div>
      </div>
    </article>
  );
}

/* ================= ARTICLE SECTION ================= */

function ArticleSection({
  title,
  articles,
  onOpen,
  columns = 4,
  sectionId
}) {
  return (
    <section
      className="csm-container csm-article-section"
      id={sectionId}
    >
      <div className="csm-section-heading">
        <h2>{title}</h2>
      </div>

      <div
        className={`csm-article-grid csm-columns-${columns}`}
      >
        {articles.map((article) => (
          <ArticleCard
            key={article.id}
            article={article}
            onOpen={onOpen}
          />
        ))}
      </div>
    </section>
  );
}

/* ================= MAIN COMPONENT ================= */

export default function CustomerServiceMetrics() {
  const [contrast, setContrast] = useState(false);
  const [language, setLanguage] = useState("English");
  const [activeMenu, setActiveMenu] = useState(null);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [selectedInfo, setSelectedInfo] = useState(null);
  const [cookiesOpen, setCookiesOpen] = useState(false);
  const [selectedNewsletters, setSelectedNewsletters] = useState([]);
  const [email, setEmail] = useState("");
  const [formMessage, setFormMessage] = useState("");

  const [optionalCookies, setOptionalCookies] = useState(() => {
    try {
      return localStorage.getItem("csm-cookie-preferences") === "all";
    } catch {
      return false;
    }
  });

  /* ================= PAGE LOAD ================= */

  useEffect(() => {
    window.scrollTo(0, 0);

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setSelectedArticle(null);
        setSelectedInfo(null);
        setCookiesOpen(false);
        setActiveMenu(null);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  /* ================= MODAL SCROLL LOCK ================= */

  useEffect(() => {
    if (!selectedArticle && !selectedInfo && !cookiesOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedArticle, selectedInfo, cookiesOpen]);

  /* ================= SEARCH ================= */

  const filteredArticles = useMemo(() => {
    const value = search.trim().toLowerCase();

    return allArticles.filter((article) =>
      `${article.title} ${article.author} ${article.description || ""}`
        .toLowerCase()
        .includes(value)
    );
  }, [search]);

  /* ================= PAGINATION ================= */

  const totalPages = Math.max(
    1,
    Math.ceil(filteredArticles.length / PAGE_SIZE)
  );

  const activePage = Math.min(currentPage, totalPages);

  const displayedArticles = filteredArticles.slice(
    (activePage - 1) * PAGE_SIZE,
    activePage * PAGE_SIZE
  );

  const changePage = (page) => {
    if (page < 1 || page > totalPages) return;

    setCurrentPage(page);

    document.getElementById("csm-more-content")?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  };

  /* ================= MODALS ================= */

  const closeModal = () => {
    setSelectedArticle(null);
    setSelectedInfo(null);
    setCookiesOpen(false);
  };

  const openArticle = (article) => {
    setSelectedInfo(null);
    setCookiesOpen(false);
    setSelectedArticle(article);
  };

  const showInfo = (
    title,
    description = "This destination has not been connected yet."
  ) => {
    setSelectedArticle(null);
    setCookiesOpen(false);
    setActiveMenu(null);

    setSelectedInfo({
      title,
      description
    });
  };

  /* ================= NEWSLETTER FORM ================= */

  const toggleNewsletter = (name) => {
    setFormMessage("");

    setSelectedNewsletters((previous) =>
      previous.includes(name)
        ? previous.filter((item) => item !== name)
        : [...previous, name]
    );
  };

  const handleSubscribe = (event) => {
    event.preventDefault();

    if (selectedNewsletters.length === 0) {
      setFormMessage("Please select at least one newsletter.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormMessage("Please enter a valid email address.");
      return;
    }

    setFormMessage(
      "Your selections are ready. Newsletter subscription requires a backend connection."
    );
  };

  /* ================= COOKIE PREFERENCES ================= */

  const saveCookies = () => {
    try {
      localStorage.setItem(
        "csm-cookie-preferences",
        optionalCookies ? "all" : "necessary"
      );
    } catch {
      // Local storage may be unavailable.
    }

    setCookiesOpen(false);
  };

  /* ================= DOWNLOAD TEMPLATE ================= */

  const downloadTemplate = () => {
    const content = [
      "Stage,Customer Goal,Touchpoint,Pain Point,Improvement,Owner",
      "Awareness,Discover product,Website,,,",
      "Consideration,Compare solutions,Product page,,,",
      "Purchase,Complete order,Checkout,,,",
      "Onboarding,Learn product,Welcome email,,,",
      "Retention,Receive support,Help center,,,",
      "Advocacy,Recommend product,Referral program,,,"
    ].join("\n");

    const blob = new Blob([content], {
      type: "text/csv;charset=utf-8"
    });

    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");

    anchor.href = url;
    anchor.download = "customer-journey-map-template.csv";

    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();

    URL.revokeObjectURL(url);
  };

  /* ================= NAVIGATION ================= */

  const menus = {
    Blogs: [
      ["Marketing", "/marketing"],
      ["Sales", "/sales"],
      ["Service", "/customer-service-metrics"],
      ["Website", "/content"]
    ],

    Topics: [
      ["Customer Experience", "#csm-experience"],
      ["Customer Retention", "#csm-retention"],
      ["Customer Feedback", "#csm-feedback"],
      ["Latest Articles", "#csm-latest"]
    ],

    Insights: [
      ["Marketing Analytics", "/marketing-analytics"],
      ["Sales Analytics", "/sales-analytics-report"],
      ["Customer Service Metrics", "#csm-metrics"]
    ],

    Products: [
      ["Marketing Hub", "/marketing"],
      ["Sales Hub", "/sales"],
      ["Service Hub", "/service"],
      ["Content Hub", "/content"],
      ["Revenue Hub", "/revenue"],
      ["App Marketplace", "/app-marketplace"]
    ]
  };

  return (
    <div
      className={`csm-page ${
        contrast ? "csm-high-contrast" : ""
      }`}
    >

      <a className="csm-skip" href="#csm-main">
        Skip to content
      </a>

      {/* ================= HEADER ================= */}

      <header className="csm-header">

        <div className="csm-container csm-topbar">

          <div className="csm-top-left">

            <select
              aria-label="Select a language"
              value={language}
              onChange={(event) => {
                const value = event.target.value;

                setLanguage(value);

                if (value !== "English") {
                  showInfo(
                    "Language",
                    "This page is currently available in English."
                  );
                }
              }}
            >
              <option>English</option>
              <option>Deutsch</option>
              <option>Español</option>
              <option>Français</option>
              <option>Português</option>
            </select>

            <label className="csm-contrast-control">

              <input
                type="checkbox"
                checked={contrast}
                onChange={(event) =>
                  setContrast(event.target.checked)
                }
              />

              <span className="csm-switch" />

              High Contrast

            </label>

          </div>

          <button
            type="button"
            className="csm-login"
            onClick={() =>
              showInfo(
                "Log in",
                "Login authentication has not been connected yet."
              )
            }
          >
            Log in
          </button>

        </div>

        {/* ================= NAVIGATION ================= */}

        <div className="csm-nav-border">

          <nav className="csm-container csm-navbar">

            <Link to="/" className="csm-logo">
              Alchemize<span>✦</span>
            </Link>

            <div className="csm-nav-links">

              {Object.entries(menus).map(([name, items]) => (

                <div
                  className="csm-dropdown"
                  key={name}
                >

                  <button
                    type="button"
                    aria-expanded={activeMenu === name}
                    onClick={() =>
                      setActiveMenu(
                        activeMenu === name ? null : name
                      )
                    }
                  >
                    {name}
                    <span>⌄</span>
                  </button>

                  {activeMenu === name && (

                    <div className="csm-dropdown-menu">

                      {items.map(([label, path]) =>
                        path.startsWith("#") ? (

                          <a
                            key={label}
                            href={path}
                            onClick={() => setActiveMenu(null)}
                          >
                            {label}
                          </a>

                        ) : (

                          <Link
                            key={label}
                            to={path}
                            onClick={() => setActiveMenu(null)}
                          >
                            {label}
                          </Link>

                        )
                      )}

                    </div>

                  )}

                </div>

              ))}

            </div>

            {/* ================= SEARCH ================= */}

            <div className="csm-search">

              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <circle cx="10" cy="10" r="6" />
                <path d="M15 15L21 21" />
              </svg>

              <input
                type="search"
                placeholder="Search Alchemize's blog"
                aria-label="Search blog articles"
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setCurrentPage(1);
                }}
              />

              {search && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => {
                    setSearch("");
                    setCurrentPage(1);
                  }}
                >
                  ×
                </button>
              )}

            </div>

            <Link
              to="/service"
              className="csm-btn csm-btn-orange"
            >
              Get started free
            </Link>

          </nav>

        </div>

      </header>

      <main id="csm-main">

        {/* ================= PAGE HEADING ================= */}

        <section className="csm-hero-heading">

          <div className="csm-container">

            <div className="csm-breadcrumb">

              <Link to="/sales">Sales Hub</Link>

              <span>›</span>

              <Link to="/conversation-intelligence">
                Conversation Intelligence
              </Link>

              <span>›</span>

              <span>Service Blog</span>

            </div>

            <h1>Service</h1>

            <p>
              Top-notch service content to help you delight your customers
            </p>

          </div>

        </section>

        {!search.trim() ? (

          <>

            {/* ================= FEATURED HERO ================= */}

            <section className="csm-container csm-featured-hero">

              <article className="csm-main-article">

                <button
                  type="button"
                  className="csm-image-button"
                  onClick={() => openArticle(mainArticle)}
                >
                  <ArticleImage article={mainArticle} />
                </button>

                <div className="csm-main-article-content">

                  <span className="csm-category-label">
                    CUSTOMER EXPERIENCE
                  </span>

                  <h2>

                    <button
                      type="button"
                      className="csm-title-button"
                      onClick={() => openArticle(mainArticle)}
                    >
                      {mainArticle.title}
                    </button>

                  </h2>

                  <p>{mainArticle.description}</p>

                  <div className="csm-article-meta">
                    <span>{mainArticle.author}</span>
                    <small>Updated {mainArticle.date}</small>
                  </div>

                </div>

              </article>

              {/* ================= FEATURED ARTICLES ================= */}

              <aside className="csm-featured-sidebar">

                <h2>Featured Articles</h2>

                {featuredArticles.map((article) => (

                  <article
                    className="csm-featured-small"
                    key={article.id}
                  >

                    <button
                      type="button"
                      className="csm-image-button"
                      onClick={() => openArticle(article)}
                    >
                      <ArticleImage article={article} />
                    </button>

                    <div>

                      <h3>

                        <button
                          type="button"
                          className="csm-title-button"
                          onClick={() => openArticle(article)}
                        >
                          {article.title}
                        </button>

                      </h3>

                      <div className="csm-article-meta">
                        <span>{article.author}</span>
                        <small>Updated {article.date}</small>
                      </div>

                    </div>

                  </article>

                ))}

              </aside>

            </section>

            {/* ================= LATEST ARTICLES ================= */}

            <ArticleSection
              title="Latest articles"
              articles={latestArticles}
              columns={3}
              onOpen={openArticle}
              sectionId="csm-latest"
            />

            {/* ================= CUSTOMER EXPERIENCE ================= */}

            <ArticleSection
              title="Customer Experience"
              articles={experienceArticles}
              columns={4}
              onOpen={openArticle}
              sectionId="csm-experience"
            />

            {/* ================= CUSTOMER RETENTION ================= */}

            <ArticleSection
              title="Customer Retention"
              articles={retentionArticles}
              columns={4}
              onOpen={openArticle}
              sectionId="csm-retention"
            />

            {/* ================= DOWNLOAD BANNER ================= */}

            <section className="csm-download-section">

              <div className="csm-container csm-download-layout">

                <div>

                  <p className="csm-eyebrow">
                    FREE BUSINESS TEMPLATE
                  </p>

                  <h2>
                    Free Customer Journey Map Templates
                  </h2>

                  <p>
                    Understand your customers and improve every stage
                    of their journey with a customizable template.
                  </p>

                  <button
                    type="button"
                    className="csm-btn csm-btn-orange"
                    onClick={downloadTemplate}
                  >
                    Download Now
                  </button>

                </div>

                <div className="csm-template-preview">

                  <h3>Customer Journey Map</h3>

                  <div className="csm-template-grid">

                    {[
                      "Awareness",
                      "Consideration",
                      "Purchase",
                      "Retention"
                    ].map((stage, index) => (

                      <div key={stage}>

                        <span>{index + 1}</span>

                        <strong>{stage}</strong>

                        <i />
                        <i />
                        <i />

                      </div>

                    ))}

                  </div>

                </div>

              </div>

            </section>

            {/* ================= METRICS FEATURE ================= */}

            <section
              className="csm-container csm-metrics-section"
              id="csm-metrics"
            >

              <div className="csm-metrics-layout">

                <button
                  type="button"
                  className="csm-image-button"
                  onClick={() => openArticle(metricsArticle)}
                >
                  <ArticleImage article={metricsArticle} />
                </button>

                <div className="csm-metrics-content">

                  <p className="csm-eyebrow">
                    CUSTOMER SUCCESS
                  </p>

                  <h2>{metricsArticle.title}</h2>

                  <p>{metricsArticle.description}</p>

                  <button
                    type="button"
                    className="csm-btn csm-btn-orange"
                    onClick={() => openArticle(metricsArticle)}
                  >
                    Read More
                  </button>

                </div>

              </div>

            </section>

            {/* ================= CUSTOMER FEEDBACK ================= */}

            <ArticleSection
              title="Customer Feedback"
              articles={feedbackArticles}
              columns={4}
              onOpen={openArticle}
              sectionId="csm-feedback"
            />

          </>

        ) : null}

        {/* ================= MORE CONTENT / SEARCH RESULTS ================= */}

        <section
          className="csm-container csm-article-section"
          id="csm-more-content"
        >

          <div className="csm-section-heading">

            <h2>
              {search.trim()
                ? `Search results for "${search}"`
                : "More content"}
            </h2>

            {search.trim() && (
              <span>{filteredArticles.length} articles found</span>
            )}

          </div>

          {displayedArticles.length > 0 ? (

            <div className="csm-article-grid csm-columns-3">

              {displayedArticles.map((article) => (

                <ArticleCard
                  key={article.id}
                  article={article}
                  onOpen={openArticle}
                />

              ))}

            </div>

          ) : (

            <div className="csm-empty">

              <h3>No articles found</h3>

              <p>Try another search keyword.</p>

              <button
                type="button"
                className="csm-btn csm-btn-orange"
                onClick={() => {
                  setSearch("");
                  setCurrentPage(1);
                }}
              >
                Clear search
              </button>

            </div>

          )}

          {/* ================= PAGINATION ================= */}

          {totalPages > 1 && (

            <nav
              className="csm-pagination"
              aria-label="Article pagination"
            >

              <button
                type="button"
                disabled={activePage === 1}
                onClick={() => changePage(activePage - 1)}
              >
                ‹ Previous
              </button>

              {Array.from(
                { length: totalPages },
                (_, index) => index + 1
              ).map((page) => (

                <button
                  type="button"
                  key={page}
                  className={
                    activePage === page ? "csm-active-page" : ""
                  }
                  aria-current={
                    activePage === page ? "page" : undefined
                  }
                  onClick={() => changePage(page)}
                >
                  {page}
                </button>

              ))}

              <button
                type="button"
                disabled={activePage === totalPages}
                onClick={() => changePage(activePage + 1)}
              >
                Next ›
              </button>

            </nav>

          )}

        </section>

        {/* ================= VISIT BLOGS ================= */}

        <section className="csm-other-blogs">

          <div className="csm-container">

            <h2>Visit the Alchemize blogs</h2>

            <div className="csm-blogs-grid">

              {[
                {
                  title: "Marketing",
                  description: "Content to help grow your audience",
                  route: "/marketing",
                  icon: "↗"
                },
                {
                  title: "Sales",
                  description:
                    "Best practices and examples of how to sell smarter",
                  route: "/sales",
                  icon: "▥"
                },
                {
                  title: "Website",
                  description:
                    "Tips and tutorials on how to build better websites",
                  route: "/content",
                  icon: "▣"
                }
              ].map((blog) => (

                <Link
                  key={blog.title}
                  to={blog.route}
                  className="csm-blog-card"
                >

                  <span className="csm-blog-icon">
                    {blog.icon}
                  </span>

                  <h3>{blog.title}</h3>

                  <p>{blog.description}</p>

                  <strong>Explore blog →</strong>

                </Link>

              ))}

            </div>

          </div>

        </section>

        {/* ================= NEWSLETTER SECTION ================= */}

        <section className="csm-newsletter-section">

          <div className="csm-container csm-newsletter-container">

            <div className="csm-newsletter-heading">

              <h2>
                Subscribe to Alchemize's Newsletters
              </h2>

              <p>
                Get the best in industry news, delivered to your inbox.
              </p>

            </div>

            <form onSubmit={handleSubscribe}>

              <div className="csm-newsletter-grid">

                {newsletters.map((newsletter) => (

                  <label
                    key={newsletter.name}
                    className={`csm-newsletter-card ${
                      selectedNewsletters.includes(newsletter.name)
                        ? "csm-newsletter-selected"
                        : ""
                    }`}
                  >

                    <input
                      type="checkbox"
                      checked={selectedNewsletters.includes(
                        newsletter.name
                      )}
                      onChange={() =>
                        toggleNewsletter(newsletter.name)
                      }
                    />

                    <span className="csm-newsletter-icon">
                      {newsletter.icon}
                    </span>

                    <div>

                      <h3>{newsletter.name}</h3>

                      <p>{newsletter.description}</p>

                    </div>

                  </label>

                ))}

              </div>

              <div className="csm-subscribe-field">

                <label htmlFor="csm-email">
                  Email address
                </label>

                <div className="csm-email-row">

                  <input
                    id="csm-email"
                    type="email"
                    placeholder="Your email address"
                    value={email}
                    required
                    onChange={(event) => {
                      setEmail(event.target.value);
                      setFormMessage("");
                    }}
                  />

                  <button
                    type="submit"
                    className="csm-btn csm-btn-orange"
                  >
                    Subscribe
                  </button>

                </div>

              </div>

              {formMessage && (
                <p
                  className="csm-form-message"
                  role="status"
                >
                  {formMessage}
                </p>
              )}

              <p className="csm-privacy-note">

                We're committed to your privacy. You may unsubscribe
                from communications at any time. For more information,
                check out our{" "}

                <button
                  type="button"
                  onClick={() => showInfo("Privacy Policy")}
                >
                  privacy policy
                </button>

                .

              </p>

            </form>

          </div>

        </section>

        {/* ================= BACK NAVIGATION ================= */}

        <div className="csm-container csm-back-section">

          <Link
            to="/conversation-intelligence"
            className="csm-btn csm-btn-outline"
          >
            ← Back to Conversation Intelligence
          </Link>

        </div>

      </main>

      {/* ================= FOOTER ================= */}

      <footer className="csm-footer">

        <div className="csm-container">

          <div className="csm-footer-grid">

            {Object.entries(footerData).map(([title, items]) => (

              <div
                className="csm-footer-column"
                key={title}
              >

                <h3>{title}</h3>

                {items.map(([label, path]) =>
                  path ? (

                    <Link key={label} to={path}>
                      {label}
                    </Link>

                  ) : (

                    <button
                      type="button"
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

          {/* ================= SOCIAL MEDIA ================= */}

          <div className="csm-footer-social">

            {[
              ["Facebook", "f"],
              ["Instagram", "◎"],
              ["YouTube", "▶"],
              ["Twitter", "𝕏"],
              ["LinkedIn", "in"],
              ["Reddit", "●"],
              ["TikTok", "♪"]
            ].map(([name, symbol]) => (

              <button
                type="button"
                key={name}
                aria-label={name}
                title={name}
                onClick={() =>
                  showInfo(
                    name,
                    "The official social media profile has not been connected yet."
                  )
                }
              >
                {symbol}
              </button>

            ))}

          </div>

          <div className="csm-footer-bottom">

            <Link to="/" className="csm-footer-logo">
              Alchemize<span>✦</span>
            </Link>

            <p>
              Copyright © {new Date().getFullYear()} Alchemize Technologies.
            </p>

            <div className="csm-legal-links">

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
                  setSelectedArticle(null);
                  setSelectedInfo(null);
                  setCookiesOpen(true);
                }}
              >
                Manage Cookies
              </button>

            </div>

          </div>

        </div>

      </footer>

      {/* ================= ARTICLE MODAL ================= */}

      {selectedArticle && (

        <div
          className="csm-overlay"
          onClick={closeModal}
        >

          <section
            className="csm-modal csm-article-modal"
            role="dialog"
            aria-modal="true"
            aria-label={selectedArticle.title}
            onClick={(event) => event.stopPropagation()}
          >

            <button
              type="button"
              className="csm-close"
              aria-label="Close article"
              autoFocus
              onClick={closeModal}
            >
              ×
            </button>

            <div className="csm-modal-image">

              <ArticleImage article={selectedArticle} />

            </div>

            <h2>{selectedArticle.title}</h2>

            <div className="csm-article-meta">

              <span>{selectedArticle.author}</span>

              {selectedArticle.date && (
                <small>Updated {selectedArticle.date}</small>
              )}

            </div>

            <p>
              {selectedArticle.description ||
                "Explore this topic to improve customer service, support operations, and customer experience."}
            </p>

            <h3>
              7 Important Customer Service Metrics
            </h3>

            <div className="csm-metrics-list">

              {[
                [
                  "Customer Satisfaction Score (CSAT)",
                  "Measures how satisfied customers are with the service they receive."
                ],
                [
                  "Net Promoter Score (NPS)",
                  "Measures customers' willingness to recommend a business."
                ],
                [
                  "First Response Time",
                  "Tracks how long customers wait for the first support response."
                ],
                [
                  "Average Resolution Time",
                  "Measures the average time required to resolve customer issues."
                ],
                [
                  "First Contact Resolution",
                  "Tracks the percentage of issues resolved during the first interaction."
                ],
                [
                  "Customer Retention Rate",
                  "Measures the percentage of customers retained over a period."
                ],
                [
                  "Customer Effort Score (CES)",
                  "Measures how easy or difficult it is for customers to receive support."
                ]
              ].map(([title, description], index) => (

                <div key={title}>

                  <span>{index + 1}</span>

                  <section>

                    <h4>{title}</h4>

                    <p>{description}</p>

                  </section>

                </div>

              ))}

            </div>

            <p className="csm-preview-note">
              This is a general educational summary, not the full original article.
            </p>

            <div className="csm-modal-actions">

              <a
                href={`https://blog.hubspot.com/search?term=${encodeURIComponent(
                  selectedArticle.title
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="csm-btn csm-btn-outline"
              >
                Search original articles ↗
              </a>

              <button
                type="button"
                className="csm-btn csm-btn-orange"
                onClick={closeModal}
              >
                Back to articles
              </button>

            </div>

          </section>

        </div>

      )}

      {/* ================= INFORMATION MODAL ================= */}

      {selectedInfo && (

        <div
          className="csm-overlay"
          onClick={closeModal}
        >

          <section
            className="csm-modal"
            role="dialog"
            aria-modal="true"
            aria-label={selectedInfo.title}
            onClick={(event) => event.stopPropagation()}
          >

            <button
              type="button"
              className="csm-close"
              aria-label="Close"
              autoFocus
              onClick={closeModal}
            >
              ×
            </button>

            <h2>{selectedInfo.title}</h2>

            <p>{selectedInfo.description}</p>

            <button
              type="button"
              className="csm-btn csm-btn-orange"
              onClick={closeModal}
            >
              Close
            </button>

          </section>

        </div>

      )}

      {/* ================= COOKIE MODAL ================= */}

      {cookiesOpen && (

        <div
          className="csm-overlay"
          onClick={closeModal}
        >

          <section
            className="csm-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Cookie preferences"
            onClick={(event) => event.stopPropagation()}
          >

            <button
              type="button"
              className="csm-close"
              aria-label="Close"
              autoFocus
              onClick={closeModal}
            >
              ×
            </button>

            <h2>Manage Cookies</h2>

            <p>
              Choose your preferences for optional website cookies.
            </p>

            <label className="csm-cookie-row">

              Necessary cookies

              <input type="checkbox" checked disabled />

            </label>

            <label className="csm-cookie-row">

              Optional cookies

              <input
                type="checkbox"
                checked={optionalCookies}
                onChange={(event) =>
                  setOptionalCookies(event.target.checked)
                }
              />

            </label>

            <button
              type="button"
              className="csm-btn csm-btn-orange"
              onClick={saveCookies}
            >
              Save preferences
            </button>

          </section>

        </div>

      )}

    </div>
  );
}