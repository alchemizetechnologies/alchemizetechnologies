import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

/* ================= CONFIGURATION ================= */

const lessonUrl =
  "https://academy.hubspot.com/lessons/calling-at-the-right-time";

const signupUrl =
  "https://app.hubspot.com/signup-hubspot/academy";

const loginUrl =
  "https://app.hubspot.com/login";

const videoUrl =
  "https://play-na1.hubspotvideo.com/v/137828/id/172468622770?region=na1&playerType=academy&playButtonColor=FF4800";

const imageBase =
  "https://static.hsappstatic.net/academy-public-ui/static-1.13134/images";

/* ================= ACADEMY BENEFITS ================= */

const benefits = [
  {
    title: "It's Free",
    image: `${imageBase}/HS_Pictograms_Video_Player.svg`,
    description:
      "Creating an Academy account is 100% free and gives you access to educational courses and free software tools. Learn new skills at your own pace."
  },
  {
    title: "It's personalized",
    image: `${imageBase}/HS_Pictograms_Collaboration.svg`,
    description:
      "Discover personalized training recommendations tailored to your interests, making it easy to continuously develop your knowledge and skills."
  },
  {
    title: "It's global",
    image: `${imageBase}/HS_Pictograms_Global_Connection.svg`,
    description:
      "Develop your professional skills through globally recognized educational courses and certifications available in multiple languages."
  }
];

/* ================= MAIN COMPONENT ================= */

export default function AcademyCourse() {
  const [language, setLanguage] = useState("English");
  const [contrast, setContrast] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [cookiesOpen, setCookiesOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [info, setInfo] = useState(null);
  const [message, setMessage] = useState("");

  const [optionalCookies, setOptionalCookies] = useState(() => {
    try {
      return localStorage.getItem("academy-cookies") === "all";
    } catch {
      return false;
    }
  });

  /* ================= PAGE LOAD ================= */

  useEffect(() => {
    window.scrollTo(0, 0);

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setCookiesOpen(false);
        setChatOpen(false);
        setMenuOpen(false);
        setInfo(null);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  /* ================= MODAL SCROLL LOCK ================= */

  useEffect(() => {
    if (!cookiesOpen && !info) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [cookiesOpen, info]);

  /* ================= COOKIE SETTINGS ================= */

  const saveCookies = (allowOptional) => {
    try {
      localStorage.setItem(
        "academy-cookies",
        allowOptional ? "all" : "necessary"
      );
    } catch {
      // Storage may be unavailable.
    }

    setOptionalCookies(allowOptional);
    setCookiesOpen(false);
  };

  /* ================= SHARE LESSON ================= */

  const shareLinks = [
    {
      name: "Facebook",
      icon: "f",
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
        lessonUrl
      )}`
    },
    {
      name: "LinkedIn",
      icon: "in",
      url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
        lessonUrl
      )}`
    },
    {
      name: "X",
      icon: "𝕏",
      url: `https://twitter.com/intent/tweet?url=${encodeURIComponent(
        lessonUrl
      )}`
    }
  ];

  /* ================= COPY LINK ================= */

  const copyLessonLink = async () => {
    try {
      await navigator.clipboard.writeText(lessonUrl);

      setInfo({
        title: "Link copied",
        description: "The lesson link has been copied to your clipboard."
      });
    } catch {
      setInfo({
        title: "Share this lesson",
        description: lessonUrl
      });
    }
  };

  return (
    <div
      className={`acd-page ${
        contrast ? "acd-high-contrast" : ""
      }`}
    >
      <a className="acd-skip" href="#acd-main">
        Skip to content
      </a>

      {/* ================= TOP HEADER ================= */}

      <header className="acd-header">
        <div className="acd-container acd-topbar">

          <div className="acd-top-left">

            <select
              aria-label="Select language"
              value={language}
              onChange={(e) => {
                setLanguage(e.target.value);

                if (e.target.value !== "English") {
                  setInfo({
                    title: "Language",
                    description:
                      "This lesson page is currently available in English."
                  });
                }
              }}
            >
              <option>English</option>
              <option>Deutsch</option>
              <option>Español</option>
              <option>Français</option>
              <option>Português</option>
            </select>

            <label className="acd-contrast-control">

              <input
                type="checkbox"
                checked={contrast}
                onChange={(e) =>
                  setContrast(e.target.checked)
                }
              />

              <span className="acd-switch" />

              High contrast

            </label>

          </div>

          <div className="acd-top-right">

            <a
              href={loginUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="acd-login"
            >
              Log in
            </a>

            <a
              href={signupUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="acd-btn acd-btn-orange"
            >
              Sign up for free courses
            </a>

          </div>
        </div>

        {/* ================= NAVIGATION ================= */}

        <div className="acd-nav-border">

          <nav className="acd-container acd-navbar">

            <Link to="/" className="acd-brand">

              <span className="acd-brand-name">
                Alchemize<span>✦</span>
              </span>

              <span className="acd-brand-divider" />

              <span className="acd-academy-name">
                Academy
              </span>

            </Link>

            <div className="acd-nav-links">

              <div className="acd-dropdown">

                <button
                  type="button"
                  aria-expanded={menuOpen}
                  onClick={() =>
                    setMenuOpen((previous) => !previous)
                  }
                >
                  Explore Academy

                  <span
                    className={
                      menuOpen ? "acd-arrow acd-rotate" : "acd-arrow"
                    }
                  >
                    ⌄
                  </span>

                </button>

                {menuOpen && (

                  <div className="acd-dropdown-menu">

                    <a
                      href="https://academy.hubspot.com/courses"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Course Library
                    </a>

                    <Link
                      to="/sales-hub-academy"
                      onClick={() => setMenuOpen(false)}
                    >
                      Sales Courses
                    </Link>

                    <Link
                      to="/sales-prospecting-course"
                      onClick={() => setMenuOpen(false)}
                    >
                      Sales Prospecting
                    </Link>

                    <Link
                      to="/reporting-certification"
                      onClick={() => setMenuOpen(false)}
                    >
                      Certifications
                    </Link>

                    <Link
                      to="/academy-course"
                      onClick={() => setMenuOpen(false)}
                    >
                      Calling Lessons
                    </Link>

                  </div>

                )}

              </div>

              <a
                href="https://academy.hubspot.com/what-is-hubspot-academy"
                target="_blank"
                rel="noopener noreferrer"
              >
                About
              </a>

            </div>

          </nav>

        </div>

      </header>

      <main id="acd-main">

        {/* ================= BREADCRUMB ================= */}

        <div className="acd-container acd-breadcrumb">

          <Link to="/">Home</Link>

          <span>›</span>

          <a
            href="https://academy.hubspot.com/courses"
            target="_blank"
            rel="noopener noreferrer"
          >
            Library
          </a>

          <span>›</span>

          <span>
            Capturing Your Conversations With Calling
          </span>

        </div>

        {/* ================= HERO SECTION ================= */}

        <section className="acd-hero">

          <div className="acd-container acd-hero-layout">

            <div className="acd-hero-content">

              <span className="acd-eyebrow">
                SALES CALLING FEATURE:
              </span>

              <h1>
                Capturing Your Conversations With Calling
              </h1>

              <p>
                Learn how to connect your phone to your CRM
                and make calls from a contact record.
              </p>

              <a
                href={signupUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="acd-btn acd-btn-orange acd-hero-btn"
              >
                Sign up for free courses
              </a>

            </div>

            {/* ================= LESSON INFORMATION ================= */}

            <aside className="acd-lesson-card">

              <div className="acd-lesson-icon">

                <svg
                  viewBox="0 0 120 120"
                  fill="none"
                  aria-hidden="true"
                >

                  <rect
                    x="12"
                    y="18"
                    width="96"
                    height="65"
                    rx="8"
                    fill="#ffffff"
                    stroke="#213343"
                    strokeWidth="3"
                  />

                  <rect
                    x="22"
                    y="28"
                    width="76"
                    height="44"
                    rx="4"
                    fill="#ffded2"
                  />

                  <circle
                    cx="60"
                    cy="50"
                    r="15"
                    fill="#ff4800"
                  />

                  <path
                    d="M56 42L69 50L56 58Z"
                    fill="#ffffff"
                  />

                  <path
                    d="M46 98H74M60 83V98"
                    stroke="#213343"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />

                </svg>

              </div>

              <div className="acd-lesson-details">

                <h4>Available languages</h4>

                <p>
                  <span aria-hidden="true">◎</span>
                  English
                </p>

                <div className="acd-line" />

                <h4>Includes</h4>

                <p>
                  <span aria-hidden="true">▷</span>
                  1 Video
                </p>

                <p>
                  <span aria-hidden="true">◷</span>
                  2 min
                </p>

              </div>

            </aside>

          </div>

        </section>

        {/* ================= LESSON DESCRIPTION ================= */}

        <section className="acd-container acd-description">

          <h3>
            Lesson description
          </h3>

          <p>
            A brief overview of how to set up and use
            the calling feature inside HubSpot CRM.
          </p>

        </section>

        {/* ================= VIDEO PREVIEW ================= */}

        <section className="acd-container acd-preview-section">

          <h2>
            Watch preview
          </h2>

          <div className="acd-video">

            {playing ? (

              <iframe
                src={videoUrl}
                title="Capturing Your Conversations With Calling"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />

            ) : (

              <button
                type="button"
                className="acd-video-cover"
                onClick={() => setPlaying(true)}
                aria-label="Play lesson preview"
              >

                <span className="acd-video-brand">
                  Alchemize Academy
                </span>

                <span className="acd-video-label">
                  SALES CALLING FEATURE
                </span>

                <span className="acd-video-title">
                  Capturing Your Conversations
                  With Calling
                </span>

                <span className="acd-play-button">
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M6 3L21 12L6 21Z" />
                  </svg>
                </span>

                <span className="acd-video-duration">
                  2:00
                </span>

              </button>

            )}

          </div>

          <div className="acd-video-actions">

            <span>
              Capturing Your Conversations With Calling
            </span>

            <a
              href={videoUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open video ↗
            </a>

          </div>

        </section>

        {/* ================= INSTRUCTOR ================= */}

        <section className="acd-container acd-instructors">

          <h2>
            Instructors
          </h2>

          <article className="acd-instructor-card">

            <div className="acd-instructor-profile">

              <img
                src="https://hubspot-academy.s3.amazonaws.com/prod/content/professors/images/22-19776.jpeg"
                alt="Kyle Jepson"
                loading="lazy"
              />

              <h3>
                Kyle Jepson
              </h3>

              <p>
                Principal Marketing Evangelist
              </p>

              <a
                href="https://www.hubspot.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                HubSpot ↗
              </a>

            </div>

            <div className="acd-instructor-about">

              <p>
                Kyle teaches sales and CRM courses at HubSpot
                Academy. He is best known for his work on the
                HubSpot Sales Software Certification and the
                Sales Enablement Certification.
              </p>

              <p>
                His educational content helps sales professionals
                develop practical CRM skills, improve their sales
                processes, and create better customer experiences.
              </p>

            </div>

          </article>

        </section>

        {/* ================= WHY LEARN WITH ACADEMY ================= */}

        <section className="acd-benefits-section">

          <div className="acd-container">

            <h2>
              Why learn with Academy?
            </h2>

            <div className="acd-benefits-grid">

              {benefits.map((benefit) => (

                <article
                  key={benefit.title}
                  className="acd-benefit-card"
                >

                  <img
                    src={benefit.image}
                    alt=""
                    loading="lazy"
                  />

                  <h3>
                    {benefit.title}
                  </h3>

                  <p>
                    {benefit.description}
                  </p>

                </article>

              ))}

            </div>

            <div className="acd-benefits-cta">

              <a
                href={signupUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="acd-btn acd-btn-orange"
              >
                Sign up for free courses
              </a>

            </div>

          </div>

        </section>

        {/* ================= SHARE LESSON ================= */}

        <section className="acd-container acd-share">

          <h4>
            Share this lesson
          </h4>

          <div className="acd-social-links">

            {shareLinks.map((social) => (

              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Share on ${social.name}`}
                title={`Share on ${social.name}`}
                className={`acd-social-icon acd-social-${social.name.toLowerCase()}`}
              >
                {social.icon}
              </a>

            ))}

            <button
              type="button"
              className="acd-social-icon"
              aria-label="Copy lesson link"
              title="Copy lesson link"
              onClick={copyLessonLink}
            >

              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >

                <rect
                  x="8"
                  y="8"
                  width="12"
                  height="12"
                  rx="2"
                />

                <path d="M16 8V4H4V16H8" />

              </svg>

            </button>

          </div>

        </section>

        {/* ================= BACK NAVIGATION ================= */}

        <section className="acd-container acd-back-section">

          <Link
            to="/conversation-intelligence"
            className="acd-btn acd-btn-outline"
          >
            ← Back to Conversation Intelligence
          </Link>

        </section>

      </main>

      {/* ================= FOOTER ================= */}

      <footer className="acd-footer">

        <div className="acd-container">

          <Link to="/" className="acd-footer-brand">
            Alchemize<span>✦</span> Academy
          </Link>

          <p>
            Copyright © {new Date().getFullYear()} Alchemize Technologies.
          </p>

          <div className="acd-footer-links">

            <a
              href="https://legal.hubspot.com/legal-stuff"
              target="_blank"
              rel="noopener noreferrer"
            >
              Legal Stuff
            </a>

            <span>|</span>

            <a
              href="https://legal.hubspot.com/privacy-policy"
              target="_blank"
              rel="noopener noreferrer"
            >
              Privacy Policy
            </a>

            <span>|</span>

            <button
              type="button"
              onClick={() => setCookiesOpen(true)}
            >
              Manage Cookies
            </button>

          </div>

        </div>

      </footer>

      {/* ================= COOKIE PREFERENCES MODAL ================= */}

      {cookiesOpen && (

        <div
          className="acd-overlay"
          onClick={() => setCookiesOpen(false)}
        >

          <section
            className="acd-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Cookie preferences"
            onClick={(e) => e.stopPropagation()}
          >

            <button
              type="button"
              className="acd-close"
              aria-label="Close cookie preferences"
              autoFocus
              onClick={() => setCookiesOpen(false)}
            >
              ×
            </button>

            <h2>
              Cookie preferences
            </h2>

            <p>
              Manage your preferences for this website.
              Necessary cookies are always enabled.
            </p>

            <div className="acd-cookie-row">

              <div>

                <strong>
                  Necessary cookies
                </strong>

                <p>
                  Required for essential website functionality.
                </p>

              </div>

              <input
                type="checkbox"
                checked
                disabled
                aria-label="Necessary cookies"
              />

            </div>

            <div className="acd-cookie-row">

              <div>

                <strong>
                  Optional cookies
                </strong>

                <p>
                  Save your preference for additional website cookies.
                </p>

              </div>

              <input
                type="checkbox"
                checked={optionalCookies}
                aria-label="Optional cookies"
                onChange={(e) =>
                  setOptionalCookies(e.target.checked)
                }
              />

            </div>

            <div className="acd-modal-actions">

              <button
                type="button"
                className="acd-btn acd-btn-outline"
                onClick={() => saveCookies(false)}
              >
                Necessary only
              </button>

              <button
                type="button"
                className="acd-btn acd-btn-orange"
                onClick={() =>
                  saveCookies(optionalCookies)
                }
              >
                Save preferences
              </button>

            </div>

          </section>

        </div>

      )}

      {/* ================= INFORMATION MODAL ================= */}

      {info && (

        <div
          className="acd-overlay"
          onClick={() => setInfo(null)}
        >

          <section
            className="acd-modal"
            role="dialog"
            aria-modal="true"
            aria-label={info.title}
            onClick={(e) => e.stopPropagation()}
          >

            <button
              type="button"
              className="acd-close"
              aria-label="Close"
              autoFocus
              onClick={() => setInfo(null)}
            >
              ×
            </button>

            <h2>{info.title}</h2>

            <p>{info.description}</p>

            <button
              type="button"
              className="acd-btn acd-btn-orange"
              onClick={() => setInfo(null)}
            >
              Close
            </button>

          </section>

        </div>

      )}

      {/* ================= CHAT WIDGET ================= */}

      {chatOpen && (

        <div className="acd-chat-window">

          <div className="acd-chat-header">

            <div>

              <h3>Academy Help</h3>

              <small>Learning resources</small>

            </div>

            <button
              type="button"
              aria-label="Close help"
              onClick={() => setChatOpen(false)}
            >
              ×
            </button>

          </div>

          <div className="acd-chat-body">

            <div className="acd-chat-message">

              Hello! How can we help you with your
              learning journey?

            </div>

            <a
              href="https://academy.hubspot.com/courses"
              target="_blank"
              rel="noopener noreferrer"
            >
              Explore available courses →
            </a>

            <a
              href={signupUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Create a free account →
            </a>

            <a
              href="https://help.hubspot.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit help center →
            </a>

            {message && (

              <div className="acd-chat-message">
                {message}
              </div>

            )}

          </div>

          <div className="acd-chat-bottom">

            <button
              type="button"
              className="acd-btn acd-btn-outline"
              onClick={() =>
                setMessage(
                  "Live chat is not connected. Please use the Help Center link above."
                )
              }
            >
              Contact support
            </button>

          </div>

        </div>

      )}

      <button
        type="button"
        className="acd-chat-toggle"
        aria-label={chatOpen ? "Close help" : "Open help"}
        aria-expanded={chatOpen}
        onClick={() => setChatOpen((previous) => !previous)}
      >

        {chatOpen ? (

          <span>×</span>

        ) : (

          <svg
            width="29"
            height="29"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden="true"
          >

            <path d="M21 11.5A8.5 8.5 0 0 1 12 20a9.6 9.6 0 0 1-3.7-.8L3 21l1.8-5.3A8.5 8.5 0 1 1 21 11.5Z" />

            <path d="M8 10H16M8 14H13" />

          </svg>

        )}

      </button>

    </div>
  );
}
