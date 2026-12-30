import { Link } from "react-router-dom";
import MarketingFooter from "../shared/MarketingFooter";

const reportUrl =
  "https://offers.hubspot.com/sales-trends-report?hubs_content=www.hubspot.com/products/sales/ai-guided-selling&hubs_content-cta=related-resources-1&hubs_signup-url=www.hubspot.com/products/sales/ai-guided-selling&hubs_signup-cta=download-report&wfoid=647421c472.1795542962";

const themes = [
  {
    number: "01",
    title: "AI adoption and readiness",
    description:
      "Explore how sales teams are adopting AI, where they see value, and what foundations help make new tools useful."
  },
  {
    number: "02",
    title: "Changing buyer expectations",
    description:
      "Consider how tighter budgets, longer decisions, and more stakeholders are influencing modern buying journeys."
  },
  {
    number: "03",
    title: "People and process",
    description:
      "See why technology works best when it supports strong sales fundamentals, thoughtful training, and human connection."
  }
];

function SalesTrendReport() {
  return (
    <>
      <main className="sales-trend-report-page">
        <div className="pa-breadcrumb">
          <div className="pa-container">
            <Link to="/">Home</Link>
            <span aria-hidden="true">›</span>
            <Link to="/sales">Sales Hub</Link>
            <span aria-hidden="true">›</span>
            <Link to="/ai-guided-selling">AI Guided Selling</Link>
            <span aria-hidden="true">›</span>
            <span>Sales Trend Report</span>
          </div>
        </div>

        <section className="str-hero">
          <div className="pa-container str-hero-layout">
            <div className="str-hero-copy">
              <p className="pa-eyebrow">RESEARCH REPORT · 2026</p>
              <h1>The state of sales in 2026</h1>
              <p>
                Get a research-backed look at how sales teams are adapting to
                changing buyer expectations, new technology, and evolving
                revenue goals.
              </p>
              <p className="str-hero-detail">
                Alchemize Technologies gathered insights from more than 1,000 sales leaders
                and revenue professionals across B2B and B2C organizations.
              </p>
              <a className="pa-button pa-button-primary" href={reportUrl} target="_blank" rel="noreferrer">
                Get the trends
              </a>
            </div>
            <div className="str-hero-visual">
              <img
                src="https://offers.hubspot.com/hs-fs/hubfs/State%20of%20Sales%20header.png?width=914&height=644&name=State%20of%20Sales%20header.png"
                alt="State of Sales 2026 research report cover"
              />
              <div className="str-report-stamp">
                <span>RESEARCH REPORT</span>
                <strong>Sales outlook 2026</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="str-stat-band" aria-label="Report highlights">
          <div className="pa-container str-stat-layout">
            <div className="str-stat-number">
              <strong>94%</strong>
              <span>of surveyed sales leaders say their teams use AI.</span>
            </div>
            <p>
              Adoption is growing, but teams are still working out how to
              combine new capabilities with the core skills and systems that
              support effective selling.
            </p>
          </div>
        </section>

        <section className="str-overview-section">
          <div className="pa-container str-overview-layout">
            <div>
              <p className="pa-eyebrow">SALES TRANSFORMATION IS UNDERWAY</p>
              <h2>Understand the forces reshaping how teams sell.</h2>
            </div>
            <div className="str-overview-copy">
              <p>
                Buyers are navigating more choices and bringing more voices
                into purchase decisions. At the same time, sales organizations
                are experimenting with AI to improve productivity and support
                better customer conversations.
              </p>
              <p>
                This report explores the opportunities and friction points
                behind those changes, helping sales leaders consider whether
                their tools, processes, and teams are ready for what comes
                next.
              </p>
            </div>
          </div>
        </section>

        <section className="str-themes-section">
          <div className="pa-container">
            <div className="str-section-heading">
              <p className="pa-eyebrow">INSIDE THE REPORT</p>
              <h2>Three important themes for today's sales leaders.</h2>
            </div>
            <div className="str-theme-grid">
              {themes.map((theme) => (
                <article className="str-theme-card" key={theme.number}>
                  <span>{theme.number}</span>
                  <h3>{theme.title}</h3>
                  <p>{theme.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="str-buyer-section">
          <div className="pa-container str-buyer-layout">
            <div className="str-buyer-copy">
              <p className="pa-eyebrow">BUYING IS GETTING MORE COMPLEX</p>
              <h2>Meet higher expectations with a clearer view of the buyer.</h2>
              <p>
                Sales teams are working through longer evaluations, careful
                spending, and decisions shaped by multiple stakeholders.
                Strong preparation and relevant conversations can help
                organizations respond to those realities.
              </p>
              <a className="str-text-link" href={reportUrl} target="_blank" rel="noreferrer">
                Explore the report <span aria-hidden="true">→</span>
              </a>
            </div>
            <img
              src="https://offers.hubspot.com/hs-fs/hubfs/Screenshot%202026-06-30%20at%2010.13.21%20AM.png?width=1080&height=290&name=Screenshot%202026-06-30%20at%2010.13.21%20AM.png"
              alt="Report graphic illustrating changing buyer behavior"
              loading="lazy"
            />
          </div>
        </section>

        <section className="str-cta-section">
          <div className="pa-container str-cta-layout">
            <img
              src="https://offers.hubspot.com/hs-fs/hubfs/HS_Pictograms_Target2_500px.png?width=567&height=567&name=HS_Pictograms_Target2_500px.png"
              alt=""
              loading="lazy"
            />
            <div>
              <p className="pa-eyebrow">INSIGHT FOR YOUR NEXT SALES STRATEGY</p>
              <h2>Explore the data behind the changing sales landscape.</h2>
              <p>
                Read the report for perspectives and practical insights from
                sales professionals navigating the next era of growth.
              </p>
              <a className="pa-button pa-button-primary" href={reportUrl} target="_blank" rel="noreferrer">
                Get the trends
              </a>
            </div>
          </div>
        </section>

        <section className="str-back-section">
          <div className="pa-container">
            <p>Continue exploring AI-guided selling resources.</p>
            <Link to="/ai-guided-selling">Back to AI Guided Selling <span aria-hidden="true">→</span></Link>
          </div>
        </section>
      </main>
      <MarketingFooter />
    </>
  );
}

export default SalesTrendReport;