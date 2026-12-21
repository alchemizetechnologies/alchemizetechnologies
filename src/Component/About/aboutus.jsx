import { Link } from "react-router-dom";

const principles = [
  ["Start with people", "Understand the people behind every customer relationship and the work they need to get done."],
  ["Make complexity clearer", "Bring useful information and everyday tools together so teams can make confident decisions."],
  ["Improve through learning", "Build, listen, and refine with a focus on practical progress over unnecessary complexity."],
];

const offerings = [
  ["Marketing", "Plan campaigns, create useful content, and understand how audiences engage.", "/marketing"],
  ["Sales", "Keep customer conversations and sales activity organized in one workflow.", "/sales"],
  ["Service", "Give support teams the context they need to help customers effectively.", "/service"],
];

export default function AboutUs() {
  return (
    <main className="about-page">
      <section className="about-hero">
        <div className="about-wrap about-hero-grid">
          <div>
            <p className="about-eyebrow">About Alchemize Technologies</p>
            <h1>Technology should help people do their best work.</h1>
            <p className="about-lead">We create connected tools and practical resources that help organizations build better customer relationships and make everyday work clearer.</p>
            <Link className="about-btn" to="/contact-us">Get to know us</Link>
          </div>
          <div className="about-hero-art" aria-hidden="true"><span>A</span><strong>People-first technology</strong><small>Connected tools. Clearer work.</small></div>
        </div>
      </section>

      <section className="about-wrap about-section">
        <p className="about-eyebrow">Our mission</p>
        <h2>Help teams grow through better customer experiences.</h2>
        <p className="about-copy">Sustainable growth starts with understanding customers. Our aim is to make the systems, information, and guidance teams use more connected, so they can focus on useful conversations and lasting results.</p>
      </section>

      <section className="about-section about-tint">
        <div className="about-wrap">
          <p className="about-eyebrow">How we think</p>
          <h2>Designed around useful progress</h2>
          <div className="about-grid">
            {principles.map(([title, copy], index) => <article className="about-card" key={title}><span className={`about-mark about-mark-${index + 1}`}>{index + 1}</span><h3>{title}</h3><p>{copy}</p></article>)}
          </div>
        </div>
      </section>

      <section className="about-wrap about-section">
        <div className="about-heading-row"><div><p className="about-eyebrow">What we build</p><h2>Tools for connected customer work</h2></div><p>Explore the areas where our platform helps teams plan, engage, and support customers.</p></div>
        <div className="about-grid">
          {offerings.map(([title, copy, path]) => <article className="about-card about-product-card" key={title}><span className="about-product-icon" aria-hidden="true">{title.charAt(0)}</span><h3>{title}</h3><p>{copy}</p><Link to={path}>Explore {title} <span aria-hidden="true">→</span></Link></article>)}
        </div>
      </section>

      <section className="about-cta">
        <div className="about-wrap about-cta-inner"><div><h2>Let's make customer work better.</h2><p>Tell us about your organization and what you want to improve.</p></div><Link className="about-btn about-btn-light" to="/contact-us">Contact our team</Link></div>
      </section>
    </main>
  );
}
