import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const salesPhone = import.meta.env.VITE_SALES_PHONE?.trim() || "";

const phoneHref = salesPhone.replace(/[^\d+]/g, "");

const chatUrl = import.meta.env.VITE_SALES_CHAT_URL?.trim() || "";

const privacyUrl =
  import.meta.env.VITE_PRIVACY_POLICY_URL?.trim() || "";

/* ================= EMPLOYEE OPTIONS ================= */

const employeeOptions = [
  "1",
  "2–5",
  "6–10",
  "11–25",
  "26–50",
  "51–200",
  "201–500",
  "501–1,000",
  "1,001–5,000",
  "5,001–10,000",
  "10,001+",
];

/* ================= COUNTRY OPTIONS ================= */

const countryCodes =
  "AF AX AL DZ AS AD AO AI AQ AG AR AM AW AU AT AZ BS BH BD BB BY BE BZ BJ BM BT BO BQ BA BW BV BR IO BN BG BF BI CV KH CM CA KY CF TD CL CN CX CC CO KM CG CD CK CR CI HR CU CW CY CZ DK DJ DM DO EC EG SV GQ ER EE SZ ET FK FO FJ FI FR GF PF TF GA GM GE DE GH GI GR GL GD GP GU GT GG GN GW GY HT HM VA HN HK HU IS IN ID IR IQ IE IM IL IT JM JP JE JO KZ KE KI KP KR KW KG LA LV LB LS LR LY LI LT LU MO MG MW MY MV ML MT MH MQ MR MU YT MX FM MD MC MN ME MS MA MZ MM NA NR NP NL NC NZ NI NE NG NU NF MK MP NO OM PK PW PS PA PG PY PE PH PN PL PT PR QA RE RO RU RW BL SH KN LC MF PM VC WS SM ST SA SN RS SC SL SG SX SK SI SB SO ZA GS SS ES LK SD SR SJ SE CH SY TW TJ TZ TH TL TG TK TO TT TN TR TM TC TV UG UA AE GB US UM UY UZ VU VE VN VG VI WF EH YE ZM ZW".split(
    " "
  );

const regionNames = new Intl.DisplayNames(["en"], {
  type: "region",
});

const countries = countryCodes
  .map((code) => ({
    code,
    name: regionNames.of(code) || code,
  }))
  .sort((a, b) => a.name.localeCompare(b.name));

/* ================= SALES ICONS ================= */

function SalesIcon({ type }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {type === "phone" && (
        <path d="M12 6h7l4 10-5 4a28 28 0 0010 10l4-5 10 4v7c0 4-3 6-7 6C19 41 7 29 6 13c0-4 2-7 6-7z" />
      )}

      {type === "chat" && (
        <>
          <path d="M7 8h34v25H23l-10 8v-8H7z" />
          <path d="M15 17h18M15 24h12" />
        </>
      )}

      {type === "demo" && (
        <>
          <rect x="5" y="7" width="38" height="28" rx="3" />
          <path d="M17 42h14M24 35v7M20 14l11 7-11 7z" />
        </>
      )}
    </svg>
  );
}

/* ================= CONTACT SALES PAGE ================= */

export default function ContactSales() {
  const [showNumbers, setShowNumbers] = useState(false);

  const [status, setStatus] = useState("");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  function handleSubmit(event) {
    event.preventDefault();

    setStatus(
      "Demo only: your information has not been sent. Connect the form to your sales backend to enable submissions."
    );
  }

  return (
    <div className="cs-page">

      {/* ================= HEADER ================= */}

      <header className="cs-header">
        <div className="cs-container cs-header-inner">

          <Link to="/dashboard" className="cs-brand">
            <img src="/AT.png" alt="Alchemize Technologies" />
          </Link>

          {phoneHref ? (
            <a
              href={`tel:${phoneHref}`}
              className="cs-phone"
            >
              {salesPhone}
            </a>
          ) : (
            <span className="cs-phone">
              Contact Sales
            </span>
          )}

        </div>
      </header>

      <main>

        {/* ================= HERO SECTION ================= */}

        <section className="cs-hero">
          <div className="cs-container cs-center">

            <h1>
              Contact Us About Alchemize Technologies' Software
            </h1>

            <p>
              We'd love to show you how you can get more
              traffic and leads, increase your sales
              productivity, provide better customer service,
              or all of the above! Here are a few ways to
              reach out to our sales team.
            </p>

          </div>
        </section>

        {/* ================= CONTACT OPTIONS ================= */}

        <section
          className="cs-container cs-options"
          aria-label="Contact options"
        >

          {/* CALL US DIRECTLY */}

          <article className="cs-card">

            <div className="cs-icon">
              <SalesIcon type="phone" />
            </div>

            <h2>Call us directly</h2>

            {phoneHref ? (
              <a
                className="cs-number"
                href={`tel:${phoneHref}`}
              >
                {salesPhone}
              </a>
            ) : (
              <p>Sales phone number not yet configured.</p>
            )}

            <button
              type="button"
              className="cs-text-link"
              aria-expanded={showNumbers}
              aria-controls="cs-local-numbers"
              onClick={() =>
                setShowNumbers((value) => !value)
              }
            >
              See more local numbers
            </button>

            <div
              id="cs-local-numbers"
              hidden={!showNumbers}
            >
              <p className="cs-note">
                Regional sales numbers have not been provided.
              </p>
            </div>

          </article>

          {/* CHAT WITH SALES */}

          <article className="cs-card">

            <div className="cs-icon">
              <SalesIcon type="chat" />
            </div>

            <h2>Chat with our sales team</h2>

            <a
              className="cs-btn cs-btn-outline"
              href="#cs-chat"
            >
              Chat with Sales
            </a>

          </article>

          {/* PRODUCT DEMO */}

          <article className="cs-card">

            <div className="cs-icon">
              <SalesIcon type="demo" />
            </div>

            <h2>Get a product demo</h2>

            <a
              className="cs-btn"
              href="/demo"
            >
              Get a demo
            </a>

          </article>

        </section>

        {/* ================= SALES CHAT ================= */}

        <section
          className="cs-chat cs-section"
          id="cs-chat"
        >
          <div className="cs-container cs-center">

            <h2>Chat With Our Sales Team</h2>

            {chatUrl ? (
              <a
                className="cs-btn"
                href={chatUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Start chat
              </a>
            ) : (
              <>
                <p>
                  Live sales chat is not configured yet.
                </p>

                <a
                  className="cs-btn cs-btn-outline"
                  href="/demo"
                >
                  Get a demo
                </a>
              </>
            )}

          </div>
        </section>

        {/* ================= GET A DEMO ================= */}

        <section
          className="cs-section cs-demo"
          id="cs-demo"
        >
          <div className="cs-container">

            <div className="cs-center">

              <h2>Get a Demo</h2>

              <p>
                Complete the form for a free demo of
                Alchemize Technologies’ software.
              </p>

            </div>

            {/* ================= DEMO FORM ================= */}

            <form
              className="cs-form"
              onSubmit={handleSubmit}
            >

              <div className="cs-form-grid">

                {/* FIRST NAME */}

                <label>
                  First Name*

                  <input
                    name="firstName"
                    autoComplete="given-name"
                    required
                  />
                </label>

                {/* LAST NAME */}

                <label>
                  Last Name*

                  <input
                    name="lastName"
                    autoComplete="family-name"
                    required
                  />
                </label>

                {/* EMAIL */}

                <label>
                  Email*

                  <input
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                  />
                </label>

                {/* PHONE NUMBER */}

                <label>
                  Phone number*

                  <input
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    required
                  />
                </label>

                {/* WEBSITE URL */}

                <label className="cs-full">
                  Website URL*

                  <input
                    name="website"
                    type="url"
                    autoComplete="url"
                    placeholder="https://example.com"
                    required
                  />
                </label>

                {/* EMPLOYEES */}

                <label className="cs-full">
                  Employees*

                  <select
                    name="employees"
                    defaultValue=""
                    required
                  >

                    <option value="" disabled>
                      Please Select
                    </option>

                    {employeeOptions.map((item) => (
                      <option
                        key={item}
                        value={item}
                      >
                        {item}
                      </option>
                    ))}

                  </select>
                </label>

                {/* COUNTRY */}

                <label className="cs-full">
                  Country of Company Headquarters*

                  <select
                    name="country"
                    autoComplete="country"
                    defaultValue=""
                    required
                  >

                    <option value="" disabled>
                      Please Select
                    </option>

                    {countries.map(({ code, name }) => (
                      <option
                        key={code}
                        value={code}
                      >
                        {name}
                      </option>
                    ))}

                  </select>
                </label>

              </div>

              {/* ================= PRIVACY POLICY ================= */}

              <p className="cs-privacy">

                We're committed to your privacy. Alchemize
                Technologies uses the information you provide
                to us to contact you about our relevant content,
                products, and services. You may unsubscribe
                from these communications at any time.
                For more information, check out our{" "}

                {privacyUrl ? (
                  <a href={privacyUrl}>
                    Privacy Policy
                  </a>
                ) : (
                  <span>
                    Privacy Policy (not yet published)
                  </span>
                )}

                .

              </p>

              <button
                type="button"
                className="cs-btn"
               onClick={() => window.location.assign("/demo")}>
                Get a demo
              </button>

              {status && (
                <p className="cs-status" role="status">
                  {status}
                </p>
              )}

            </form>

          </div>
        </section>

      </main>

      {/* ================= FOOTER ================= */}

      <footer className="cs-footer">

        <div className="cs-container cs-center">

          <p>
            Copyright © 2026 Alchemize Technologies.
          </p>

          <div className="cs-legal">

            <span>Legal Center</span>

            {privacyUrl ? (
              <a href={privacyUrl}>Privacy Policy</a>
            ) : (
              <span>Privacy Policy</span>
            )}

            <span>Security</span>

            <span>Website Accessibility</span>

            <span>Manage Cookies</span>

          </div>

        </div>

      </footer>

    </div>
  );
}