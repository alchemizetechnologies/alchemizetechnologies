import { Link } from "react-router-dom";
import MarketingFooter from "../shared/MarketingFooter";

const outcomes = [
  {
    title: "Prioritize",
    description: "See suggested work shaped by current deal and buyer context."
  },
  {
    title: "Prepare",
    description: "Bring relevant account details into meetings and outreach."
  },
  {
    title: "Follow through",
    description: "Keep useful next actions visible across the sales workflow."
  }
];

const capabilities = [
  {
    label: "DAILY SELLING GUIDANCE",
    title: "Know what deserves attention next.",
    description:
      "Bring leads, deals, tasks, and recent activity into a focused workspace. Suggested actions can help reps plan their day and identify opportunities that may need a timely follow-up.",
    points: [
      "Review a prioritized queue of suggested tasks.",
      "Use available engagement and deal signals as context.",
      "Choose the next action that fits the customer relationship."
    ],
    image: "/images/Sales%20Hub.webp",
    alt: "Sales workspace with prioritized tasks and deal activity",
    reverse: false
  },
  {
    label: "PERSONALIZED ENGAGEMENT",
    title: "Prepare relevant outreach with less repetitive work.",
    description:
      "Use account and contact context to prepare message ideas, call talking points, or other sales content. Reps can review and adapt suggestions so each interaction reflects the buyer's situation.",
    points: [
      "Gather useful prospect context before reaching out.",
      "Create draft content suited to the channel and conversation.",
      "Keep review and sending decisions with the seller."
    ],
    image: "/images/Prospecting%20Agent.webp",
    alt: "Prospecting workspace with account research and outreach drafts",
    reverse: true
  },
  {
    label: "MEETING PREP AND FOLLOW-UP",
    title: "Carry customer context through every conversation.",
    description:
      "Prepare for meetings with relevant CRM information and recent interactions. After a conversation, use available summaries and suggested actions to capture important details and plan follow-up.",
    points: [
      "Review account history and attendee context before a meeting.",
      "Identify useful questions or next steps to discuss.",
      "Check and edit generated notes or follow-up drafts before using them."
    ],
    image: "/images/Deal%20Scores.webp",
    alt: "Sales dashboard with meeting preparation and deal context",
    reverse: false
  }
];

const resources = [
  {
    image: "https://www.hubspot.com/hs-fs/hubfs/DO%20NOT%20USE-%202025%20Rebrand%20Feature%20B%20%5Bcontact%20Teenie%20Rose%5D/DO%20NOT%20USE-%20Related%20Resources%20Pictograms-%20contact%20Teenie%20Rose%20for%20usage/HS_Pictograms_Outlook.webp?width=180&name=HS_Pictograms_Outlook.webp",
    imageAlt: "Outlook pictogram",
    label: "SALES TRENDS",
    title: "Sales Trend Report",
    description:
      "Explore emerging sales trends and ideas for adapting your team's approach.",
    href: "/sales-trend-report",
    action: "Explore report"
  },
  {
    image: "https://www.hubspot.com/hs-fs/hubfs/DO%20NOT%20USE-%202025%20Rebrand%20Feature%20B%20%5Bcontact%20Teenie%20Rose%5D/DO%20NOT%20USE-%20Related%20Resources%20Pictograms-%20contact%20Teenie%20Rose%20for%20usage/HS_Pictograms_Certificate.webp?width=180&name=HS_Pictograms_Certificate.webp",
    imageAlt: "Certificate pictogram",
    label: "SALES HUB ACADEMY",
    title: "Free Sales Hub Academy Course",
    description:
      "Learn how to manage sales contacts, tasks, deals, and reporting in Sales Hub.",
    href: "/sales-hub-academy",
    action: "Explore course"
  },
  {
    image: "https://www.hubspot.com/hubfs/DO%20NOT%20USE-%202025%20Rebrand%20Feature%20B%20%5Bcontact%20Teenie%20Rose%5D/DO%20NOT%20USE-%20Related%20Resources%20Pictograms-%20contact%20Teenie%20Rose%20for%20usage/HS_Pictograms_Generate%20Leads.svg",
    imageAlt: "Lead generation pictogram",
    label: "PROSPECTING COURSE",
    title: "Prospecting in Alchemize Technologies course",
    description:
      "Learn a practical approach to identifying prospects that fit your business.",
    href: "/sales-prospecting-course",
    action: "Explore lesson"
  }
];

const questions = [
  [
    "What is AI-guided selling?",
    "AI-guided selling uses available customer, deal, and activity context to suggest useful tasks and help sellers prepare for conversations."
  ],
  [
    "How are suggested tasks prioritized?",
    "Recommendations may use signals such as deal changes, customer engagement, and upcoming activities. The seller should review each suggestion in context."
  ],
  [
    "Can AI write messages for prospects?",
    "Some workflows can prepare draft messages or talking points. Review and personalize generated content before sharing it."
  ],
  [
    "Can guided selling help prepare for meetings?",
    "When the relevant tools are enabled, a sales workspace can surface related records, recent activity, and suggested preparation or follow-up actions."
  ],
  [
    "Does AI-guided selling replace a rep's judgment?",
    "No. Recommendations can be incomplete or incorrect. Reps remain responsible for choosing appropriate actions and validating information."
  ],
  [
    "Which sales tools can work together?",
    "Available features and integrations depend on account configuration, permissions, and enabled products."
  ]
];

const popularFeatures = [
  {
    title: "Free Meeting Scheduler",
    description: "Share booking links and coordinate meetings with prospects.",
    href: "/free-meeting-scheduler"
  },
  {
    title: "Sales Automation",
    description: "Support repeatable follow-up and sales workflows.",
    href: "/sales-automation"
  },
  {
    title: "Buying Groups",
    description: "Understand the stakeholders involved in complex deals.",
    href: "/buying-groups"
  }
];

function AIGuidedSelling() {
  return (
    <>
      <main className="ai-guided-selling-page">
        <div className="pa-breadcrumb">
          <div className="pa-container">
            <Link to="/">Home</Link>
            <span aria-hidden="true">›</span>
            <Link to="/sales">Sales Hub</Link>
            <span aria-hidden="true">›</span>
            <span>AI Guided Selling</span>
          </div>
        </div>

        <section className="pa-hero">
          <div className="pa-container pa-hero-layout">
            <div className="pa-hero-copy">
              <p className="pa-eyebrow">SALES HUB · AI GUIDED SELLING</p>
              <h1>Give sellers clearer guidance from first touch to close.</h1>
              <p>
                Bring prioritized work, buyer context, and meeting support
                into one workspace so reps can decide what to do next and
                spend more time on meaningful customer conversations.
              </p>
              <div className="pa-actions">
                <Link className="pa-button pa-button-primary" to="/demo">Get a demo</Link>
                <a className="pa-button pa-button-secondary" href="#features">Explore guided selling</a>
              </div>
            </div>

            <div className="pa-hero-visual ags-hero-visual" role="img" aria-label="Illustration of AI-guided sales tasks and deal insights">
              <div className="ags-guidance-card">
                <div className="ags-guidance-head">
                  <div><span className="pa-status-dot" />Today's focus</div>
                  <span>Sales workspace</span>
                </div>
                <div className="ags-guidance-summary">
                  <strong>Suggested next actions</strong>
                  <small>Based on recent account activity</small>
                </div>
                <div className="ags-guidance-row ags-guidance-priority">
                  <span>01</span>
                  <div><strong>Follow up on a new buyer reply</strong><small>Northstar Analytics · Email</small></div>
                  <b>Review</b>
                </div>
                <div className="ags-guidance-row">
                  <span>02</span>
                  <div><strong>Prepare for an upcoming meeting</strong><small>Fieldstone Group · Today</small></div>
                  <b>Prepare</b>
                </div>
                <div className="ags-guidance-row">
                  <span>03</span>
                  <div><strong>Check a deal's next step</strong><small>Juniper Works · In progress</small></div>
                  <b>Open</b>
                </div>
                <div className="ags-guidance-footer">
                  <span>Tasks</span><span>Deals</span><span>Customer context</span>
                </div>
              </div>
              <div className="pa-hero-chip">Signals → suggestions → seller-reviewed action</div>
            </div>
          </div>
        </section>

        <section className="pa-proof-band" aria-label="AI-guided selling benefits">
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
            <p className="pa-eyebrow">GUIDANCE IN THE FLOW OF WORK</p>
            <div>
              <h2>Help reps focus without adding another disconnected tool.</h2>
              <p>
                Sales teams manage leads, active opportunities, customer
                questions, and internal tasks at the same time. A guided
                workspace can bring those priorities together and make
                relevant context easier to find.
              </p>
              <p>
                AI can help summarize information and prepare suggestions.
                Sellers should validate the details, apply their own
                understanding, and decide which action is right for each
                relationship.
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
                  <ul>{feature.points.map((point) => <li key={point}>{point}</li>)}</ul>
                </div>
                <div className="lm-detail-visual">
                  <img src={feature.image} alt={feature.alt} loading="lazy" />
                </div>
              </div>
            </section>
          ))}
        </section>

        <section className="ags-resources-section">
          <div className="pa-container">
            <div className="pa-section-heading">
              <p className="pa-eyebrow">RELATED RESOURCES</p>
              <h2>Support every part of your sales process.</h2>
              <p>Explore tools that help your team research, prioritize, and follow through.</p>
            </div>
            <div className="pa-resource-grid">
              {resources.map((resource) => (
                <article className="pa-resource-card" key={resource.label}>
                  <img className="ags-resource-image" src={resource.image} alt={resource.imageAlt} loading="lazy" />
                  <span>{resource.label}</span>
                  <h3>{resource.title}</h3>
                  <p>{resource.description}</p>
                  <a href={resource.href} target="_blank" rel="noreferrer">
                    {resource.action} <span aria-hidden="true">→</span>
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="pa-section pa-faq-section" id="faqs">
          <div className="pa-container pa-faq-layout">
            <div>
              <p className="pa-eyebrow">FREQUENTLY ASKED QUESTIONS</p>
              <h2>Questions about AI-guided selling?</h2>
              <p>Learn how recommendations and customer context can support your sales workflow.</p>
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

        <section className="pa-section ags-popular-section">
          <div className="pa-container">
            <div className="pa-section-heading">
              <p className="pa-eyebrow">POPULAR SALES HUB FEATURES</p>
              <h2>Explore more ways to help your team sell.</h2>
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
            <p className="pa-eyebrow">SALES HUB · AI GUIDED SELLING</p>
            <h2>Turn useful context into your next best action.</h2>
            <p>
              See how connected guidance can help your reps prioritize work,
              prepare for conversations, and follow through with confidence.
            </p>
            <Link className="pa-button pa-button-primary" to="/demo">Get a demo</Link>
          </div>
        </section>
      </main>
      <MarketingFooter />
    </>
  );
}

export default AIGuidedSelling;