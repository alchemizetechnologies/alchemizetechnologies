import { Link } from "react-router-dom";
import MarketingFooter from "../shared/MarketingFooter";

const outcomes = [
  {
    title: "Connect",
    description: "Place and receive calls from a connected sales workspace."
  },
  {
    title: "Capture",
    description: "Keep call activity, outcomes, and follow-ups with CRM records."
  },
  {
    title: "Improve",
    description: "Use conversation insights to support coaching and better calls."
  }
];

const capabilities = [
  {
    label: "CALL FROM YOUR WORKSPACE",
    title: "Keep conversations close to your customer context.",
    description:
      "Make and receive calls while working with customer and prospect records. Log activity in the same workflow so your team can find call outcomes and follow-up details when they need them.",
    points: [
      "Start or receive calls from your browser or supported mobile workflow.",
      "Keep call activity associated with the relevant CRM record.",
      "Review prior conversations before reaching out again."
    ],
    image: "/images/Sales%20Hub.webp",
    alt: "Sales workspace with customer records and call activity",
    reverse: false
  },
  {
    label: "POWER DIALING AND FOLLOW-UP",
    title: "Spend less time managing call lists.",
    description:
      "Work through planned outreach from a focused queue. Supported dialing tools can help reps move between calls, record outcomes, and keep follow-up work visible without losing their place.",
    points: [
      "Organize prospects into a call queue.",
      "Capture call outcomes and create follow-up tasks.",
      "Use voicemail options where available in your account."
    ],
    image: "/images/Prospecting%20Agent.webp",
    alt: "Sales prospecting workspace prepared for outbound calls",
    reverse: true
  },
  {
    label: "CALL NOTES AND COACHING",
    title: "Turn conversations into useful next steps.",
    description:
      "When enabled, call transcription and AI-assisted summaries can help teams review key discussion points and action items. Keep notes accessible with the related customer context and use conversation insights to guide coaching.",
    points: [
      "Review call notes and summaries when those tools are enabled.",
      "Keep next steps and important discussion points together.",
      "Use conversation insights to support rep development."
    ],
    image: "/images/Deal%20Scores.webp",
    alt: "Sales activity dashboard with call follow-up details",
    reverse: false
  }
];

const resources = [
  {
    label: "CALLING APP INTEGRATIONS",
    title: "Explore connected calling tools.",
    description:
      "Review calling integrations and find options that fit your team's workflow.",
    href: "/calling-app-integrations",
    action: "Explore integrations"
  },
  {
    label: "CALL PREPARATION",
    title: "Make customer conversations more focused.",
    description:
      "Bring customer history and recent activity into your preparation before a call.",
    href: "/call-preparations",
    action: "View call preparation lesson"
  },
  {
    label: "SALES PROSPECTING",
    title: "Prepare for your next prospect conversation.",
    description:
      "Use account research and relevant context to plan thoughtful outreach.",
    href: "/sales-prospecting",
    action: "Read the sales prospecting guide"
  }
];

const questions = [
  [
    "What is call tracking?",
    "Call tracking helps teams place and receive calls, keep call activity associated with customer records, and review outcomes and follow-up."
  ],
  [
    "Can calls be made from a browser?",
    "Browser calling and supported devices depend on your account setup, permissions, and enabled calling features."
  ],
  [
    "Can calls be logged to CRM records?",
    "Calling workflows can associate call activity and outcomes with CRM records, depending on your settings and integrations."
  ],
  [
    "Does call tracking include a power dialer?",
    "Power dialing may be available for supported accounts and workflows. Feature availability can vary by plan and configuration."
  ],
  [
    "Can calls be transcribed or summarized?",
    "Transcription and AI-assisted summaries may be available when enabled. Review account settings and applicable consent requirements before recording or processing calls."
  ],
  [
    "How can managers use call insights?",
    "When available, call notes, transcripts, and conversation insights can help managers prepare coaching and help reps identify follow-up actions."
  ]
];

const popularFeatures = [
  {
    title: "Free Meeting Scheduler",
    description: "Share a scheduling link so prospects can book time with your team.",
    href: "/free-meeting-scheduler"
  },
  {
    title: "Free Email Tracking Software",
    description: "Get visibility into email engagement and follow up with better timing.",
    href: "/free-email-tracking"
  },
  {
    title: "Sales Automation Tools",
    description: "Coordinate repeatable follow-ups and workflows across your sales process.",
    href: "/sales-automation"
  }
];

function CallTracking() {
  return (
    <>
      <main className="call-tracking-page">
        <div className="pa-breadcrumb">
          <div className="pa-container">
            <Link to="/">Home</Link>
            <span aria-hidden="true">›</span>
            <Link to="/sales">Sales Hub</Link>
            <span aria-hidden="true">›</span>
            <span>Call Tracking</span>
          </div>
        </div>

        <section className="pa-hero">
          <div className="pa-container pa-hero-layout">
            <div className="pa-hero-copy">
              <p className="pa-eyebrow">SALES HUB · CALL TRACKING</p>
              <h1>Make customer calls easier to manage and follow up.</h1>
              <p>
                Bring calling, call outcomes, and customer context into one
                workflow. Help reps stay focused on conversations while the
                details they need remain easy to find.
              </p>
              <div className="pa-actions">
                <Link className="pa-button pa-button-primary" to="/sales">Get a demo</Link>
                <a className="pa-button pa-button-secondary" href="#features">Explore call tracking</a>
              </div>
            </div>

            <div className="pa-hero-visual ct-hero-visual">
              <div className="ct-dashboard">
                <div className="pa-workspace-head">
                  <div><span className="pa-status-dot" />Call workspace</div>
                  <span>Today's activity</span>
                </div>
                <div className="ct-call-summary">
                  <span>CALL QUEUE</span>
                  <strong>Follow up with priority accounts</strong>
                </div>
                <div className="ct-call-row">
                  <span className="ct-contact-avatar">AR</span>
                  <div><strong>Alex Rivera</strong><small>Northstar Analytics · Follow-up</small></div>
                  <b>Ready</b>
                </div>
                <div className="ct-call-row">
                  <span className="ct-contact-avatar ct-contact-alt">MK</span>
                  <div><strong>Morgan Kim</strong><small>Fieldstone Group · New activity</small></div>
                  <b>Next</b>
                </div>
                <div className="ct-call-footer">
                  <span>Call notes</span><span>CRM log</span><span>Next steps</span>
                </div>
              </div>
              <div className="pa-hero-chip">Conversation → context → follow-up</div>
            </div>
          </div>
        </section>

        <section className="pa-proof-band" aria-label="Call tracking benefits">
          <div className="pa-container pa-proof-grid">
            {outcomes.map((item) => (
              <div key={item.title}>
                <strong>{item.title}</strong>
                <span>{item.description}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="pa-intro-section">
          <div className="pa-container pa-intro-layout">
            <p className="pa-eyebrow">CALLS, CUSTOMER CONTEXT, AND FOLLOW-UP</p>
            <div>
              <h2>Help every conversation lead to a clear next step.</h2>
              <p>
                Sales and support teams handle calls throughout the day. When
                call history, outcomes, and follow-up live in separate places,
                it can be harder to know who needs a response and what happened
                last time.
              </p>
              <p>
                A connected call workflow gives reps a practical place to work
                through conversations and keep useful details with the related
                customer record.
              </p>
            </div>
          </div>
        </section>

        <section className="lm-features" id="features">
          {capabilities.map((feature) => (
            <section
              className={`lm-detail-section${feature.reverse ? " lm-detail-section-reverse" : ""}`}
              key={feature.label}
            >
              <div className="pa-container lm-detail-layout">
                <div className="lm-detail-copy">
                  <p className="pa-eyebrow">{feature.label}</p>
                  <h2>{feature.title}</h2>
                  <p>{feature.description}</p>
                  <ul>
                    {feature.points.map((point) => <li key={point}>{point}</li>)}
                  </ul>
                </div>
                <div className="lm-detail-visual">
                  <img src={feature.image} alt={feature.alt} loading="lazy" />
                </div>
              </div>
            </section>
          ))}
        </section>

        <section className="ct-callout-section">
          <div className="pa-container ct-callout-layout">
            <div className="ct-callout-icon" aria-hidden="true">☎</div>
            <div>
              <p className="pa-eyebrow">A MORE CONNECTED CALLING WORKFLOW</p>
              <h2>Give your team a clearer view of every conversation.</h2>
              <p>
                Keep call activity, customer records, and follow-up in context
                so reps and managers can spend less time piecing together what
                happened.
              </p>
            </div>
            <Link className="pa-button pa-button-primary" to="/sales">Talk to our team</Link>
          </div>
        </section>

        <section className="pa-section pa-resources-section" id="resources">
          <div className="pa-container">
            <div className="pa-section-heading">
              <p className="pa-eyebrow">RELATED RESOURCES</p>
              <h2>Get more from your sales conversations.</h2>
              <p>Explore resources for connecting calls with customer context and thoughtful follow-up.</p>
            </div>
            <div className="pa-resource-grid">
              {resources.map((resource) => (
                <article className="pa-resource-card" key={resource.label}>
                  <span>{resource.label}</span>
                  <h3>{resource.title}</h3>
                  <p>{resource.description}</p>
                  <Link to={resource.href}>{resource.action} <span aria-hidden="true">→</span></Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="pa-section pa-faq-section" id="faqs">
          <div className="pa-container pa-faq-layout">
            <div>
              <p className="pa-eyebrow">FREQUENTLY ASKED QUESTIONS</p>
              <h2>Questions about call tracking?</h2>
              <p>Learn how calling, call records, and conversation insights can fit into your workflow.</p>
            </div>
            <div className="pa-faq-list">
              {questions.map(([question, answer]) => (
                <details key={question}>
                  <summary>{question}</summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="pa-section lm-popular-section">
          <div className="pa-container">
            <div className="pa-section-heading">
              <p className="pa-eyebrow">POPULAR FEATURES</p>
              <h2>Explore more tools for your sales team.</h2>
            </div>
            <div className="pa-resource-grid">
              {popularFeatures.map((feature) => (
                <article className="pa-resource-card" key={feature.title}>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                  <Link to={feature.href}>Learn more <span aria-hidden="true">→</span></Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="pa-final-cta">
          <div className="pa-container">
            <p className="pa-eyebrow">SALES HUB · CALL TRACKING</p>
            <h2>Make every call easier to pick up and act on.</h2>
            <p>
              See how connected calling and customer context can help your
              team manage conversations and follow-up.
            </p>
            <Link className="pa-button pa-button-primary" to="/sales">Get a demo</Link>
          </div>
        </section>
      </main>
      <MarketingFooter />
    </>
  );
}

export default CallTracking;