import { Link } from "react-router-dom";
import MarketingFooter from "../shared/MarketingFooter";

const contents = [
  ["Prospecting basics", "prospecting-basics"],
  ["Why a consistent process matters", "why-it-matters"],
  ["A practical prospecting workflow", "workflow"],
  ["Skills that build better conversations", "skills"],
  ["Ways to improve outreach", "improve-outreach"],
  ["Prospecting and lead generation", "prospecting-vs-lead-generation"],
  ["Common questions", "questions"]
];

const workflow = [
  {
    step: "01",
    title: "Choose an audience",
    description:
      "Start with the problems your product can address and the types of organizations most likely to face them. Narrow the list by company fit and relevant roles."
  },
  {
    step: "02",
    title: "Research with a purpose",
    description:
      "Look for a small number of useful details: current priorities, likely challenges, and a reason your outreach could be timely."
  },
  {
    step: "03",
    title: "Qualify before investing more time",
    description:
      "Check whether the account, contact, need, and timing make sense. If important facts are missing, plan a light-touch follow-up instead of assuming."
  },
  {
    step: "04",
    title: "Reach out and learn",
    description:
      "Use the channel that fits the situation, make one relevant point, and ask a clear question. Record the response and use it to shape the next step."
  }
];

const skills = [
  {
    title: "Curiosity",
    description: "Ask thoughtful questions and learn how the buyer sees the problem."
  },
  {
    title: "Active listening",
    description: "Pay attention to priorities and concerns instead of rushing to a pitch."
  },
  {
    title: "Clear communication",
    description: "Explain why you reached out in plain language and keep the request easy to answer."
  },
  {
    title: "Good judgment",
    description: "Respect the buyer's time, contact preferences, and the context they share."
  }
];

const outreachTips = [
  {
    title: "Use a specific reason to connect",
    description:
      "Tie your opening to a business challenge, relevant change, or question that matters to the person you're contacting."
  },
  {
    title: "Keep personalization focused",
    description:
      "One meaningful, verified detail is more useful than a long list of facts that does not change your message."
  },
  {
    title: "Coordinate channels thoughtfully",
    description:
      "Email, phone, and professional networks can complement each other. Keep each follow-up relevant and avoid sending the same message everywhere."
  },
  {
    title: "Review outcomes regularly",
    description:
      "Look at conversations started, useful replies, and meetings held. Adjust one part of your approach at a time so you can learn what helped."
  }
];

const questions = [
  [
    "What is sales prospecting?",
    "Sales prospecting is the work of identifying potential buyers, learning enough about their needs and fit, and starting relevant conversations."
  ],
  [
    "How is prospecting different from lead generation?",
    "Lead generation typically attracts or identifies potential contacts. Prospecting is the sales work of researching, qualifying, and engaging selected people or accounts."
  ],
  [
    "Which outreach channel should I use?",
    "Choose based on the buyer's preferences, the context you have, and your team's policies. A relevant message and respectful timing matter more than using every channel."
  ],
  [
    "How can teams improve prospecting over time?",
    "Track a few meaningful outcomes, review what leads to useful conversations, and test small changes to targeting, timing, or message clarity."
  ]
];

function SalesProspecting() {
  return (
    <>
      <main className="sales-prospecting-page">
        <div className="pa-breadcrumb">
          <div className="pa-container">
            <Link to="/">Home</Link>
            <span aria-hidden="true">›</span>
            <Link to="/sales">Sales Hub</Link>
            <span aria-hidden="true">›</span>
            <span>Sales Prospecting</span>
          </div>
        </div>

        <section className="sp-hero">
          <div className="pa-container">
            <p className="pa-eyebrow">SALES GUIDES · PROSPECTING</p>
            <span className="sp-guide-label">PRACTICAL FIELD GUIDE</span>
            <h1>A thoughtful approach to finding and engaging prospects.</h1>
            <p className="sp-hero-intro">
              Build a steady prospecting routine around account fit, useful
              research, respectful outreach, and what you learn from each
              conversation.
            </p>
            <div className="sp-author-line">
              <span className="sp-author-avatar" aria-hidden="true">A</span>
              <span>Sales Enablement Team</span>
              <i aria-hidden="true">·</i>
              <span>Sales prospecting guide</span>
            </div>
            <div className="sp-hero-cta">
              <Link className="pa-button pa-button-primary" to="/prospecting-agent">
                Explore Prospecting Agent
              </Link>
              <a className="pa-button pa-button-secondary" href="#guide-content">
                Read the guide
              </a>
            </div>
          </div>
        </section>

        <section className="sp-summary-band">
          <div className="pa-container sp-summary-layout">
            <div>
              <p className="pa-eyebrow">THE BIG IDEA</p>
              <h2>Prospecting works best when relevance comes before volume.</h2>
            </div>
            <p>
              A repeatable process helps sellers focus attention on plausible
              buyers, prepare for the conversation, and improve based on real
              responses rather than guesswork.
            </p>
          </div>
        </section>

        <section className="sp-article-section" id="guide-content">
          <div className="pa-container sp-article-layout">
            <aside className="sp-toc" aria-label="Guide contents">
              <strong>In this guide</strong>
              <nav>
                {contents.map(([label, id]) => (
                  <a key={id} href={`#${id}`}>{label}</a>
                ))}
              </nav>
              <div className="sp-toc-cta">
                <span>Want help with account research?</span>
                <Link to="/prospecting-agent">Explore Prospecting Agent <span aria-hidden="true">→</span></Link>
              </div>
            </aside>

            <article className="sp-article">
              <section id="prospecting-basics">
                <p className="pa-eyebrow">START WITH THE BASICS</p>
                <h2>What does prospecting involve?</h2>
                <p>
                  Prospecting is the process of finding potential customers,
                  understanding whether there may be a fit, and opening a
                  useful conversation. It can include account research,
                  contact selection, qualification, outreach, and follow-up.
                </p>
                <p>
                  The purpose is not to contact everyone. It is to identify
                  situations where your team's experience or solution may be
                  relevant, then approach people with care and a clear reason
                  for reaching out.
                </p>
                <div className="sp-note-card">
                  <strong>A practical distinction</strong>
                  <p>
                    A name in a database is only a starting point. Before
                    prioritizing outreach, confirm what you can about the
                    organization, the person's role, and the problem you may
                    be able to help with.
                  </p>
                </div>
              </section>

              <section id="why-it-matters">
                <p className="pa-eyebrow">BUILD A STEADY PIPELINE</p>
                <h2>Why make prospecting a regular habit?</h2>
                <p>
                  Consistent prospecting gives a sales team more control over
                  where it looks for future opportunities. It also makes
                  planning easier: sellers can balance new conversations with
                  active deals and customer commitments.
                </p>
                <p>
                  Without a routine, outreach often happens only when the
                  pipeline feels quiet. A manageable cadence helps teams
                  maintain momentum while still leaving room to respond to
                  inbound interest and changing priorities.
                </p>
              </section>

              <section id="workflow">
                <p className="pa-eyebrow">A REPEATABLE METHOD</p>
                <h2>A practical prospecting workflow</h2>
                <p>
                  Keep the process simple enough to repeat and flexible enough
                  to adapt to different buyers.
                </p>
                <ol className="sp-workflow-list">
                  {workflow.map((item) => (
                    <li key={item.step}>
                      <span>{item.step}</span>
                      <div><h3>{item.title}</h3><p>{item.description}</p></div>
                    </li>
                  ))}
                </ol>
              </section>

              <section id="skills">
                <p className="pa-eyebrow">PEOPLE FIRST</p>
                <h2>Skills that help start better conversations</h2>
                <p>
                  Strong prospecting combines preparation with the ability to
                  respond to the person in front of you. These habits help
                  keep outreach useful and professional.
                </p>
                <div className="sp-skill-grid">
                  {skills.map((skill) => (
                    <div className="sp-skill-card" key={skill.title}>
                      <h3>{skill.title}</h3>
                      <p>{skill.description}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section id="improve-outreach">
                <p className="pa-eyebrow">MAKE OUTREACH MORE RELEVANT</p>
                <h2>Four ways to improve your approach</h2>
                <div className="sp-tip-list">
                  {outreachTips.map((tip, index) => (
                    <div className="sp-tip-item" key={tip.title}>
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      <div><h3>{tip.title}</h3><p>{tip.description}</p></div>
                    </div>
                  ))}
                </div>
                <div className="sp-callout">
                  <strong>Keep the phone in the mix.</strong>
                  <p>
                    A call can be useful when a real-time conversation would
                    help clarify a question. Use the context you have, respect
                    contact preferences, and record the outcome for your team.
                  </p>
                  <Link to="/call-tracking">Explore Call Tracking <span aria-hidden="true">→</span></Link>
                </div>
              </section>

              <section id="prospecting-vs-lead-generation">
                <p className="pa-eyebrow">RELATED BUT DIFFERENT</p>
                <h2>Prospecting and lead generation</h2>
                <p>
                  Lead generation focuses on attracting or identifying
                  potential contacts. Prospecting is the sales process of
                  selecting promising contacts, learning about their context,
                  and starting a direct conversation.
                </p>
                <div className="sp-comparison">
                  <div><strong>Lead generation</strong><span>Creates or captures potential interest.</span></div>
                  <div><strong>Prospecting</strong><span>Researches, prioritizes, and engages potential buyers.</span></div>
                </div>
              </section>

              <section id="questions">
                <p className="pa-eyebrow">COMMON QUESTIONS</p>
                <h2>Sales prospecting FAQs</h2>
                <div className="sp-faq-list">
                  {questions.map(([question, answer]) => (
                    <details key={question}>
                      <summary>{question}</summary>
                      <p>{answer}</p>
                    </details>
                  ))}
                </div>
              </section>
            </article>
          </div>
        </section>

        <section className="sp-final-cta">
          <div className="pa-container">
            <p className="pa-eyebrow">PUT THE PROCESS INTO PRACTICE</p>
            <h2>Turn useful research into a better first conversation.</h2>
            <p>
              Explore tools that can help your team research accounts,
              prioritize prospects, and prepare thoughtful outreach.
            </p>
            <Link className="pa-button pa-button-primary" to="/prospecting-agent">
              Explore Prospecting Agent
            </Link>
          </div>
        </section>
      </main>
      <MarketingFooter />
    </>
  );
}

export default SalesProspecting;