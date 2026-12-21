import { Link } from "react-router-dom";

const benefits = [
  ["Deliver with confidence", "Use practical guidance and shared delivery resources to plan stronger client engagements."],
  ["Build your expertise", "Develop skills across CRM, marketing, sales, service, and AI-enabled workflows."],
  ["Grow through collaboration", "Connect with a community of service teams and explore opportunities to work together."],
];

const steps = [
  ["Tell us about your team", "Share your services, experience, and the customers you help."],
  ["Plan your partnership", "We'll discuss program fit, enablement needs, and a useful starting path."],
  ["Build and improve", "Use the available resources to deliver customer outcomes and keep developing your practice."],
];

export function PartnerProgramPage({ title, eyebrow, description, benefits: programBenefits, fit, steps: programSteps, faqs, art }) {
  return (
    <main className="partner-page">
      <section className="partner-hero">
        <div className="partner-wrap partner-hero-grid">
          <div className="partner-hero-copy">
            <p className="partner-eyebrow">{eyebrow}</p>
            <h1>{title}</h1>
            <p className="partner-lead">{description}</p>
            <div className="partner-actions">
              <Link className="partner-btn" to="/contact">Talk to our team</Link>
              <a className="partner-btn partner-btn-outline" href="#program-overview">Explore the program</a>
            </div>
          </div>
          <div className="partner-hero-art" aria-hidden="true">
            <span>{art.icon}</span>
            <strong>{art.title}</strong>
            <small>{art.caption}</small>
          </div>
        </div>
      </section>

      <nav className="partner-subnav" aria-label={`${title} sections`}>
        <div className="partner-wrap">
          <a href="#program-overview">Overview</a>
          <a href="#program-fit">Who it's for</a>
          <a href="#program-steps">Getting started</a>
          <a href="#program-faq">FAQs</a>
        </div>
      </nav>

      <section className="partner-wrap partner-section" id="program-overview">
        <p className="partner-eyebrow">A partnership built around progress</p>
        <h2>Make good work go further</h2>
        <p className="partner-intro">The Alchemize Technologies {title} helps teams bring their expertise to more customers. Start with a clear plan, use resources relevant to your work, and grow the relationship at a sustainable pace.</p>
        <div className="partner-grid">
          {programBenefits.map(([heading, copy], index) => (
            <article className="partner-card" key={heading}>
              <span className={`partner-card-mark partner-mark-${index + 1}`} aria-hidden="true">{index + 1}</span>
              <h3>{heading}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="partner-section partner-tint" id="program-fit">
        <div className="partner-wrap partner-fit-grid">
          <div>
            <p className="partner-eyebrow">Find your place</p>
            <h2>Is this program right for you?</h2>
            <p className="partner-intro">We welcome teams that put customer needs first and are ready to build a thoughtful, long-term relationship.</p>
          </div>
          <ul className="partner-fit-list">
            {fit.map((item) => <li key={item}><span aria-hidden="true">✓</span>{item}</li>)}
          </ul>
        </div>
      </section>

      <section className="partner-wrap partner-section" id="program-steps">
        <p className="partner-eyebrow">Your next steps</p>
        <h2>Start with a conversation</h2>
        <div className="partner-grid partner-steps">
          {programSteps.map(([heading, copy], index) => (
            <article className="partner-step" key={heading}>
              <span className="partner-step-number">{String(index + 1).padStart(2, "0")}</span>
              <h3>{heading}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
        <div className="partner-callout">
          <div><h2>Let's explore what we can build together.</h2><p>Tell us what your organization does and what you hope to achieve.</p></div>
          <Link className="partner-btn" to="/contact">Get in touch</Link>
        </div>
      </section>

      <section className="partner-section partner-tint" id="program-faq">
        <div className="partner-wrap partner-faq">
          <p className="partner-eyebrow">Helpful details</p>
          <h2>Frequently asked questions</h2>
          {faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
        </div>
      </section>
    </main>
  );
}

export default function SolutionPartner() {
  return <PartnerProgramPage
    title="Solutions Partner Program"
    eyebrow="For service and consulting teams"
    description="Bring your consulting, implementation, and customer success expertise together with Alchemize Technologies to help organizations make meaningful progress."
    benefits={benefits}
    fit={[
      "You advise or deliver services for growing organizations.",
      "Your team works across CRM, marketing, sales, service, or business operations.",
      "You value practical outcomes, ongoing learning, and strong customer relationships.",
    ]}
    steps={steps}
    faqs={[
      ["Who can explore the program?", "Consultancies, agencies, and service providers with relevant experience and a customer-focused approach are welcome to start a conversation."],
      ["Which services can partners offer?", "Partners may bring expertise in implementation, strategy, integrations, enablement, and related customer work."],
      ["How do we get started?", "Use the contact link to tell us about your team. Our team can discuss fit and possible next steps."],
    ]}
    art={{ icon: "S", title: "Solutions expertise", caption: "Strategy · delivery · customer growth" }}
  />;
}
