import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { OnboardingFooter } from "./onboarding.jsx";

/* ================= ONBOARDING LINKS ================= */

const links = [
  [
    "Customer Platform Onboarding",
    "/customerplatformonboarding",
  ],
  [
    "Marketing Hub Onboarding",
    "/marketinghubonboarding",
  ],
  [
    "Sales Hub Onboarding",
    "/saleshubonboarding",
  ],
  [
    "Service Hub Onboarding",
    "/servicehubonboarding",
  ],
];

/* ================= CURRENCIES ================= */

const currencies = [
  "USD $",
  "EUR €",
  "GBP £",
  "AUD $",
  "SGD $",
  "JPY ¥",
  "COP $",
  "CAD $",
];

/* ================= COMMON TESTIMONIAL ================= */

export const timTestimonial = {
  initials: "TR",

  name: "Tim Ryan",

  role: "Director of Happiness Marketing",

  company: "YouEarnedIt",

  quote: `Making the decision to go with Alchemize Technologies to help YouEarnedIt promote "Happiness at Work" is one of the best business decisions I've made as a marketing professional. The support, training, account management, and overall product experience have exceeded my expectations.`,
};

/* ================= COMMON PAGE LAYOUT ================= */

export default function OnboardingDetailLayout({ data }) {
  const [menu, setMenu] = useState(false);
  const [currency, setCurrency] = useState("USD $");
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState("");

  const t = data.testimonial;

  useEffect(() => {
    window.scrollTo(0, 0);

    setMenu(false);
    setShowForm(false);
    setMessage("");
  }, [data.title]);

  /* ================= CURRENCY SELECTOR ================= */

  const currencyPicker = (
    <label className="obd-currency">
      Select Currency

      <select
        value={currency}
        onChange={(e) => setCurrency(e.target.value)}
      >
        {currencies
          .slice(0, data.plans.length === 3 ? 8 : 7)
          .map((c) => (
            <option key={c}>{c}</option>
          ))}
      </select>
    </label>
  );

  return (
    <div className="onb-page obd-page">
      <main>

        {/* ================= HERO SECTION ================= */}

        <section className="onb-hero">
          <div className="onb-container onb-center">

            <h1>{data.title}</h1>

            <p>{data.description}</p>

            <a
              className="onb-btn"
              href="#onb-request"
            >
              Request more information
            </a>

          </div>
        </section>

        {/* ================= ONBOARDING SUBMENU ================= */}

        <nav
          className="onb-subnav"
          aria-label="Onboarding navigation"
        >
          <div className="onb-container onb-subnav-inner">

            <Link
              to="/onboarding"
              className="onb-subnav-title"
            >
              Onboarding
            </Link>

            <button
              type="button"
              aria-expanded={menu}
              aria-controls="obd-menu"
              onClick={() => setMenu((v) => !v)}
            >
              {menu
                ? "Hide Submenu ▴"
                : "Show Submenu ▾"}
            </button>

          </div>

          <div id="obd-menu" hidden={!menu}>
            <div className="onb-container onb-subnav-links">

              <Link to="/onboarding">
                Onboarding Services
              </Link>

              {links.map(([title, path]) => (
                <Link
                  key={path}
                  to={path}
                  aria-current={
                    title === data.title
                      ? "page"
                      : undefined
                  }
                  onClick={() => setMenu(false)}
                >
                  {title}
                </Link>
              ))}

            </div>
          </div>
        </nav>

        {/* ================= OVERVIEW SECTION ================= */}

        <section
          className="onb-container onb-section"
          id="obd-overview"
        >

          {data.showPrice && currencyPicker}

          <div className="obd-overview onb-center">

            <h2>{data.title} Overview</h2>

            <p>{data.overview}</p>

            <p>{data.tableIntro}</p>

          </div>

          {/* ================= COMPARISON TABLE ================= */}

          <div
            className="obd-table-wrap"
            tabIndex={0}
            role="region"
            aria-label="Onboarding plan comparison"
          >
            <table className="obd-table">

              <thead>
                <tr>

                  <th scope="col">
                    Onboarding guidance
                  </th>

                  {data.plans.map((plan) => (
                    <th
                      scope="col"
                      key={plan}
                    >
                      {plan}
                    </th>
                  ))}

                </tr>
              </thead>

              <tbody>

                {data.topics.map((topic) => (
                  <tr key={topic}>

                    <th scope="row">
                      {topic}

                      {data.dashTopics?.includes(topic) && (
                        <sup> *</sup>
                      )}
                    </th>

                    {data.plans.map((plan) => (
                      <td key={plan}>
                        Not specified
                      </td>
                    ))}

                  </tr>
                ))}

                {/* ================= KEY DETAILS ================= */}

                <tr className="obd-key-details">

                  <th scope="row">
                    Key Details
                  </th>

                  {data.plans.map((plan) => (
                    <td key={plan}>

                      {data.showPrice && (
                        <p>
                          <strong>Price:</strong>{" "}
                          On request ({currency})
                        </p>
                      )}

                      <p>
                        <strong>Setting:</strong>{" "}
                        Remote
                      </p>

                      <details>

                        <summary>
                          Legal Description
                        </summary>

                        <p>
                          Legal description not supplied.
                          Request the applicable service terms.
                        </p>

                      </details>

                    </td>
                  ))}

                </tr>
              </tbody>

            </table>
          </div>

          <p className="obd-note">
            Plan-specific coverage and pricing were not
            provided.

            {data.dashTopics?.length
              ? " * A dash appears next to this topic in the source, but its plan column is unclear."
              : ""}

            {" "}Contact us to confirm plan details.
          </p>

        </section>

        {/* ================= SAMPLE ONBOARDING PLAN ================= */}

        {data.hub && (
          <>

            <section className="obd-sample">
              <div className="onb-container onb-center">

                <p>
                  Want a look at what’s covered in onboarding?
                  Check out this sample {data.hub} Professional
                  Onboarding plan that covers some of the most
                  popular topics customers ask for. When you
                  purchase onboarding, the goals and tasks
                  will be aligned to your business needs.
                </p>

                <details className="obd-sample-details">

                  <summary>
                    Preview onboarding topics
                  </summary>

                  <p>
                    Illustrative preview based on the supplied
                    topics; the original sample plan was not
                    provided.
                  </p>

                  <ul>
                    {data.topics.slice(0, 4).map((topic) => (
                      <li key={topic}>
                        {topic}
                      </li>
                    ))}
                  </ul>

                </details>

              </div>
            </section>

            {/* ================= ADVANCED ONBOARDING ================= */}

            <section
              className="onb-container onb-section onb-center obd-advanced"
            >

              <h2>
                Looking for more advanced help with {data.hub}?
              </h2>

              <p>

                <a href="#onb-request">
                  Alchemize Technologies Advanced Onboarding
                </a>

                {" "}guides you through the considerations
                of a more sophisticated setup, while{" "}

                <a href="#onb-request">
                  Alchemize Technologies Solutions Partners
                </a>

                {" "}provide strategic consultation and
                hands-on support to execute your highly
                customized setup for you.

              </p>

              <p>
                Both options provide you with strategic and
                technical guidance, but if you need additional
                help executing, you'll want to enlist a
                certified Solutions Partner.
              </p>

            </section>

          </>
        )}

        {/* ================= TESTIMONIAL SECTION ================= */}

        <section
          className="onb-container onb-section"
          aria-label="Testimonial preview"
        >
          <div className="onb-testimonial">

            <div
              className="onb-avatar"
              aria-hidden="true"
            >
              {t.initials}
            </div>

            <div>

              <p className="onb-demo-label">
                Layout preview only — adapted from the supplied
                source. This is not a verified Alchemize
                Technologies testimonial.
              </p>

              <blockquote>
                {t.quote}
              </blockquote>

              <strong>
                Original source attribution: {t.name}
              </strong>

              <p>
                {t.role}
                <br />
                {t.company}
              </p>

            </div>
          </div>

          {data.carousel && (
            <div className="onb-carousel-controls">

              <button
                disabled
                type="button"
                aria-label="Previous testimonial"
              >
                ‹
              </button>

              <span>1 / 1</span>

              <button
                disabled
                type="button"
                aria-label="Next testimonial"
              >
                ›
              </button>

            </div>
          )}

        </section>

        {/* ================= REQUEST INFORMATION ================= */}

        <section
          className="onb-section onb-request"
          id="onb-request"
        >
          <div className="onb-container onb-center">

            <h2>
              Get More Information About Onboarding Services
            </h2>

            <p>
              Want to learn more? We can help find the
              onboarding plan that's right for you.
            </p>

            <button
              type="button"
              className="onb-btn"
              aria-expanded={showForm}
              onClick={() => {
                setShowForm((v) => !v);
                setMessage("");
              }}
            >
              Request more information
            </button>

            {/* ================= INFORMATION FORM ================= */}

            {showForm && (
              <form
                className="onb-form"
                onSubmit={(e) => {
                  e.preventDefault();

                  setMessage(
                    "Demo only. Your request has not been sent. Backend integration is required."
                  );
                }}
              >

                <label>
                  Full name *

                  <input
                    name="name"
                    autoComplete="name"
                    required
                  />
                </label>

                <label>
                  Work email *

                  <input
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                  />
                </label>

                <label>
                  Company name *

                  <input
                    name="company"
                    autoComplete="organization"
                    required
                  />
                </label>

                <label>
                  Onboarding service

                  <input
                    name="service"
                    value={data.title}
                    readOnly
                  />
                </label>

                <label>
                  Preferred plan *

                  <select
                    name="plan"
                    required
                    defaultValue=""
                  >

                    <option value="" disabled>
                      Select a plan
                    </option>

                    {data.plans.map((plan) => (
                      <option key={plan}>
                        {plan}
                      </option>
                    ))}

                  </select>
                </label>

                <label>
                  Tell us about your goals

                  <textarea
                    name="goals"
                    rows={4}
                  />
                </label>

                <button
                  type="submit"
                  className="onb-btn"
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

        {/* ================= BOTTOM CURRENCY ================= */}

        {!data.showPrice && (
          <div className="onb-container obd-bottom-currency">
            {currencyPicker}
          </div>
        )}

      </main>

      {/* ================= COMMON FOOTER ================= */}

      <OnboardingFooter />

    </div>
  );
}