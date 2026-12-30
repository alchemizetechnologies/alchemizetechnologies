import { Link } from "react-router-dom";
import MarketingFooter from "../shared/MarketingFooter";

const lessonUrl =
  "https://academy.hubspot.com/lessons/hubspot-sales-content?hubs_content=www.hubspot.com/products/sales&hubs_content-cta=sales-feature11&wfoid=647421c472.1795542962";

const learningPoints = [
  "Configure sales content to match the way your team works.",
  "Prepare outreach tools and shared resources for rep use.",
  "Help sellers find and use appropriate content in their sales workflow."
];

const academyBenefits = [
  {
    image:
      "https://static.hsappstatic.net/academy-public-ui/static-1.13112/images/HS_Pictograms_Video_Player.svg",
    title: "Learn for free",
    description:
      "Explore Academy learning resources without a course fee."
  },
  {
    image:
      "https://static.hsappstatic.net/academy-public-ui/static-1.13112/images/HS_Pictograms_Collaboration.svg",
    title: "Learn at your pace",
    description:
      "Fit practical training into your schedule and learning goals."
  },
  {
    image:
      "https://static.hsappstatic.net/academy-public-ui/static-1.13112/images/HS_Pictograms_Global_Connection.svg",
    title: "Grow your skills",
    description:
      "Build knowledge you can bring to your role and your sales team."
  }
];

function SalesHubContentTools() {
  return (
    <>
      <main className="sales-hub-content-tools-page">
        <div className="pa-breadcrumb">
          <div className="pa-container">
            <Link to="/">Home</Link>
            <span aria-hidden="true">›</span>
            <Link to="/sales">Sales Hub</Link>
            <span aria-hidden="true">›</span>
            <Link to="/playbooks">Playbooks</Link>
            <span aria-hidden="true">›</span>
            <span>Sales Content Tools</span>
          </div>
        </div>

        <section className="sct-hero">
          <div className="pa-container sct-hero-layout">
            <div className="sct-hero-copy">
              <p className="pa-eyebrow">SALES HUB ACADEMY · LESSON</p>
              <h1>Using Sales Hub's Sales Content Tools</h1>
              <p>
                Set your team up to work efficiently by configuring sales
                content and outreach tools around the process your reps
                follow.
              </p>
              <div className="sct-hero-tags">
                <span>Sales enablement</span>
                <span>Content tools</span>
                <span>Team setup</span>
              </div>
              <a className="pa-button pa-button-primary" href={lessonUrl} target="_blank" rel="noreferrer">
                Explore sales content tool
              </a>
            </div>
            <div className="sct-hero-visual">
              <div className="sct-content-dashboard">
                <div className="sct-dashboard-head">
                  <div><span className="pa-status-dot" />Sales content workspace</div>
                  <span>Team resources</span>
                </div>
                <div className="sct-dashboard-intro">
                  <strong>Tools ready for your process</strong>
                  <small>Keep outreach resources useful and easy to share.</small>
                </div>
                <div className="sct-tool-row"><span>01</span><div><b>Email templates</b><small>Approved messaging for common sales moments</small></div><i>Ready</i></div>
                <div className="sct-tool-row"><span>02</span><div><b>Sales documents</b><small>Current materials for prospect conversations</small></div><i>Shared</i></div>
                <div className="sct-tool-row"><span>03</span><div><b>Playbooks</b><small>Guidance that supports a consistent workflow</small></div><i>Team</i></div>
                <div className="sct-dashboard-footer"><span>Configure</span><span>Organize</span><span>Enable reps</span></div>
              </div>
              <div className="sct-hero-chip">Set up tools → support the sales process</div>
            </div>
          </div>
        </section>

        <section className="sct-overview-section">
          <div className="pa-container sct-overview-layout">
            <div>
              <p className="pa-eyebrow">LESSON OVERVIEW</p>
              <h2>Make sales content practical for the people who use it.</h2>
            </div>
            <div>
              <p>
                Sales Hub includes tools that can help reps prepare and
                communicate with prospects. Managers can make those tools
                easier to adopt by aligning their setup with the team's
                approach and keeping shared content organized.
              </p>
              <p>
                This lesson introduces ways to build out sales content in the
                workspace so reps can find relevant resources and use them
                consistently throughout their process.
              </p>
              <a className="sct-text-link" href={lessonUrl} target="_blank" rel="noreferrer">
                View lesson at Academy <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </section>

        <section className="sct-learning-section">
          <div className="pa-container sct-learning-layout">
            <div className="sct-learning-visual">
              <div className="sct-setup-card">
                <span>TEAM ENABLEMENT CHECKLIST</span>
                <h3>Prepare your content tools</h3>
                {learningPoints.map((point, index) => (
                  <div key={point}>
                    <b>{String(index + 1).padStart(2, "0")}</b>
                    <p>{point}</p>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <p className="pa-eyebrow">WHAT YOU'LL EXPLORE</p>
              <h2>Help reps move faster with a thoughtful setup.</h2>
              <p>
                Learn how sales content tools can support your team's
                day-to-day work. A clear structure helps reps locate suitable
                resources, personalize outreach, and follow agreed processes.
              </p>
              <ul>
                <li>Align shared resources with your team's sales motion.</li>
                <li>Make key content easier to locate and reuse.</li>
                <li>Set up tools so sellers can focus on customer conversations.</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="sct-instructor-section">
          <div className="pa-container sct-instructor-layout">
            <img
              src="https://hubspot-academy.s3.amazonaws.com/prod/content/professors/images/22-19776.jpeg"
              alt="Kyle Jepson, Sales Hub Academy instructor"
              loading="lazy"
            />
            <div>
              <p className="pa-eyebrow">INSTRUCTOR</p>
              <h2>Kyle Jepson</h2>
              <p className="sct-instructor-role">Principal Marketing Evangelist</p>
              <p>
                Kyle teaches sales and CRM topics through Alchemize Technologies Academy,
                including sales software and enablement courses. His lessons
                help teams understand how to use their tools in day-to-day
                work.
              </p>
              <a href={lessonUrl} target="_blank" rel="noreferrer">
                Learn with Academy <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </section>

        <section className="sct-benefits-section">
          <div className="pa-container">
            <div className="sct-section-heading">
              <p className="pa-eyebrow">WHY LEARN WITH ACADEMY?</p>
              <h2>Keep building skills with flexible learning.</h2>
            </div>
            <div className="sct-benefit-grid">
              {academyBenefits.map((benefit) => (
                <article key={benefit.title}>
                  <img src={benefit.image} alt="" loading="lazy" />
                  <h3>{benefit.title}</h3>
                  <p>{benefit.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="sct-cta-section">
          <div className="pa-container">
            <p className="pa-eyebrow">SALES HUB ACADEMY</p>
            <h2>Set up your sales content tools with confidence.</h2>
            <p>
              Open the lesson to view the preview and explore the Academy
              learning material.
            </p>
            <a className="pa-button pa-button-primary" href={lessonUrl} target="_blank" rel="noreferrer">
              Explore sales content tool
            </a>
          </div>
        </section>

        <section className="sct-back-section">
          <div className="pa-container">
            <p>Continue exploring sales content resources.</p>
            <Link to="/playbooks">Back to Playbooks <span aria-hidden="true">→</span></Link>
          </div>
        </section>
      </main>
      <MarketingFooter />
    </>
  );
}

export default SalesHubContentTools;