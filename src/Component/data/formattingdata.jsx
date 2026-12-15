import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

// =====================================
// AVAILABLE ACADEMY LESSONS
// =====================================

const lessons = [
  ["Data Hub Training", "/datatraining"],

  [
    "Content Marketing Certification",
    "/contentmarketingcourse"
  ],

  ["CMS for Marketers", "/cmstraining"]
];

// =====================================
// FORMATTING DATA PAGE
// =====================================

export default function FormattingData() {

  const [contrast, setContrast] = useState(false);

  const [dialog, setDialog] = useState("");

  const [imageFailed, setImageFailed] = useState(false);

  const [chat, setChat] = useState(false);

  const [analytics, setAnalytics] = useState(() => {

    try {

      return localStorage.getItem(
        "fdt-analytics"
      ) === "true";

    } catch {

      return false;

    }

  });

  useEffect(() => {

    window.scrollTo(0, 0);

    const close = e => {

      if (e.key === "Escape") {

        setDialog("");

        setChat(false);

      }

    };

    window.addEventListener("keydown", close);

    return () =>
      window.removeEventListener("keydown", close);

  }, []);

  return (

    <div
      className={`fdt-page ${
        contrast ? "fdt-contrast" : ""
      }`}
    >

      <a
        className="fdt-skip"
        href="#fdt-main"
      >

        Skip to content

      </a>

      {/* =====================================
          HEADER
      ===================================== */}

      <header className="fdt-header">

        <div className="fdt-wrap fdt-top">

          <select aria-label="Select a language">

            <option>English</option>

          </select>

          <button
            type="button"
            aria-pressed={contrast}
            onClick={() =>
              setContrast(v => !v)
            }
          >

            High contrast

          </button>

          <Link to="/dataclean">

            Log in

          </Link>

          <button
            type="button"
            className="fdt-primary"
            onClick={() =>
              setDialog("Sign up for free courses")
            }
          >

            Sign up for free courses

          </button>

        </div>

        {/* =====================================
            ACADEMY NAVIGATION
        ===================================== */}

        <nav
          className="fdt-wrap fdt-nav"
          aria-label="Academy navigation"
        >

          <Link
            className="fdt-brand"
            to="/"
          >

            Alchemize Technologies{" "}

            <span>Academy</span>

          </Link>

          <details>

            <summary>

              Explore Academy

            </summary>

            <div className="fdt-menu">

              {lessons.map(([title, path]) => (

                <Link
                  key={path}
                  to={path}
                >

                  {title}

                </Link>

              ))}

              <button
                type="button"
                onClick={() =>
                  setDialog("Explore all lessons")
                }
              >

                Explore all lessons

              </button>

            </div>

          </details>

          <button
            type="button"
            onClick={() => setDialog("About")}
          >

            About

          </button>

        </nav>

      </header>

      {/* =====================================
          RETIRED LESSON SECTION
      ===================================== */}

      <main
        id="fdt-main"
        className="fdt-main"
      >

        <section className="fdt-wrap fdt-hero">

          <div className="fdt-copy">

            <h1>

              This Alchemize Technologies Academy
              lesson has been retired

            </h1>

            <p>

              To ensure you always have access
              to the most relevant and valuable
              training, we've retired the
              Formatting Your Data In Alchemize
              Technologies lesson. We're constantly
              working to improve your Alchemize
              Technologies Academy experience,
              and we have many new and updated
              lessons, courses, and certifications
              for you to explore to grow your skills.

            </p>

            <button
              type="button"
              className="fdt-primary"
              onClick={() =>
                setDialog("Explore all lessons")
              }
            >

              Explore all lessons

            </button>

            <p className="fdt-note">

              Retired-lesson page preview based
              on the supplied reference.

            </p>

            <Link
              className="fdt-back"
              to="/dataqualityoverview"
            >

              ← Back to Data Quality Software

            </Link>

          </div>

          {/* =====================================
              RETIRED CONTENT ILLUSTRATION
          ===================================== */}

          <figure className="fdt-illustration">

            {!imageFailed ? (

              <img
                src="/FormattingData/retired-content.png"
                alt="Retired content illustration"
                onError={() =>
                  setImageFailed(true)
                }
              />

            ) : (

              <svg
                viewBox="0 0 480 360"
                role="img"
                aria-label="Illustration of an archived lesson and a new learning path"
              >

                <rect
                  x="35"
                  y="32"
                  width="410"
                  height="296"
                  rx="45"
                  fill="#eaf4f6"
                />

                <rect
                  x="97"
                  y="76"
                  width="229"
                  height="206"
                  rx="12"
                  fill="#fff"
                  stroke="#8ca7ba"
                  strokeWidth="3"
                />

                <rect
                  x="97"
                  y="76"
                  width="229"
                  height="39"
                  rx="12"
                  fill="#213343"
                />

                <circle
                  cx="117"
                  cy="96"
                  r="5"
                  fill="#fff"
                />

                <circle
                  cx="134"
                  cy="96"
                  r="5"
                  fill="#fff"
                />

                <rect
                  x="125"
                  y="136"
                  width="170"
                  height="13"
                  rx="6"
                  fill="#b4c8d6"
                />

                <rect
                  x="125"
                  y="165"
                  width="125"
                  height="10"
                  rx="5"
                  fill="#d9e5ed"
                />

                <rect
                  x="125"
                  y="187"
                  width="150"
                  height="10"
                  rx="5"
                  fill="#d9e5ed"
                />

                <rect
                  x="125"
                  y="209"
                  width="100"
                  height="10"
                  rx="5"
                  fill="#d9e5ed"
                />

                <circle
                  cx="325"
                  cy="231"
                  r="67"
                  fill="#f9c7a9"
                  stroke="#b94717"
                  strokeWidth="3"
                />

                <path
                  d="M295 223 L325 207 L355 223 L325 239 Z M306 233 V250 Q325 263 344 250 V233"
                  stroke="#213343"
                  strokeWidth="5"
                  fill="none"
                  strokeLinejoin="round"
                />

                <path
                  d="M355 224 V249"
                  stroke="#213343"
                  strokeWidth="4"
                />

              </svg>

            )}

          </figure>

        </section>

      </main>

      {/* =====================================
          FOOTER
      ===================================== */}

      <footer className="fdt-footer">

        <p>

          Copyright © 2026 Alchemize Technologies.

        </p>

        {[
          "Legal Stuff",
          "Privacy Policy",
          "Manage Cookies"

        ].map(name => (

          <button
            key={name}
            type="button"
            onClick={() => setDialog(name)}
          >

            {name}

          </button>

        ))}

      </footer>

      {/* =====================================
          CHAT WIDGET
      ===================================== */}

      {chat && (

        <aside
          className="fdt-chat-panel"
          aria-label="Academy chat preview"
        >

          <strong>

            Academy support

          </strong>

          <p>

            Live chat is not connected in
            this preview.

          </p>

          <Link to="/datatraining">

            Explore Data Hub Training

          </Link>

          <button
            type="button"
            onClick={() => setChat(false)}
          >

            Close

          </button>

        </aside>

      )}

      <button
        type="button"
        className="fdt-chat"
        aria-label="Chat Widget"
        aria-expanded={chat}
        onClick={() => setChat(v => !v)}
      >

        {chat ? "×" : "Chat"}

      </button>

      {/* =====================================
          INFORMATION AND COOKIE MODAL
      ===================================== */}

      {dialog && (

        <div
          className="fdt-overlay"
          onClick={() => setDialog("")}
        >

          <section
            className="fdt-dialog"
            role="dialog"
            aria-modal="true"
            aria-label={dialog}
            onClick={e => e.stopPropagation()}
          >

            <h2>{dialog}</h2>

            {dialog === "Explore all lessons" ? (

              <>

                <p>

                  Explore the training pages
                  currently linked in this project.

                </p>

                <div className="fdt-lessons">

                  {lessons.map(([title, path]) => (

                    <Link
                      key={path}
                      to={path}
                    >

                      {title} →

                    </Link>

                  ))}

                </div>

              </>

            ) : dialog === "Manage Cookies" ? (

              <>

                <label>

                  <input
                    type="checkbox"
                    checked
                    disabled
                  />

                  {" "}Essential cookies

                </label>

                <label>

                  <input
                    type="checkbox"
                    checked={analytics}
                    onChange={e =>
                      setAnalytics(
                        e.target.checked
                      )
                    }
                  />

                  {" "}Analytics preference
                  (local preview)

                </label>

                <button
                  type="button"
                  className="fdt-primary"
                  onClick={() => {

                    try {

                      localStorage.setItem(
                        "fdt-analytics",
                        String(analytics)
                      );

                    } catch {}

                    setDialog("");

                  }}
                >

                  Save preferences

                </button>

              </>

            ) : dialog === "About" ? (

              <p>

                Explore training, lessons and
                certifications in the Alchemize
                Technologies Academy frontend.

              </p>

            ) : (

              <p>

                This service is not connected yet.

              </p>

            )}

            <button
              type="button"
              className="fdt-close"
              autoFocus
              onClick={() => setDialog("")}
            >

              Close

            </button>

          </section>

        </div>

      )}

    </div>

  );

}