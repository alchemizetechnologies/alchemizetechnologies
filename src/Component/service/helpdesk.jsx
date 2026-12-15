import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import "../../index.css";

const imagePath = "/HelpDesk/";

const helpDeskSections = [
  {
    id: "configure-ticket-setup",
    title: "Configure ticket setup",
    description:
      "Before you start managing tickets in help desk, ensure your ticket pipeline and statuses reflect your support process. You can also configure default values for incoming help desk tickets, including the pipeline, status, priority, and other ticket properties.",
    links: [
      "Set up and manage ticket pipelines",
      "Customize default properties for new tickets in help desk",
    ],
  },
  {
    id: "connect-channels",
    title: "Connect channels to help desk",
    description:
      "Before you can start communicating with customers in help desk, connect channels to create tickets from incoming messages. When you connect a channel, new incoming messages will appear in your help desk. If you’ve chosen to migrate existing conversations over to help desk when connecting a channel, historical conversations will also appear.",
    note: "Help desk is not yet available on the HubSpot mobile app.",
    links: [
      "Connect channels to help desk",
      "Migrate an existing inbox or chatflow to help desk",
      "Set up a calling channel in help desk",
      "Sync and manage help desk tickets in Slack",
      "Sync and manage help desk tickets in Microsoft Teams",
      "Sync and manage help desk tickets in Google Chat",
      "Connect WhatsApp to help desk",
      "Connect custom channels to help desk",
    ],
  },
  {
    id: "organize-helpdesk",
    title: "Organize help desk",
    description:
      "Manage tickets efficiently by using the default views or create custom views. You can group members into teams to easily control what’s visible for each team. Customize the help desk sidebars so your team can efficiently manage tickets.",
    links: [
      "Organize teams and views in help desk",
      "Customize the right sidebar of help desk",
      "Customize views in the left sidebar of help desk",
      "Search for tickets in help desk",
      "Use help desk spaces",
    ],
  },
  {
    id: "configure-settings",
    title: "Configure your help desk settings",
    description:
      "Set up your help desk settings to improve your team's efficiency and responsiveness to handle tickets effectively. You can direct tickets to the right agents, configure your working hours and set clear SLA goals.",
    links: [
      "Manage user availability for help desk",
      "Manage user out of office hours for help desk",
      "Set ticket capacity limits for users in help desk",
      "Set a default email address for teams in help desk",
      "Set SLA goals in help desk",
      "Turn on automatic transcripts",
    ],
  },
  {
    id: "route-tickets",
    title: "Route tickets in help desk",
    description:
      "Manually assign tickets, or set up automatic routing rules so that tickets are automatically routed to specific users and teams in your account.",
    links: [
      "Route tickets in help desk",
      "Route tickets in help desk based on agent skills",
    ],
  },
  {
    id: "manage-tickets",
    title: "Create, respond and manage tickets in help desk",
    description:
      "Help desk allows you to navigate between existing tickets and create new ones without having to leave the workspace. You can respond and manage tickets directly in help desk, enable automatic transcripts and move and merge tickets.",
    links: [
      "Create and respond to tickets in help desk",
      "Manage tickets in help desk",
      "Use reply recommendations in help desk",
    ],
  },
  {
    id: "report-tickets",
    title: "Report on help desk tickets",
    description:
      "Track and analyze your support team's performance over time.",
    links: [
      "Analyze help desk activities",
      "Use the help desk coaching page",
      "Create service reports in the service analytics suite",
    ],
  },
];

const introduction = [
  "The help desk workspace is a central location where your team can manage tickets across channels. Connect chat, email, form, calling, custom, WhatsApp and Facebook Messenger channels to consolidate your support process in one place.",
  "From help desk, support agents can respond to tickets, prioritize issues, collaborate with teammates, and triage customer requests more efficiently.",
  "To build more efficient support processes with AI, learn how to scale 24/7 support.",
];

const setupSteps = [
  "In your HubSpot account, click More, then navigate to Service > Help Desk. If More doesn't appear in your account, navigate to Service > Help Desk directly.",
  "Click Set up help desk.",
  "Follow the prompts to answer questions about your support team, preferred channels, existing tools, and default layout.",
  "In the bottom right, click Create your help desk.",
  "You will be redirected to the help desk workspace, which includes sample tickets that simulate real support interactions.",
];

const setupNote =
  "For each selected channel, a test connection is created so you can preview how tickets will appear in help desk. No messages are sent to customers via these test channels. Test connections are not yet available for Calling, WhatsApp, or Facebook Messenger.";

function HelpDesk() {
  const [articleSearch, setArticleSearch] = useState("");
  const [knowledgeSearch, setKnowledgeSearch] = useState("");
  const [currentMatch, setCurrentMatch] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [activeSection, setActiveSection] = useState(
    "setup-helpdesk"
  );
  const [showContents, setShowContents] = useState(true);

  // =====================================
  // SEARCH INSIDE ARTICLE
  // =====================================

  const searchableText = useMemo(
    () =>
      [
        "Set up help desk",
        ...introduction,
        ...setupSteps,
        setupNote,
        "Configure and manage help desk",
        ...helpDeskSections.flatMap((section) => [
          section.title,
          section.description,
          section.note || "",
          ...section.links,
        ]),
      ].join(" "),
    []
  );

  const matchCount = useMemo(() => {
    const query = articleSearch.trim().toLowerCase();

    if (!query) return 0;

    return searchableText
      .toLowerCase()
      .split(query).length - 1;
  }, [articleSearch, searchableText]);

  const highlightText = (text) => {
    const query = articleSearch.trim();

    if (!query) return text;

    const lowerText = text.toLowerCase();
    const lowerQuery = query.toLowerCase();

    const parts = [];
    let start = 0;
    let position = lowerText.indexOf(lowerQuery);

    while (position !== -1) {
      parts.push(text.slice(start, position));

      parts.push(
        <mark
          className="hd-search-highlight"
          key={position}
        >
          {text.slice(
            position,
            position + query.length
          )}
        </mark>
      );

      start = position + query.length;
      position = lowerText.indexOf(lowerQuery, start);
    }

    parts.push(text.slice(start));

    return parts;
  };

  const navigateMatches = (direction) => {
    const matches = document.querySelectorAll(
      ".helpdesk-page .hd-search-highlight"
    );

    if (!matches.length) return;

    const nextIndex =
      (currentMatch + direction + matches.length) %
      matches.length;

    matches.forEach((match) =>
      match.classList.remove("hd-highlight-active")
    );

    matches[nextIndex].classList.add(
      "hd-highlight-active"
    );

    matches[nextIndex].scrollIntoView({
      behavior: "smooth",
      block: "center",
    });

    setCurrentMatch(nextIndex);
  };

  // =====================================
  // TABLE OF CONTENTS NAVIGATION
  // =====================================

  const scrollToSection = (id) => {
    setActiveSection(id);

    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  // =====================================
  // KNOWLEDGE BASE SEARCH
  // =====================================

  const handleKnowledgeSearch = (event) => {
    event.preventDefault();

    if (!knowledgeSearch.trim()) return;

    setArticleSearch(knowledgeSearch.trim());
    setCurrentMatch(0);

    scrollToSection("hd-article-top");
  };

  // Documentation links open a search for the
  // corresponding topic in the HubSpot Knowledge Base.

  const documentationUrl = (title) =>
    `https://knowledge.hubspot.com/search?q=${encodeURIComponent(
      title
    )}`;

  const renderDocumentationLink = (title) => (
    <a
      href={documentationUrl(title)}
      target="_blank"
      rel="noopener noreferrer"
    >
      {highlightText(title)}
    </a>
  );

  return (
    <div className="helpdesk-page">

      {/* =====================================
          TOP HEADER
      ===================================== */}

      <div className="hd-topbar">
        <div className="hd-container hd-topbar-inner">

          <div className="hd-language">
            <span>◎</span>

            <select
              aria-label="Select a language"
              defaultValue="English"
            >
              <option>English</option>
              <option>Deutsch</option>
              <option>Español</option>
              <option>Français</option>
            </select>
          </div>

          <div className="hd-topbar-links">
            <a href="https://app.hubspot.com/">
              Go to my account
            </a>

            <Link
              to="/service"
              className="hd-header-demo"
            >
              Get a demo
            </Link>

            <Link
              to="/service"
              className="hd-header-start"
            >
              Get started free
            </Link>
          </div>

        </div>
      </div>

      {/* =====================================
          KNOWLEDGE BASE HEADER
      ===================================== */}

      <header className="hd-header">
        <div className="hd-container hd-header-inner">

          <Link to="/" className="hd-brand">
            Alchemize
            <span className="hd-brand-dot">✳</span>
            <span className="hd-brand-divider"></span>
            <span className="hd-brand-label">
              Knowledge Base
            </span>
          </Link>

          <form
            className="hd-knowledge-search"
            onSubmit={handleKnowledgeSearch}
          >
            <span className="hd-search-icon">⌕</span>

            <input
              type="search"
              placeholder="Search the Knowledge Base"
              value={knowledgeSearch}
              onChange={(event) =>
                setKnowledgeSearch(event.target.value)
              }
              aria-label="Search the Knowledge Base"
            />

            <button type="submit">
              Search
            </button>
          </form>

        </div>
      </header>

      {/* =====================================
          DOCUMENTATION NAVIGATION
      ===================================== */}

      <nav className="hd-navbar">
        <div className="hd-container hd-nav-inner">

          <a href="https://help.hubspot.com/">
            Help Center
          </a>

          <Link
            to="/helpdesk"
            className="hd-nav-active"
          >
            Documentation
          </Link>

          <a href="https://academy.hubspot.com/">
            Training
          </a>

          <a href="https://community.hubspot.com/">
            Community
          </a>

          <a href="https://blog.hubspot.com/">
            Blogs
          </a>

        </div>
      </nav>

      {/* =====================================
          BREADCRUMB
      ===================================== */}

      <div className="hd-container hd-breadcrumb">

        <Link to="/">Knowledge Base</Link>

        <span>›</span>

        <Link to="/service">Service</Link>

        <span>›</span>

        <Link to="/deskworkspace">Help Desk</Link>

        <span>›</span>

        <span>Set up help desk</span>

      </div>

      {/* =====================================
          MAIN ARTICLE LAYOUT
      ===================================== */}

      <div className="hd-container hd-main-layout">

        <article
          className="hd-article"
          id="hd-article-top"
        >

          {/* Article Heading */}

          <div className="hd-article-heading">

            <h1>
              {highlightText("Set up help desk")}
            </h1>

            <p className="hd-last-updated">
              Last updated: November 12, 2026
            </p>

          </div>

          {/* Subscription Box */}

          <div className="hd-subscription-box">

            <p>
              Available with any of the following
              subscriptions, except where noted:
            </p>

            <div className="hd-subscription-row">

              <span className="hd-subscription-icon">
                ◉
              </span>

              <Link to="/service">
                Service Hub
              </Link>

              <span className="hd-subscription-tier">
                Professional, Enterprise
              </span>

            </div>

          </div>

          {/* Introduction */}

          {introduction.map((paragraph, index) => (
            <p key={index}>
              {highlightText(paragraph)}
            </p>
          ))}

          <p className="hd-coaching-link">
            {renderDocumentationLink(
              "Learn more about this feature by joining a small group coaching session"
            )}
          </p>

          {/* Permissions Required */}

          <div className="hd-info-box">

            <span className="hd-info-icon">ⓘ</span>

            <div>
              <strong>Permissions required</strong>

              <p>
                Service or Sales Access permissions are
                required to view, edit, and respond to
                tickets in help desk.
              </p>
            </div>

          </div>

          {/* Seats Required */}

          <div className="hd-info-box">

            <span className="hd-info-icon">♙</span>

            <div>
              <strong>Seats required</strong>

              <p>
                An assigned Service Seat is required to
                access advanced help desk features,
                such as custom views, SLAs, and reply
                recommendations.
              </p>
            </div>

          </div>

          {/* =====================================
              SET UP HELP DESK
          ===================================== */}

          <section
            className="hd-article-section"
            id="setup-helpdesk"
          >

            <h2>
              {highlightText("Set up help desk")}
            </h2>

            <p>
              If this is your first time setting up help
              desk, you'll be guided through a setup flow
              to help you customize the workspace.
            </p>

            <ol className="hd-step-list">

              <li>
                {highlightText(setupSteps[0])}
              </li>

              <li>
                {highlightText(setupSteps[1])}

                <div className="hd-setup-image">
                  <a
                    href={`${imagePath}help-desk-set-up-flow.webp`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img
                      src={`${imagePath}help-desk-set-up-flow.webp`}
                      alt="Help desk setup flow"
                      loading="lazy"
                    />
                  </a>
                </div>
              </li>

              <li>
                {highlightText(setupSteps[2])}

                <div className="hd-note-box">
                  <strong>Please note: </strong>
                  {highlightText(setupNote)}
                </div>
              </li>

              <li>
                {highlightText(setupSteps[3])}
              </li>

              <li>
                {highlightText(setupSteps[4])}
              </li>

            </ol>

          </section>

          {/* =====================================
              CONFIGURE AND MANAGE HELP DESK
          ===================================== */}

          <section
            className="hd-article-section"
            id="configure-helpdesk"
          >

            <h2>
              {highlightText(
                "Configure and manage help desk"
              )}
            </h2>

            <p>
              After your initial setup, use the resources
              below to connect your live channels,
              organize your workspace, set up automation,
              create and respond to tickets, and report
              on help desk activities.
            </p>

            {helpDeskSections.map((section) => (
              <section
                className="hd-documentation-section"
                id={section.id}
                key={section.id}
              >

                <h3>
                  {highlightText(section.title)}
                </h3>

                <p>
                  {highlightText(section.description)}
                </p>

                {section.note && (
                  <div className="hd-note-box">
                    <strong>Please note: </strong>
                    {highlightText(section.note)}
                  </div>
                )}

                <ul className="hd-documentation-links">

                  {section.links.map((link) => (
                    <li key={link}>
                      {renderDocumentationLink(link)}
                    </li>
                  ))}

                </ul>

              </section>
            ))}

          </section>

          {/* =====================================
              ARTICLE FEEDBACK
          ===================================== */}

          <section className="hd-feedback">

            <h3>Was this article helpful?</h3>

            <div className="hd-feedback-buttons">

              <button
                type="button"
                className={
                  feedback === "yes"
                    ? "hd-feedback-selected"
                    : ""
                }
                onClick={() => setFeedback("yes")}
                aria-pressed={feedback === "yes"}
              >
                ♡ &nbsp; Yes
              </button>

              <button
                type="button"
                className={
                  feedback === "no"
                    ? "hd-feedback-selected"
                    : ""
                }
                onClick={() => setFeedback("no")}
                aria-pressed={feedback === "no"}
              >
                ♧ &nbsp; No
              </button>

            </div>

            {feedback && (
              <p className="hd-feedback-message">
                Thank you for your feedback!
              </p>
            )}

            <p>
              This form is used for documentation
              feedback only.{" "}
              <Link to="/service">
                Learn how to get help.
              </Link>
            </p>

          </section>

        </article>

        {/* =====================================
            RIGHT SIDEBAR
        ===================================== */}

        <aside className="hd-sidebar">

          <div className="hd-sidebar-sticky">

            {/* Article Search */}

            <div className="hd-sidebar-search">

              <h3>Search this article</h3>

              <div className="hd-article-search-box">

                <span>⌕</span>

                <input
                  type="search"
                  placeholder="Search"
                  value={articleSearch}
                  onChange={(event) => {
                    setArticleSearch(event.target.value);
                    setCurrentMatch(0);
                  }}
                  aria-label="Search this article"
                />

              </div>

              <div className="hd-search-controls">

                <span>
                  {matchCount ? currentMatch + 1 : 0}
                  {" / "}
                  {matchCount}
                </span>

                <div>

                  <button
                    type="button"
                    onClick={() => navigateMatches(-1)}
                    disabled={!matchCount}
                    aria-label="Previous match"
                  >
                    ↑
                  </button>

                  <button
                    type="button"
                    onClick={() => navigateMatches(1)}
                    disabled={!matchCount}
                    aria-label="Next match"
                  >
                    ↓
                  </button>

                </div>

              </div>

            </div>

            {/* Table of Contents */}

            <div className="hd-table-of-contents">

              <button
                type="button"
                className="hd-toc-heading"
                onClick={() =>
                  setShowContents(!showContents)
                }
                aria-expanded={showContents}
              >
                Table of contents

                <span>
                  {showContents ? "−" : "+"}
                </span>
              </button>

              {showContents && (
                <div className="hd-toc-links">

                  <button
                    type="button"
                    className={
                      activeSection === "setup-helpdesk"
                        ? "hd-toc-active"
                        : ""
                    }
                    onClick={() =>
                      scrollToSection("setup-helpdesk")
                    }
                  >
                    Set up help desk
                  </button>

                  <button
                    type="button"
                    className={
                      activeSection ===
                      "configure-helpdesk"
                        ? "hd-toc-active"
                        : ""
                    }
                    onClick={() =>
                      scrollToSection(
                        "configure-helpdesk"
                      )
                    }
                  >
                    Configure and manage help desk
                  </button>

                  {helpDeskSections.map((section) => (
                    <button
                      type="button"
                      className={`hd-toc-sub ${
                        activeSection === section.id
                          ? "hd-toc-active"
                          : ""
                      }`}
                      key={section.id}
                      onClick={() =>
                        scrollToSection(section.id)
                      }
                    >
                      {section.title}
                    </button>
                  ))}

                </div>
              )}

            </div>

            {/* Related Content */}

            <div className="hd-related-content">

              <h3>Related content</h3>

              <a
                href={documentationUrl(
                  "Scale 24/7 support"
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                Scale 24/7 support →
              </a>

              <Link to="/deskworkspace">
                Help Desk Software →
              </Link>

            </div>

          </div>

        </aside>

      </div>

      {/* =====================================
          BOTTOM GET STARTED SECTION
      ===================================== */}

      <section className="hd-bottom-cta">

        <div className="hd-container">

          <h2>New to Alchemize Technologies?</h2>

          <p>
            Use these guides to get started.
          </p>

          <Link
            to="/service"
            className="hd-cta-button"
          >
            Get started
          </Link>

        </div>

      </section>

      {/* =====================================
          FOOTER
      ===================================== */}

      <footer className="hd-footer">

        <div className="hd-container hd-footer-inner">

          <div>

            <Link to="/" className="hd-footer-brand">
              Alchemize Technologies
            </Link>

            <p>
              Copyright © 2026 Alchemize Technologies.
            </p>

          </div>

          <div className="hd-footer-links">

            <Link to="/">Legal Stuff</Link>

            <Link to="/">Privacy Policy</Link>

            <Link to="/">Manage Cookies</Link>

          </div>

        </div>

      </footer>

    </div>
  );
}

export default HelpDesk;