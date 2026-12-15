import { useState } from "react";
import { Link } from "react-router-dom";
import MarketingFooter from "../shared/MarketingFooter";

const contents = [
  ["Group booking", "group-booking"],
  ["Round robin booking", "round-robin-booking"],
  ["Prioritize a contact owner", "contact-owner"],
  ["Calendar and team requirements", "team-requirements"],
  ["Common questions", "team-booking-questions"]
];

const groupSteps = [
  "Set the booking window and other availability rules for the page.",
  "Choose the team members who need to attend each meeting.",
  "Connect an active calendar for every included member.",
  "Share the page so invitees can select a time when the whole group is free."
];

const roundRobinSteps = [
  "Choose the team members who can host meetings from the page.",
  "Set the booking window and meeting availability rules.",
  "Connect each member's calendar so busy times can be excluded.",
  "Share the page; a host is selected from the available team members for the chosen time."
];

const questions = [
  [
    "How does a group booking differ from round robin?",
    "A group booking finds a time when every selected attendee is available. Round robin offers times when at least one eligible host can meet and assigns the booking to an available member."
  ],
  [
    "Does every team member need a connected calendar?",
    "For group bookings, each included member needs an active calendar connection. For round robin, connect calendars to make each person's busy times count in availability."
  ],
  [
    "What happens if a round robin member disconnects their calendar?",
    "A disconnected calendar may be treated as having no busy times, so that person can appear available when they are not. Reconnect calendars and review the schedule before sharing the link."
  ],
  [
    "Can a contact's owner be selected as the host?",
    "If owner prioritization is enabled, an eligible contact owner who is included in the team page can be preferred. The setting is based on the contact owner, not the associated company owner."
  ],
  [
    "What if the contact owner is unavailable?",
    "If the owner is eligible for the page but has no open time, the page may show no available slots for that contact. If the owner is not eligible or isn't part of the team page, the other selected members' availability can be used."
  ],
  [
    "How do meeting rotations affect availability?",
    "A rotation can narrow booking options to the team member eligible to host next, based on the rotation rules configured for your account."
  ]
];

function TeamBookingLinks() {
  const [feedback, setFeedback] = useState("");

  return (
    <>
      <main className="team-booking-page">
        <div className="pa-breadcrumb">
          <div className="pa-container">
            <Link to="/">Home</Link>
            <span aria-hidden="true">›</span>
            <Link to="/sales">Sales</Link>
            <span aria-hidden="true">›</span>
            <Link to="/free-meeting-scheduler">Meetings</Link>
            <span aria-hidden="true">›</span>
            <span>Team booking availability</span>
          </div>
        </div>

        <section className="tb-article-hero">
          <div className="pa-container">
            <p className="pa-eyebrow">KNOWLEDGE BASE · TEAM SCHEDULING</p>
            <span className="tb-category-label">MEETINGS</span>
            <h1>Understand group and round robin booking availability.</h1>
            <div className="tb-meta">
              <span>Updated October 2026</span>
              <span aria-hidden="true">·</span>
              <span>Team booking guide</span>
            </div>
            <p>
              Learn how connected calendars, selected hosts, and assignment
              rules affect the meeting times people see on a team booking
              page.
            </p>
            <div className="tb-access-note">
              <strong>Availability may vary</strong>
              <span>
                Team booking features can depend on your plan, enabled
                settings, assigned seats, and calendar connections.
              </span>
            </div>
          </div>
        </section>

        <section className="tb-overview-band">
          <div className="pa-container tb-overview-grid">
            <div>
              <p className="pa-eyebrow">AT A GLANCE</p>
              <h2>One page can schedule a whole group—or route a meeting to one host.</h2>
            </div>
            <div className="tb-overview-points">
              <p><strong>Group:</strong> every selected attendee must be free.</p>
              <p><strong>Round robin:</strong> at least one eligible host must be free.</p>
              <p><strong>Calendar sync:</strong> connected calendars help block busy times.</p>
            </div>
          </div>
        </section>

        <section className="tb-article-section">
          <div className="pa-container tb-article-layout">
            <aside className="tb-toc" aria-label="Table of contents">
              <strong>On this page</strong>
              <nav>
                {contents.map(([label, id]) => (
                  <a key={id} href={`#${id}`}>{label}</a>
                ))}
              </nav>
            </aside>

            <article className="tb-article">
              <div className="tb-intro">
                <p>
                  Team scheduling pages compare the rules you set with the
                  calendars and availability of the selected people. The
                  scheduling method determines whether a booking needs the
                  entire group or just one available host.
                </p>
                <p>
                  Keep team membership and calendar connections current. A
                  page may stop working if it has no active members available
                  to take bookings.
                </p>
              </div>

              <section id="group-booking">
                <p className="pa-eyebrow">EVERYONE ATTENDS</p>
                <h2>Group booking: find a shared opening</h2>
                <p>
                  A group page displays times that fit the page's availability
                  rules and the calendars of all selected participants. If a
                  person has more than one connected calendar, each calendar's
                  busy time can affect the shared schedule.
                </p>
                <ol className="tb-step-list">
                  {groupSteps.map((step, index) => (
                    <li key={step}>
                      <span>{index + 1}</span>
                      <p>{step}</p>
                    </li>
                  ))}
                </ol>
                <div className="tb-callout">
                  <strong>Calendar connections are required for the group.</strong>
                  <p>
                    Confirm that each selected participant has an active
                    calendar connection before distributing the page.
                  </p>
                </div>
              </section>

              <section id="round-robin-booking">
                <p className="pa-eyebrow">ONE HOST IS ASSIGNED</p>
                <h2>Round robin: route a booking to an available teammate</h2>
                <p>
                  A round robin page can show a time when one of the selected
                  hosts is free. The person assigned to the meeting depends
                  on availability and any owner-priority or rotation rules
                  enabled for that page.
                </p>
                <ol className="tb-step-list">
                  {roundRobinSteps.map((step, index) => (
                    <li key={step}>
                      <span>{index + 1}</span>
                      <p>{step}</p>
                    </li>
                  ))}
                </ol>
                <div className="tb-warning-callout">
                  <strong>Check disconnected calendars.</strong>
                  <p>
                    A host whose calendar is disconnected may be treated as
                    available. That can expose times when the person is
                    actually busy, and a requested meeting may not appear on
                    their calendar.
                  </p>
                </div>
              </section>

              <section id="contact-owner">
                <p className="pa-eyebrow">KEEP THE RELATIONSHIP CONTINUOUS</p>
                <h2>Prioritize the contact's owner</h2>
                <p>
                  When owner prioritization is enabled, the scheduler can use
                  the contact's email to find its assigned owner and prefer
                  that person when the owner is eligible for the team page.
                  This rule looks at the contact owner, not an associated
                  company owner.
                </p>
                <div className="tb-owner-cases">
                  <div>
                    <strong>Owner is included and available</strong>
                    <p>Their open times can be prioritized for that contact.</p>
                  </div>
                  <div>
                    <strong>Owner is included but busy</strong>
                    <p>The contact may see no slots and need to reach out to the owner.</p>
                  </div>
                  <div>
                    <strong>No eligible owner match</strong>
                    <p>Availability can fall back to the other selected hosts.</p>
                  </div>
                </div>
                <p>
                  If no contact owner is found, the page follows its regular
                  assignment or meeting rotation rules.
                </p>
              </section>

              <section id="team-requirements">
                <p className="pa-eyebrow">BEFORE SHARING A TEAM PAGE</p>
                <h2>Review calendars, team members, and rotation rules</h2>
                <ul className="tb-check-list">
                  <li>Confirm every intended host is active and included on the page.</li>
                  <li>Reconnect calendars and verify each person's busy hours.</li>
                  <li>Check the page's custom hours, duration, and booking window.</li>
                  <li>Review owner-priority or meeting-rotation settings.</li>
                  <li>Test the booking link before sharing it with invitees.</li>
                </ul>
                <p>
                  For setup steps and calendar availability options, visit the
                  <Link to="/free-meeting-scheduler"> Free Meeting Scheduler guide</Link>.
                </p>
              </section>

              <section id="team-booking-questions">
                <p className="pa-eyebrow">HELP AND TROUBLESHOOTING</p>
                <h2>Common questions</h2>
                <div className="tb-faq-list">
                  {questions.map(([question, answer]) => (
                    <details key={question}>
                      <summary>{question}</summary>
                      <p>{answer}</p>
                    </details>
                  ))}
                </div>
              </section>

              <section className="tb-feedback" aria-label="Article feedback">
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

        <section className="tb-related-section">
          <div className="pa-container">
            <p className="pa-eyebrow">RELATED GUIDE</p>
            <h2>Explore meeting scheduling</h2>
            <Link to="/free-meeting-scheduler">
              <span>MEETING SCHEDULER</span>
              <strong>Create a booking link and review scheduling options</strong>
              <small>Learn about calendar connections and team scheduling →</small>
            </Link>
          </div>
        </section>
      </main>
      <MarketingFooter />
    </>
  );
}

export default TeamBookingLinks;