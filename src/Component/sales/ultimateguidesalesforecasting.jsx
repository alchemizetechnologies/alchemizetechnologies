import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

/* ================= IMAGE PATH ================= */

const imagePath = `${import.meta.env.BASE_URL}Sales Forecasting/`;

/* ================= TABLE OF CONTENTS ================= */

const contents = [
  ["what-is-forecasting", "What is Sales Forecasting?"],
  ["forecasting-importance", "Why Sales Forecasting is Important"],
  ["forecasting-challenges", "Common Sales Forecasting Challenges"],
  ["best-practices", "Sales Forecasting Best Practices"],
  ["forecasting-template", "Sales Forecasting Template"],
  ["forecasting-factors", "Factors That Can Impact Your Sales Forecast"],
  ["how-to-forecast", "How to Forecast Sales"],
  ["forecasting-methods", "Sales Forecasting Methods"]
];

/* ================= BENEFITS ================= */

const benefits = [
  [
    "Boosts motivation",
    "Compare sales targets with actual performance, recognize high performers, and encourage your team to achieve its goals."
  ],
  [
    "Highlights potential issues",
    "Identify potential revenue problems early and adjust sales strategies before they become major challenges."
  ],
  [
    "Hiring and resource management",
    "Plan staffing, inventory, and business resources according to expected customer demand."
  ],
  [
    "Investment planning",
    "Use revenue projections to plan cash flow, investments, and future financial requirements."
  ],
  [
    "Enables investor relationships",
    "Provide investors and stakeholders with detailed projections that support business planning."
  ]
];

/* ================= CHALLENGES ================= */

const challenges = [
  [
    "Lack of sales history",
    "New businesses may have limited historical sales information. Industry benchmarks and market research can help establish initial projections."
  ],
  [
    "Inaccurate data",
    "Incorrect deal values, outdated opportunities, and incomplete CRM records can reduce forecasting accuracy."
  ],
  [
    "Lack of collaboration",
    "Sales, marketing, and finance teams need to share relevant information to develop consistent forecasts."
  ],
  [
    "Seller subjectivity",
    "Depending entirely on personal opinions instead of measurable data can introduce forecasting bias."
  ],
  [
    "Technology limitations",
    "Disconnected sales tools make it difficult to collect and analyze all the information required for accurate forecasts."
  ]
];

/* ================= BEST PRACTICES ================= */

const bestPractices = [
  [
    "Use technology like AI.",
    "Use AI-assisted tools to analyze sales activity, identify patterns, evaluate customer sentiment, and support revenue predictions."
  ],
  [
    "Review and update forecasts regularly.",
    "Review forecasts at least monthly and adjust your projections when market conditions, customer demand, or pipeline activity changes."
  ],
  [
    "Account for internal and external factors.",
    "Consider changes in company policies, competition, economic conditions, and customer behavior when preparing your forecasts."
  ]
];

/* ================= FORECASTING FACTORS ================= */

const factors = [
  [
    "Hires and Fires",
    "Changes in sales team size can affect revenue. Account for recruitment, onboarding, training periods, and employee departures."
  ],
  [
    "Policy Changes",
    "New discount policies, approval processes, and sales rules can influence when customers purchase and how frequently deals close."
  ],
  [
    "Territory Shifts",
    "Sales representatives may need additional time to understand new territories and develop their pipelines."
  ],
  [
    "Competitive Changes",
    "Competitor pricing, new products, and marketing campaigns can influence customer decisions and sales win rates."
  ],
  [
    "Market Changes",
    "Supply chain disruptions, industry developments, and changes in customer demand can affect sales performance."
  ],
  [
    "Economic Conditions",
    "Inflation, recessions, and economic growth can influence customers' purchasing power and investment decisions."
  ],
  [
    "Legislative Changes",
    "New laws and regulations may create opportunities or introduce restrictions that affect future sales."
  ],
  [
    "Product Changes",
    "New features, product improvements, and discontinued functionality can change customer interest and sales cycle duration."
  ],
  [
    "Seasonality",
    "Account for seasonal purchasing behavior, holidays, and recurring fluctuations in customer demand."
  ]
];

/* ================= HOW TO FORECAST SALES ================= */

const forecastingSteps = [
  [
    "Document your sales process.",
    "Define consistent sales stages, qualification requirements, and the conditions under which opportunities enter or leave each stage."
  ],
  [
    "Set goals and quotas.",
    "Establish measurable sales targets for individual representatives and teams using historical performance and business objectives."
  ],
  [
    "Invest in a customer relationship management (CRM) tool.",
    "Use a CRM to track opportunities, monitor pipeline activity, record customer interactions, and evaluate individual sales performance."
  ],
  [
    "Choose the right sales forecasting method.",
    "Select a forecasting approach based on your business model, team size, budget, and the amount of reliable sales data available."
  ],
  [
    "Include data from other departments.",
    "Collaborate with marketing, finance, customer success, and revenue operations teams to build more comprehensive forecasts."
  ],
  [
    "Review previous sales forecasts.",
    "Compare historical projections with actual sales performance to identify inaccuracies, seasonal patterns, and unrealistic targets."
  ],
  [
    "Keep your sales team informed and accountable.",
    "Communicate forecasting expectations, collect regular feedback, and monitor team performance against agreed sales goals."
  ]
];

/* ================= FORECASTING METHODS ================= */

const methods = [
  {
    title: "Opportunity Stage Forecasting Method",
    image: "opportunity-stage.webp",
    description:
      "Estimate the likelihood of closing a deal according to its current pipeline stage. Opportunities that progress further through the pipeline generally receive higher closing probabilities.",
    example:
      "A deal worth $1,000 with a 20% closing probability contributes $200 to weighted forecast revenue.",
    pros: [
      "Easy to implement.",
      "Uses defined pipeline probabilities."
    ],
    cons: [
      "Does not account for the age of an opportunity."
    ],
    bestFor: "Businesses with busy sales pipelines."
  },
  {
    title: "Length of Sales Cycle Forecasting Method",
    image: "sales-cycle.webp",
    description:
      "Use the age of an opportunity and the typical duration of the sales cycle to estimate its likelihood of closing.",
    example:
      "In a simplified six-month sales cycle, an opportunity that has been active for three months may be assigned an illustrative 50% probability.",
    pros: [
      "Provides an objective starting point.",
      "Offers a simple forecasting approach."
    ],
    cons: [
      "Requires accurate opportunity tracking.",
      "Does not automatically account for external factors."
    ],
    bestFor:
      "Businesses that carefully monitor when prospects enter their pipelines."
  },
  {
    title: "Intuitive Forecasting Method",
    image: "intuitive-forecasting.webp",
    description:
      "Use sales representatives' experience, judgment, and understanding of customer conversations to estimate future sales.",
    example:
      "A representative estimates a deal's closing probability based on buyer interest and recent discussions.",
    pros: [
      "Does not require extensive historical data."
    ],
    cons: [
      "Subjective and vulnerable to personal bias.",
      "Difficult to reproduce consistently."
    ],
    bestFor: "Startups and businesses with limited sales history."
  },
  {
    title: "Historical Forecasting Method",
    image: "historical-forecasting.webp",
    description:
      "Use sales performance from previous months, quarters, or years as the basis for estimating future revenue.",
    example:
      "A business that generated $50,000 last October may use that amount as the starting point for this October's projection.",
    pros: [
      "Simple to calculate and implement."
    ],
    cons: [
      "May overlook seasonality and market changes.",
      "Assumes historical patterns will continue."
    ],
    bestFor: "Businesses with relatively consistent customer demand."
  },
  {
    title: "Multivariable Analysis Forecasting Method",
    image: "multivariable-analysis.webp",
    description:
      "Combine historical revenue, seasonality, market trends, and individual representative performance to produce a more comprehensive forecast.",
    example:
      "A forecasting model evaluates past sales, pipeline value, conversion rates, and seasonal demand together.",
    pros: [
      "Can improve forecasting accuracy with reliable data.",
      "Accounts for multiple business variables."
    ],
    cons: [
      "Requires detailed and reliable sales data.",
      "May require specialized software and expertise.",
      "Can be expensive for smaller businesses."
    ],
    bestFor:
      "Businesses with sufficient data, expertise, and resources."
  },
  {
    title: "Test-Market Analysis Forecasting Method",
    image: "test-market-analysis.webp",
    description:
      "Introduce a new product or service to a smaller audience and use the observed results to estimate potential performance in a larger market.",
    example:
      "A company tests a product in one region before estimating demand for a wider launch.",
    pros: [
      "Helps identify concerns before a full-scale launch."
    ],
    cons: [
      "Can be expensive to implement.",
      "Test markets may not represent wider customer behavior."
    ],
    bestFor:
      "Established businesses introducing new products or services."
  }
];

/* ================= RELATED ARTICLES ================= */

const relatedArticles = [
  {
    title:
      "Sales reporting dashboard: Metrics, examples, and what works",
    date: "Nov 24, 2026",
    image: "sales-reporting.webp",
    route: "/sales-reporting-dashboard"
  },
  {
    title:
      "Sales pipeline visibility problems (and how to fix them)",
    date: "Nov 10, 2026",
    image: "sales-pipeline.webp",
    route: "/sales-pipeline-visibility"
  },
  {
    title:
      "12 best conversation intelligence software platforms for 2026",
    date: "Sep 29, 2026",
    image: "conversation-intelligence.webp",
    route: "/conversation-intelligence"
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

/* ================= REUSABLE IMAGE ================= */

function GuideImage({ file, alt, icon = "▥" }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [file]);

  return failed ? (
    <div className="ugsf-image-fallback">
      <span>{icon}</span>
      <strong>{alt}</strong>
      <small>Sales Forecasting</small>
    </div>
  ) : (
    <img
      src={`${imagePath}${file}`}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}

/* ================= TEMPLATE PREVIEW ================= */

function TemplatePreview() {
  return (
    <div className="ugsf-template-preview">

      <div className="ugsf-sheet-header">
        <span>▦</span>
        <strong>Sales Forecasting Template</strong>
      </div>

      <div className="ugsf-sheet-summary">

        <div>
          <small>Revenue Goal</small>
          <b>$100,000</b>
        </div>

        <div>
          <small>Forecast</small>
          <b>$85,000</b>
        </div>

      </div>

      <table>

        <thead>
          <tr>
            <th>Stage</th>
            <th>Deals</th>
            <th>Revenue</th>
          </tr>
        </thead>

        <tbody>

          {[
            ["Qualified", 25, "$25,000"],
            ["Demo", 18, "$30,000"],
            ["Proposal", 12, "$35,000"],
            ["Closed", 8, "$20,000"]
          ].map(([stage, deals, revenue]) => (

            <tr key={stage}>
              <td>{stage}</td>
              <td>{deals}</td>
              <td>{revenue}</td>
            </tr>

          ))}

        </tbody>

      </table>

      <div className="ugsf-template-chart">

        {[35, 55, 48, 72, 65, 90].map((value, index) => (

          <i
            key={index}
            style={{ height: `${value}%` }}
          />

        ))}

      </div>

      <small>Illustrative sales data</small>

    </div>
  );
}

/* ================= TEMPLATE DOWNLOAD ================= */

function downloadTemplate() {
  const rows = [
    [
      "Deal Name",
      "Sales Stage",
      "Deal Value",
      "Probability (%)",
      "Weighted Forecast",
      "Monthly Recurring Revenue"
    ],
    ["Deal A", "Qualified", 10000, 20, "=C2*D2/100", 500],
    ["Deal B", "Demo", 15000, 40, "=C3*D3/100", 1000],
    ["Deal C", "Proposal", 20000, 70, "=C4*D4/100", 1500],
    ["Deal D", "Closed Won", 12000, 100, "=C5*D5/100", 800],
    ["Total", "", "=SUM(C2:C5)", "", "=SUM(E2:E5)", "=SUM(F2:F5)"],
    [],
    ["Sales Goals", "Target Revenue", "Actual Revenue", "Achievement (%)"],
    ["Monthly", 50000, 40000, "=C9/B9*100"],
    ["Quarterly", 150000, 120000, "=C10/B10*100"],
    [],
    ["Conversion Metrics", "Starting Count", "Converted Count", "Conversion (%)", "Dropoff (%)"],
    ["Lead to Opportunity", 100, 40, "=C13/B13*100", "=100-D13"],
    ["Opportunity to Customer", 40, 10, "=C14/B14*100", "=100-D14"]
  ];

  const csv = rows.map((row) => row.join(",")).join("\r\n");

  const blob = new Blob(["\uFEFF", csv], {
    type: "text/csv;charset=utf-8;"
  });

  const url = URL.createObjectURL(blob);

  const anchor = document.createElement("a");

  anchor.href = url;
  anchor.download = "sales-forecasting-template.csv";

  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();

  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/* ================= REUSABLE TEMPLATE BANNER ================= */

function TemplateBanner({ onDownload, onLearnMore }) {
  return (
    <div className="ugsf-template-banner">

      <TemplatePreview />

      <div className="ugsf-template-content">

        <h3>Free Sales Conversion Rate Template</h3>

        <p>
          Easily calculate drop-off rates and learn how to
          increase conversion and close rates.
        </p>

        <ul>

          <li>✓ Dropoff and Conversion Rate Calculator</li>

          <li>✓ Monthly & Quarterly Sales Goal Setting Template</li>

          <li>✓ Deal and MRR Pipeline Tracker</li>

        </ul>

        <button
          type="button"
          className="ugsf-btn ugsf-btn-orange"
          onClick={onDownload}
        >
          Get Your Free Template
        </button>

        <button
          type="button"
          className="ugsf-text-link"
          onClick={onLearnMore}
        >
          Learn more →
        </button>

      </div>

    </div>
  );
}

/* ================= SECTION HEADING ================= */

function SectionHeading({ id, children }) {
  return (
    <h2 id={id} className="ugsf-article-heading">
      {children}
    </h2>
  );
}

/* ================= MAIN COMPONENT ================= */

export default function UltimateGuideSalesForecasting() {

  const [contrast, setContrast] = useState(false);
  const [language, setLanguage] = useState("English");
  const [activeMenu, setActiveMenu] = useState(null);
  const [search, setSearch] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(contents[0][0]);
  const [slide, setSlide] = useState(0);
  const [modal, setModal] = useState(null);
  const [cookiesOpen, setCookiesOpen] = useState(false);
  const [floatingBanner, setFloatingBanner] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [copied, setCopied] = useState(false);

  const [optionalCookies, setOptionalCookies] = useState(() => {
    try {
      return localStorage.getItem("ugsf-cookies") === "all";
    } catch {
      return false;
    }
  });

  /* ================= PAGE LOAD ================= */

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setModal(null);
        setCookiesOpen(false);
        setActiveMenu(null);
        setSearchOpen(false);
      }
    };

    const handleScroll = () => {
      setScrolled(window.scrollY > 650);

      const currentSection = [...contents]
        .reverse()
        .find(([id]) => {
          const element = document.getElementById(id);

          return element &&
            element.getBoundingClientRect().top <= 150;
        });

      setActiveSection(
        currentSection ? currentSection[0] : contents[0][0]
      );
    };

    window.addEventListener("keydown", handleEscape);
    window.addEventListener("scroll", handleScroll, {
      passive: true
    });

    handleScroll();

    return () => {
      window.removeEventListener("keydown", handleEscape);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  /* ================= MODAL SCROLL LOCK ================= */

  const dialogOpen = Boolean(modal || cookiesOpen);

  useEffect(() => {
    if (!dialogOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [dialogOpen]);

  /* ================= SCROLL TO SECTION ================= */

  const scrollToSection = (id) => {
    setActiveSection(id);
    setActiveMenu(null);
    setSearchOpen(false);

    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  };

  /* ================= INFORMATION MODAL ================= */

  const showInfo = (
    title,
    text = "This destination has not been connected yet."
  ) => {
    setCookiesOpen(false);
    setActiveMenu(null);
    setModal({ title, text });
  };

  const showTemplateInfo = () => {
    showInfo(
      "Free Sales Forecasting Template",
      "The downloadable CSV template includes weighted pipeline calculations, sales goals, conversion rates, drop-off rates, and monthly recurring revenue tracking. It can be opened using Microsoft Excel."
    );
  };

  /* ================= SAVE COOKIES ================= */

  const saveCookies = () => {
    try {
      localStorage.setItem(
        "ugsf-cookies",
        optionalCookies ? "all" : "necessary"
      );
    } catch {
      // Local storage may be unavailable.
    }

    setCookiesOpen(false);
  };

  /* ================= SOCIAL SHARE ================= */

  const shareArticle = (platform) => {
    const url = encodeURIComponent(window.location.href);

    const title = encodeURIComponent(
      "I Mastered Sales Forecasting, Here Are My Top Tips [+Template]"
    );

    const links = {
      Facebook:
        `https://www.facebook.com/sharer/sharer.php?u=${url}`,

      LinkedIn:
        `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,

      X:
        `https://twitter.com/intent/tweet?url=${url}&text=${title}`
    };

    if (links[platform]) {
      window.open(
        links[platform],
        "_blank",
        "noopener,noreferrer"
      );
    }
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);

      setCopied(true);
    } catch {
      showInfo("Article link", window.location.href);
    }
  };

  /* ================= SEARCH RESULTS ================= */

  const searchResults = contents.filter(([, title]) =>
    title.toLowerCase().includes(search.trim().toLowerCase())
  );

  /* ================= NAVIGATION ================= */

  const menus = {
    Blogs: [
      ["Marketing", "/marketing"],
      ["Sales", "/sales"],
      ["Service", "/customer-service-metrics"],
      ["Website", "/content"]
    ],

    Topics: [
      ["Sales Forecasting", "#forecasting-methods"],
      ["Sales Enablement", "#how-to-forecast"],
      ["Best Practices", "#best-practices"]
    ],

    Insights: [
      ["Sales Analytics", "/sales-analytics-report"],
      ["Deal Pipeline", "/deal-pipeline"],
      ["Conversation Intelligence", "/conversation-intelligence"]
    ],

    Products: [
      ["Marketing Hub", "/marketing"],
      ["Sales Hub", "/sales"],
      ["Service Hub", "/service"],
      ["Content Hub", "/content"],
      ["Revenue Hub", "/revenue"],
      ["Forecasting Software", "/forecasting-software"]
    ]
  };

  return (

    <div
      className={`ugsf-page ${
        contrast ? "ugsf-high-contrast" : ""
      }`}
    >

      <a href="#ugsf-main" className="ugsf-skip">
        Skip to content
      </a>

      {/* ================= HEADER ================= */}

      <header className="ugsf-header">

        <div className="ugsf-container ugsf-topbar">

          <div className="ugsf-top-left">

            <select
              value={language}
              aria-label="Select a language"
              onChange={(event) => {
                setLanguage(event.target.value);

                if (event.target.value !== "English") {
                  showInfo(
                    "Language",
                    "This article is currently available in English."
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

            <label className="ugsf-contrast-control">

              <input
                type="checkbox"
                checked={contrast}
                onChange={(event) =>
                  setContrast(event.target.checked)
                }
              />

              <span className="ugsf-switch" />

              High Contrast

            </label>

          </div>

          <button
            type="button"
            className="ugsf-login"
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

        {/* ================= NAVBAR ================= */}

        <div className="ugsf-nav-border">

          <nav className="ugsf-container ugsf-navbar">

            <Link to="/" className="ugsf-logo">
              Alchemize<span>✦</span>
            </Link>

            <div className="ugsf-nav-links">

              {Object.entries(menus).map(([name, items]) => (

                <div key={name} className="ugsf-dropdown">

                  <button
                    type="button"
                    aria-expanded={activeMenu === name}
                    onClick={() =>
                      setActiveMenu(
                        activeMenu === name ? null : name
                      )
                    }
                  >
                    {name} ⌄
                  </button>

                  {activeMenu === name && (

                    <div className="ugsf-dropdown-menu">

                      {items.map(([label, route]) => (

                        route.startsWith("#") ? (

                          <button
                            type="button"
                            key={label}
                            onClick={() =>
                              scrollToSection(route.slice(1))
                            }
                          >
                            {label}
                          </button>

                        ) : (

                          <Link
                            to={route}
                            key={label}
                            onClick={() => setActiveMenu(null)}
                          >
                            {label}
                          </Link>

                        )

                      ))}

                    </div>

                  )}

                </div>

              ))}

            </div>

            {/* ================= SEARCH ================= */}

            <div className="ugsf-search-wrapper">

              <div className="ugsf-search">

                <svg
                  width="19"
                  height="19"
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
                  placeholder="Search this guide"
                  aria-label="Search this guide"
                  value={search}
                  onFocus={() => setSearchOpen(true)}
                  onChange={(event) => {
                    setSearch(event.target.value);
                    setSearchOpen(true);
                  }}
                />

              </div>

              {searchOpen && search.trim() && (

                <div className="ugsf-search-results">

                  {searchResults.length ? (

                    searchResults.map(([id, title]) => (

                      <button
                        type="button"
                        key={id}
                        onClick={() => scrollToSection(id)}
                      >
                        {title}
                      </button>

                    ))

                  ) : (

                    <p>No matching sections found.</p>

                  )}

                </div>

              )}

            </div>

            <Link
              to="/signup"
              className="ugsf-btn ugsf-btn-orange"
            >
              Get started free
            </Link>

          </nav>

        </div>

      </header>

      <main id="ugsf-main">

        {/* ================= BREADCRUMB ================= */}

        <div className="ugsf-container ugsf-breadcrumb">

          <Link to="/">Home</Link>

          <span>›</span>

          <Link to="/sales">Sales</Link>

          <span>›</span>

          <Link to="/forecasting-software">
            Forecasting Software
          </Link>

          <span>›</span>

          <span>Ultimate Guide to Sales Forecasting</span>

        </div>

        {/* ================= ARTICLE HERO ================= */}

        <section className="ugsf-container ugsf-hero">

          <div className="ugsf-hero-content">

            <p className="ugsf-eyebrow">
              SALES FORECASTING
            </p>

            <h1>
              I Mastered Sales Forecasting, Here Are My
              Top Tips [+Template]
            </h1>

            <p className="ugsf-hero-description">
              Learn how to create accurate sales forecasts
              for your sales team or business.
            </p>

            <p className="ugsf-author">
              Written by: <strong>Jay Fuchs</strong>
            </p>

            <small>
              Adapted from the supplied HubSpot article
            </small>

          </div>

          <aside className="ugsf-hero-download">

            <TemplatePreview />

            <h3>FREE SALES FORECASTING TEMPLATE</h3>

            <p>
              Use this free guide and spreadsheet template
              to calculate conversion rates, drop-off rates,
              and forecast revenue.
            </p>

            <button
              type="button"
              className="ugsf-btn ugsf-btn-orange"
              onClick={downloadTemplate}
            >
              Get it Now
            </button>

          </aside>

        </section>

        {/* ================= ARTICLE LAYOUT ================= */}

        <div className="ugsf-container ugsf-reading-layout">

          {/* ================= TABLE OF CONTENTS ================= */}

          <aside className="ugsf-sidebar">

            <div className="ugsf-sticky-sidebar">

              <h3>Table of Contents</h3>

              <nav aria-label="Table of Contents">

                {contents.map(([id, title]) => (

                  <button
                    type="button"
                    key={id}
                    className={
                      activeSection === id
                        ? "ugsf-toc-active"
                        : ""
                    }
                    aria-current={
                      activeSection === id
                        ? "location"
                        : undefined
                    }
                    onClick={() => scrollToSection(id)}
                  >
                    {title}
                  </button>

                ))}

              </nav>

              <div className="ugsf-sidebar-download">

                <h4>Free Sales Forecasting Template</h4>

                <p>
                  Plan your revenue and track sales performance.
                </p>

                <button
                  type="button"
                  className="ugsf-btn ugsf-btn-orange"
                  onClick={downloadTemplate}
                >
                  Download Now
                </button>

              </div>

              <Link
                className="ugsf-text-link"
                to="/forecasting-software"
              >
                ← Forecasting Software
              </Link>

            </div>

          </aside>

          {/* ================= ARTICLE CONTENT ================= */}

          <article className="ugsf-article">

            <div className="ugsf-main-image">

              <GuideImage
                file="ultimate-guide.webp"
                alt="Ultimate guide to sales forecasting"
              />

            </div>

            <p className="ugsf-updated">
              Updated: 05/01/25
            </p>

            <p>
              Sales forecasting plays an important role in
              business planning. Reliable projections help
              organizations establish realistic growth
              targets, improve decision-making, and motivate
              sales teams.
            </p>

            <button
              type="button"
              className="ugsf-inline-download"
              onClick={downloadTemplate}
            >
              Download Now: Sales Conversion Rate Calculator
              [Free Template]
            </button>

            <p>
              This guide explores how to forecast sales, which
              forecasting models are available, and how to
              improve the accuracy of revenue predictions.
            </p>

            {/* ================= MOBILE TABLE OF CONTENTS ================= */}

            <details className="ugsf-mobile-toc">

              <summary>Table of Contents</summary>

              {contents.map(([id, title]) => (

                <button
                  type="button"
                  key={id}
                  onClick={() => scrollToSection(id)}
                >
                  {title}
                </button>

              ))}

            </details>

            {/* ================= WHAT IS FORECASTING ================= */}

            <SectionHeading id="what-is-forecasting">
              What is a Sales Forecast?
            </SectionHeading>

            <p>
              A sales forecast is an estimate of future sales
              over a defined period. It can predict how much
              an individual representative, team, or company
              may sell weekly, monthly, quarterly, or annually.
            </p>

            <p>
              Forecasts commonly use historical sales
              information and fluctuations in customer
              demand. Businesses can prepare forecasts
              manually or use dedicated forecasting software.
            </p>

            <TemplateBanner
              onDownload={downloadTemplate}
              onLearnMore={showTemplateInfo}
            />

            {/* ================= IMPORTANCE ================= */}

            <SectionHeading id="forecasting-importance">
              Why Sales Forecasting is Important
            </SectionHeading>

            <p>
              Sales forecasts support financial planning,
              sales targets, marketing decisions, staffing,
              and business resource management.
            </p>

            <ul className="ugsf-detailed-list">

              {benefits.map(([title, description]) => (

                <li key={title}>
                  <strong>{title}.</strong>{" "}
                  {description}
                </li>

              ))}

            </ul>

            {/* ================= CHALLENGES ================= */}

            <SectionHeading id="forecasting-challenges">
              Common Sales Forecasting Challenges
            </SectionHeading>

            <div className="ugsf-article-image">

              <GuideImage
                file="forecasting-challenges.webp"
                alt="Challenges in creating sales forecasts"
              />

            </div>

            <p>
              Forecasting becomes more difficult when
              opportunities have incorrect revenue values
              or are assigned to the wrong sales stages.
            </p>

            <ul className="ugsf-detailed-list">

              {challenges.map(([title, description]) => (

                <li key={title}>
                  <strong>{title}.</strong>{" "}
                  {description}
                </li>

              ))}

            </ul>

            {/* ================= BEST PRACTICES ================= */}

            <SectionHeading id="best-practices">
              Sales Forecasting Best Practices
            </SectionHeading>

            <div className="ugsf-article-image">

              <GuideImage
                file="forecasting-best-practices.webp"
                alt="Sales forecasting best practices"
              />

            </div>

            <p>
              Following consistent forecasting practices
              helps improve the reliability of sales planning
              and revenue estimates.
            </p>

            {bestPractices.map(([title, description]) => (

              <section
                className="ugsf-subsection"
                key={title}
              >

                <h3>{title}</h3>

                <p>{description}</p>

              </section>

            ))}

            {/* ================= FORECASTING TEMPLATE ================= */}

            <SectionHeading id="forecasting-template">
              Sales Forecasting Template
            </SectionHeading>

            <p>
              Reliable data is essential for every forecasting
              method. Track the opportunities in each
              representative's pipeline and estimate their
              likelihood of closing.
            </p>

            <p>
              The free spreadsheet template includes:
            </p>

            <ul className="ugsf-detailed-list">

              <li>
                A drop-off and conversion rate calculator.
              </li>

              <li>
                A deal and MRR pipeline tracker.
              </li>

              <li>
                Monthly and quarterly sales goal tracking.
              </li>

            </ul>

            <p>
              A CRM can also help maintain records of customer
              interactions, actual revenue, and predicted revenue.
            </p>

            <TemplateBanner
              onDownload={downloadTemplate}
              onLearnMore={showTemplateInfo}
            />

            {/* ================= FORECASTING FACTORS ================= */}

            <SectionHeading id="forecasting-factors">
              Factors That Can Impact Your Sales Forecast
            </SectionHeading>

            <p>
              Internal and external business conditions can
              influence forecasting accuracy. Consider the
              following factors when estimating future revenue.
            </p>

            {factors.map(([title, description]) => (

              <section
                className="ugsf-subsection"
                key={title}
              >

                <h3>{title}</h3>

                <p>{description}</p>

              </section>

            ))}

            {/* ================= HOW TO FORECAST ================= */}

            <SectionHeading id="how-to-forecast">
              How to Forecast Sales
            </SectionHeading>

            <div className="ugsf-article-image">

              <GuideImage
                file="how-to-forecast.webp"
                alt="How to forecast sales"
              />

            </div>

            <div className="ugsf-steps-overview">

              {forecastingSteps.map(([title], index) => (

                <div key={title}>

                  <span>{index + 1}</span>

                  <strong>{title}</strong>

                </div>

              ))}

            </div>

            {forecastingSteps.map(
              ([title, description], index) => (

                <section
                  key={title}
                  className="ugsf-subsection"
                >

                  <h3>{index + 1}. {title}</h3>

                  <p>{description}</p>

                  {index === 2 && (

                    <Link
                      to="/smartcrm"
                      className="ugsf-text-link"
                    >
                      Explore Smart CRM →
                    </Link>

                  )}

                  {index === 3 && (

                    <button
                      type="button"
                      className="ugsf-text-link"
                      onClick={() =>
                        scrollToSection("forecasting-methods")
                      }
                    >
                      Explore forecasting methods →
                    </button>

                  )}

                  {index === 5 && (

                    <ul className="ugsf-detailed-list">

                      <li>
                        How did the team perform this year?
                      </li>

                      <li>
                        Were major events and seasonality considered?
                      </li>

                      <li>
                        Were previous sales goals realistic?
                      </li>

                    </ul>

                  )}

                </section>

              )
            )}

            <TemplateBanner
              onDownload={downloadTemplate}
              onLearnMore={showTemplateInfo}
            />

            {/* ================= FORECASTING METHODS ================= */}

            <SectionHeading id="forecasting-methods">
              Sales Forecasting Methods
            </SectionHeading>

            <p>
              Different sales forecasting methods suit
              different business requirements. Explore the
              following six commonly used approaches.
            </p>

            {methods.map((method, index) => (

              <section
                className="ugsf-method"
                key={method.title}
              >

                <h3>
                  {index + 1}. {method.title}
                </h3>

                <p>{method.description}</p>

                <div className="ugsf-method-image">

                  <GuideImage
                    file={method.image}
                    alt={method.title}
                  />

                </div>

                <div className="ugsf-example">

                  <strong>Example</strong>

                  <p>{method.example}</p>

                </div>

                <div className="ugsf-pros-cons">

                  <div className="ugsf-pros">

                    <h4>Pros</h4>

                    <ul>

                      {method.pros.map((point) => (

                        <li key={point}>
                          {point}
                        </li>

                      ))}

                    </ul>

                  </div>

                  <div className="ugsf-cons">

                    <h4>Cons</h4>

                    <ul>

                      {method.cons.map((point) => (

                        <li key={point}>
                          {point}
                        </li>

                      ))}

                    </ul>

                  </div>

                </div>

                <p className="ugsf-best-for">

                  <strong>Best for:</strong>{" "}
                  {method.bestFor}

                </p>

              </section>

            ))}

            {/* ================= CONCLUSION ================= */}

            <SectionHeading id="start-forecasting">
              Start Sales Forecasting Today
            </SectionHeading>

            <p>
              Build reliable sales forecasts by maintaining
              accurate CRM data, reviewing internal and external
              business factors, collaborating with your team,
              and selecting a forecasting method appropriate
              for your organization.
            </p>

            <Link
              to="/forecasting-software"
              className="ugsf-btn ugsf-btn-orange"
            >
              Explore Forecasting Software
            </Link>

            <p className="ugsf-editor-note">
              This educational page is adapted from the supplied
              sales forecasting article by Jay Fuchs.
              The original article was first published in July
              2023 and subsequently updated.
            </p>

            {/* ================= TOPICS ================= */}

            <div className="ugsf-topics">

              <strong>Topics:</strong>

              <button
                type="button"
                onClick={() => scrollToSection("how-to-forecast")}
              >
                Sales Enablement
              </button>

              <button
                type="button"
                onClick={() => scrollToSection("forecasting-methods")}
              >
                Sales Forecasting
              </button>

            </div>

            {/* ================= SHARE ARTICLE ================= */}

            <section className="ugsf-share-section">

              <h3>Don't forget to share this post!</h3>

              <div className="ugsf-share-buttons">

                <button
                  type="button"
                  aria-label="Share on Facebook"
                  onClick={() => shareArticle("Facebook")}
                >
                  f
                </button>

                <button
                  type="button"
                  aria-label="Share on LinkedIn"
                  onClick={() => shareArticle("LinkedIn")}
                >
                  in
                </button>

                <button
                  type="button"
                  aria-label="Share on X"
                  onClick={() => shareArticle("X")}
                >
                  𝕏
                </button>

                <button
                  type="button"
                  onClick={copyLink}
                >
                  {copied ? "Copied ✓" : "Copy link"}
                </button>

              </div>

            </section>

          </article>

        </div>

        {/* ================= RELATED ARTICLES ================= */}

        <section className="ugsf-related-section">

          <div className="ugsf-container">

            <div className="ugsf-related-heading">

              <h2>Related Articles</h2>

              <div className="ugsf-carousel-controls">

                <button
                  type="button"
                  aria-label="Previous article"
                  onClick={() =>
                    setSlide(
                      (slide + relatedArticles.length - 1) %
                      relatedArticles.length
                    )
                  }
                >
                  ←
                </button>

                <button
                  type="button"
                  aria-label="Next article"
                  onClick={() =>
                    setSlide(
                      (slide + 1) % relatedArticles.length
                    )
                  }
                >
                  →
                </button>

              </div>

            </div>

            <div className="ugsf-related-grid">

              {[0, 1, 2].map((index) => {

                const article =
                  relatedArticles[
                    (slide + index) % relatedArticles.length
                  ];

                return (

                  <Link
                    key={article.route}
                    to={article.route}
                    className="ugsf-related-card"
                  >

                    <div className="ugsf-related-image">

                      <GuideImage
                        file={article.image}
                        alt={article.title}
                      />

                    </div>

                    <div className="ugsf-related-content">

                      <h3>{article.title}</h3>

                      <small>{article.date}</small>

                      <span>Explore related feature →</span>

                    </div>

                  </Link>

                );

              })}

            </div>

          </div>

        </section>

        {/* ================= BOTTOM DOWNLOAD ================= */}

        <section className="ugsf-bottom-download">

          <div className="ugsf-container ugsf-bottom-layout">

            <TemplatePreview />

            <div>

              <p className="ugsf-eyebrow">
                DOWNLOAD NOW
              </p>

              <h2>
                Free Sales Conversion Rate Calculator
              </h2>

              <p>
                Track your sales pipeline, calculate
                conversion rates, and improve your
                revenue forecasting process.
              </p>

              <button
                type="button"
                className="ugsf-btn ugsf-btn-orange"
                onClick={downloadTemplate}
              >
                Download Now
              </button>

            </div>

          </div>

        </section>

        {/* ================= BACK BUTTON ================= */}

        <div className="ugsf-container ugsf-back">

          <Link
            to="/forecasting-software"
            className="ugsf-btn ugsf-btn-outline"
          >
            ← Back to Forecasting Software
          </Link>

        </div>

      </main>

      {/* ================= FOOTER ================= */}

      <footer className="ugsf-footer">

        <div className="ugsf-container">

          <div className="ugsf-footer-grid">

            {Object.entries(footerData).map(([title, items]) => (

              <div key={title} className="ugsf-footer-column">

                <h3>{title}</h3>

                {items.map(([label, route]) => (

                  route ? (

                    <Link to={route} key={label}>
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

                ))}

              </div>

            ))}

          </div>

          <div className="ugsf-footer-social">

            {[
              ["Facebook", "f"],
              ["Instagram", "◎"],
              ["YouTube", "▶"],
              ["Twitter", "𝕏"],
              ["LinkedIn", "in"],
              ["Reddit", "●"],
              ["TikTok", "♪"]
            ].map(([name, icon]) => (

              <button
                type="button"
                key={name}
                title={name}
                aria-label={name}
                onClick={() =>
                  showInfo(
                    name,
                    "The official social profile has not been connected yet."
                  )
                }
              >
                {icon}
              </button>

            ))}

          </div>

          <div className="ugsf-footer-bottom">

            <Link to="/" className="ugsf-footer-logo">
              Alchemize<span>✦</span>
            </Link>

            <p>
              Copyright © {new Date().getFullYear()}
              {" "}Alchemize Technologies.
            </p>

            <div className="ugsf-legal-links">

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
                  setModal(null);
                  setCookiesOpen(true);
                }}
              >
                Manage Cookies
              </button>

            </div>

          </div>

        </div>

      </footer>

      {/* ================= FLOATING DOWNLOAD BANNER ================= */}

      {scrolled && floatingBanner && !dialogOpen && (

        <div className="ugsf-floating-banner">

          <button
            type="button"
            className="ugsf-floating-close"
            aria-label="Close download banner"
            onClick={() => setFloatingBanner(false)}
          >
            ×
          </button>

          <div className="ugsf-floating-icon">
            ▦
          </div>

          <div>

            <small>FREE TEMPLATE</small>

            <h4>Sales Close Rate Calculator</h4>

          </div>

          <button
            type="button"
            className="ugsf-btn ugsf-btn-orange"
            onClick={downloadTemplate}
          >
            Download Now
          </button>

        </div>

      )}

      {/* ================= BACK TO TOP ================= */}

      {scrolled && !dialogOpen && (

        <button
          type="button"
          className="ugsf-back-top"
          aria-label="Back to top"
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: "smooth"
            })
          }
        >
          ↑
        </button>

      )}

      {/* ================= INFORMATION MODAL ================= */}

      {modal && (

        <div
          className="ugsf-overlay"
          onClick={() => setModal(null)}
        >

          <section
            className="ugsf-modal"
            role="dialog"
            aria-modal="true"
            aria-label={modal.title}
            onClick={(event) => event.stopPropagation()}
          >

            <button
              type="button"
              className="ugsf-close"
              aria-label="Close"
              autoFocus
              onClick={() => setModal(null)}
            >
              ×
            </button>

            <h2>{modal.title}</h2>

            <p>{modal.text}</p>

            <button
              type="button"
              className="ugsf-btn ugsf-btn-orange"
              onClick={() => setModal(null)}
            >
              Close
            </button>

          </section>

        </div>

      )}

      {/* ================= COOKIE MODAL ================= */}

      {cookiesOpen && (

        <div
          className="ugsf-overlay"
          onClick={() => setCookiesOpen(false)}
        >

          <section
            className="ugsf-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Manage Cookies"
            onClick={(event) => event.stopPropagation()}
          >

            <button
              type="button"
              className="ugsf-close"
              aria-label="Close"
              autoFocus
              onClick={() => setCookiesOpen(false)}
            >
              ×
            </button>

            <h2>Manage Cookies</h2>

            <p>
              Manage your preferences for optional cookies.
            </p>

            <label className="ugsf-cookie-row">

              Necessary cookies

              <input type="checkbox" checked disabled />

            </label>

            <label className="ugsf-cookie-row">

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
              className="ugsf-btn ugsf-btn-orange"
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
