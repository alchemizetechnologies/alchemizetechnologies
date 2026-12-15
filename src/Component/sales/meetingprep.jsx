import { useState } from "react";
import { Link } from "react-router-dom";
import MarketingFooter from "../shared/MarketingFooter";

const contents = [
  ["Open and organize your schedule", "view-schedule"],
  ["Review meeting actions", "meeting-actions"],
  ["Prepare for a meeting", "prepare-meeting"],
  ["Schedule a meeting", "schedule-meeting"],
  ["Follow up after a meeting", "follow-up"],
  ["Common questions", "meeting-questions"]
];

const scheduleSteps = [
  "Open the sales workspace and select its Schedule view.",
  "Choose a day, week, or month view to match the planning you need.",
  "Use event visibility options to focus on the calendar items you want to review.",
  "Adjust weekend visibility or time zone settings when useful.",
  "Select an event to review its details and any available meeting link."
];

const preparationSteps = [
  "Open an upcoming meeting and choose its preparation view.",
  "Review invitees and any connected deals or customer records.",
  "Add private or team notes and save them for later reference.",
  "Check suggested tasks, such as reviewing prior conversations or researching the company.",
  "Use available customer insights to scan recent interactions and potential discussion topics."
];

const followUpSteps = [
  "Open the completed meeting and review attendee and meeting details.",
  "Add notes or review an available meeting summary and transcript.",
  "Check suggested follow-up tasks, such as sending a recap or updating a record.",
  "Complete each action when it is done so the next step stays visible."
];

const questions = [
  [
    "Who can use meeting preparation in the sales workspace?",
    "Access depends on the account's subscription, assigned seats, permissions, and enabled features."
  ],
  [
    "Can I prepare for every calendar event?",
    "Preparation features may only appear for meetings associated with eligible external contacts and connected records."
  ],
  [
    "Can I use AI-generated meeting summaries?",
    "AI summaries depend on account settings and supported calling or meeting integrations. Review generated content before relying on it."
  ],
  [
    "Why might a meeting summary be unavailable?",
    "A summary may require supported recording and transcription settings, an eligible associated call, and the appropriate account permissions."
  ],
  [
    "Can I add notes for teammates?",
    "If team notes and mentions are enabled, add a note in the meeting workspace and notify a teammate using the available mention controls."
  ]
];

function MeetingPrep() {
  const [feedback, setFeedback] = useState("");

  return (
    <>
      <main className="meeting-prep-page">
        <div className="pa-breadcrumb">
          <div className="pa-container">
            <Link to="/">Home</Link>
            <span aria-hidden="true">›</span>
            <Link to="/sales">Sales</Link>
            <span aria-hidden="true">›</span>
            <Link to="/free-meeting-scheduler">Meetings</Link>
            <span aria-hidden="true">›</span>
            <span>Meeting prep and follow-up</span>
          </div>
        </div>

        <section className="mp-article-hero">
          <div className="pa-container">
            <p className="pa-eyebrow">KNOWLEDGE BASE · SALES WORKSPACE</p>
            <span className="mp-category-label">MEETINGS</span>
            <h1>Use your sales workspace to prepare for and follow up on meetings.</h1>
            <div className="mp-meta">
              <span>Updated September 2026</span>
              <span aria-hidden="true">·</span>
              <span>Meeting schedule guide</span>
            </div>
            <p>
              Learn how to review your schedule, prepare with attendee and
              account context, and keep post-meeting actions moving in one
              connected workflow.
            </p>
            <div className="mp-access-note">
              <strong>Before you begin</strong>
              <span>
                Some workspace features depend on your subscription, an
                assigned sales seat, connected calendars, and account
                permissions.
              </span>
            </div>
          </div>
        </section>

        <section className="mp-article-section">
          <div className="pa-container mp-article-layout">
            <aside className="mp-toc" aria-label="Table of contents">
              <strong>On this page</strong>
              <nav>
                {contents.map(([label, id]) => (
                  <a key={id} href={`#${id}`}>{label}</a>
                ))}
              </nav>
            </aside>

            <article className="mp-article">
              <div className="mp-intro">
                <p>
                  The Schedule view brings connected calendar events and
                  sales-workspace tasks into a planning view. Use it to spot
                  busy periods, get ready for customer conversations, and
                  identify follow-up that still needs attention.
                </p>
                <p>
                  Meeting preparation and recap tools may be available only
                  when a meeting is linked to an eligible external contact.
                  Check the event details and your account settings if an
                  action is missing.
                </p>
              </div>

              <section id="view-schedule">
                <p className="pa-eyebrow">PLAN YOUR DAY</p>
                <h2>Open and organize your schedule</h2>
                <p>
                  Go to the sales workspace and open Schedule. Adjust the view
                  to see today's events or plan across a wider date range.
                  Calendar settings help you focus on the events and time
                  zone that matter to your work.
                </p>
                <ol className="mp-instruction-list">
                  {scheduleSteps.map((step, index) => (
                    <li key={step}>
                      <span>{index + 1}</span>
                      <p>{step}</p>
                    </li>
                  ))}
                </ol>
                <div className="mp-info-callout">
                  <strong>Schedule view is for planning.</strong>
                  <p>
                    Connected calendar events are displayed for reference.
                    Open the event to see which meeting details and actions
                    are available to you.
                  </p>
                </div>
              </section>

              <section id="meeting-actions">
                <p className="pa-eyebrow">KEEP ACTIONS VISIBLE</p>
                <h2>Review meetings that need attention</h2>
                <p>
                  Use the meeting lists around your schedule to distinguish
                  upcoming conversations from meetings that need an outcome
                  or a follow-up. Expand a section and open a meeting to
                  review its details.
                </p>
                <div className="mp-action-grid">
                  <div>
                    <span>01</span>
                    <h3>Upcoming meetings</h3>
                    <p>Review attendee details and prepare before the meeting begins.</p>
                  </div>
                  <div>
                    <span>02</span>
                    <h3>Outcome to record</h3>
                    <p>Choose an appropriate outcome after the conversation.</p>
                  </div>
                  <div>
                    <span>03</span>
                    <h3>Follow-up opportunities</h3>
                    <p>Complete suggested communication or record updates.</p>
                  </div>
                </div>
              </section>

              <section id="prepare-meeting">
                <p className="pa-eyebrow">BEFORE THE CONVERSATION</p>
                <h2>Prepare with attendee and account context</h2>
                <p>
                  Open an upcoming event and choose the preparation action.
                  Review the people invited, related deals, team notes, and
                  suggested tasks before joining.
                </p>
                <ol className="mp-instruction-list">
                  {preparationSteps.map((step, index) => (
                    <li key={step}>
                      <span>{index + 1}</span>
                      <p>{step}</p>
                    </li>
                  ))}
                </ol>
                <p>
                  If the meeting includes a video link, use the event's join
                  option. Mark suggested work complete as you finish it so
                  the checklist remains useful.
                </p>
              </section>

              <section id="schedule-meeting">
                <p className="pa-eyebrow">CREATE A NEW EVENT</p>
                <h2>Schedule a meeting</h2>
                <p>
                  From Schedule, choose the meeting action and enter the
                  details your team needs, such as attendees, host, date,
                  time, and meeting format. Review the information before
                  confirming the booking.
                </p>
                <div className="mp-step-banner">
                  <span>Choose a time</span><b aria-hidden="true">→</b>
                  <span>Add attendees</span><b aria-hidden="true">→</b>
                  <span>Confirm details</span>
                </div>
                <p>
                  For shareable booking links and calendar availability, see
                  the <Link to="/free-meeting-scheduler">Free Meeting Scheduler guide</Link>.
                </p>
              </section>

              <section id="follow-up">
                <p className="pa-eyebrow">AFTER THE CONVERSATION</p>
                <h2>Follow up and keep the record current</h2>
                <p>
                  Open a past event and review the meeting information. If a
                  summary or transcript is available, use it alongside your
                  own notes to capture decisions and next steps.
                </p>
                <ol className="mp-instruction-list">
                  {followUpSteps.map((step, index) => (
                    <li key={step}>
                      <span>{index + 1}</span>
                      <p>{step}</p>
                    </li>
                  ))}
                </ol>
                <div className="mp-caution-callout">
                  <strong>AI summaries and recordings</strong>
                  <p>
                    These tools depend on supported settings, permissions,
                    and integrations. Confirm recording and consent
                    requirements for your organization before enabling them.
                    Review AI-generated notes before sharing or using them.
                  </p>
                </div>
              </section>

              <section id="meeting-questions">
                <p className="pa-eyebrow">HELP AND TROUBLESHOOTING</p>
                <h2>Common questions</h2>
                <div className="mp-faq-list">
                  {questions.map(([question, answer]) => (
                    <details key={question}>
                      <summary>{question}</summary>
                      <p>{answer}</p>
                    </details>
                  ))}
                </div>
              </section>

              <section className="mp-feedback" aria-label="Article feedback">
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

        <section className="mp-related-section">
          <div className="pa-container">
            <p className="pa-eyebrow">RELATED GUIDES</p>
            <h2>Continue learning</h2>
            <div className="mp-related-grid">
              <Link to="/free-meeting-scheduler">
                <span>MEETING SCHEDULER</span>
                <strong>Create and share booking links</strong>
                <small>Review calendar connection and scheduling options →</small>
              </Link>
              <Link to="/lead-management">
                <span>LEAD MANAGEMENT</span>
                <strong>Organize sales activity</strong>
                <small>Keep lead context and follow-up in view →</small>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <MarketingFooter />
    </>
  );
}

export default MeetingPrep;