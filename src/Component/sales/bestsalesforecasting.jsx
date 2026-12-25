
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const articleTitle =
  "The 10 best sales forecasting software tools in 2026 (and how to choose)";

const sections = [
  ["bsf-definition", "What is sales forecasting software?"],
  ["bsf-benefits", "Benefits of Sales Forecasting Software"],
  ["bsf-tools", "The 10 Best Sales Forecasting Software"],
  ["bsf-features", "What to Look for in Sales Forecasting Software"],
  ["bsf-faq", "Frequently Asked Questions About Sales Forecasting Software"],
  ["bsf-conclusion", "Choosing the Right Sales Forecasting Software"],
];

const tools = [
  {
    name: "HubSpot Forecasting Software",
    image: "hubspot-forecasting.webp",
    bestFor: "Sales teams wanting CRM-native forecasting",
    price: "$90/seat/month",
    description:
      "HubSpot connects forecasting directly with Smart CRM and Sales Hub, allowing teams to create revenue projections using live pipeline data.",
    features: [
      "Customizable forecast categories and models",
      "Team rollup views and individual rep performance",
      "Forecast accuracy tracking and historical snapshots",
      "Multi-pipeline forecasting",
      "Role-based forecast permissions",
      "AI-powered revenue projections",
    ],
    pricing: [
      "Professional: $90/seat/month",
      "Enterprise: $150/seat/month",
      "Professional onboarding: $1,500",
      "Enterprise onboarding: $3,500",
    ],
    highlight:
      "Native CRM integration eliminates the need to maintain a separate forecasting platform.",
    review:
      "Users appreciate pipeline visibility, revenue forecasting, and deal health reporting.",
    route: "/forecasting-software",
  },

  {
    name: "Aviso",
    image: "aviso.webp",
    bestFor: "Organizations seeking prescriptive AI guidance",
    price: "Upon request",
    description:
      "Aviso uses predictive analytics and AI-powered pipeline insights to help revenue teams identify risks and improve forecasting decisions.",
    features: [
      "Time Series AI engine",
      "WinScore deal insights",
      "Predictive guidance using historical data",
      "Scenario forecasting",
      "AI-powered deal recommendations",
    ],
    pricing: ["Contact the vendor for pricing."],
    highlight:
      "Aviso combines predictive scoring with recommendations for improving deal outcomes.",
    review:
      "Users value centralized revenue data and improved visibility into deal risks.",
    website: "https://www.aviso.com/",
  },

  {
    name: "Agentforce Sales by Salesforce",
    image: "salesforce.webp",
    bestFor: "Large enterprises with complex sales structures",
    price: "$100/user/month",
    description:
      "Formerly Salesforce Sales Cloud, Agentforce Sales combines CRM capabilities, automation, and AI-driven forecasting for enterprise sales teams.",
    features: [
      "Einstein AI forecasting",
      "Product family forecasting",
      "Four different forecast types",
      "Quota and adjustment tracking",
      "Opportunity scoring",
    ],
    pricing: [
      "Pro Suite: $100/user/month",
      "Enterprise: $175/user/month",
      "Unlimited: $350/user/month",
      "Agentforce 1 Sales: $550/user/month",
    ],
    highlight:
      "Flexible forecasting structures support complex enterprise sales processes.",
    review:
      "Users appreciate having a centralized platform for sales information and forecasting.",
    website: "https://www.salesforce.com/",
  },

  {
    name: "Zoho CRM",
    image: "zoho-crm.webp",
    bestFor: "Cost-sensitive teams wanting a broader CRM suite",
    price: "$14/user/month",
    description:
      "Zoho CRM provides customizable sales forecasts, performance monitoring, and predictive analytics through its Zia AI assistant.",
    features: [
      "Custom forecast conditions",
      "Pipeline monitoring",
      "Forecast discrepancy alerts",
      "Performance drill-down analysis",
      "Zia predictive AI",
    ],
    pricing: [
      "Standard: $14/user/month",
      "Professional: $23/user/month",
      "Enterprise: $40/user/month",
      "Ultimate: $52/user/month",
    ],
    highlight:
      "Flexible customization and affordable plans make Zoho suitable for growing businesses. Predictive forecasting through Zia requires Professional according to the supplied article.",
    review:
      "Users value its customizable workflows, reporting, and business automation features.",
    website: "https://www.zoho.com/crm/",
  },

  {
    name: "Pipedrive",
    image: "pipedrive.webp",
    bestFor: "Small to mid-sized sales teams",
    price: "$39/user/month",
    description:
      "Pipedrive focuses on visual pipeline management and straightforward revenue forecasting, helping teams understand how projected revenue changes as deals progress.",
    features: [
      "Visual drag-and-drop sales pipeline",
      "Revenue forecast reports",
      "Deal probability tracking",
      "AI activity recommendations",
      "Custom forecasting filters",
    ],
    pricing: [
      "Growth: $39/user/month",
      "Premium: $59/user/month",
      "Ultimate: $79/user/month",
    ],
    highlight:
      "Its visual pipeline and detailed forecasting filters simplify sales management.",
    review:
      "Users appreciate flexible reports and the ability to turn sales data into actionable insights.",
    website: "https://www.pipedrive.com/",
  },

  {
    name: "Freshsales by Freshworks",
    image: "freshsales.webp",
    bestFor: "SMBs focused on lead management",
    price: "$59/user/month",
    description:
      "Freshsales combines lead management, communication tools, automation, and AI-powered insights through Freddy AI.",
    features: [
      "Freddy AI forecasting insights",
      "Lead scoring",
      "Unified lead database",
      "Deal conversion predictions",
      "Recommended next actions",
    ],
    pricing: [
      "Growth: $9/user/month",
      "Pro: $39/user/month",
      "Enterprise: $59/user/month",
      "Freddy AI forecasting insights require Enterprise.",
    ],
    highlight:
      "AI-assisted deal recommendations help smaller teams evaluate forecast commitments.",
    review:
      "Users value its approachable interface and contact management capabilities.",
    website: "https://www.freshworks.com/",
  },

  {
    name: "Outreach",
    image: "outreach.webp",
    bestFor: "Proactive pipeline management",
    price: "Upon request",
    description:
      "Outreach combines sales engagement workflows with predictive forecasting and pipeline management.",
    features: [
      "AI revenue projections",
      "Intraquarter modeling",
      "Scenario planning",
      "Pipeline risk identification",
      "Sales engagement automation",
    ],
    pricing: ["Contact the vendor for pricing."],
    highlight:
      "Scenario planning helps managers compare different potential revenue outcomes.",
    review:
      "Users appreciate configurable engagement sequences and forecasting capabilities.",
    website: "https://www.outreach.io/",
  },

  {
    name: "Gong Forecast",
    image: "gong-forecast.webp",
    bestFor: "Teams relying heavily on calls and demos",
    price: "Upon request",
    description:
      "Gong Forecast analyzes customer conversations, meetings, emails, and CRM information to provide insights into deal health and revenue outcomes.",
    features: [
      "Conversation analytics",
      "Call recording and transcription",
      "Real-time deal intelligence",
      "Forecast submission and analytics",
      "AI revenue predictions",
    ],
    pricing: [
      "Pricing available upon request.",
      "Forecasting is offered as a separate product.",
    ],
    highlight:
      "Conversation-derived insights provide additional context beyond standard CRM deal stages.",
    review:
      "Users appreciate customer sentiment analysis and visibility into deal health.",
    website: "https://www.gong.io/",
  },

  {
    name: "Terret Forecast (formerly BoostUp)",
    image: "terret-forecast.webp",
    bestFor: "Manager-driven forecasting workflows",
    price: "Upon request",
    description:
      "Terret provides configurable forecasting and pipeline management workflows supported by interconnected AI agents.",
    features: [
      "AI-powered revenue predictions",
      "Pipeline risk scoring",
      "Coverage risk analysis",
      "Forecast rollups",
      "Board-ready forecast explanations",
    ],
    pricing: ["Contact the vendor for pricing."],
    highlight:
      "Terret helps managers explain which opportunities contributed to changes in a forecast.",
    review:
      "Users value forecast rollups, pipeline changes, and AI-powered risk assessments.",
  },

  {
    name: "Clari Forecast",
    image: "clari-forecast.webp",
    bestFor: "Revenue operations teams",
    price: "Upon request",
    description:
      "Clari Forecast provides real-time revenue visibility, predictive analytics, and forecasting across multiple teams and revenue streams.",
    features: [
      "Real-time forecast visibility",
      "Team and manager rollups",
      "Scenario modeling",
      "Multi-segment forecasting",
      "Renewal and churn forecasting",
    ],
    pricing: ["Contact the vendor for pricing."],
    highlight:
      "Clari supports forecasting across new business, renewals, consumption, and other revenue streams.",
    review:
      "Users appreciate reduced manual reporting and centralized revenue information.",
    website: "https://www.clari.com/",
  },
];

const benefits = [
  {
    icon: "◎",
    title: "Accuracy and Revenue Impact",
    description:
      "Forecast accuracy depends on complete, reliable, and up-to-date CRM information. Predictive tools can identify changes in deal health and revenue projections as the pipeline evolves.",
  },
  {
    icon: "◷",
    title: "Time Savings and Efficiency",
    description:
      "Automated data collection and forecasting reduce the time sales teams spend maintaining spreadsheets and reconciling information across disconnected systems.",
  },
  {
    icon: "▥",
    title: "Strategic Planning Benefits",
    description:
      "Reliable forecasts support resource allocation, territory planning, inventory management, financial planning, hiring, and risk mitigation.",
  },
  {
    icon: "↗",
    title: "The ROI of Forecasting Software",
    description:
      "Forecasting tools can improve business planning through reduced forecasting variance, automated reporting, and better visibility into sales opportunities.",
  },
];

const evaluationFeatures = [
  {
    title: "Accurate and Predictive Analytics",
    description:
      "Look for forecasting tools that use historical sales outcomes, deal characteristics, and customer engagement signals to identify risks and generate meaningful predictions.",
    tip:
      "Ask vendors how much historical data their AI models require before the predictions become reliable.",
  },
  {
    title: "CRM Integration and Data Sync",
    description:
      "A forecasting tool should connect seamlessly to your CRM and synchronize pipeline information without relying on manual exports or delayed updates.",
    route: "/smartcrm",
    action: "Explore Smart CRM",
  },
  {
    title: "Scenario Forecasting and What-If Planning",
    description:
      "Scenario modeling helps businesses compare best-case, expected, and worst-case revenue outcomes based on different assumptions and market conditions.",
  },
  {
    title: "Forecast Audit Trail",
    description:
      "Historical forecast submissions, pipeline changes, and deal-level context help sales managers understand why a revenue forecast has changed.",
  },
  {
    title: "User-Friendly Dashboards",
    description:
      "Sales representatives need deal-level insights, managers need team rollups, and executives need broader revenue trends. Customizable dashboards support each audience.",
    route: "/sales-reporting-dashboard",
    action: "Explore Sales Reporting Dashboard",
  },
  {
    title: "Clear ROI Tracking",
    description:
      "Compare actual sales outcomes against predicted results and measure forecast accuracy, reporting efficiency, and the business impact of improved planning.",
    tip:
      "Maintain clean CRM data and provide proper training before investing in more complex forecasting features.",
  },
];

const faqs = [
  {
    question: "What is sales forecasting software?",
    answer:
      "Sales forecasting software estimates future revenue using historical sales data, active opportunities, pipeline probabilities, and predictive analytics.",
  },
  {
    question: "What is CRM forecasting?",
    answer:
      "CRM forecasting generates revenue projections directly within a customer relationship management system using existing contact, deal, and pipeline information.",
  },
  {
    question: "How do I choose the right sales forecasting software?",
    answer:
      "Evaluate CRM compatibility, business size, available budget, predictive analytics, scenario planning, reporting capabilities, and ease of use.",
  },
  {
    question: "Why is sales forecasting important?",
    answer:
      "Sales forecasting supports revenue planning, resource allocation, budgeting, hiring decisions, and early identification of potential sales risks.",
  },
  {
    question: "What does a sales forecast look like, and how do you create one?",
    answer:
      "A sales forecast typically contains expected revenue for a defined period. One simple approach is to multiply each deal amount by its probability of closing and add the resulting weighted amounts.",
  },
];

const relatedReading = [
  {
    title:
      "Excel Sales Forecasting Guide: Step-By-Step Instructions To Building the Right Forecasting Model",
    author: "Daniel Doan",
    date: "07/15/2025",
    image: "excel-forecasting.webp",
    route: null,
  },
  {
    title: "Regression forecasting: Step-by-step guide for sales teams",
    author: "Precious Oboidhe",
    date: "11/19/2026",
    image: "regression-forecasting.webp",
    route: null,
  },
  {
    title: "Sales projections — What they are and how to create them",
    author: "Michael Welch",
    date: "04/08/2026",
    image: "sales-projections.webp",
    route: null,
  },
];

const relatedArticles = [
  {
    title: "The Ultimate Guide to Sales Forecasting",
    image: "sales-forecasting-guide.webp",
    route: "/ultimate-guide-sales-forecasting",
  },
  {
    title: "How to Do Sales Forecasting in Smart CRM",
    image: "smart-crm-forecasting.webp",
    route: "/sales-forecasting-crm",
  },
  {
    title: "Sales Reporting Dashboard",
    image: "sales-reporting-dashboard.webp",
    route: "/sales-reporting-dashboard",
  },
];

const menus = {
  Blogs: [
    ["Marketing", "/marketing"],
    ["Sales", "/sales"],
    ["Service", "/service"],
    ["Website", "/content"],
  ],

  Topics: [
    ["Sales Forecasting", "/forecasting-software"],
    ["Sales Automation", "/sales-automation"],
    ["Lead Management", "/lead-management"],
    ["Pipeline Management", "/deal-pipeline"],
  ],

  Insights: [
    ["Sales Reporting Dashboard", "/sales-reporting-dashboard"],
    ["Sales Pipeline Visibility", "/sales-pipeline-visibility"],
    ["Sales Forecasting Guide", "/ultimate-guide-sales-forecasting"],
  ],

  Products: [
    ["Sales Hub", "/sales"],
    ["Marketing Hub", "/marketing"],
    ["Smart CRM", "/smartcrm"],
    ["Service Hub", "/service"],
    ["Content Hub", "/content"],
    ["Forecasting Software", "/forecasting-software"],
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
    ["Blog", "/ultimate-guide-sales-forecasting"],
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

/* ================= IMAGE COMPONENT ================= */

function Picture({ file, alt }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [file]);

  return failed ? (
    <div className="bsf-image-fallback">
      <span>▥</span>
      <strong>{alt}</strong>
    </div>
  ) : (
    <img
      src={`${import.meta.env.BASE_URL}Best Sales Forecasting/${file}`}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}

/* ================= FREE SALES SOFTWARE CTA ================= */

function SalesSoftwareCTA() {
  return (
    <div className="bsf-sales-cta">
      <div className="bsf-sales-cta-image">
        <Picture
          file="free-sales-software.webp"
          alt="Free Sales Software dashboard"
        />
      </div>

      <div className="bsf-sales-cta-content">
        <span className="bsf-eyebrow">FREE SALES SOFTWARE</span>

        <h3>Free Sales Software</h3>

        <p>Built for productivity, powered by relevance.</p>

        <div className="bsf-cta-links">
          <Link to="/sales-automation">✓ Sales Automation</Link>
          <Link to="/call-tracking">✓ Call Tracking</Link>
          <Link to="/sales-prospecting">✓ Lead Prospecting</Link>
          <Link to="/sales">✓ And More!</Link>
        </div>

        <Link
          className="ugsf-btn ugsf-btn-orange"
          to="/sales"
        >
          Get Free Sales Software
        </Link>
      </div>
    </div>
  );
}

/* ================= FORECAST CALCULATOR ================= */

function ForecastCalculator() {
  const [amount, setAmount] = useState(100000);
  const [probability, setProbability] = useState(65);
  const [deals, setDeals] = useState(5);

  const formatMoney = (value) =>
    value.toLocaleString("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    });

  const weightedRevenue = amount * deals * (probability / 100);

  return (
    <section className="bsf-calculator">
      <span className="bsf-eyebrow">INTERACTIVE EXAMPLE</span>

      <h3>Sales Forecast Calculator</h3>

      <p>
        Calculate estimated weighted revenue using your deal amount,
        number of deals, and closing probability.
      </p>

      <div className="bsf-calculator-fields">
        <label>
          Average deal amount ($)

          <input
            type="number"
            min="0"
            value={amount}
            onChange={(event) =>
              setAmount(Math.max(0, Number(event.target.value) || 0))
            }
          />
        </label>

        <label>
          Number of deals

          <input
            type="number"
            min="0"
            step="1"
            value={deals}
            onChange={(event) =>
              setDeals(
                Math.max(0, Math.floor(Number(event.target.value) || 0))
              )
            }
          />
        </label>
      </div>

      <label className="bsf-range-label">
        Closing probability: {probability}%

        <input
          type="range"
          min="0"
          max="100"
          value={probability}
          onChange={(event) =>
            setProbability(Number(event.target.value))
          }
        />
      </label>

      <div className="bsf-calculator-result">
        <div>
          <span>Total pipeline value</span>

          <strong>{formatMoney(amount * deals)}</strong>
        </div>

        <div>
          <span>Weighted forecast</span>

          <strong>{formatMoney(weightedRevenue)}</strong>
        </div>
      </div>

      <small>Illustrative calculation, not live CRM data.</small>

      <div className="bsf-calculator-actions">
        <button
          className="ugsf-btn ugsf-btn-outline"
          onClick={() => {
            setAmount(100000);
            setProbability(65);
            setDeals(5);
          }}
        >
          Reset Calculator
        </button>

        <Link
          className="ugsf-btn ugsf-btn-orange"
          to="/forecasting-software"
        >
          Explore Forecasting Software
        </Link>
      </div>
    </section>
  );
}

/* ================= MAIN COMPONENT ================= */

export default function BestSalesForecasting() {
  const [contrast, setContrast] = useState(false);
  const [menu, setMenu] = useState(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(sections[0][0]);
  const [openFaq, setOpenFaq] = useState(null);
  const [modal, setModal] = useState(null);
  const [copied, setCopied] = useState(false);
  const [toolSearch, setToolSearch] = useState("");
  const [priceFilter, setPriceFilter] = useState("all");
  const [cookies, setCookies] = useState(() => {
    try {
      return localStorage.getItem("bsf-cookies") === "all";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    window.scrollTo(0, 0);

    const handleScroll = () => {
      const current = [...sections]
        .reverse()
        .find(
          ([id]) =>
            document.getElementById(id)?.getBoundingClientRect().top <= 160
        );

      setActive(current?.[0] || sections[0][0]);
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setModal(null);
        setMenu(null);
        setQuery("");
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (!modal) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previous;
    };
  }, [modal]);

  const jump = (id) => {
    setQuery("");
    setMenu(null);

    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const showInfo = (
    title,
    text = "This destination has not been connected yet."
  ) => {
    setModal({ title, text });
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

  const searchItems = [
    ...sections.map(([id, title]) => ({ id, title })),
    ...tools.map((tool, index) => ({
      id: `bsf-tool-${index + 1}`,
      title: tool.name,
    })),
  ].filter((item) =>
    item.title.toLowerCase().includes(query.toLowerCase())
  );

  const filteredTools = tools.filter((tool) => {
    const matchesSearch = `${tool.name} ${tool.bestFor} ${tool.features.join(" ")}`
      .toLowerCase()
      .includes(toolSearch.toLowerCase());

    const isCustomPrice = tool.price === "Upon request";

    const matchesPrice =
      priceFilter === "all" ||
      (priceFilter === "fixed" && !isCustomPrice) ||
      (priceFilter === "custom" && isCustomPrice);

    return matchesSearch && matchesPrice;
  });

  return (
    <div
      className={`ugsf-page bsf-page ${
        contrast ? "ugsf-high-contrast" : ""
      }`}
    >
      <a className="ugsf-skip" href="#bsf-main">
        Skip to content
      </a>

      {/* ================= HEADER ================= */}

      <header className="ugsf-header">
        <div className="ugsf-container ugsf-topbar">
          <div className="ugsf-top-left">
            <select
              aria-label="Select a language"
              value="English"
              onChange={() =>
                showInfo(
                  "Language",
                  "This article is available in English."
                )
              }
            >
              {[
                "English",
                "Deutsch",
                "Español",
                "Français",
                "Português",
              ].map((language) => (
                <option key={language}>{language}</option>
              ))}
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
            className="ugsf-login"
            onClick={() =>
              showInfo(
                "Log in",
                "Authentication has not been connected yet."
              )
            }
          >
            Log in
          </button>
        </div>

        <div className="ugsf-nav-border">
          <nav className="ugsf-container ugsf-navbar">
            <Link className="ugsf-logo" to="/">
              Alchemize<span>✦</span>
            </Link>

            <div className="ugsf-nav-links">
              {Object.entries(menus).map(([name, items]) => (
                <div className="ugsf-dropdown" key={name}>
                  <button
                    aria-expanded={menu === name}
                    onClick={() =>
                      setMenu(menu === name ? null : name)
                    }
                  >
                    {name} ⌄
                  </button>

                  {menu === name && (
                    <div className="ugsf-dropdown-menu">
                      {items.map(([label, route]) => (
                        <Link
                          key={label}
                          to={route}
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

            <div className="ugsf-search-wrapper">
              <div className="ugsf-search">
                <input
                  type="search"
                  placeholder="Search Alchemize's blog"
                  aria-label="Search article"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                />
              </div>

              {query.trim() && (
                <div className="ugsf-search-results">
                  {searchItems.length ? (
                    searchItems.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => jump(item.id)}
                      >
                        {item.title}
                      </button>
                    ))
                  ) : (
                    <p>No matching results.</p>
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

      <main id="bsf-main">
        {/* ================= BREADCRUMB ================= */}

        <div className="ugsf-container ugsf-breadcrumb">
          <Link to="/">Home</Link>
          {" › "}
          <Link to="/sales">Sales</Link>
          {" › "}
          <Link to="/forecasting-software">
            Forecasting Software
          </Link>
          {" › "}
          Best Sales Forecasting Software
        </div>

        {/* ================= HERO ================= */}

        <section className="ugsf-container ugsf-hero bsf-hero">
          <div className="ugsf-hero-content">
            <div className="bsf-tags">
              <Link to="/sales">Sales Enablement</Link>

              <Link to="/forecasting-software">
                Sales Forecasting
              </Link>
            </div>

            <h1>{articleTitle}</h1>

            <div className="bsf-author">
              <div className="bsf-author-image">
                <Picture
                  file="michael-welch.webp"
                  alt="Michael Welch"
                />
              </div>

              <div>
                <strong>Original article by: Michael Welch</strong>

                <p>Updated: August 25, 2026</p>
              </div>
            </div>
          </div>

          <aside className="ugsf-hero-download bsf-hero-card">
            <div className="bsf-deals">
              {["$14,000", "$700", "$28,500"].map((amount, index) => (
                <div className="bsf-deal-card" key={amount}>
                  <span className="bsf-deal-avatar">
                    {["JD", "AM", "SK"][index]}
                  </span>

                  <div>
                    <small>New deal</small>
                    <strong>{amount}</strong>
                  </div>

                  <span className="bsf-deal-check">✓</span>
                </div>
              ))}
            </div>

            <span className="bsf-eyebrow">
              LEARN ABOUT ALCHEMIZE SALES HUB
            </span>

            <h3>Sales Software to Eliminate Friction at Every Step</h3>

            <Link
              to="/sales"
              className="ugsf-btn ugsf-btn-orange"
            >
              Learn More
            </Link>
          </aside>
        </section>

        {/* ================= READING LAYOUT ================= */}

        <div className="ugsf-container ugsf-reading-layout">
          {/* SIDEBAR */}

          <aside className="ugsf-sidebar">
            <div className="ugsf-sticky-sidebar">
              <h3>Table of Contents</h3>

              <nav aria-label="Table of Contents">
                {sections.map(([id, title]) => (
                  <button
                    key={id}
                    className={
                      active === id ? "ugsf-toc-active" : ""
                    }
                    onClick={() => jump(id)}
                  >
                    {title}
                  </button>
                ))}
              </nav>

              <div className="bsf-sidebar-related">
                <h3>Related Reading</h3>

                {relatedReading.map((article) => (
                  <div
                    className="bsf-sidebar-article"
                    key={article.title}
                  >
                    {article.route ? (
                      <Link to={article.route}>
                        {article.title}
                      </Link>
                    ) : (
                      <button
                        onClick={() =>
                          showInfo(
                            article.title,
                            "The full article page has not been connected yet."
                          )
                        }
                      >
                        {article.title}
                      </button>
                    )}

                    <small>
                      Sales · {article.author} · {article.date}
                    </small>
                  </div>
                ))}
              </div>

              <Link
                className="ugsf-text-link"
                to="/forecasting-software"
              >
                ← Back to Forecasting Software
              </Link>
            </div>
          </aside>

          {/* ================= ARTICLE ================= */}

          <article className="ugsf-article bsf-article">
            <div className="ugsf-main-image">
              <Picture
                file="best-sales-forecasting.webp"
                alt="Sales forecasting and revenue dashboard"
              />
            </div>

            <p className="bsf-source-note">
              Adapted from the supplied HubSpot article. Product
              information and pricing reflect the supplied material
              and have not been independently verified.
            </p>

            <p>
              Sales forecasting software helps businesses move beyond
              static spreadsheets by connecting revenue projections
              with current sales pipeline information.
            </p>

            <p>
              As deals progress, sales managers need forecasts that
              accurately reflect changing opportunities, business
              conditions, and revenue expectations.
            </p>

            <Link className="ugsf-text-link" to="/sales">
              Learn More About Alchemize Sales Software →
            </Link>

            <p>
              This guide compares ten sales forecasting platforms,
              explains their benefits, and highlights the features
              businesses should consider before selecting a solution.
            </p>

            <details className="ugsf-mobile-toc">
              <summary>Table of Contents</summary>

              {sections.map(([id, title]) => (
                <button key={id} onClick={() => jump(id)}>
                  {title}
                </button>
              ))}
            </details>

            {/* ================= DEFINITION ================= */}

            <section>
              <h2
                className="ugsf-article-heading"
                id="bsf-definition"
              >
                What is sales forecasting software?
              </h2>

              <p>
                Sales forecasting software predicts future revenue
                using historical performance, active sales
                opportunities, seasonal trends, and predictive
                analytics.
              </p>

              <p>
                These platforms often connect with CRM, billing, ERP,
                and marketing systems to generate forecasts that
                update as opportunities move through the pipeline.
              </p>

              <p>Common forecasting inputs include:</p>

              <ul className="bsf-list">
                <li>Historical sales trends</li>
                <li>Deal size and pipeline stage</li>
                <li>Seasonal buying patterns</li>
                <li>Sales representative performance</li>
                <li>Customer buying behavior</li>
                <li>Opportunity closing probability</li>
              </ul>

              <SalesSoftwareCTA />

              <h3>Sales Forecasting vs. CRM Forecasting</h3>

              <p>
                Sales forecasting is the broader process of predicting
                future revenue using sales information. CRM
                forecasting specifically generates predictions within
                the CRM using existing deal and contact records.
              </p>

              <div className="bsf-comparison-cards">
                <div>
                  <span className="bsf-eyebrow">01</span>
                  <h3>Sales Forecasting</h3>
                  <p>
                    Revenue predictions using standalone or
                    CRM-integrated forecasting platforms.
                  </p>
                </div>

                <div>
                  <span className="bsf-eyebrow">02</span>
                  <h3>CRM Forecasting</h3>
                  <p>
                    Revenue predictions built directly from live CRM
                    pipeline and customer data.
                  </p>
                </div>
              </div>

              <Link
                className="ugsf-text-link"
                to="/sales-forecasting-crm"
              >
                Learn How to Do Sales Forecasting in Smart CRM →
              </Link>
            </section>

            {/* ================= BENEFITS ================= */}

            <section>
              <h2
                className="ugsf-article-heading"
                id="bsf-benefits"
              >
                Benefits of Sales Forecasting Software
              </h2>

              <p>
                Automated forecasting improves visibility into future
                revenue and reduces the manual effort associated
                with spreadsheet-based reporting.
              </p>

              <div className="bsf-stats">
                <div>
                  <strong>72%</strong>
                  <p>
                    Of revenue and sales leaders report incomplete or
                    inaccurate data access in their tools.
                  </p>
                </div>

                <div>
                  <strong>43%</strong>
                  <p>
                    Of sales teams spend six to ten hours monthly
                    reconciling revenue data.
                  </p>
                </div>

                <div>
                  <strong>94%</strong>
                  <p>
                    Increase in deals closed reported for Sales Hub
                    customers after six months.
                  </p>
                </div>
              </div>

              <small className="bsf-source-note">
                Figures reported in the supplied article, including
                HubSpot's 2026 State of Sales and 2025 ROI reports.
                These are not guaranteed product outcomes.
              </small>

              {benefits.map((benefit) => (
                <div className="bsf-benefit" key={benefit.title}>
                  <div className="bsf-benefit-icon">
                    {benefit.icon}
                  </div>

                  <div>
                    <h3>{benefit.title}</h3>

                    <p>{benefit.description}</p>
                  </div>
                </div>
              ))}

              <div className="bsf-tip">
                <strong>Pro tip:</strong>

                <p>
                  Track forecast accuracy regularly. Changes in
                  accuracy may reveal pipeline management and CRM
                  data-quality problems.
                </p>
              </div>

              <ForecastCalculator />
            </section>

            {/* ================= COMPARISON TABLE ================= */}

            <section>
              <h2
                className="ugsf-article-heading"
                id="bsf-tools"
              >
                The 10 Best Sales Forecasting Software
              </h2>

              <p>
                The following tools cover CRM-native forecasting,
                predictive revenue intelligence, conversation
                analytics, and enterprise pipeline management.
              </p>

              <div className="bsf-note">
                <strong>Product naming updates:</strong>

                <ul>
                  <li>
                    Salesforce Sales Cloud is listed as Agentforce
                    Sales in the supplied article.
                  </li>

                  <li>
                    BoostUp is listed as Terret Forecast.
                  </li>
                </ul>
              </div>

              <div className="bsf-table-controls">
                <input
                  type="search"
                  placeholder="Search software or features..."
                  aria-label="Search forecasting software"
                  value={toolSearch}
                  onChange={(event) =>
                    setToolSearch(event.target.value)
                  }
                />

                <select
                  aria-label="Filter software by pricing"
                  value={priceFilter}
                  onChange={(event) =>
                    setPriceFilter(event.target.value)
                  }
                >
                  <option value="all">All pricing options</option>
                  <option value="fixed">Published starting price</option>
                  <option value="custom">Request pricing</option>
                </select>
              </div>

              <p className="bsf-results-count">
                Showing {filteredTools.length} of {tools.length} tools
              </p>

              <div className="bsf-table-wrapper">
                <table className="bsf-table">
                  <thead>
                    <tr>
                      <th>Tool</th>
                      <th>Best For</th>
                      <th>Key Features</th>
                      <th>Starting Price</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredTools.map((tool) => (
                      <tr key={tool.name}>
                        <td>
                          <button
                            className="bsf-table-link"
                            onClick={() =>
                              jump(
                                `bsf-tool-${tools.indexOf(tool) + 1}`
                              )
                            }
                          >
                            {tool.name}
                          </button>
                        </td>

                        <td>{tool.bestFor}</td>

                        <td>
                          {tool.features.slice(0, 3).join(", ")}
                        </td>

                        <td>
                          <strong>{tool.price}</strong>
                        </td>
                      </tr>
                    ))}

                    {!filteredTools.length && (
                      <tr>
                        <td colSpan="4">
                          No matching forecasting tools found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              <p className="bsf-source-note">
                Prices are in USD. Published monthly rates in the
                supplied comparison generally assume annual billing.
                Additional fees and plan restrictions may apply.
              </p>

              {/* ================= SOFTWARE DETAILS ================= */}

              {tools.map((tool, index) => (
                <React.Fragment key={tool.name}>
                  <section
                    className="bsf-tool-section"
                    id={`bsf-tool-${index + 1}`}
                  >
                    <h2>
                      {index + 1}. {tool.name}
                    </h2>

                    <div className="bsf-tool-image">
                      <Picture file={tool.image} alt={tool.name} />
                    </div>

                    <p>{tool.description}</p>

                    <h3>Key Features</h3>

                    <ul className="bsf-list">
                      {tool.features.map((feature) => (
                        <li key={feature}>{feature}</li>
                      ))}
                    </ul>

                    {index === 0 && (
                      <div className="bsf-setup">
                        <h3>How Forecasting Works</h3>

                        <ol>
                          <li>
                            Choose total, weighted, or forecast deal
                            amount.
                          </li>

                          <li>
                            Configure forecast submission status and
                            reminders.
                          </li>

                          <li>
                            Customize forecast categories for the
                            pipeline.
                          </li>

                          <li>
                            Assign revenue goals and reporting
                            periods.
                          </li>
                        </ol>

                        <Link
                          className="ugsf-text-link"
                          to="/sales-forecasting-crm"
                        >
                          Learn how to configure forecasting →
                        </Link>
                      </div>
                    )}

                    <p>
                      <strong>Best for: </strong>
                      {tool.bestFor}.
                    </p>

                    <div className="bsf-pricing">
                      <h3>Pricing</h3>

                      <ul>
                        {tool.pricing.map((price) => (
                          <li key={price}>{price}</li>
                        ))}
                      </ul>
                    </div>

                    <p>
                      <strong>What we like: </strong>
                      {tool.highlight}
                    </p>

                    <div className="bsf-review">
                      <span className="bsf-eyebrow">
                        USER FEEDBACK SUMMARY
                      </span>

                      <p>{tool.review}</p>

                      <small>
                        Summarized from reviews included in the
                        supplied article.
                      </small>
                    </div>

                    {tool.route ? (
                      <Link
                        to={tool.route}
                        className="ugsf-btn ugsf-btn-orange"
                      >
                        Explore Forecasting Software →
                      </Link>
                    ) : tool.website ? (
                      <a
                        href={tool.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ugsf-btn ugsf-btn-outline"
                      >
                        Visit Website ↗
                      </a>
                    ) : (
                      <button
                        className="ugsf-btn ugsf-btn-outline"
                        onClick={() =>
                          showInfo(
                            tool.name,
                            "Contact the vendor for product information and pricing."
                          )
                        }
                      >
                        Learn More
                      </button>
                    )}
                  </section>

                  {(index === 0 || index === 9) && (
                    <SalesSoftwareCTA />
                  )}
                </React.Fragment>
              ))}
            </section>

            {/* ================= EVALUATION FEATURES ================= */}

            <section>
              <h2
                className="ugsf-article-heading"
                id="bsf-features"
              >
                What to Look for in Sales Forecasting Software
              </h2>

              <p>
                Choosing a forecasting platform requires evaluating
                how well it fits your business processes, existing
                technology, team requirements, and revenue goals.
              </p>

              {evaluationFeatures.map((feature) => (
                <div
                  className="bsf-evaluation-feature"
                  key={feature.title}
                >
                  <h3>{feature.title}</h3>

                  <p>{feature.description}</p>

                  {feature.tip && (
                    <div className="bsf-tip">
                      <strong>Pro tip:</strong>

                      <p>{feature.tip}</p>
                    </div>
                  )}

                  {feature.route && (
                    <Link
                      className="ugsf-text-link"
                      to={feature.route}
                    >
                      {feature.action} →
                    </Link>
                  )}
                </div>
              ))}
            </section>

            {/* ================= FAQ ================= */}

            <section>
              <h2
                className="ugsf-article-heading"
                id="bsf-faq"
              >
                Frequently Asked Questions About Sales Forecasting
                Software
              </h2>

              <div className="bsf-faq">
                {faqs.map((faq, index) => (
                  <div
                    className={`bsf-faq-item ${
                      openFaq === index ? "bsf-faq-active" : ""
                    }`}
                    key={faq.question}
                  >
                    <button
                      className="bsf-faq-question"
                      aria-expanded={openFaq === index}
                      aria-controls={`bsf-answer-${index}`}
                      onClick={() =>
                        setOpenFaq(
                          openFaq === index ? null : index
                        )
                      }
                    >
                      <span>{faq.question}</span>

                      <span className="bsf-faq-icon">
                        {openFaq === index ? "−" : "+"}
                      </span>
                    </button>

                    {openFaq === index && (
                      <div
                        className="bsf-faq-answer"
                        id={`bsf-answer-${index}`}
                      >
                        <p>{faq.answer}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* ================= CONCLUSION ================= */}

            <section>
              <h2
                className="ugsf-article-heading"
                id="bsf-conclusion"
              >
                Choosing the Right Sales Forecasting Software
              </h2>

              <p>
                The best forecasting solution depends on your
                organization’s technology stack, sales cycle, team
                size, budget, and operational requirements.
              </p>

              <p>
                Before selecting a platform, evaluate your current
                forecasting process and determine whether CRM-native
                capabilities or a dedicated forecasting solution
                better support your sales strategy.
              </p>

              <p>
                Clean CRM data, regular pipeline reviews, and manager
                adoption are essential for producing forecasts that
                business leaders can trust.
              </p>

              <p>
                Sales Hub provides a CRM-native forecasting approach
                that connects revenue predictions with the same
                records sales representatives use every day.
              </p>

              <Link
                className="ugsf-btn ugsf-btn-orange"
                to="/forecasting-software"
              >
                Explore Sales Forecasting Software
              </Link>

              <p className="bsf-editor-note">
                Editor's note: The original article was published in
                November 2022 and subsequently updated.
              </p>

              <SalesSoftwareCTA />
            </section>

            {/* ================= AUTHOR ================= */}

            <div className="bsf-author-box">
              <div className="bsf-author-large">
                <Picture
                  file="michael-welch.webp"
                  alt="Michael Welch"
                />
              </div>

              <div>
                <span className="bsf-eyebrow">AUTHOR</span>

                <h3>Michael Welch</h3>

                <p>Author of the original sales forecasting article.</p>
              </div>
            </div>

            <div className="ugsf-topics">
              <strong>Topics:</strong>

              <Link
                className="ugsf-text-link"
                to="/forecasting-software"
              >
                Sales Forecasting
              </Link>

              <Link className="ugsf-text-link" to="/sales">
                Sales Enablement
              </Link>
            </div>

            {/* ================= SHARE ================= */}

            <section className="ugsf-share-section">
              <h3>Don't forget to share this post!</h3>

              <div className="ugsf-share-buttons">
                {["Facebook", "LinkedIn", "X"].map((platform) => (
                  <button
                    key={platform}
                    onClick={() => share(platform)}
                  >
                    {platform}
                  </button>
                ))}

                <button onClick={copyLink}>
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
            </div>

            <div className="ugsf-related-grid">
              {relatedArticles.map((article) => (
                <Link
                  className="ugsf-related-card"
                  to={article.route}
                  key={article.title}
                >
                  <div className="ugsf-related-image">
                    <Picture
                      file={article.image}
                      alt={article.title}
                    />
                  </div>

                  <div className="ugsf-related-content">
                    <h3>{article.title}</h3>

                    <span>Read more →</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ================= BOTTOM CTA ================= */}

        <section className="bsf-bottom-cta">
          <div className="ugsf-container bsf-bottom-inner">
            <div>
              <span className="bsf-eyebrow">
                LEARN ABOUT ALCHEMIZE SALES HUB
              </span>

              <h2>Sales Software to Eliminate Friction at Every Step</h2>

              <p>
                Manage your pipeline, improve sales productivity,
                and build more reliable revenue forecasts.
              </p>

              <Link
                className="ugsf-btn ugsf-btn-orange"
                to="/sales"
              >
                Learn More
              </Link>
            </div>

            <div className="bsf-bottom-image">
              <Picture
                file="sales-hub.webp"
                alt="Sales Hub dashboard"
              />
            </div>
          </div>
        </section>

        <div className="ugsf-container ugsf-back">
          <Link
            className="ugsf-btn ugsf-btn-outline"
            to="/forecasting-software"
          >
            ← Back to Forecasting Software
          </Link>
        </div>
      </main>

      {/* ================= FOOTER ================= */}

      <footer className="ugsf-footer">
        <div className="ugsf-container">
          <div className="ugsf-footer-grid">
            {Object.entries(footerData).map(([title, links]) => (
              <div className="ugsf-footer-column" key={title}>
                <h3>{title}</h3>

                {links.map(([name, route]) =>
                  route ? (
                    <Link to={route} key={name}>
                      {name}
                    </Link>
                  ) : (
                    <button
                      key={name}
                      onClick={() => showInfo(name)}
                    >
                      {name}
                    </button>
                  )
                )}
              </div>
            ))}
          </div>

          <div className="ugsf-footer-social">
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

          <div className="ugsf-footer-bottom">
            <Link className="ugsf-footer-logo" to="/">
              Alchemize<span>✦</span>
            </Link>

            <p>
              Copyright © {new Date().getFullYear()} Alchemize
              Technologies.
            </p>

            <div className="ugsf-legal-links">
              {[
                "Legal Center",
                "Privacy Policy",
                "Security",
                "Website Accessibility",
              ].map((name) => (
                <button
                  key={name}
                  onClick={() => showInfo(name)}
                >
                  {name}
                </button>
              ))}

              <button
                onClick={() =>
                  setModal({
                    title: "Manage Cookies",
                    cookie: true,
                  })
                }
              >
                Manage Cookies
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* ================= BACK TO TOP ================= */}

      <button
        className="ugsf-back-top"
        aria-label="Back to top"
        onClick={() =>
          window.scrollTo({
            top: 0,
            behavior: "smooth",
          })
        }
      >
        ↑
      </button>

      {/* ================= MODAL ================= */}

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
              autoFocus
              className="ugsf-close"
              aria-label="Close"
              onClick={() => setModal(null)}
            >
              ×
            </button>

            <h2>{modal.title}</h2>

            {modal.cookie ? (
              <>
                <label className="ugsf-cookie-row">
                  Necessary cookies
                  <input type="checkbox" checked disabled />
                </label>

                <label className="ugsf-cookie-row">
                  Optional cookies

                  <input
                    type="checkbox"
                    checked={cookies}
                    onChange={(event) =>
                      setCookies(event.target.checked)
                    }
                  />
                </label>

                <button
                  className="ugsf-btn ugsf-btn-orange"
                  onClick={() => {
                    try {
                      localStorage.setItem(
                        "bsf-cookies",
                        cookies ? "all" : "necessary"
                      );
                    } catch {}

                    setModal(null);
                  }}
                >
                  Save Preferences
                </button>
              </>
            ) : (
              <>
                <p>{modal.text}</p>

                <button
                  className="ugsf-btn ugsf-btn-orange"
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
