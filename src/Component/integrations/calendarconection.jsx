import { useState } from "react";
import { Link } from "react-router-dom";
import MarketingFooter from "../shared/MarketingFooter";

const contents = [
  ["Requirements", "calendar-requirements"],
  ["Connect Google or Microsoft 365", "connect-google-microsoft"],
  ["Use a calendar on mobile", "mobile-calendar"],
  ["Connect an Exchange calendar", "connect-exchange"],
  ["What changes when connected", "calendar-behavior"],
  ["Common questions", "calendar-questions"]
];

const desktopSteps = [
  "Open your account settings and go to the calendar area under General settings.",
  "Choose the option to connect a calendar, then select Google/Gmail or Microsoft 365.",
  "Review the access request and continue to the provider's sign-in page.",
  "Sign in to the intended work account and approve the requested permissions.",
  "Return to the meetings workspace and check the connection and availability settings."
];

const mobileSteps = [
  "Open the CRM app and find the calendar connection prompt.",
  "Choose Google/Gmail, Microsoft 365, or Exchange where supported.",
  "Review the access request and sign in to the calendar account you want to use.",
  "Finish the confirmation in the app and check that the calendar shows as connected."
];

const exchangeSteps = [
  "Confirm with your administrator that the Exchange server version is supported.",
  "Collect the Exchange email address and account username.",
  "Find the correct Exchange server URL for your organization.",
  "Use an app-specific password if your organization requires one for two-factor authentication.",
  "In calendar settings, select Exchange and enter the requested connection details."
];

const questions = [
  [
    "Do I need a connected calendar to create a scheduling page?",
    "A calendar connection may not be required to draft or edit a page, but online booking generally needs a calendar to check busy times and add confirmed events automatically."
  ],
  [
    "What happens if I do not connect a calendar?",
    "A scheduling page may operate in request mode. Invitees can ask for a time, but the meeting may not be added to calendars automatically."
  ],
  [
    "Can I connect a shared inbox calendar?",
    "Calendar connections are typically intended for an individual's work calendar. If the inbox is already configured as a shared inbox, check your account guidance or administrator before connecting."
  ],
  [
    "Does Exchange support the same sync features?",
    "Exchange support may have different limits from Google or Microsoft 365. In particular, two-way event sync and some meeting-management actions may not be available."
  ],
  [
    "How many recurring events are synced?",
    "For recurring series, the calendar integration may sync only a limited set of upcoming occurrences. Check your account's current calendar documentation for the exact limit."
  ],
  [
    "What permissions does the calendar connection need?",
    "The connection may need to view availability and create or update meeting events. Review the provider consent screen and your organization's data policies before approving."
  ]
];

function CalendarConnection() {
  const [feedback, setFeedback] = useState("");

  return (
    <>
      <main className="calendar-connection-page">
        <div className="pa-breadcrumb">
          <div className="pa-container">
            <Link to="/">Home</Link>
            <span aria-hidden="true">›</span>
            <Link to="/sales">Sales</Link>
            <span aria-hidden="true">›</span>
            <Link to="/free-meeting-scheduler">Meetings</Link>
            <span aria-hidden="true">›</span>
            <span>Calendar connection</span>
          </div>
        </div>

        <section className="cc-article-hero">
          <div className="pa-container">
            <p className="pa-eyebrow">KNOWLEDGE BASE · MEETINGS</p>
            <span className="cc-category-label">CALENDAR SETUP</span>
            <h1>Connect a calendar to keep meeting availability up to date.</h1>
            <div className="cc-meta">
              <span>Updated November 2026</span>
              <span aria-hidden="true">·</span>
              <span>Calendar setup guide</span>
            </div>
            <p>
              Connect a supported work calendar so booking pages can account
              for existing events and confirmed meetings can be added to the
              right calendars.
            </p>
            <div className="cc-access-note">
              <strong>Check access before connecting</strong>
              <span>
                Personal email access, an eligible account seat, and provider
                permissions may be required. Available options can vary by
                subscription and account settings.
              </span>
            </div>
          </div>
        </section>

        <section className="cc-overview-band">
          <div className="pa-container cc-overview-grid">
            <div>
              <p className="pa-eyebrow">WHAT A CONNECTION ENABLES</p>
              <h2>Share real availability and keep booked events in sync.</h2>
            </div>
            <ul>
              <li>Prevent invitees from choosing times that conflict with existing events.</li>
              <li>Add confirmed bookings to connected calendars where supported.</li>
              <li>Manage additional calendar behavior from account settings.</li>
            </ul>
          </div>
        </section>

        <section className="cc-article-section">
          <div className="pa-container cc-article-layout">
            <aside className="cc-toc" aria-label="Table of contents">
              <strong>On this page</strong>
              <nav>
                {contents.map(([label, id]) => (
                  <a key={id} href={`#${id}`}>{label}</a>
                ))}
              </nav>
            </aside>

            <article className="cc-article">
              <div className="cc-intro">
                <p>
                  A connected calendar lets a meeting tool compare requested
                  times with existing events. It can also help create booked
                  events automatically, depending on the provider and your
                  account configuration.
                </p>
                <p>
                  You may still be able to build a scheduling page without a
                  calendar connection. In that case, bookings can require
                  manual confirmation rather than being placed directly on a
                  calendar.
                </p>
              </div>

              <section id="calendar-requirements">
                <p className="pa-eyebrow">BEFORE YOU START</p>
                <h2>Review calendar connection requirements</h2>
                <ul className="cc-check-list">
                  <li>Enable personal email access in your account permissions.</li>
                  <li>Confirm that your user has an eligible account seat for calendar tools.</li>
                  <li>Use an individual work calendar rather than a shared inbox calendar.</li>
                  <li>Sign in to the correct provider account before accepting access.</li>
                  <li>Ask your administrator about organization policies and data permissions.</li>
                </ul>
                <div className="cc-info-callout">
                  <strong>Review the consent screen carefully.</strong>
                  <p>
                    Calendar access may include checking availability and
                    creating or updating events. Only approve the access your
                    organization permits.
                  </p>
                </div>
              </section>

              <section id="connect-google-microsoft">
                <p className="pa-eyebrow">GOOGLE OR MICROSOFT 365</p>
                <h2>Connect a Google, Gmail, or Microsoft 365 calendar</h2>
                <p>
                  Use the desktop settings flow to connect a supported
                  individual calendar. The provider will ask you to sign in
                  and authorize the connection.
                </p>
                <ol className="cc-step-list">
                  {desktopSteps.map((step, index) => (
                    <li key={step}><span>{index + 1}</span><p>{step}</p></li>
                  ))}
                </ol>
                <p>
                  After setup, return to the meetings area to review calendar
                  preferences and confirm the connection is active.
                </p>
              </section>

              <section id="mobile-calendar">
                <p className="pa-eyebrow">MOBILE APP</p>
                <h2>Connect a calendar from a mobile device</h2>
                <p>
                  Calendar access in a mobile app may require a qualifying
                  subscription and an assigned sales or service seat. If your
                  account supports mobile calendar setup, use the in-app
                  connection prompt:
                </p>
                <ol className="cc-step-list">
                  {mobileSteps.map((step, index) => (
                    <li key={step}><span>{index + 1}</span><p>{step}</p></li>
                  ))}
                </ol>
                <div className="cc-warning-callout">
                  <strong>Feature access can differ on mobile.</strong>
                  <p>
                    Connecting a calendar and using the full calendar
                    workspace may have separate plan or seat requirements.
                    Check your account's current access before troubleshooting
                    the app.
                  </p>
                </div>
              </section>

              <section id="connect-exchange">
                <p className="pa-eyebrow">MICROSOFT EXCHANGE</p>
                <h2>Connect an Exchange calendar</h2>
                <p>
                  Exchange setup can require server details in addition to
                  your email credentials. Check compatibility with your IT
                  administrator and use your organization's approved
                  authentication method.
                </p>
                <ol className="cc-step-list">
                  {exchangeSteps.map((step, index) => (
                    <li key={step}><span>{index + 1}</span><p>{step}</p></li>
                  ))}
                </ol>
                <p>
                  Never share calendar passwords in notes, chat, or support
                  messages. Enter credentials only in the trusted provider
                  connection flow.
                </p>
              </section>

              <section id="calendar-behavior">
                <p className="pa-eyebrow">SYNC AND LIMITATIONS</p>
                <h2>Understand what changes after connecting</h2>
                <div className="cc-behavior-grid">
                  <div>
                    <strong>Automatic booking</strong>
                    <p>
                      Supported connections can check busy times and add
                      confirmed events to the organizer's and invitees'
                      calendars.
                    </p>
                  </div>
                  <div>
                    <strong>Offline requests</strong>
                    <p>
                      Without a connected calendar, a booking may be sent as
                      a request and need manual handling.
                    </p>
                  </div>
                  <div>
                    <strong>Recurring events</strong>
                    <p>
                      Only a limited number of future occurrences in a
                      recurring series may sync at one time.
                    </p>
                  </div>
                  <div>
                    <strong>Exchange differences</strong>
                    <p>
                      Some Exchange connections may not support two-way sync,
                      rescheduling, cancellations, or proposed-time options.
                    </p>
                  </div>
                </div>
              </section>

              <section id="calendar-questions">
                <p className="pa-eyebrow">HELP AND TROUBLESHOOTING</p>
                <h2>Common questions</h2>
                <div className="cc-faq-list">
                  {questions.map(([question, answer]) => (
                    <details key={question}>
                      <summary>{question}</summary>
                      <p>{answer}</p>
                    </details>
                  ))}
                </div>
              </section>

              <section className="cc-feedback" aria-label="Article feedback">
                <h2>Was this guide helpful?</h2>
                {feedback ? (
                  <p role="status">Thanks for your feedback.</p>
                ) : (
                  <div>
                    <button type="button" onClick={() => setFeedback("yes")}>Yes</button>
                    <button type="button" onClick={() => setFeedback("no")}>No</button>
                  </div>
                )}
                <small>Feedback is for this guide only.</small>
              </section>
            </article>
          </div>
        </section>

        <section className="cc-related-section">
          <div className="pa-container">
            <p className="pa-eyebrow">RELATED GUIDES</p>
            <h2>Continue with meeting setup</h2>
            <div className="cc-related-grid">
              <Link to="/free-meeting-scheduler">
                <span>MEETING SCHEDULER</span>
                <strong>Create a booking link and set availability</strong>
                <small>Review scheduling options and calendar preferences →</small>
              </Link>
              <Link to="/team-booking-links">
                <span>TEAM BOOKING</span>
                <strong>Understand group and round robin scheduling</strong>
                <small>Learn how team calendars affect bookable times →</small>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <MarketingFooter />
    </>
  );
}

export default CalendarConnection;