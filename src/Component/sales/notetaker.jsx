import { Link } from "react-router-dom";
import MarketingFooter from "../shared/MarketingFooter";

const outcomes = [
  {
    title: "Capture conversations",
    description: "Keep meeting and call details connected to the right records."
  },
  {
    title: "Prepare with context",
    description: "Review relevant customer and deal information before a call."
  },
  {
    title: "Follow through faster",
    description: "Turn summaries into reviewed follow-ups and next steps."
  }
];

const questions = [
  [
    "What does the AI notetaker do?",
    "It can capture meeting conversations, create transcripts and summaries, and suggest follow-up actions for a rep to review."
  ],
  [
    "Which meeting tools can I use?",
    "Meeting capture options depend on the connected conferencing tools and account setup. Check your product settings for current availability."
  ],
  [
    "Will it update my CRM automatically?",
    "It can surface possible record updates and next steps. Reps should review suggestions before they are saved."
  ],
  [
    "Can I connect an existing meeting integration?",
    "Supported connected tools may send meeting transcripts into the CRM. Availability depends on the integration and configuration."
  ],
  [
    "What is included with the notetaker?",
    "The notetaker is available with qualifying Sales or Service Hub purchases. Plans and included features can vary."
  ],
  [
    "Can I share a meeting recap?",
    "Depending on your setup, you may be able to share a recap link or keep meeting notes available internally."
  ]
];

const relatedResources = [
  {
    label: "DEAL PROGRESSION",
    title: "Turn conversations into next steps.",
    description:
      "Keep deal activity and follow-up actions visible as opportunities move forward.",
    href: "/deal-progression",
    action: "Learn about deal progression"
  },
  {
    label: "MEETING PREPARATION",
    title: "Get ready for your next customer conversation.",
    description:
      "Review practical ways to prepare for meetings and keep customer context close.",
    href: "/meeting-prep",
    action: "View meeting prep"
  },
  {
    label: "AI GUIDED SELLING",
    title: "Help reps focus on the next useful action.",
    description:
      "Explore a connected workspace for suggested tasks, customer context, and follow-through.",
    href: "/ai-guided-selling",
    action: "Explore guided selling"
  }
];

function Notetaker() {
  return (
    <>
      <main className="notetaker-page">
        <div className="pa-breadcrumb">
          <div className="pa-container">
            <Link to="/">Home</Link>
            <span aria-hidden="true">›</span>
            <Link to="/sales">Sales Hub</Link>
            <span aria-hidden="true">›</span>
            <span>Notetaker</span>
          </div>
        </div>

        <section className="nt-hero">
          <div className="pa-container nt-hero-layout">
            <div className="nt-hero-copy">
              <p className="pa-eyebrow">SALES HUB · AI NOTETAKER</p>
              <h1>Show up prepared. Capture the conversation. Follow up faster.</h1>
              <p>
                Bring meeting context, conversation notes, and suggested next
                steps into your sales workflow—so reps can spend less time on
                admin and more time with customers.
              </p>
              <div className="nt-hero-actions">
                <Link className="pa-button pa-button-primary" to="/sales">
                  Buy now for $7/mo
                </Link>
                <Link className="pa-button pa-button-secondary" to="/sales">
                  Get a demo
                </Link>
              </div>
              <p className="nt-pricing-note">
                Notetaker purchase includes access to additional sales,
                marketing, and customer service tools.
              </p>
            </div>
            <div className="nt-hero-visual" role="img" aria-label="Meeting transcript, summary, and follow-up suggestions">
              <div className="nt-meeting-window">
                <div className="nt-window-header">
                  <span><i /> Customer discovery · 32 min</span>
                  <b>Meeting captured</b>
                </div>
                <div className="nt-window-body">
                  <div className="nt-transcript">
                    <span>TRANSCRIPT HIGHLIGHT</span>
                    <p>“We'd like to bring our regional teams onto one shared process.”</p>
                    <small>Buyer · 14:26</small>
                  </div>
                  <div className="nt-summary">
                    <strong>Meeting summary</strong>
                    <p>Discussed team adoption, reporting needs, and a phased rollout.</p>
                    <div><span>Next step</span><b>Share rollout outline</b></div>
                    <div><span>Suggested task</span><b>Follow up Thursday</b></div>
                  </div>
                </div>
                <div className="nt-window-footer">
                  <span>Contact record</span><span>Deal context</span><span>Rep-reviewed</span>
                </div>
              </div>
              <div className="nt-hero-chip">Conversation → context → next steps</div>
            </div>
          </div>
        </section>

        <section className="nt-proof-band" aria-label="Notetaker benefits">
          <div className="pa-container nt-proof-grid">
            {outcomes.map((item) => (
              <div key={item.title}>
                <strong>{item.title}</strong>
                <span>{item.description}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="nt-intro-section">
          <div className="pa-container nt-intro-layout">
            <p className="pa-eyebrow">LESS ADMIN, MORE CUSTOMER TIME</p>
            <div>
              <h2>Make every conversation easier to act on.</h2>
              <p>
                After a call, sellers often need to update records, capture
                decisions, and prepare the next message. Before the next
                meeting, they may need to search several places to understand
                the customer history.
              </p>
              <p>
                A notetaker can help bring those steps together by capturing
                conversation details and surfacing useful context and
                follow-up suggestions for the rep to review.
              </p>
            </div>
          </div>
        </section>

        <section className="nt-feature-section" id="setup">
          <div className="pa-container nt-feature-layout">
            <div className="nt-feature-visual nt-capture-visual">
              <div className="nt-capture-card">
                <span className="nt-capture-icon">●</span>
                <span className="nt-small-label">CONVERSATION CAPTURE</span>
                <strong>Meeting transcript ready</strong>
                <div className="nt-capture-line"><span>Recording</span><b>Complete</b></div>
                <div className="nt-capture-line"><span>Transcript</span><b>Searchable</b></div>
                <div className="nt-capture-line"><span>CRM record</span><b>Associated</b></div>
              </div>
            </div>
            <div className="nt-feature-copy">
              <p className="pa-eyebrow">AUTOMATIC CONVERSATION CAPTURE</p>
              <h2>Keep meetings and calls connected to customer records.</h2>
              <p>
                Capture meeting details using the native notetaker or supported
                connected integrations. Transcripts and notes can be associated
                with relevant contacts, companies, and deals, making important
                context easier to find later.
              </p>
              <ul>
                <li>Record and transcribe supported conversations.</li>
                <li>Keep meeting information linked with CRM records.</li>
                <li>Search captured notes when preparing for follow-up.</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="nt-feature-section nt-feature-alt">
          <div className="pa-container nt-feature-layout nt-feature-reverse">
            <div className="nt-feature-visual nt-prep-visual">
              <div className="nt-context-card">
                <div className="nt-context-head"><span>UP NEXT</span><b>2:00 PM</b></div>
                <strong>Northstar Analytics · Discovery</strong>
                <p>Recent context for your meeting</p>
                <div className="nt-context-item"><i /> Previous conversation summary</div>
                <div className="nt-context-item"><i /> Open deal and current stage</div>
                <div className="nt-context-item"><i /> Buyer priorities and questions</div>
              </div>
            </div>
            <div className="nt-feature-copy">
              <p className="pa-eyebrow">MEETING PREPARATION</p>
              <h2>Bring the customer story into your next conversation.</h2>
              <p>
                Review relevant deal details, prior interactions, and buyer
                context before a meeting. With key information in one place,
                reps can prepare thoughtful questions instead of searching
                through notes at the last minute.
              </p>
              <ul>
                <li>Review past conversations and account history.</li>
                <li>See useful deal context before joining a call.</li>
                <li>Focus preparation around the buyer's priorities.</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="nt-feature-section">
          <div className="pa-container nt-feature-layout">
            <div className="nt-feature-visual nt-followup-visual">
              <div className="nt-followup-card">
                <span className="nt-small-label">AFTER THE MEETING</span>
                <h3>Review suggested follow-up</h3>
                <div className="nt-followup-task"><b>01</b><span>Send recap and rollout outline</span><em>Review</em></div>
                <div className="nt-followup-task"><b>02</b><span>Update decision timeline</span><em>Review</em></div>
                <div className="nt-followup-mail">
                  <strong>Draft email</strong>
                  <p>Thanks for walking us through your team's goals...</p>
                  <span>Edit before sending</span>
                </div>
              </div>
            </div>
            <div className="nt-feature-copy">
              <p className="pa-eyebrow">FOLLOW-UP AND CRM UPDATES</p>
              <h2>Turn the conversation into a clear next step.</h2>
              <p>
                After a meeting, review its summary, suggested tasks, and
                potential CRM updates. Use drafts to get a follow-up started,
                then edit and approve the details before sharing or saving.
              </p>
              <ul>
                <li>Review summaries and suggested action items.</li>
                <li>Convert appropriate next steps into tasks.</li>
                <li>Check CRM update suggestions before applying them.</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="nt-resources-section" id="related-resources">
          <div className="pa-container">
            <div className="pa-section-heading">
              <p className="pa-eyebrow">RELATED RESOURCES</p>
              <h2>Keep conversations moving after the meeting.</h2>
              <p>Explore tools that connect meeting context with preparation and follow-through.</p>
            </div>
            <div className="pa-resource-grid">
              {relatedResources.map((resource) => (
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

        <section className="pa-section pa-faq-section">
          <div className="pa-container pa-faq-layout">
            <div>
              <p className="pa-eyebrow">FREQUENTLY ASKED QUESTIONS</p>
              <h2>Questions about the AI notetaker?</h2>
              <p>Learn how meeting capture can support a rep's sales workflow.</p>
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

        <section className="nt-cta-section">
          <div className="pa-container">
            <p className="pa-eyebrow">SALES HUB · NOTETAKER</p>
            <h2>Spend less time on meeting admin.</h2>
            <p>
              See how conversation capture, preparation, and rep-reviewed
              follow-up can fit into your sales workflow.
            </p>
            <Link className="pa-button pa-button-primary" to="/sales">Get a demo</Link>
          </div>
        </section>
      </main>
      <MarketingFooter />
    </>
  );
}

export default Notetaker;