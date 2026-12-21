import { Link } from "react-router-dom";

const leadershipAreas = [
  ["Company direction", "Sets priorities and helps the organization stay focused on its long-term purpose."],
  ["Product and technology", "Guides product decisions, engineering quality, and the evolution of our platform."],
  ["Customer and operations", "Connects customer needs with the teams and processes that support them."],
];

export default function ManagementTeam() {
  return (
    <main className="about-page">
      <section className="about-hero">
        <div className="about-wrap about-hero-grid">
          <div>
            <p className="about-eyebrow">People behind the work</p>
            <h1>Management Team</h1>
            <p className="about-lead">Learn about the leadership responsibilities that help guide Alchemize Technologies and the work we do for customers.</p>
            <a className="about-btn" href="#leadership-approach">Explore leadership</a>
          </div>
          <div className="about-hero-art about-team-art" aria-hidden="true"><span>AT</span><strong>Leadership through collaboration</strong><small>Shared focus. Clear ownership.</small></div>
        </div>
      </section>

      <section className="about-wrap about-section" id="leadership-approach">
        <p className="about-eyebrow">A connected leadership team</p>
        <h2>Different perspectives, one customer focus</h2>
        <p className="about-copy">Our leadership responsibilities span company direction, product development, technology, customer experience, and operations. These areas work together to keep our decisions grounded in customer needs and responsible execution.</p>
        <div className="about-grid">
          {leadershipAreas.map(([title, copy], index) => <article className="about-card" key={title}><span className={`about-mark about-mark-${index + 1}`}>{index + 1}</span><h3>{title}</h3><p>{copy}</p></article>)}
        </div>
      </section>

      <section className="about-section about-tint">
        <div className="about-wrap about-team-note">
          <div><p className="about-eyebrow">Leadership profiles</p><h2>Meet the people guiding our work</h2><p>Individual biographies and portraits will be added when verified company information is available.</p></div>
          <div className="about-profile-placeholder" aria-hidden="true"><span>AT</span><strong>Alchemize Technologies</strong><small>Leadership profiles</small></div>
        </div>
      </section>

      <section className="about-wrap about-section about-last-section">
        <div className="about-callout"><h2>Want to learn more about our company?</h2><p>Explore our mission or get in touch with the Alchemize Technologies team.</p><div className="about-actions"><Link className="about-btn" to="/about-us">About Us</Link><Link className="about-btn about-btn-outline" to="/contact-us">Contact Us</Link></div></div>
      </section>
    </main>
  );
}
