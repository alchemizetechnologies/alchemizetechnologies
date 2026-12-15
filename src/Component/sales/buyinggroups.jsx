import { Link } from "react-router-dom";
import MarketingFooter from "../shared/MarketingFooter";

const outcomes = [
  { title: "Map", description: "Identify the people involved in an account's buying decision." },
  { title: "Prioritize", description: "Focus on champions, blockers, and other influential contacts." },
  { title: "Coordinate", description: "Keep stakeholders, activity, and next steps in one workspace." }
];

const capabilities = [
  {
    label: "BUYING GROUP VISIBILITY",
    title: "Understand who is involved in every deal.",
    description: "Bring CRM relationships, account research, and recent activity together to help sellers see the complete decision-making group.",
    points: [
      "View key roles and relationships within a target account.",
      "Spot missing stakeholders before an important next step.",
      "Keep account context available throughout the sales process."
    ],
    image: "/images/Sales%20Hub.webp",
    alt: "Sales workspace showing account stakeholders",
    reverse: false
  },
  {
    label: "CHAMPION AND INFLUENCER CONTEXT",
    title: "Build stronger multithreaded relationships.",
    description: "Give sellers a clearer view of champions, decision makers, evaluators, and blockers. AI-assisted research can summarize useful context while reps decide which relationships to strengthen.",
    points: [
      "Identify roles that support or influence a buying decision.",
      "Track engagement across several stakeholders.",
      "Prepare relevant follow-ups for each relationship."
    ],
    image: "/images/Prospecting%20Agent.webp",
    alt: "Account stakeholder map and relationship activity",
    reverse: true
  },
  {
    label: "DEAL COORDINATION",
    title: "Keep every stakeholder next step moving.",
    description: "Connect buying-group context with deal plans, meeting preparation, and follow-up. A shared view helps sales teams coordinate outreach and avoid relying on one contact.",
    points: [
      "Review open questions and stakeholder concerns.",
      "Coordinate internal and customer-facing next steps.",
      "Update relationship context as a deal progresses."
    ],
    image: "/images/Deal%20Scores.webp",
    alt: "Deal coordination and stakeholder follow-up",
    reverse: false
  }
];

const resources = [
  { label: "LEAD MANAGEMENT", title: "Manage account and prospect context.", description: "Explore a connected workspace for leads, activity, and recommended next steps.", href: "/lead-management", action: "Explore Lead Management" },
  { label: "BUYING INTENT", title: "Prioritize accounts showing interest.", description: "Learn how account activity can help teams choose where to focus next.", href: "/buying-intent", action: "Explore Buying Intent" },
  { label: "PERSONAL OUTREACH", title: "Engage stakeholders with relevant context.", description: "Prepare personalized follow-ups for the people involved in a deal.", href: "/personal-outreach", action: "Explore Personal Outreach" }
];

const questions = [
  ["What is a buying group?", "A buying group is the collection of people across an organization who influence or make a purchase decision."],
  ["Why should sales teams map buying groups?", "Mapping stakeholders helps reps understand priorities, address concerns, identify champions, and avoid relying on a single relationship."],
  ["Can buying groups change during a deal?", "Yes. New stakeholders may join as requirements evolve, so teams should keep roles and relationship activity up to date."],
  ["How does AI support buying group research?", "AI assistance can help summarize available CRM and account context. Reps should review suggestions and verify important details before use."],
  ["Does buying groups work with existing CRM data?", "Available CRM relationships and integrations depend on account configuration and permissions."],
  ["How should teams prioritize buying group activity?", "Prioritize by stakeholder role, engagement, influence, and relevance to the buyer's current needs and open decisions."]
];

const popularFeatures = [
  { title: "Lead Management", description: "Organize leads and follow-up activity in one sales workspace.", href: "/lead-management" },
  { title: "Sales Automation", description: "Coordinate repeatable outreach across a complex sales process.", href: "/sales-automation" },
  { title: "Deal Pipelines", description: "Track stakeholder activity alongside deal stages and progress.", href: "/sales" }
];

function BuyingGroups() {
  return (
    <>
      <main className="buying-groups-page">
        <div className="pa-breadcrumb">
          <div className="pa-container">
            <Link to="/">Home</Link>
            <span aria-hidden="true">›</span>
            <Link to="/sales">Sales Hub</Link>
            <span aria-hidden="true">›</span>
            <span>Buying Groups</span>
          </div>
        </div>

        <section className="pa-hero">
          <div className="pa-container pa-hero-layout">
            <div className="pa-hero-copy">
              <p className="pa-eyebrow">SALES HUB · BUYING GROUPS</p>
              <h1>Map the people behind every buying decision.</h1>
              <p>
                Bring stakeholders, relationships, and deal context together
                so your team can multithread accounts and move complex
                opportunities forward.
              </p>
              <div className="pa-actions">
                <Link className="pa-button pa-button-primary" to="/sales">Get a demo</Link>
                <a className="pa-button pa-button-secondary" href="#features">Explore buying groups</a>
              </div>
            </div>

            <div className="pa-hero-visual bg-hero-visual">
              <div className="bg-dashboard">
                <div className="pa-workspace-head">
                  <div><span className="pa-status-dot" />Buying group map</div>
                  <span>Northstar Analytics</span>
                </div>
                <div className="bg-account-grid">
                  <div className="bg-person-card bg-person-primary">
                    <span>EM</span><strong>Executive sponsor</strong><small>Decision maker</small>
                  </div>
                  <div className="bg-person-card">
                    <span>JT</span><strong>Team leader</strong><small>Champion</small>
                  </div>
                  <div className="bg-person-card">
                    <span>RL</span><strong>Operations lead</strong><small>Evaluator</small>
                  </div>
                  <div className="bg-person-card">
                    <span>SK</span><strong>Security lead</strong><small>Influencer</small>
                  </div>
                </div>
                <div className="bg-next-step">
                  <strong>Next step</strong>
                  <span>Prepare the executive alignment meeting</span>
                  <b>Plan</b>
                </div>
              </div>
              <div className="pa-hero-chip">Stakeholders → roles → coordinated action</div>
            </div>
          </div>
        </section>

        <section className="pa-proof-band" aria-label="Buying group outcomes">
          <div className="pa-container pa-proof-grid">
            {outcomes.map((item) => (
              <div key={item.title}><strong>{item.title}</strong><span>{item.description}</span></div>
            ))}
          </div>
        </section>

        <section className="pa-intro-section">
          <div className="pa-container pa-intro-layout">
            <p className="pa-eyebrow">MULTIPLE BUYERS, ONE SHARED VIEW</p>
            <div>
              <h2>Give every deal a more complete stakeholder picture.</h2>
              <p>
                Complex purchases involve more than one person. Buying Groups
                brings relationship and account context together so reps can
                understand who is evaluating, approving, supporting, or
                blocking a decision.
              </p>
              <p>
                Keep the sales team aligned while leaving relationship
                decisions and outreach choices with the people who know the
                account best.
              </p>
            </div>
          </div>
        </section>

        <section className="lm-features" id="features">
          {capabilities.map((feature) => (
            <section className={`lm-detail-section${feature.reverse ? " lm-detail-section-reverse" : ""}`} key={feature.label}>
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

        <section className="lm-metric-section">
          <div className="pa-container lm-metric-layout">
            <div className="lm-metric-number">74%</div>
            <div>
              <p className="pa-eyebrow">COMPLEX SALES CONTEXT</p>
              <h2>Build relationships across the whole decision group.</h2>
              <p>
                Enterprise buying decisions often involve several stakeholders.
                A shared buying-group view helps sales teams prepare for each
                role and coordinate next steps without losing account context.
              </p>
            </div>
          </div>
        </section>

        <section className="pa-section pa-resources-section" id="resources">
          <div className="pa-container">
            <div className="pa-section-heading">
              <p className="pa-eyebrow">RELATED RESOURCES</p>
              <h2>Build a more coordinated sales process.</h2>
              <p>Explore tools that help your team identify, prioritize, and engage the people involved in a purchase.</p>
            </div>
            <div className="pa-resource-grid">
              {resources.map((resource) => (
                <article className="pa-resource-card" key={resource.label}>
                  <span>{resource.label}</span><h3>{resource.title}</h3><p>{resource.description}</p>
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
              <h2>Questions about buying groups?</h2>
              <p>Learn how stakeholder context can fit into your sales workflow.</p>
            </div>
            <div className="pa-faq-list">
              {questions.map(([question, answer]) => (
                <details key={question}><summary>{question}</summary><p>{answer}</p></details>
              ))}
            </div>
          </div>
        </section>

        <section className="pa-section lm-popular-section">
          <div className="pa-container">
            <div className="pa-section-heading">
              <p className="pa-eyebrow">POPULAR FEATURES IN SALES HUB</p>
              <h2>Explore more ways to help your team sell.</h2>
            </div>
            <div className="pa-resource-grid">
              {popularFeatures.map((feature) => (
                <article className="pa-resource-card" key={feature.title}>
                  <h3>{feature.title}</h3><p>{feature.description}</p>
                  <Link to={feature.href}>Learn more <span aria-hidden="true">→</span></Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="pa-final-cta">
          <div className="pa-container">
            <p className="pa-eyebrow">SALES HUB · BUYING GROUPS</p>
            <h2>Turn stakeholder context into coordinated action.</h2>
            <p>See how a complete buying-group view can help your sales team move complex opportunities forward.</p>
            <Link className="pa-button pa-button-primary" to="/sales">Get a demo</Link>
          </div>
        </section>
      </main>
      <MarketingFooter />
    </>
  );
}

export default BuyingGroups;