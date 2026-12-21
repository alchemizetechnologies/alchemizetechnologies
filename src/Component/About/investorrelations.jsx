import { Link } from "react-router-dom";

export default function InvestorRelations() {
  return (
    <main className="about-page">
      <section className="about-hero">
        <div className="about-wrap about-hero-grid">
          <div>
            <p className="about-eyebrow">Company information</p>
            <h1>Investor Relations</h1>
            <p className="about-lead">Information for people interested in Alchemize Technologies, our direction, and the work we're building.</p>
            <a className="about-btn" href="#investor-information">View information</a>
          </div>
          <div className="about-hero-art about-investor-art" aria-hidden="true"><span>↗</span><strong>Long-term perspective</strong><small>Clarity · responsibility · progress</small></div>
        </div>
      </section>

      <section className="about-wrap about-section" id="investor-information">
        <p className="about-eyebrow">About the company</p>
        <h2>Building for durable customer value</h2>
        <p className="about-copy">Alchemize Technologies focuses on connected software and resources that help organizations improve customer-facing work. Our approach is grounded in practical product development, responsible communication, and a long-term view of customer needs.</p>
      </section>

      <section className="about-section about-tint">
        <div className="about-wrap about-grid">
          <article className="about-card"><span className="about-mark about-mark-1">01</span><h3>Company updates</h3><p>Material company announcements and updates will be shared here when they are ready for public release.</p></article>
          <article className="about-card"><span className="about-mark about-mark-2">02</span><h3>Financial information</h3><p>No market data or financial statements are presented on this page. Please contact our team with formal information requests.</p></article>
          <article className="about-card"><span className="about-mark about-mark-3">03</span><h3>Investor inquiries</h3><p>For questions related to the company, reach out through our contact page and include the nature of your inquiry.</p></article>
        </div>
      </section>

      <section className="about-wrap about-section">
        <div className="about-career-panel">
          <div><p className="about-eyebrow">Questions for our team?</p><h2>Start with a direct conversation.</h2><p>Send your inquiry through our contact page so we can direct it appropriately.</p></div>
          <Link className="about-btn" to="/contact-us">Contact Alchemize</Link>
        </div>
      </section>
    </main>
  );
}
