import { useState } from "react";
import { Link } from "react-router-dom";
import MarketingFooter from "../shared/MarketingFooter";

const lessonSteps = [
  {
    number: "01",
    title: "Open the right customer record",
    description:
      "Review recent activity and account notes before you start the conversation."
  },
  {
    number: "02",
    title: "Choose a calling option",
    description:
      "Understand where calling tools appear in a CRM workflow and what to check before placing a call."
  },
  {
    number: "03",
    title: "Log the outcome and follow-up",
    description:
      "Capture useful notes, record what happened, and leave a clear next step for the customer."
  }
];

const learningBenefits = [
  {
    icon: "01",
    title: "Learn at your own pace",
    description:
      "Work through a concise lesson when it fits your schedule and revisit the steps when needed."
  },
  {
    icon: "02",
    title: "Practice in context",
    description:
      "Follow a familiar contact-record workflow rather than learning calling in isolation."
  },
  {
    icon: "03",
    title: "Leave with a repeatable routine",
    description:
      "Use a simple preparation and follow-up pattern to keep customer conversations organized."
  }
];

function CallPreparations() {
  const [previewOpen, setPreviewOpen] = useState(false);

  return (
    <>
      <main className="call-preparations-page">
        <div className="pa-breadcrumb">
          <div className="pa-container">
            <Link to="/">Home</Link>
            <span aria-hidden="true">›</span>
            <Link to="/sales">Sales Hub</Link>
            <span aria-hidden="true">›</span>
            <Link to="/call-tracking">Call Tracking</Link>
            <span aria-hidden="true">›</span>
            <span>Call Preparation</span>
          </div>
        </div>

        <section className="cp-hero">
          <div className="pa-container cp-hero-layout">
            <div className="cp-hero-copy">
              <p className="pa-eyebrow">SALES LEARNING · CALLING</p>
              <span className="cp-course-label">PRACTICAL CRM LESSON</span>
              <h1>Prepare for calls with customer context in view.</h1>
              <p>
                Explore a simple approach to finding a contact, getting ready
                to call, and capturing the conversation's outcome in your
                customer workspace.
              </p>
              <div className="cp-course-meta" aria-label="Lesson details">
                <span><strong>Format</strong> Self-paced lesson</span>
                <span><strong>Focus</strong> CRM calling workflow</span>
                <span><strong>Level</strong> Introductory</span>
              </div>
              <a className="pa-button pa-button-primary" href="#lesson-preview">
                Explore the lesson
              </a>
            </div>
            <div className="cp-hero-art" aria-label="Illustration of preparing a customer call">
              <div className="cp-art-window">
                <div className="cp-window-top">
                  <span><i /> Customer record</span>
                  <span>Call workspace</span>
                </div>
                <div className="cp-contact">
                  <span className="cp-contact-avatar">AR</span>
                  <div>
                    <strong>Alex Rivera</strong>
                    <small>Northstar Analytics</small>
                  </div>
                </div>
                <div className="cp-activity">
                  <span className="cp-activity-mark">✓</span>
                  <div><strong>Recent activity</strong><small>Reviewed the product overview</small></div>
                </div>
                <div className="cp-activity cp-activity-next">
                  <span className="cp-activity-mark">↗</span>
                  <div><strong>Suggested next step</strong><small>Follow up about team requirements</small></div>
                </div>
                <div className="cp-call-button"><span aria-hidden="true">☎</span> Ready to call</div>
              </div>
              <div className="cp-art-note">Context first. Conversation next.</div>
            </div>
          </div>
        </section>

        <section className="cp-summary-band" aria-label="Lesson overview">
          <div className="pa-container cp-summary-grid">
            <div><strong>Find</strong><span>Open the correct contact or customer record.</span></div>
            <div><strong>Prepare</strong><span>Review useful context before reaching out.</span></div>
            <div><strong>Follow up</strong><span>Capture the call outcome and next action.</span></div>
          </div>
        </section>

        <section className="cp-overview-section">
          <div className="pa-container cp-overview-layout">
            <div>
              <p className="pa-eyebrow">LESSON OVERVIEW</p>
              <h2>A practical introduction to calling from a customer record.</h2>
            </div>
            <div>
              <p>
                A little preparation can make a call more focused. This
                learning guide walks through the key moments in a connected
                calling workflow, from opening a record to noting the result.
              </p>
              <p>
                Use the steps as a starting point and follow your team's
                processes, account permissions, and any policies that apply
                to recording or documenting calls.
              </p>
              <Link className="cp-inline-link" to="/call-tracking">
                Learn about Call Tracking <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </section>

        <section className="cp-preview-section" id="lesson-preview">
          <div className="pa-container">
            <div className="cp-section-heading">
              <p className="pa-eyebrow">LESSON PREVIEW</p>
              <h2>See what you'll work through.</h2>
              <p>Preview the workflow and the practical steps covered in this guide.</p>
            </div>
            <div className={`cp-preview-card${previewOpen ? " cp-preview-card-open" : ""}`}>
              <div className="cp-preview-visual" aria-hidden="true">
                <div className="cp-preview-play">▶</div>
                <span>CALL PREPARATION</span>
                <strong>From contact record to next step</strong>
              </div>
              <div className="cp-preview-content">
                <p className="pa-eyebrow">A QUICK WALKTHROUGH</p>
                <h3>Prepare, connect, and capture the outcome.</h3>
                <p>
                  Get familiar with the steps to locate a customer, review
                  context, and document a useful follow-up.
                </p>
                <button
                  className="pa-button pa-button-secondary"
                  type="button"
                  aria-expanded={previewOpen}
                  aria-controls="cp-lesson-steps"
                  onClick={() => setPreviewOpen((isOpen) => !isOpen)}
                >
                  {previewOpen ? "Hide lesson outline" : "View lesson outline"}
                </button>
              </div>
              {previewOpen && (
                <ol className="cp-lesson-steps" id="cp-lesson-steps">
                  {lessonSteps.map((step) => (
                    <li key={step.number}>
                      <span>{step.number}</span>
                      <div><strong>{step.title}</strong><p>{step.description}</p></div>
                    </li>
                  ))}
                </ol>
              )}
            </div>
          </div>
        </section>

        <section className="cp-instructor-section">
          <div className="pa-container cp-instructor-layout">
            <div className="cp-instructor-avatar" aria-hidden="true">S</div>
            <div>
              <p className="pa-eyebrow">YOUR LEARNING GUIDE</p>
              <h2>Created for everyday sales workflows.</h2>
              <p>
                This guide is designed for sales professionals who want a
                straightforward way to prepare for customer calls and keep
                the follow-up connected to their work.
              </p>
            </div>
            <Link className="cp-inline-link" to="/sales">
              Explore Sales Hub <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <section className="cp-benefits-section">
          <div className="pa-container">
            <div className="cp-section-heading">
              <p className="pa-eyebrow">WHY LEARN THIS WORKFLOW?</p>
              <h2>Build a more consistent call routine.</h2>
            </div>
            <div className="cp-benefit-grid">
              {learningBenefits.map((benefit) => (
                <article className="cp-benefit-card" key={benefit.title}>
                  <span>{benefit.icon}</span>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="pa-final-cta cp-final-cta">
          <div className="pa-container">
            <p className="pa-eyebrow">CALL TRACKING · CALL PREPARATION</p>
            <h2>Bring your next customer conversation into focus.</h2>
            <p>
              Return to Call Tracking to explore connected calling and
              customer follow-up workflows.
            </p>
            <Link className="pa-button pa-button-primary" to="/call-tracking">
              Explore Call Tracking
            </Link>
          </div>
        </section>
      </main>
      <MarketingFooter />
    </>
  );
}

export default CallPreparations;