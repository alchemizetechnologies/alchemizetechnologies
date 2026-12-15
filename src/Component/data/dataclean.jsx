import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

// =====================================
// KEEPING DATA CLEAN SIGN IN PAGE
// =====================================

export default function DataClean() {

  const [notice, setNotice] = useState("");

  const [dialog, setDialog] = useState("");

  const [analytics, setAnalytics] = useState(() => {

    try {

      return localStorage.getItem(
        "dc-analytics"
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

      }

    };

    window.addEventListener("keydown", close);

    return () =>
      window.removeEventListener("keydown", close);

  }, []);

  return (

    <div className="dc-page">

      {/* =====================================
          HEADER
      ===================================== */}

      <header className="dc-header">

        <Link
          className="dc-brand"
          to="/"
        >

          Alchemize Technologies

        </Link>

      </header>

      {/* =====================================
          SIGN IN FORM
      ===================================== */}

      <main className="dc-main">

        <section className="dc-card">

          <h1>Sign in</h1>

          <p className="dc-account">

            or{" "}

            <button
              type="button"
              className="dc-link"
              onClick={() =>
                setDialog("Create an account")
              }
            >

              create an account

            </button>

          </p>

          {/* AUTHENTICATION EXPIRED */}

          <div className="dc-alert">

            <strong>

              Your authentication has expired

            </strong>

            <p>

              Please log in again to continue.

            </p>

          </div>

          <p className="dc-note">

            Sign-in screen preview.
            No real authentication is enabled.
            Use a sample email only.

          </p>

          {/* =====================================
              EMAIL FIELD
          ===================================== */}

          <form
            onSubmit={e => {

              e.preventDefault();

              setNotice(
                "Authentication is not connected. No email was sent or saved."
              );

              e.currentTarget.reset();

            }}
          >

            <label htmlFor="dc-email">

              Email

            </label>

            <input
              id="dc-email"
              type="email"
              placeholder="demo@example.com"
              required
              autoComplete="off"
            />

            <button
              type="submit"
              className="dc-primary"
            >

              Continue

            </button>

            {notice && (

              <p
                className="dc-note"
                role="status"
              >

                {notice}

              </p>

            )}

          </form>

          {/* =====================================
              DEMO SECTION
          ===================================== */}

          <div className="dc-demo">

            <h2>

              See how Alchemize Technologies can
              help you achieve your growth goals.

            </h2>

            <button
              type="button"
              className="dc-link"
              onClick={() =>
                setDialog("Get a demo")
              }
            >

              Get a demo

            </button>

          </div>

          <Link
            className="dc-back"
            to="/dataqualityoverview"
          >

            ← Back to Data Quality Software

          </Link>

        </section>

      </main>

      {/* =====================================
          FOOTER
      ===================================== */}

      <footer className="dc-footer">

        <p>

          ©2026 Alchemize Technologies.
          All Rights Reserved.

        </p>

        <button
          type="button"
          className="dc-link"
          onClick={() =>
            setDialog("Privacy Policy")
          }
        >

          Privacy Policy

        </button>

        <button
          type="button"
          className="dc-link"
          onClick={() =>
            setDialog("Manage Cookies")
          }
        >

          Manage Cookies

        </button>

      </footer>

      {/* =====================================
          INFORMATION AND COOKIE MODAL
      ===================================== */}

      {dialog && (

        <div
          className="dc-overlay"
          onClick={() => setDialog("")}
        >

          <section
            className="dc-dialog"
            role="dialog"
            aria-modal="true"
            aria-label={dialog}
            onClick={e => e.stopPropagation()}
          >

            <h2>{dialog}</h2>

            {dialog === "Manage Cookies" ? (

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
                  className="dc-primary"
                  onClick={() => {

                    try {

                      localStorage.setItem(
                        "dc-analytics",
                        String(analytics)
                      );

                    } catch {}

                    setDialog("");

                  }}
                >

                  Save preferences

                </button>

              </>

            ) : (

              <p>

                This service is not connected yet.

              </p>

            )}

            <button
              type="button"
              className="dc-link"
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