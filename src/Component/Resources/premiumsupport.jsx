import { useState } from "react";
import { Link } from "react-router-dom";
import { OnboardingFooter } from "./onboarding.jsx";

/* ================= SUPPORT ICONS ================= */

function SupportIcon({ type }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {type === "account" ? (
        <>
          <rect x="8" y="10" width="48" height="44" rx="6" />

          <path d="M8 22h48M16 16h2m6 0h2M17 42l9-9 8 5 13-12" />

          <path d="M39 26h8v8" />
        </>
      ) : (
        <>
          <path d="M12 33v-5a20 20 0 0140 0v5M52 40v4a9 9 0 01-9 9H32" />

          <rect x="8" y="29" width="12" height="17" rx="5" />

          <rect x="44" y="29" width="12" height="17" rx="5" />

          <rect x="27" y="49" width="14" height="7" rx="3" />
        </>
      )}
    </svg>
  );
}

/* ================= PREMIUM SUPPORT PAGE ================= */

export default function PremiumSupport() {
  const [showForm, setShowForm] = useState(false);

  const [inquiry, setInquiry] = useState("Premium Support");

  const [message, setMessage] = useState("");

  function openInquiry(value) {
    setInquiry(value);
    setShowForm(true);
    setMessage("");
  }

  return (
    <div className="onb-page">

      <main className="ps-page" id="ps-main">

        {/* ================= HERO SECTION ================= */}

        <section className="ps-hero">
          <div className="ps-container ps-center">

            <h1>
              Alchemize Technologies Premium Support [Beta]
            </h1>

            <p>
              Helping you optimize your Alchemize Technologies
              platform for scale.
            </p>

            <Link
              className="ps-btn"
              to="/contact-sales"
            >
              Contact Sales
            </Link>

          </div>
        </section>

        {/* ================= WHAT'S INCLUDED ================= */}

        <section className="ps-section ps-container">

          <div className="ps-center ps-heading">

            <h2>What's Included?</h2>

            <p>
              Premium Support combines proactive Technical
              Account Management with priority access to
              experienced Alchemize Technologies specialists.
            </p>

          </div>

          <div className="ps-grid">

            {/* TECHNICAL ACCOUNT MANAGEMENT */}

            <article className="ps-card">

              <div className="ps-icon">
                <SupportIcon type="account" />
              </div>

              <h3>Technical Account Management</h3>

              <p>
                Work with a designated Technical Account Manager
                who serves as your ongoing technical partner,
                providing proactive health checks, structured
                technical guidance, and continuous optimization
                to help your Alchemize Technologies platform
                scale as your business evolves, with insight
                into new and upcoming features to support
                continued growth.
              </p>

            </article>

            {/* ADVANCED TECHNICAL SUPPORT */}

            <article className="ps-card">

              <div className="ps-icon">
                <SupportIcon type="support" />
              </div>

              <h3>Advanced Technical Support</h3>

              <p>
                Receive priority access to experienced
                Alchemize Technologies specialists across
                phone, email, and chat, with global support
                coverage when you need it. Proposed beta
                response targets for Super Admin email tickets
                are a 1-hour premium response or a 30-minute
                response for business-critical issues,
                subject to approved service terms.
              </p>

              <details className="ps-terms">

                <summary>
                  Premium Support [Beta] Terms
                </summary>

                <p>
                  Response time commitments, language
                  availability, and service details must
                  be confirmed by Alchemize Technologies.
                  Final beta terms have not been provided.
                </p>

              </details>

            </article>

          </div>

        </section>

        {/* ================= WHY PREMIUM SUPPORT ================= */}

        <section className="ps-why ps-section">

          <div className="ps-container ps-center ps-copy">

            <h2>Why Premium Support?</h2>

            <p>
              Premium Support is designed for customers using
              Alchemize Technologies’ Enterprise products,
              offering ongoing technical guidance and faster
              support when it matters most.
            </p>

            <p>
              It is currently presented as part of a beta
              program, where eligibility is assessed by
              Alchemize Technologies on a case-by-case basis.
              Our team will assess your needs and determine
              if Premium Support is the right fit.
            </p>

          </div>

        </section>

        {/* ================= CONTACT SALES ================= */}

        <section
          className="ps-contact ps-section"
          id="onb-request"
        >
          <div className="ps-container ps-center ps-copy">

            <h2>Ready to learn more?</h2>

            <p>
              Talk to Sales to see if Premium Support can
              help you get more from Alchemize Technologies
              as your business grows.
            </p>

            <Link
              className="ps-btn"
              to="/contact-sales"
            >
              Contact Sales
            </Link>

            {/* EXISTING SOLUTIONS PARTNER FORM */}

            {showForm && (
              <form
                className="ps-form"
                onSubmit={(event) => {
                  event.preventDefault();

                  setMessage(
                    "Demo only: your request has not been sent. Backend integration is required."
                  );
                }}
              >

                <label>
                  Full name*

                  <input
                    name="name"
                    autoComplete="name"
                    required
                  />
                </label>

                <label>
                  Work email*

                  <input
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                  />
                </label>

                <label>
                  Company name*

                  <input
                    name="company"
                    autoComplete="organization"
                    required
                  />
                </label>

                <label>
                  Service of interest

                  <select
                    name="service"
                    value={inquiry}
                    onChange={(e) =>
                      setInquiry(e.target.value)
                    }
                  >
                    <option>Premium Support</option>

                    <option>Solutions Partner</option>
                  </select>

                </label>

                <label>
                  How can we help?

                  <textarea
                    name="message"
                    rows={4}
                  />
                </label>

                <button
                  type="submit"
                  className="ps-btn"
                >
                  Submit request (demo)
                </button>

                {message && (
                  <p role="status">
                    {message}
                  </p>
                )}

              </form>
            )}

          </div>
        </section>

        {/* ================= ADDITIONAL SERVICES ================= */}

        <section className="ps-section ps-container">

          <div className="ps-center ps-heading">

            <h2>Looking for additional services?</h2>

            <p>
              Premium Support works alongside these services
              to support your growth at every stage.
            </p>

          </div>

          <div className="ps-grid">

            {/* ================= ONBOARDING ================= */}

            <article className="ps-card">

              <h3>
                Alchemize Technologies Onboarding
              </h3>

              <p>
                New to Alchemize Technologies? Our onboarding
                services provide a customized plan to help
                you get set up and start seeing value quickly.
              </p>

              <p>
                Our onboarding specialists guide you every
                step of the way, aligning your setup to your
                goals and helping you build a strong foundation
                for growth.
              </p>

              <Link
                className="ps-btn ps-btn-outline"
                to="/onboarding"
              >
                Learn about Onboarding
              </Link>

            </article>

            {/* ================= SOLUTIONS PARTNERS ================= */}

            <article className="ps-card">

              <h3>
                Alchemize Technologies Solutions Partners
              </h3>

              <p>
                Need hands-on implementation support?
                Solutions partners offer deep expertise
                for custom execution and hands-on
                implementation.
              </p>

              <p>
                Our global network of certified Solutions
                Partners are uniquely positioned to deliver
                highly specialized services, including
                multi-Hub integration, complex migrations,
                and custom development.
              </p>

              <a
                className="ps-btn ps-btn-outline"
                href="#onb-request"
                onClick={() =>
                  openInquiry("Solutions Partner")
                }
              >
                Find a Partner
              </a>

            </article>

          </div>

        </section>

      </main>

      {/* ================= FOOTER ================= */}

      <OnboardingFooter />

    </div>
  );
}