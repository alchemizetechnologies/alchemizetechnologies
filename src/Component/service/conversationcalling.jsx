
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const lessonUrl =
  "https://academy.hubspot.com/lessons/calling-at-the-right-time";

const signupUrl =
  "https://app.hubspot.com/signup-hubspot/academy";

const loginUrl =
  "https://app.hubspot.com/login?loginRedirectUrl=https%3A%2F%2Fapp.hubspot.com%2Facademy%2F";

const academyLogo =
  "https://static.hsappstatic.net/academy-public-ui/static-1.13169/images/HubSpotAcademyOrange.svg";

// Add your local video path here when available.
const previewVideo = "";

const benefits = [
  {
    title: "It's Free",
    image:
      "https://static.hsappstatic.net/academy-public-ui/static-1.13169/images/HS_Pictograms_Video_Player.svg",
    description:
      "Creating a HubSpot Academy account is 100% free and gets you unlimited access to our complete library of education and free software tools. Create an account and never fill out a form for content again.",
  },
  {
    title: "It's personalized",
    image:
      "https://static.hsappstatic.net/academy-public-ui/static-1.13169/images/HS_Pictograms_Collaboration.svg",
    description:
      "Your account will be full of personalized training recommendations tailored to you, making it quick and easy for you to continuously develop your knowledge and skills.",
  },
  {
    title: "It's global",
    image:
      "https://static.hsappstatic.net/academy-public-ui/static-1.13169/images/HS_Pictograms_Global_Connection.svg",
    description:
      "With our globally-recognized certifications across 5 languages, you can show off your skills and stand out to new or existing employers. Join over 250,000 other HubSpot Academy certified professionals now.",
  },
];

const socialLinks = [
  {
    name: "Facebook",
    icon: "facebook",
    url:
      "https://www.facebook.com/sharer/sharer.php?u=" +
      encodeURIComponent(lessonUrl),
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    url:
      "https://www.linkedin.com/sharing/share-offsite/?url=" +
      encodeURIComponent(lessonUrl),
  },
  {
    name: "X",
    icon: "x-social",
    url:
      "https://twitter.com/share?url=" +
      encodeURIComponent(lessonUrl),
  },
];

export default function ConversationCalling() {
  const [highContrast, setHighContrast] = useState(false);
  const [academyMenu, setAcademyMenu] = useState(false);
  const [languageMenu, setLanguageMenu] = useState(false);
  const [cookieModal, setCookieModal] = useState(false);
  const [analyticsCookies, setAnalyticsCookies] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [playVideo, setPlayVideo] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);

    setAnalyticsCookies(
      localStorage.getItem("cc-analytics-cookies") === "true"
    );
  }, []);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setCookieModal(false);
        setAcademyMenu(false);
        setLanguageMenu(false);
        setChatOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () =>
      window.removeEventListener("keydown", handleEscape);
  }, []);

  const saveCookies = () => {
    localStorage.setItem(
      "cc-analytics-cookies",
      String(analyticsCookies)
    );
    setCookieModal(false);
  };

  const handlePlay = () => {
    if (previewVideo) {
      setPlayVideo(true);
    } else {
      window.open(
        lessonUrl,
        "_blank",
        "noopener,noreferrer"
      );
    }
  };

  return (
    <main
      className={`cc-page ${
        highContrast ? "cc-high-contrast" : ""
      }`}
    >
      {/* ================= TOP HEADER ================= */}

      <div className="cc-top-header">
        <div className="cc-container cc-top-inner">
          <div className="cc-top-left">
            <div className="cc-dropdown-wrapper">
              <button
                type="button"
                className="cc-language-button"
                aria-expanded={languageMenu}
                onClick={() => {
                  setLanguageMenu(!languageMenu);
                  setAcademyMenu(false);
                }}
              >
                ◎ English ▾
              </button>

              {languageMenu && (
                <div className="cc-dropdown">
                  <button
                    type="button"
                    onClick={() => setLanguageMenu(false)}
                  >
                    English ✓
                  </button>
                </div>
              )}
            </div>

            <label className="cc-contrast-control">
              High contrast

              <input
                type="checkbox"
                checked={highContrast}
                onChange={(e) =>
                  setHighContrast(e.target.checked)
                }
              />

              <span className="cc-switch" />
            </label>
          </div>

          <div className="cc-top-right">
            <a href={loginUrl}>Log in</a>

            <a
              href={signupUrl}
              className="cc-top-signup"
            >
              Sign up for free courses
            </a>
          </div>
        </div>
      </div>

      {/* ================= ACADEMY NAVBAR ================= */}

      <header className="cc-navbar">
        <div className="cc-container cc-nav-inner">
          <a href="https://academy.hubspot.com/">
            <img
              src={academyLogo}
              alt="HubSpot Academy"
              className="cc-logo"
            />
          </a>

          <nav className="cc-nav-links">
            <div className="cc-dropdown-wrapper">
              <button
                type="button"
                aria-expanded={academyMenu}
                onClick={() => {
                  setAcademyMenu(!academyMenu);
                  setLanguageMenu(false);
                }}
              >
                Explore Academy ▾
              </button>

              {academyMenu && (
                <div className="cc-dropdown cc-academy-menu">
                  <a href="https://academy.hubspot.com/courses">
                    Course Library
                  </a>

                  <a href="https://academy.hubspot.com/certification-overview">
                    Certifications
                  </a>

                  <a href="https://academy.hubspot.com/">
                    HubSpot Academy
                  </a>
                </div>
              )}
            </div>

            <a href="https://academy.hubspot.com/what-is-hubspot-academy">
              About
            </a>
          </nav>
        </div>
      </header>

      {/* ================= BREADCRUMB ================= */}

      <section className="cc-breadcrumb-section">
        <div className="cc-container cc-breadcrumb">
          <Link to="/">Home</Link>

          <span>›</span>

          <a href="https://academy.hubspot.com/courses">
            Library
          </a>

          <span>›</span>

          <span>Capturing Your Conversations With Calling</span>
        </div>
      </section>

      {/* ================= HERO SECTION ================= */}

      <section className="cc-hero">
        <div className="cc-container cc-hero-content">
          <p className="cc-eyebrow">
            HubSpot Sales Calling Feature:
          </p>

          <h1>
            Capturing Your Conversations With Calling
          </h1>

          <p className="cc-hero-description">
            Learn how to connect your phone to HubSpot CRM
            and make calls from a contact record
          </p>

          <a
            href={signupUrl}
            className="cc-primary-button"
          >
            Sign up for free courses
          </a>
        </div>
      </section>

      {/* ================= LESSON INFORMATION ================= */}

      <section className="cc-lesson-info">
        <div className="cc-container cc-info-grid">
          <div className="cc-info-item">
            <h4>Available languages</h4>
            <p>—</p>
          </div>

          <div className="cc-info-item">
            <h4>Includes</h4>

            <div className="cc-lesson-meta">
              <span>▣ &nbsp; 1 Video</span>
              <span>◷ &nbsp; 2 min</span>
            </div>
          </div>

          <div className="cc-info-item">
            <h4>Lesson description</h4>

            <p>
              A brief overview of how to set up and use
              the calling feature inside HubSpot CRM
            </p>
          </div>
        </div>
      </section>

      {/* ================= VIDEO PREVIEW ================= */}

      <section className="cc-preview-section">
        <div className="cc-container">
          <h2>Watch preview</h2>

          <div className="cc-video-wrapper">
            {playVideo && previewVideo ? (
              <video
                src={previewVideo}
                controls
                autoPlay
                playsInline
                className="cc-video"
              />
            ) : (
              <div className="cc-video-placeholder">
                <img
                  src={academyLogo}
                  alt="HubSpot Academy"
                  className="cc-video-logo"
                />

                <h3>
                  Capturing Your Conversations With Calling
                </h3>

                <button
                  type="button"
                  className="cc-play-button"
                  onClick={handlePlay}
                  aria-label="Watch lesson preview"
                >
                  ▶
                </button>

                <span className="cc-video-duration">
                  2:00
                </span>
              </div>
            )}
          </div>

          <a
            className="cc-video-help"
            href="https://knowledge.hubspot.com/resources/what-should-i-do-if-hubspot-videos-are-not-playing"
            target="_blank"
            rel="noopener noreferrer"
          >
            Having trouble watching this video? ↗
          </a>
        </div>
      </section>

      {/* ================= INSTRUCTOR SECTION ================= */}

      <section className="cc-instructors">
        <div className="cc-container">
          <h2>Instructors</h2>

          <article className="cc-instructor-card">
            <div className="cc-instructor-photo">
              <img
                src="https://hubspot-academy.s3.amazonaws.com/prod/content/professors/images/22-19776.jpeg"
                alt="Kyle Jepson"
              />
            </div>

            <div className="cc-instructor-content">
              <h3>Kyle Jepson</h3>

              <p className="cc-instructor-role">
                Principle Marketing Evangelist
              </p>

              <a
                href="https://www.hubspot.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="cc-company-link"
              >
                HubSpot ↗
              </a>

              <p className="cc-instructor-description">
                Kyle teaches sales and CRM courses at HubSpot
                Academy. He is best known for his work on the
                HubSpot Sales Software Certification and the
                Sales Enablement Certification. He is the father
                of three children, the lucky husband of an
                equally lucky woman, and aspires to be the
                author of one of those paperback novels you see
                in grocery store check-out lines.
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* ================= ACADEMY BENEFITS ================= */}

      <section className="cc-benefits-section">
        <div className="cc-container">
          <h2>Why learn with Academy?</h2>

          <div className="cc-benefits-grid">
            {benefits.map((benefit) => (
              <article
                key={benefit.title}
                className="cc-benefit-card"
              >
                <img
                  src={benefit.image}
                  alt=""
                  loading="lazy"
                />

                <h3>{benefit.title}</h3>

                <p>{benefit.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SOCIAL SHARING ================= */}

      <section className="cc-share-section">
        <div className="cc-container cc-share-content">
          <h4>Share this lesson</h4>

          <div className="cc-social-links">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Share on ${social.name}`}
                title={social.name}
              >
                <img
                  src={`https://static.hsappstatic.net/ui-images/static-2.1339/optimized/canvas/${social.icon}.svg`}
                  alt={social.name}
                />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}

      <footer className="cc-footer">
        <div className="cc-container">
          <img
            src={academyLogo}
            alt="HubSpot Academy"
            className="cc-footer-logo"
          />

          <p>Copyright © 2026 HubSpot, Inc.</p>

          <div className="cc-footer-links">
            <a href="https://legal.hubspot.com/legal-stuff">
              Legal Stuff
            </a>

            <span> | </span>

            <a href="https://legal.hubspot.com/privacy-policy">
              Privacy Policy
            </a>

            <span> | </span>

            <button
              type="button"
              onClick={() => setCookieModal(true)}
            >
              Manage Cookies
            </button>
          </div>
        </div>
      </footer>

      {/* ================= COOKIE MODAL ================= */}

      {cookieModal && (
        <div
          className="cc-modal-overlay"
          onClick={() => setCookieModal(false)}
        >
          <section
            className="cc-cookie-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Cookie preferences"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="cc-modal-close"
              type="button"
              aria-label="Close"
              onClick={() => setCookieModal(false)}
            >
              ×
            </button>

            <h2>Cookie Preferences</h2>

            <p>
              Manage your cookie preferences for this page.
            </p>

            <label className="cc-cookie-row">
              Necessary cookies
              <input type="checkbox" checked disabled />
            </label>

            <label className="cc-cookie-row">
              Analytics cookies

              <input
                type="checkbox"
                checked={analyticsCookies}
                onChange={(e) =>
                  setAnalyticsCookies(e.target.checked)
                }
              />
            </label>

            <button
              type="button"
              className="cc-primary-button"
              onClick={saveCookies}
            >
              Save preferences
            </button>
          </section>
        </div>
      )}

      {/* ================= CHAT WIDGET ================= */}

      {chatOpen && (
        <section className="cc-chat-panel">
          <div className="cc-chat-header">
            <strong>HubSpot Academy</strong>

            <button
              type="button"
              onClick={() => setChatOpen(false)}
              aria-label="Close chat"
            >
              ×
            </button>
          </div>

          <div className="cc-chat-body">
            <div className="cc-chat-message">
              Hi! 👋 Welcome to HubSpot Academy.
              How can we help you today?
            </div>

            <a href="https://academy.hubspot.com/">
              Explore free courses →
            </a>

            <a href="https://help.hubspot.com/">
              Visit Help Center →
            </a>

            <Link to="/mobileapp">
              Explore Mobile App →
            </Link>
          </div>
        </section>
      )}

      <button
        type="button"
        className="cc-chat-toggle"
        aria-label="Toggle help widget"
        aria-expanded={chatOpen}
        onClick={() => setChatOpen(!chatOpen)}
      >
        {chatOpen ? "×" : "☏"}
      </button>
    </main>
  );
}
