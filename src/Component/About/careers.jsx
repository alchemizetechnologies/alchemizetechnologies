import { Link } from "react-router-dom";

const waysOfWorking = [
  ["Customer-minded", "Keep the needs and experiences of customers in view when making decisions."],
  ["Curious by default", "Ask thoughtful questions, learn from feedback, and stay open to better approaches."],
  ["Thoughtful collaboration", "Share context, respect different perspectives, and make progress together."],
];

export default function Careers() {
  return (
    <main className="about-page">
      <section className="about-hero">
        <div className="about-wrap about-hero-grid">
          <div>
            <p className="about-eyebrow">Careers at Alchemize Technologies</p>
            <h1>Bring your ideas. Keep growing.</h1>
            <p className="about-lead">Join people who care about useful technology, thoughtful teamwork, and making customer experiences better.</p>
            <a className="about-btn" href="#career-interest">Explore opportunities</a>
          </div>
          <div className="about-hero-art about-career-art" aria-hidden="true"><span>01</span><strong>Ideas become impact</strong><small>Bring curiosity to the work.</small></div>
        </div>
      </section>

      <section className="about-wrap about-section">
        <p className="about-eyebrow">Our purpose</p>
        <h2>Build technology that makes work more human.</h2>
        <p className="about-copy">We bring product thinking, customer understanding, and practical problem-solving together. Every role can contribute to a better experience for the people who use our tools.</p>
      </section>

      <section className="about-section about-tint">
        <div className="about-wrap">
          <p className="about-eyebrow">How we work</p>
          <h2>A place to contribute and learn</h2>
          <div className="about-grid">
            {waysOfWorking.map(([title, copy], index) => <article className="about-card" key={title}><span className={`about-mark about-mark-${index + 1}`}>{index + 1}</span><h3>{title}</h3><p>{copy}</p></article>)}
          </div>
        </div>
      </section>

      <section className="about-wrap about-section" id="career-interest">
        <div className="about-career-panel">
          <div><p className="about-eyebrow">Find your next step</p><h2>Interested in working with us?</h2><p>Reach out with a short introduction, the kind of work you enjoy, and how you think you could contribute. Our team can share current opportunities when available.</p></div>
          <Link className="about-btn" to="/contact-us">Contact us about careers</Link>
        </div>
      </section>
    </main>
  );
}
