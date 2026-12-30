import { Link } from "react-router-dom";
import MarketingFooter from "../shared/MarketingFooter";

const lessonUrl =
  "https://academy.hubspot.com/lessons/prospecting-in-hubspot-part-1-identifying-good-fit-leads?hubs_content=www.hubspot.com/products/sales&hubs_content-cta=sales-feature9&wfoid=647421c472.1795542962";

const learningOutcomes = [
  "Understand how the sales workspace supports prospecting work.",
  "Add contacts to your CRM and keep records organized.",
  "Recognize how leads connect with contacts and other CRM records.",
  "Use lead views and automation tools to support a consistent process."
];

const audience = [
  "Business development representatives",
  "Sales representatives and account executives",
  "Sales managers"
];

function ProspectingCourse() {
  return (
    <>
      <main className="prospecting-course-page">
        <div className="pa-breadcrumb">
          <div className="pa-container">
            <Link to="/">Home</Link>
            <span aria-hidden="true">›</span>
            <Link to="/sales">Sales Hub</Link>
            <span aria-hidden="true">›</span>
            <Link to="/ai-guided-selling">AI Guided Selling</Link>
            <span aria-hidden="true">›</span>
            <span>Identifying Good-Fit Leads</span>
          </div>
        </div>

        <section className="spc-hero">
          <div className="pa-container spc-hero-layout">
            <div className="spc-hero-copy">
              <p className="pa-eyebrow">SALES HUB ACADEMY · LESSON</p>
              <h1>Identifying Good-Fit Leads</h1>
              <p>
                Learn ways to find, organize, and review prospects that are a
                stronger match for your business, using a clear workflow and
                the sales tools available to your team.
              </p>
              <div className="spc-hero-tags">
                <span>Sales prospecting</span>
                <span>Lead management</span>
                <span>Sales automation</span>
              </div>
              <a className="pa-button pa-button-primary" href={lessonUrl} target="_blank" rel="noreferrer">
                Open lesson
              </a>
            </div>
            <div className="spc-hero-visual">
              <img
                src="https://137828.fs1.hubspotusercontent-na1.net/hub/137828/hubfs/square-V1_Overview%20of%20the%20Sales%20Workspace%2c%20Nick%20Decoulos%20Thumbnails.png?length=100"
                alt="Sales workspace course lesson thumbnail"
              />
              <div className="spc-preview-overlay">
                <span aria-hidden="true">▶</span>
                <strong>Lesson preview</strong>
                <small>Continue to Academy to watch</small>
              </div>
            </div>
          </div>
        </section>

        <section className="spc-audience-band">
          <div className="pa-container">
            <p className="pa-eyebrow">WHO THIS LESSON IS FOR</p>
            <div className="spc-audience-list">
              {audience.map((role) => <span key={role}>{role}</span>)}
            </div>
          </div>
        </section>

        <section className="spc-outcomes-section">
          <div className="pa-container spc-outcomes-layout">
            <div>
              <p className="pa-eyebrow">WHAT YOU'LL LEARN</p>
              <h2>Make prospecting more focused and repeatable.</h2>
              <p>
                Good-fit lead identification starts with knowing where to
                look and how to keep useful information organized. This lesson
                covers the concepts and tools that help support that work.
              </p>
            </div>
            <ul>
              {learningOutcomes.map((outcome) => (
                <li key={outcome}>
                  <span aria-hidden="true">✓</span>
                  {outcome}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="spc-lesson-section">
          <div className="pa-container spc-lesson-layout">
            <div className="spc-lesson-graphic">
              <div className="spc-lead-card">
                <span>PROSPECT REVIEW</span>
                <strong>Does this lead fit?</strong>
                <div><i /> Relevant role</div>
                <div><i /> Business need</div>
                <div><i /> Useful next step</div>
              </div>
            </div>
            <div>
              <p className="pa-eyebrow">LESSON OVERVIEW</p>
              <h2>Spend more time with prospects who are a strong match.</h2>
              <p>
                Explore how contacts and leads are represented in a CRM, ways
                to add and organize records, and how to review prospects in a
                sales workspace. The lesson also introduces automation
                options that can help reduce repetitive lead management work.
              </p>
              <a className="spc-text-link" href={lessonUrl} target="_blank" rel="noreferrer">
                View lesson at Academy <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </section>

        <section className="spc-instructor-section">
          <div className="pa-container spc-instructor-layout">
            <img
              src="https://hubspot-academy.s3.amazonaws.com/prod/content/professors/images/1137287-1712757501128.png"
              alt="Nick Decoulos, Sales Hub Academy instructor"
              loading="lazy"
            />
            <div>
              <p className="pa-eyebrow">INSTRUCTOR</p>
              <h2>Nick Decoulos</h2>
              <p>
                Nick teaches sales enablement and customer-focused selling
                through Alchemize Technologies Academy. His professional background includes
                sales, customer success, and sales education.
              </p>
              <a href={lessonUrl} target="_blank" rel="noreferrer">
                Learn with Academy <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </section>

        <section className="spc-related-section">
          <div className="pa-container spc-related-layout">
            <div>
              <p className="pa-eyebrow">CONTINUE LEARNING</p>
              <h2>Part of the Sales Hub Software course.</h2>
              <p>
                This lesson is included in a broader learning path covering
                prospecting, customer conversations, deal progress, and
                reporting.
              </p>
            </div>
            <Link className="spc-course-card" to="/sales-hub-academy">
              <img
                src="https://137828.fs1.hubspotusercontent-na1.net/hub/137828/hubfs/rectangle-V1_Overview%20of%20the%20Sales%20Workspace%2c%20Nick%20Decoulos%20Thumbnails-2.png?length=400"
                alt=""
                loading="lazy"
              />
              <span>SALES HUB ACADEMY</span>
              <strong>Explore the full course</strong>
              <small>Certification · About 2 hours</small>
            </Link>
          </div>
        </section>

        <section className="spc-cta-section">
          <div className="pa-container">
            <p className="pa-eyebrow">TAKE THE LESSON</p>
            <h2>Build a stronger foundation for prospecting.</h2>
            <p>Open the Academy lesson to view the preview and course materials.</p>
            <a className="pa-button pa-button-primary" href={lessonUrl} target="_blank" rel="noreferrer">
              Open lesson
            </a>
          </div>
        </section>

        <section className="spc-back-section">
          <div className="pa-container">
            <p>More guidance for your sales workflow.</p>
            <Link to="/ai-guided-selling">Back to AI Guided Selling <span aria-hidden="true">→</span></Link>
          </div>
        </section>
      </main>
      <MarketingFooter />
    </>
  );
}

export default ProspectingCourse;