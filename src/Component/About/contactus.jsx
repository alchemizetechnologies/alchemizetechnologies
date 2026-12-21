import { Link } from "react-router-dom";

const contactOptions = [
  ["Talk to Sales", "Discuss your goals, explore the platform, or ask about a solution for your organization.", "/contact"],
  ["Get Customer Support", "Find help with an existing product, account, or customer experience.", "/customer-support"],
  ["Explore Partnerships", "Tell us how your organization would like to collaborate with Alchemize Technologies.", "/solution-partner-program"],
];

export default function ContactUs() {
  return (
    <main className="about-page">
      <section className="about-hero">
        <div className="about-wrap about-hero-grid">
          <div>
            <p className="about-eyebrow">Contact Alchemize Technologies</p>
            <h1>How can we help?</h1>
            <p className="about-lead">Choose the right team for your question and we'll help you find a useful next step.</p>
          </div>
          <div className="about-hero-art about-contact-art" aria-hidden="true"><span>Hi</span><strong>Start a conversation</strong><small>We're ready to listen.</small></div>
        </div>
      </section>

      <section className="about-wrap about-section">
        <p className="about-eyebrow">Get in touch</p>
        <h2>Choose what you need</h2>
        <div className="about-grid">
          {contactOptions.map(([title, copy, path]) => <article className="about-card about-contact-card" key={title}><span className="about-product-icon" aria-hidden="true">{title.charAt(0)}</span><h3>{title}</h3><p>{copy}</p><Link className="about-card-link" to={path}>Continue <span aria-hidden="true">→</span></Link></article>)}
        </div>
      </section>

      <section className="about-section about-tint">
        <div className="about-wrap about-contact-note">
          <div><p className="about-eyebrow">Not sure where to start?</p><h2>Tell us what you're looking for.</h2></div>
          <p>Use the contact option that best matches your question. If you need help with an existing account, start with Customer Support; for product and business inquiries, choose Talk to Sales.</p>
          <Link className="about-btn" to="/contact">Contact Sales</Link>
        </div>
      </section>
    </main>
  );
}
