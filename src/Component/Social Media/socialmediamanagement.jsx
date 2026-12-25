import { Link } from "react-router-dom";
import MarketingFooter from "../shared/MarketingFooter";

const features = [
  ["Connect Accounts", "Link Facebook & Instagram", "/connect-account"],
  ["AI Content Studio", "Generate text, images & videos", "/ai-content-studio"],
  ["Content Calendar", "Plan and schedule content"],
  ["Content Publishing", "Posts, reels, videos & stories"],
  ["Campaign Manager", "Manage schedules & budgets"],
  ["AI Optimization", "Improve campaign performance"],
  ["Lead Capture", "Capture and organize leads"],
  ["Social Monitoring", "Monitor social media activity"],
  ["Analytics", "Track growth and engagement"],
];

const steps = [
  ["Create your account", "Register and complete customer onboarding."],
  ["Connect your social accounts", "Connect Facebook and Instagram securely."],
  ["Create your content", "Upload your own content or generate content using AI."],
  ["Schedule and publish", "Schedule posts, reels, stories and campaigns."],
  ["Analyze and grow", "Monitor engagement, capture leads and optimize campaigns."],
];

function SocialMediaManagement() {
  return (
    <>
      <main className="social-management-page">
        <section className="sm-hero">
          <div className="sm-container sm-hero-layout">
            <div className="sm-hero-copy">
              <p className="sm-eyebrow">AI-POWERED SOCIAL MEDIA MANAGEMENT</p>
              <h1>Create. Schedule. Publish. Grow.</h1>
              <p>
                Manage Facebook and Instagram, create AI-powered content,
                automate campaigns and track your performance - all from one platform.
              </p>
              <div className="sm-actions">
                <Link className="sm-button sm-button-primary" to="/signup">Get Started</Link>
                <a className="sm-button sm-button-secondary" href="#features">Explore Features</a>
              </div>
            </div>

            <div className="sm-hero-visual">
              <div className="sm-post-preview" aria-label="Social media platform preview">
                <div className="sm-post-top">
                  <span className="sm-avatar">A</span>
                  <div><strong>Alchemize Technologies</strong><small>Social content workspace</small></div>
                  <span className="sm-post-menu">•••</span>
                </div>
                <p>Facebook and Instagram publishing, AI content, campaigns and analytics from one shared workspace.</p>
                <div className="sm-post-tags"><span>Facebook</span><span>Instagram</span></div>
              </div>
              <div className="sm-visual-caption">
                <span>AI-POWERED WORKSPACE</span>
                <strong>Create, schedule and publish</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="sm-platform-band" aria-label="Social channels">
          <div className="sm-container sm-platform-content">
            <p>CONNECT THE CHANNELS YOUR AUDIENCE USES</p>
            <div><span>Facebook</span><span>Instagram</span></div>
          </div>
        </section>

        <section className="sm-section" id="features">
          <div className="sm-container">
            <div className="sm-section-heading">
              <p className="sm-eyebrow">PLATFORM FEATURES</p>
              <h2>Everything you need to grow online</h2>
            </div>
            <div className="sm-resource-grid">
              {features.map(([title, description, href]) => (
                <article className="sm-resource-card" key={title}>
                  <span>FEATURE</span>
                  <h3>
                    {href ? <Link to={href}>{title}</Link> : title}
                  </h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="sm-section sm-publish-section">
          <div className="sm-container sm-feature-layout">
            <div className="sm-feature-copy">
              <p className="sm-eyebrow">CUSTOMER WORKSPACE</p>
              <h2>Everything a customer needs in one place</h2>
              <p>Customers can complete onboarding, manage access and plan social content through a dedicated workspace.</p>
              <ul className="sm-check-list">
                <li>Customer Onboarding</li>
                <li>Manual Onboarding Form</li>
                <li>AI Usage &amp; Quota</li>
                <li>Content Library</li>
              </ul>
            </div>
            <div className="sm-calendar-visual" aria-label="Customer workspace preview">
              <div className="sm-calendar-header"><strong>Customer workspace</strong><span>Demo preview</span></div>
              <div className="sm-calendar-posts">
                <span>Onboarding</span><span>AI quota</span><span>Content library</span>
              </div>
            </div>
          </div>
        </section>

        <section className="sm-section" aria-labelledby="dashboard-preview">
          <div className="sm-container">
            <div className="sm-section-heading">
              <p className="sm-eyebrow">2. DASHBOARD PREVIEW BEFORE LOGIN</p>
              <h2 id="dashboard-preview">Social Media Dashboard</h2>
              <p>Demo preview</p>
            </div>

            <div className="sm-calendar-visual">
              <div className="sm-calendar-header">
                <strong>Overview</strong>
                <span>Demo preview</span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "12px", marginTop: "20px" }}>
                <article style={{ border: "1px solid #e4e0d9", borderRadius: "8px", padding: "16px" }}><small>Total Reach</small><h3>24.8K</h3><span style={{ color: "#16806a" }}>+12.5%</span></article>
                <article style={{ border: "1px solid #e4e0d9", borderRadius: "8px", padding: "16px" }}><small>Engagement</small><h3>8.4%</h3><span style={{ color: "#16806a" }}>+2.1%</span></article>
                <article style={{ border: "1px solid #e4e0d9", borderRadius: "8px", padding: "16px" }}><small>Published Posts</small><h3>126</h3><span style={{ color: "#16806a" }}>+18 posts</span></article>
                <article style={{ border: "1px solid #e4e0d9", borderRadius: "8px", padding: "16px" }}><small>Leads Generated</small><h3>342</h3><span style={{ color: "#16806a" }}>+24%</span></article>
              </div>

              <div className="sm-feature-layout" style={{ marginTop: "20px", gridTemplateColumns: "1.5fr 0.8fr" }}>
                <div className="sm-report-visual">
                  <div className="sm-report-header"><span>Social media performance</span></div>
                  <div className="sm-report-chart"><i /><i /><i /><i /><i /><i /><i /></div>
                  <div className="sm-report-legend"><span>Facebook</span><span>Instagram</span></div>
                </div>
                <div className="sm-listening-visual">
                  <div className="sm-listening-header"><span>Connected Accounts</span></div>
                  <div className="sm-listening-row"><span>Facebook Page</span><strong>Connected</strong></div>
                  <div className="sm-listening-row"><span>Instagram Business</span><strong>Connected</strong></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="sm-section sm-report-section" id="how-it-works">
          <div className="sm-container">
            <div className="sm-section-heading">
              <p className="sm-eyebrow">3. HOW IT WORKS</p>
              <h2>One simple workflow from account to growth</h2>
            </div>
            <div className="sm-step-grid" style={{ gridTemplateColumns: "repeat(5, minmax(0, 1fr))" }}>
              {steps.map(([title, description], index) => (
                <article className="sm-step-card" key={title}>
                  <span className="sm-step-number">{String(index + 1).padStart(2, "0")}</span>
                  <h3 style={{ marginTop: "20px" }}>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="sm-final-cta">
          <div className="sm-container">
            <p className="sm-eyebrow">4. COMPLETE WEBSITE FLOW</p>
            <h2>Ready to create, schedule and grow?</h2>
            <p>Start with your account, connect social channels and build a complete social media workflow.</p>
            <Link className="sm-button sm-button-primary" to="/signup">Get Started</Link>
          </div>
        </section>
      </main>
      <MarketingFooter />
    </>
  );
}

export default SocialMediaManagement;
