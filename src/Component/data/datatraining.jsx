import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function DataTraining() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [modal, setModal] = useState("");

  /* ================= SCROLL TO TOP ================= */

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  /* ================= CLOSE MODAL ================= */

  useEffect(() => {
    if (!modal) return;

    const handleEscape = event => {
      if (event.key === "Escape") {
        setModal("");
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () =>
      window.removeEventListener("keydown", handleEscape);
  }, [modal]);

  /* ================= LOGIN FORM ================= */

  const handleContinue = event => {
    event.preventDefault();

    setMessage(
      "This is a demo sign-in page. Authentication is not connected yet. No email has been submitted."
    );
  };

  return (
    <div className="dtr-page">

      {/* ================= HEADER ================= */}

      <header className="dtr-header">

        <Link
          to="/"
          className="dtr-logo"
          aria-label="Alchemize Homepage"
        >
          Alchemize
        </Link>

      </header>

      {/* ================= MAIN LOGIN SECTION ================= */}

      <main className="dtr-main">

        <section className="dtr-login">

          <h1>Sign in</h1>

          <p className="dtr-create-account">

            or{" "}

            <button
              type="button"
              className="dtr-text-link"
              onClick={() =>
                setModal("Create an account")
              }
            >
              create an account
            </button>

          </p>

          {/* ================= AUTHENTICATION NOTICE ================= */}

          <div className="dtr-alert" role="status">

            <span
              className="dtr-alert-icon"
              aria-hidden="true"
            >
              !
            </span>

            <div>

              <h5>Your authentication has expired</h5>

              <p>Please log in again to continue.</p>

            </div>

          </div>

          {/* ================= EMAIL FORM ================= */}

          <form
            className="dtr-form"
            onSubmit={handleContinue}
          >

            <label htmlFor="dtr-email">
              Email
            </label>

            <input
              id="dtr-email"
              type="email"
              value={email}
              autoComplete="off"
              onChange={event => {
                setEmail(event.target.value);
                setMessage("");
              }}
              required
            />

            <button
              type="submit"
              className="dtr-btn dtr-primary"
            >
              Continue
            </button>

          </form>

          {message && (
            <p
              className="dtr-message"
              role="status"
            >
              {message}
            </p>
          )}

          <p className="dtr-demo-notice">
            Preview only — no account authentication
            or email submission is performed.
          </p>

          {/* ================= DEMO SECTION ================= */}

          <div className="dtr-demo">

            <p>
              See how Alchemize Technologies can help you achieve
              your growth goals.
            </p>

            <button
              type="button"
              className="dtr-btn dtr-secondary"
              onClick={() => window.location.assign("/demo")}
            >
              Get a demo
            </button>

          </div>

          {/* ================= BACK LINK ================= */}

          <Link
            to="/datasync"
            className="dtr-back"
          >
            ← Back to Data Sync
          </Link>

        </section>

      </main>

      {/* ================= FOOTER ================= */}

      <footer className="dtr-footer">

        <p>
          ©{new Date().getFullYear()} Alchemize Technologies.
          All Rights Reserved.
        </p>

        <div className="dtr-footer-links">

          <button
            type="button"
            onClick={() =>
              setModal("Privacy Policy")
            }
          >
            Privacy Policy
          </button>

          <button
            type="button"
            onClick={() =>
              setModal("Manage Cookies")
            }
          >
            Manage Cookies
          </button>

        </div>

      </footer>

      {/* ================= MODAL ================= */}

      {modal && (

        <div
          className="dtr-overlay"
          onClick={() => setModal("")}
        >

          <section
            className="dtr-modal"
            role="dialog"
            aria-modal="true"
            aria-label={modal}
            onClick={event =>
              event.stopPropagation()
            }
          >

            <button
              type="button"
              className="dtr-close"
              aria-label="Close"
              autoFocus
              onClick={() => setModal("")}
            >
              ×
            </button>

            <h2>{modal}</h2>

            <p>
              This destination has not been connected yet.
            </p>

            <button
              type="button"
              className="dtr-btn dtr-primary"
              onClick={() => setModal("")}
            >
              Close
            </button>

          </section>

        </div>

      )}

    </div>
  );
}