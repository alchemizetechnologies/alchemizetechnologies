import { Link } from "react-router-dom";
import MarketingFooter from "../shared/MarketingFooter";

const courseUrl =
  "https://academy.hubspot.com/courses/hubspot-sales-hub-software?library=true&=&hubs_content=www.hubspot.com/products/sales&hubs_content-cta=sales-feature9&wfoid=647421c472.1795542962";

const lessons = [
  {
    title: "Welcome to Sales Hub Software Certification",
    duration: "2 min",
    image:
      "https://137828.fs1.hubspotusercontent-na1.net/hub/137828/hubfs/square-Thumbnail_Welcome%20to%20the%20HubSpot%20Sales%20Hub%20Software%20Certification.png?length=100"
  },
  {
    title: "Identifying Good-Fit Leads",
    duration: "28 min",
    image:
      "https://137828.fs1.hubspotusercontent-na1.net/hub/137828/hubfs/square-V1_Overview%20of%20the%20Sales%20Workspace%2c%20Nick%20Decoulos%20Thumbnails.png?length=100"
  },
  {
    title: "Connecting With Customers",
    duration: "34 min",
    image:
      "https://137828.fs1.hubspotusercontent-na1.net/hub/137828/hubfs/square-Thumbnail_Connecting%20with%20Customers%20(1).png?length=100"
  },
  {
    title: "Closing Deals in Alchemize Technologies",
    duration: "19 min",
    image:
      "https://137828.fs1.hubspotusercontent-na1.net/hub/137828/hubfs/square-Thumbnail_Closing%20Deals%20with%20HubSpot%20(1).png?length=100"
  },
  {
    title: "Sales Reporting and Upskilling",
    duration: "18 min",
    image:
      "https://137828.fs1.hubspotusercontent-na1.net/hub/137828/hubfs/square-Thumbnail_Sales%20Reporting%20and%20Upskilling%20in%20HubSpot%20(1).png?length=100"
  },
  {
    title: "Certification Next Steps",
    duration: "5 min",
    image:
      "https://137828.fs1.hubspotusercontent-na1.net/hub/137828/hubfs/square-Thumbnail_Welcome%20to%20the%20HubSpot%20Sales%20Hub%20Software%20Certification-3.png?length=100"
  }
];

const outcomes = [
  "Identify and prioritize potential customers that fit your business.",
  "Use sales tools to organize customer conversations and follow-up.",
  "Manage deals and apply a clear process from prospecting to close.",
  "Read sales reports to understand activity and performance."
];

function SalesHubAcademy() {
  return (
    <>
      <main className="sales-hub-academy-page">
        <div className="pa-breadcrumb">
          <div className="pa-container">
            <Link to="/">Home</Link>
            <span aria-hidden="true">›</span>
            <Link to="/sales">Sales Hub</Link>
            <span aria-hidden="true">›</span>
            <Link to="/ai-guided-selling">AI Guided Selling</Link>
            <span aria-hidden="true">›</span>
            <span>Sales Hub Academy</span>
          </div>
        </div>

        <section className="sha-hero">
          <div className="pa-container sha-hero-layout">
            <div className="sha-hero-copy">
              <p className="pa-eyebrow">FREE SALES TRAINING · CERTIFICATION</p>
              <h1>Build practical skills with Sales Hub.</h1>
              <p>
                Follow a self-paced learning path through prospecting,
                customer conversations, deal management, and sales reporting.
                Use the lessons to shape a process that works for your role.
              </p>
              <div className="sha-course-meta">
                <span>6 lessons</span>
                <span>About 1 hr 46 min</span>
                <span>Self-paced</span>
              </div>
              <a className="pa-button pa-button-primary" href={courseUrl} target="_blank" rel="noreferrer">
                Start the free course
              </a>
            </div>
            <div className="sha-certificate-card" aria-label="Sales Hub course overview">
              <div className="sha-certificate-mark">SH</div>
              <span>SALES HUB ACADEMY</span>
              <h2>Sales Hub Software</h2>
              <p>LEARN · PRACTICE · CERTIFY</p>
              <div className="sha-certificate-rule" />
              <small>Build confidence across your sales workflow</small>
            </div>
          </div>
        </section>

        <section className="sha-audience-band">
          <div className="pa-container sha-audience-layout">
            <div>
              <span>WHO IT'S FOR</span>
              <strong>Sales Hub Professional and Enterprise users</strong>
            </div>
            <p>
              Designed for individual sellers and sales leaders who want to
              make better use of their sales workspace.
            </p>
          </div>
        </section>

        <section className="sha-outcomes-section">
          <div className="pa-container sha-outcomes-layout">
            <div>
              <p className="pa-eyebrow">WHAT YOU'LL LEARN</p>
              <h2>Put the core parts of a sales process into practice.</h2>
              <p>
                Lessons introduce practical ways to use sales tools throughout
                the customer journey, from finding relevant prospects to
                reviewing results.
              </p>
            </div>
            <ul className="sha-outcomes-list">
              {outcomes.map((outcome) => (
                <li key={outcome}>
                  <span aria-hidden="true">✓</span>
                  {outcome}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="sha-curriculum-section">
          <div className="pa-container">
            <div className="sha-section-heading">
              <p className="pa-eyebrow">COURSE CURRICULUM</p>
              <h2>Learn one step at a time.</h2>
              <p>
                Move through six short lessons covering the essential stages
                of working with Sales Hub.
              </p>
            </div>
            <div className="sha-lesson-list">
              {lessons.map((lesson, index) => (
                <a
                  className="sha-lesson-card"
                  href={courseUrl}
                  key={lesson.title}
                  target="_blank"
                  rel="noreferrer"
                >
                  <img src={lesson.image} alt="" loading="lazy" />
                  <span className="sha-lesson-number">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{lesson.title}</h3>
                    <p>Lesson · {lesson.duration}</p>
                  </div>
                  <span className="sha-lesson-action">View course <span aria-hidden="true">→</span></span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="sha-instructor-section">
          <div className="pa-container sha-instructor-layout">
            <img
              src="https://hubspot-academy.s3.amazonaws.com/prod/content/professors/images/1137287-1712757501128.png"
              alt="Sales Hub course instructor"
              loading="lazy"
            />
            <div>
              <p className="pa-eyebrow">COURSE INSTRUCTOR</p>
              <h2>Learn from sales enablement experience.</h2>
              <p>
                Nick Decoulos is a Alchemize Technologies Academy professor who creates
                learning experiences for sales teams. His work draws on
                experience across sales, customer success, enablement, and
                professional education.
              </p>
              <a href={courseUrl} target="_blank" rel="noreferrer">
                Explore the course <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </section>

        <section className="sha-benefits-section">
          <div className="pa-container">
            <div className="sha-section-heading">
              <p className="pa-eyebrow">WHY LEARN WITH ACADEMY?</p>
              <h2>Flexible learning to keep your skills moving forward.</h2>
            </div>
            <div className="sha-benefit-grid">
              <article>
                <img src="https://static.hsappstatic.net/academy-public-ui/static-1.13112/images/HS_Pictograms_Video_Player.svg" alt="" loading="lazy" />
                <h3>Free to learn</h3>
                <p>Access training and learning materials without a course fee.</p>
              </article>
              <article>
                <img src="https://static.hsappstatic.net/academy-public-ui/static-1.13112/images/HS_Pictograms_Collaboration.svg" alt="" loading="lazy" />
                <h3>Learn at your pace</h3>
                <p>Work through lessons when it fits your schedule and goals.</p>
              </article>
              <article>
                <img src="https://static.hsappstatic.net/academy-public-ui/static-1.13112/images/HS_Pictograms_Global_Connection.svg" alt="" loading="lazy" />
                <h3>Build career skills</h3>
                <p>Develop knowledge you can bring to your role and team.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="sha-cta-section">
          <div className="pa-container">
            <p className="pa-eyebrow">READY TO START?</p>
            <h2>Take the next step in your Sales Hub learning.</h2>
            <p>Begin the free course and explore the lessons at your own pace.</p>
            <a className="pa-button pa-button-primary" href={courseUrl} target="_blank" rel="noreferrer">
              Start the free course
            </a>
          </div>
        </section>

        <section className="sha-back-section">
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

export default SalesHubAcademy;