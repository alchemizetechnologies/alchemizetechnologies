import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import MarketingFooter from "./MarketingFooter";

/* ================= FEATURED ARTICLES ================= */

const featuredArticles = [
  [
    "Social Media Calendar Template: The 10 Best for Marketers [Free Templates]",
    "Basha Coleman",
    "12/3/25",
    "Social media content calendar"
  ],
  [
    "Professional Bio Examples: 29 Work Bios I Keep in My Back Pocket",
    "Alana Chinn",
    "6/22/26",
    "Professional bio"
  ],
  [
    "I Tested Different Social Media Content Calendar Tools — Here Are My Favorites",
    "Flori Needle",
    "5/22/26",
    "Social media calendar template"
  ]
];

/* ================= LATEST ARTICLES ================= */

const latestArticles = [
  [
    "CRM with email automation for movers, explained",
    "Anna Rubkiewicz",
    "12/4/26",
    "CRM email automation"
  ],
  [
    "How to find keywords in Google Analytics 4 (GA4 guide)",
    "Zoe Ashbridge",
    "12/4/26",
    "Google Analytics"
  ],
  [
    "How to improve brand visibility in AI search: 8 data-backed strategies",
    "Ramona Sukhraj",
    "12/3/26",
    "AI search visibility"
  ],
  [
    "How to install and use Claude Skills right away [2026]",
    "Ramona Sukhraj",
    "12/3/26",
    "Claude Skills"
  ],
  [
    "Conversational ads: What they are and how they work",
    "Stephanie Trovato",
    "12/2/26",
    "Conversational ads"
  ],
  [
    "How to plan a marketing campaign with AI: Step by step",
    "Erica Santiago",
    "12/2/26",
    "AI content planning"
  ]
];

/* ================= ARTIFICIAL INTELLIGENCE ================= */

const aiArticles = [
  latestArticles[3],
  latestArticles[5],
  [
    "The best way I use AI as a writer isn’t to write: My year of AI fact-checking",
    "Amy Rigby",
    "12/1/26",
    "AI fact checking"
  ],
  [
    "Claude AI for marketing: How teams use it with HubSpot",
    "HubSpot Staff",
    "11/16/26",
    "Claude AI marketing"
  ]
];

/* ================= INSTAGRAM MARKETING ================= */

const instagramArticles = [
  [
    "How to Use Instagram: A Beginner's Guide [Expert Insights + Tips]",
    "Curt del Principe",
    "9/9/26",
    "Instagram beginner guide"
  ],
  [
    "How to get more followers on Instagram: 17 ways to your first followers",
    "Ramona Sukhraj",
    "12/12/25",
    "Instagram followers"
  ],
  [
    "When is the best time to post on Instagram in 2026? [Cheat sheet]",
    "Jana Rumberger",
    "8/25/26",
    "Instagram engagement"
  ],
  [
    "How I Repost on Instagram: Ways to Reshare Content From Other Users",
    "Sophia Bernazzani Barron",
    "7/27/26",
    "Instagram repost"
  ]
];

/* ================= MARKETING STRATEGY ================= */

const strategyArticles = [
  [
    "2026 state of marketing: Data from 1,500+ global marketers",
    "Mandy Bray",
    "4/10/26",
    "State of marketing"
  ],
  [
    "My digital strategy playbook: Proven ways to maximize your online presence",
    "Flori Needle",
    "11/2/26",
    "Digital marketing strategies"
  ],
  [
    "What is a marketing plan & how to write one [+ examples]",
    "Hannah Harris",
    "2/2/26",
    "Marketing plan"
  ],
  [
    "How to create a complete marketing strategy [data + expert tips]",
    "Sam Lauron",
    "7/28/26",
    "Marketing strategy"
  ]
];

/* ================= VIDEO LIBRARY ================= */

const videos = [
  [
    "How to Start Affiliate Marketing With No Experience or Money (4 Free Tools!)",
    "13 min watch",
    "1/16/24",
    "YT-237_A"
  ],
  [
    "How Khan Academy Broke the Education System",
    "5 min watch",
    "1/12/24",
    "YT_234_hubspot_v1"
  ],
  [
    "Tips For Elevating Your Next Go-To-Market Strategy (+ Free Templates)",
    "10 min watch",
    "1/10/24",
    "YT-239_A"
  ]
];

/* ================= PODCAST NETWORK ================= */

const podcasts = [
  [
    "Marketing Against the Grain",
    "AI Built A Free Growth Tool For Zapier In Under 2 Hours with Christopher Miller: VP of Growth and AI at HubSpot",
    "28 min listen",
    "10/31/23"
  ],
  [
    "Goal Digger Podcast",
    "Why Is NO ONE Doing These 5 Marketing Tactics?!",
    "30 min listen",
    "11/1/23"
  ],
  [
    "This Old Marketing",
    "A Media Business Dumpster Fire",
    "21 min listen",
    "11/1/23"
  ]
];

/* ================= OTHER BLOGS ================= */

const otherBlogs = [
  [
    "Sales",
    "Best practices and examples of how to sell smarter"
  ],
  [
    "Service",
    "Expert tips on how to build a customer-first organization"
  ],
  [
    "Website",
    "Tips and tutorials on how to build better websites"
  ]
];

/* ================= NEWSLETTERS ================= */

const newsletters = [
  [
    "The Hustle",
    "The latest in business & tech"
  ],
  [
    "Marketing Against The Grain",
    "Actionable advice from actual marketers"
  ],
  [
    "The Science of Scaling",
    "Data-backed sales tactics and proven scripts to book more meetings and grow revenue"
  ],
  [
    "Mindstream",
    "Daily dose of bite-sized AI news and actionable tips"
  ],
  [
    "Starter Story",
    "Find the business ideas that actually make money."
  ]
];

/* ================= IMAGE PLACEHOLDER ================= */

function BlogImage({
  label,
  src,
  className = "",
  children
}) {
  return (
    <div className={`tmb-image ${className}`}>
      {src ? (
        <img src={src} alt={label} />
      ) : (
        <div
          className="tmb-image-placeholder"
          role="img"
          aria-label={label}
        />
      )}

      {children}
    </div>
  );
}

/* ================= ARTICLE CARD ================= */

function ArticleCard({ article, onOpen }) {
  const [title, author, date, image, src] = article;

  return (
    <article className="tmb-article">
      <button
        type="button"
        className="tmb-image-button"
        aria-label={title}
        onClick={() => onOpen(title)}
      >
        <BlogImage label={image} src={src} />
      </button>

      <div className="tmb-article-body">
        <button
          type="button"
          className="tmb-title-button"
          onClick={() => onOpen(title)}
        >
          <h3>{title}</h3>
        </button>

        <p className="tmb-author">{author}</p>

        <p className="tmb-date">
          Updated <time>{date}</time>
        </p>
      </div>
    </article>
  );
}

/* ================= ARTICLE SECTION ================= */

function ArticleSection({
  title,
  articles,
  columns = 4,
  onOpen
}) {
  if (!articles.length) return null;

  return (
    <section className="tmb-section">
      <div className="tmb-wrap">
        <h2 className="tmb-section-title">{title}</h2>

        <div className={`tmb-grid tmb-grid-${columns}`}>
          {articles.map(article => (
            <ArticleCard
              key={article[0]}
              article={article}
              onOpen={onOpen}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= MAIN COMPONENT ================= */

export default function TaskMarketingBlog() {
  const [language, setLanguage] = useState("English");
  const [contrast, setContrast] = useState(false);
  const [search, setSearch] = useState("");
  const [email, setEmail] = useState("");
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [selectedNewsletters, setSelectedNewsletters] = useState([]);
  const [videoIndex, setVideoIndex] = useState(0);
  const [podcastIndex, setPodcastIndex] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [modal, setModal] = useState(null);
  const [activeMenu, setActiveMenu] = useState(null);

  /* ================= SCROLL TO TOP ================= */

  useEffect(() => {
    window.scrollTo(0, 0);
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
      window.removeEventListener("keydown", handleEscape);
    };
  }, [modal]);

  /* ================= COMMON FUNCTIONS ================= */

  const openArticle = title => {
    setModal({
      title,
      description:
        "This article has not been connected yet."
    });
  };

  const openDestination = title => {
    setModal({
      title,
      description:
        "This destination has not been connected yet."
    });

    setActiveMenu(null);
  };

  const filterArticles = articles => {
    const query = search.trim().toLowerCase();

    return articles.filter(article =>
      article.join(" ").toLowerCase().includes(query)
    );
  };

  /* ================= NEWSLETTER FUNCTIONS ================= */

  const subscribeHero = event => {
    event.preventDefault();

    setModal({
      title: "Marketing Against the Grain",
      description:
        "Your email is valid. Newsletter subscription requires a backend integration."
    });
  };

  const toggleNewsletter = name => {
    setSelectedNewsletters(previous =>
      previous.includes(name)
        ? previous.filter(item => item !== name)
        : [...previous, name]
    );
  };

  const subscribeNewsletters = event => {
    event.preventDefault();

    if (!selectedNewsletters.length) {
      setModal({
        title: "Select a newsletter",
        description:
          "Please select at least one newsletter."
      });

      return;
    }

    setModal({
      title: "Newsletter preferences",
      description:
        "Selected newsletters: " +
        selectedNewsletters.join(", ") +
        ". Connect the subscription API to save these preferences."
    });
  };

  /* ================= CAROUSEL FUNCTIONS ================= */

  const previousVideo = () => {
    setVideoIndex(previous =>
      previous === 0 ? videos.length - 1 : previous - 1
    );
  };

  const nextVideo = () => {
    setVideoIndex(previous =>
      (previous + 1) % videos.length
    );
  };

  const previousPodcast = () => {
    setPodcastIndex(previous =>
      previous === 0 ? podcasts.length - 1 : previous - 1
    );
  };

  const nextPodcast = () => {
    setPodcastIndex(previous =>
      (previous + 1) % podcasts.length
    );
  };

  const orderedVideos = [
    ...videos.slice(videoIndex),
    ...videos.slice(0, videoIndex)
  ];

  const orderedPodcasts = [
    ...podcasts.slice(podcastIndex),
    ...podcasts.slice(0, podcastIndex)
  ];

  /* ================= PAGINATION ================= */

  const goToPage = page => {
    setCurrentPage(page);

    if (page !== 1) {
      setModal({
        title: `Page ${page}`,
        description:
          "Additional article pages will be available after connecting the blog data source."
      });
    }
  };

  /* ================= NAVIGATION ================= */

  const menus = {
    Blogs: [
      "Marketing",
      "Sales",
      "Service",
      "Website"
    ],
    Topics: [
      "Artificial Intelligence",
      "Instagram Marketing",
      "Marketing Strategy",
      "Social Media"
    ],
    Insights: [
      "Marketing Trends Report",
      "Industry Research",
      "Expert Insights"
    ],
    Products: [
      "Smart CRM",
      "Marketing Hub",
      "Sales Hub",
      "Service Hub"
    ]
  };

  return (
    <div
      className={`tmb-page ${
        contrast ? "tmb-contrast" : ""
      }`}
    >
      <a className="tmb-skip" href="#tmb-main">
        Skip to content
      </a>

      {/* ================= HEADER ================= */}

      <header className="tmb-header">
        <div className="tmb-wrap tmb-topbar">
          <select
            value={language}
            aria-label="Select a language"
            onChange={event => {
              setLanguage(event.target.value);

              if (event.target.value !== "English") {
                setModal({
                  title: "Language",
                  description:
                    "Translation is not available yet."
                });
              }
            }}
          >
            <option>English</option>
            <option>Deutsch</option>
            <option>Español</option>
            <option>Français</option>
            <option>Português</option>
            <option>日本語</option>
          </select>

          <button
            type="button"
            aria-pressed={contrast}
            onClick={() => setContrast(previous => !previous)}
          >
            High Contrast
          </button>

          <button
            type="button"
            onClick={() => openDestination("Log in")}
          >
            Log in
          </button>
        </div>

        <nav className="tmb-wrap tmb-nav">
          <Link to="/" className="tmb-logo">
            Alchemize
          </Link>

          <div className="tmb-menu">
            {Object.entries(menus).map(([name, items]) => (
              <div className="tmb-dropdown" key={name}>
                <button
                  type="button"
                  aria-expanded={activeMenu === name}
                  onClick={() =>
                    setActiveMenu(previous =>
                      previous === name ? null : name
                    )
                  }
                >
                  {name} <span>⌄</span>
                </button>

                {activeMenu === name && (
                  <div className="tmb-dropdown-menu">
                    {items.map(item => (
                      <button
                        type="button"
                        key={item}
                        onClick={() => openDestination(item)}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="tmb-nav-actions">
            <input
              type="search"
              placeholder="Search HubSpot's blog"
              aria-label="Search blog articles"
              value={search}
              onChange={event => setSearch(event.target.value)}
            />

            <button
              type="button"
              className="tmb-btn tmb-primary"
              onClick={() => openDestination("Get started free")}
            >
              Get started free
            </button>
          </div>
        </nav>
      </header>

      <main id="tmb-main">

        {/* ================= MARKETING HERO ================= */}

        <section className="tmb-hero">
          <div className="tmb-wrap tmb-hero-grid">
            <div className="tmb-hero-content">
              <p className="tmb-eyebrow">THE MARKETING BLOG</p>

              <h1>Marketing</h1>

              <p className="tmb-hero-description">
                Insights, ideas, and inspiration for modern marketers.
              </p>

              <p>
                Subscribe to Marketing Against the Grain —
                HubSpot’s newsletter for top strategies and
                practical advice from expert marketers.
              </p>

              <form
                className="tmb-subscribe-form"
                onSubmit={subscribeHero}
              >
                <input
                  type="email"
                  placeholder="Your email address"
                  aria-label="Your email address"
                  value={email}
                  onChange={event => setEmail(event.target.value)}
                  required
                />

                <button
                  type="submit"
                  className="tmb-btn tmb-primary"
                >
                  Subscribe
                </button>
              </form>
            </div>

            <article className="tmb-main-article">
              <button
                type="button"
                className="tmb-image-button"
                onClick={() =>
                  openArticle("The future of marketing")
                }
              >
                <BlogImage
                  className="tmb-hero-image"
                  label="Loop marketing"
                />
              </button>

              <div className="tmb-main-article-body">
                <button
                  type="button"
                  className="tmb-title-button"
                  onClick={() =>
                    openArticle(
                      "The future of marketing isn’t humans vs. AI — it’s humans with AI"
                    )
                  }
                >
                  <h2>
                    The future of marketing isn’t humans vs.
                    AI — it’s humans with AI
                  </h2>
                </button>

                <p>
                  HubSpot CMO Kipp Bodnar breaks down the
                  new Loop playbook.
                </p>

                <p className="tmb-author">
                  Kipp Bodnar
                </p>

                <p className="tmb-date">
                  Updated 8/31/26
                </p>
              </div>
            </article>
          </div>
        </section>

        {/* ================= FEATURED ARTICLES ================= */}

        <ArticleSection
          title="Featured Articles"
          articles={filterArticles(featuredArticles)}
          columns={3}
          onOpen={openArticle}
        />

        {/* ================= LATEST ARTICLES ================= */}

        <ArticleSection
          title="Latest articles"
          articles={filterArticles(latestArticles)}
          columns={3}
          onOpen={openArticle}
        />

        {/* ================= AI ARTICLES ================= */}

        <ArticleSection
          title="Artificial Intelligence"
          articles={filterArticles(aiArticles)}
          columns={4}
          onOpen={openArticle}
        />

        {/* ================= INSTAGRAM MARKETING ================= */}

        <ArticleSection
          title="Instagram Marketing"
          articles={filterArticles(instagramArticles)}
          columns={4}
          onOpen={openArticle}
        />

        {/* ================= TRENDS REPORT ================= */}

        <section className="tmb-report">
          <div className="tmb-wrap tmb-report-grid">
            <div className="tmb-report-intro">
              <h2>The State of Marketing Trends Report</h2>

              <button
                type="button"
                className="tmb-btn tmb-primary"
                onClick={() =>
                  openDestination("Download Marketing Trends Report")
                }
              >
                Download Now
              </button>
            </div>

            <BlogImage
              className="tmb-report-image"
              label="State of Marketing"
            />

            <div className="tmb-report-content">
              <h3>
                2026 state of marketing: Data from 1,500+
                global marketers
              </h3>

              <p>
                See marketing benchmarks, the channels that
                matter, and where marketers plan to invest
                this year.
              </p>

              <button
                type="button"
                className="tmb-btn tmb-secondary"
                onClick={() =>
                  openArticle("2026 state of marketing")
                }
              >
                Read More
              </button>
            </div>
          </div>
        </section>

        {/* ================= VIDEO LIBRARY ================= */}

        <section className="tmb-section tmb-soft">
          <div className="tmb-wrap">
            <div className="tmb-section-header">
              <h2 className="tmb-section-title">
                From HubSpot's video library
              </h2>

              <div className="tmb-controls">
                <button
                  type="button"
                  aria-label="Previous video"
                  onClick={previousVideo}
                >
                  ←
                </button>

                <button
                  type="button"
                  aria-label="Next video"
                  onClick={nextVideo}
                >
                  →
                </button>
              </div>
            </div>

            <div className="tmb-grid tmb-grid-3">
              {orderedVideos.map(
                ([title, duration, date, image]) => (
                  <article className="tmb-media-card" key={title}>
                    <button
                      type="button"
                      className="tmb-image-button"
                      onClick={() => openDestination(title)}
                    >
                      <BlogImage label={image}>
                        <span className="tmb-play">▶</span>
                      </BlogImage>
                    </button>

                    <div className="tmb-article-body">
                      <button
                        type="button"
                        className="tmb-title-button"
                        onClick={() => openDestination(title)}
                      >
                        <h3>{title}</h3>
                      </button>

                      <p className="tmb-duration">
                        {duration}
                      </p>

                      <p className="tmb-date">
                        Updated {date}
                      </p>
                    </div>
                  </article>
                )
              )}
            </div>

            <div className="tmb-dots">
              {videos.map((video, index) => (
                <button
                  type="button"
                  key={video[0]}
                  className={
                    videoIndex === index ? "tmb-dot-active" : ""
                  }
                  aria-label={`Show video ${index + 1}`}
                  aria-current={videoIndex === index}
                  onClick={() => setVideoIndex(index)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ================= MARKETING STRATEGY ================= */}

        <ArticleSection
          title="Marketing Strategy"
          articles={filterArticles(strategyArticles)}
          columns={4}
          onOpen={openArticle}
        />

        {/* ================= PODCAST NETWORK ================= */}

        <section className="tmb-section tmb-podcast-section">
          <div className="tmb-wrap">
            <div className="tmb-section-header">
              <h2 className="tmb-section-title">
                From the HubSpot Podcast Network
              </h2>

              <div className="tmb-controls">
                <button
                  type="button"
                  aria-label="Previous podcast"
                  onClick={previousPodcast}
                >
                  ←
                </button>

                <button
                  type="button"
                  aria-label="Next podcast"
                  onClick={nextPodcast}
                >
                  →
                </button>
              </div>
            </div>

            <div className="tmb-grid tmb-grid-3">
              {orderedPodcasts.map(
                ([name, title, duration, date]) => (
                  <article className="tmb-podcast-card" key={name}>
                    <p className="tmb-podcast-name">
                      {name}
                    </p>

                    <button
                      type="button"
                      className="tmb-image-button"
                      onClick={() => openDestination(title)}
                    >
                      <BlogImage
                        className="tmb-podcast-image"
                        label={`${name} cover`}
                      >
                        <span className="tmb-play">▶</span>
                      </BlogImage>
                    </button>

                    <div className="tmb-article-body">
                      <button
                        type="button"
                        className="tmb-title-button"
                        onClick={() => openDestination(title)}
                      >
                        <h3>{title}</h3>
                      </button>

                      <p className="tmb-duration">{duration}</p>

                      <p className="tmb-date">
                        Updated {date}
                      </p>
                    </div>
                  </article>
                )
              )}
            </div>

            <div className="tmb-dots">
              {podcasts.map((podcast, index) => (
                <button
                  type="button"
                  key={podcast[0]}
                  className={
                    podcastIndex === index ? "tmb-dot-active" : ""
                  }
                  aria-label={`Show podcast ${index + 1}`}
                  aria-current={podcastIndex === index}
                  onClick={() => setPodcastIndex(index)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ================= MORE CONTENT ================= */}

        <section className="tmb-section">
          <div className="tmb-wrap tmb-center">
            <h2>More content</h2>

            <div className="tmb-pagination">
              {[1, 2, 3, 4, "...", 98, "...", 195, 196].map(
                (page, index) =>
                  page === "..." ? (
                    <span key={`dots-${index}`}>...</span>
                  ) : (
                    <button
                      type="button"
                      key={page}
                      className={
                        currentPage === page
                          ? "tmb-page-active"
                          : ""
                      }
                      aria-current={
                        currentPage === page ? "page" : undefined
                      }
                      onClick={() => goToPage(page)}
                    >
                      {page}
                    </button>
                  )
              )}

              <button
                type="button"
                disabled={currentPage >= 196}
                aria-label="Go to next page"
                onClick={() =>
                  goToPage(Math.min(currentPage + 1, 196))
                }
              >
                →
              </button>
            </div>
          </div>
        </section>

        {/* ================= OTHER BLOGS ================= */}

        <section className="tmb-section tmb-soft">
          <div className="tmb-wrap">
            <h2 className="tmb-section-title tmb-center">
              Visit the HubSpot blogs
            </h2>

            <div className="tmb-grid tmb-grid-3">
              {otherBlogs.map(([title, description]) => (
                <button
                  type="button"
                  key={title}
                  className="tmb-other-blog"
                  onClick={() => openDestination(`${title} Blog`)}
                >
                  <h3>{title} →</h3>

                  <p>{description}</p>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* ================= NEWSLETTER SUBSCRIPTION ================= */}

        <section className="tmb-newsletter">
          <div className="tmb-wrap">
            <div className="tmb-newsletter-heading">
              <h2>Subscribe to HubSpot's Newsletters</h2>

              <p>
                Get the best in industry news, delivered to
                your inbox.
              </p>
            </div>

            <form onSubmit={subscribeNewsletters}>
              <div className="tmb-newsletter-grid">
                {newsletters.map(([title, description]) => (
                  <label
                    className={`tmb-newsletter-card ${
                      selectedNewsletters.includes(title)
                        ? "tmb-newsletter-selected"
                        : ""
                    }`}
                    key={title}
                  >
                    <input
                      type="checkbox"
                      checked={selectedNewsletters.includes(title)}
                      onChange={() => toggleNewsletter(title)}
                    />

                    <div>
                      <h3>{title}</h3>
                      <p>{description}</p>
                    </div>
                  </label>
                ))}
              </div>

              <div className="tmb-newsletter-form">
                <label htmlFor="tmb-newsletter-email">
                  Email address
                </label>

                <div className="tmb-subscribe-form">
                  <input
                    id="tmb-newsletter-email"
                    type="email"
                    placeholder="Your email address"
                    value={newsletterEmail}
                    onChange={event =>
                      setNewsletterEmail(event.target.value)
                    }
                    required
                  />

                  <button
                    type="submit"
                    className="tmb-btn tmb-primary"
                  >
                    Subscribe
                  </button>
                </div>

                <p className="tmb-privacy">
                  We're committed to your privacy. HubSpot uses
                  the information you provide to us to contact
                  you about our relevant content, products,
                  and services. You may unsubscribe from these
                  communications at any time. For more
                  information, check out our{" "}
                  <button
                    type="button"
                    className="tmb-inline-link"
                    onClick={() =>
                      openDestination("Privacy Policy")
                    }
                  >
                    privacy policy.
                  </button>
                </p>
              </div>
            </form>
          </div>
        </section>

        {/* ================= BACK BUTTON ================= */}

        <section className="tmb-back">
          <Link
            to="/task-activities"
            className="tmb-btn tmb-secondary"
          >
            ← Back to Task Management Software
          </Link>
        </section>
      </main>

      {/* ================= COMMON FOOTER ================= */}

      <MarketingFooter />

      {/* ================= MODAL ================= */}

      {modal && (
        <div
          className="tmb-overlay"
          onClick={() => setModal(null)}
        >
          <section
            className="tmb-modal"
            role="dialog"
            aria-modal="true"
            aria-label={modal.title}
            onClick={event => event.stopPropagation()}
          >
            <button
              type="button"
              className="tmb-close"
              aria-label="Close"
              autoFocus
              onClick={() => setModal(null)}
            >
              ×
            </button>

            <h2>{modal.title}</h2>

            <p>{modal.description}</p>

            <button
              type="button"
              className="tmb-btn tmb-primary"
              onClick={() => setModal(null)}
            >
              Close
            </button>
          </section>
        </div>
      )}
    </div>
  );
}