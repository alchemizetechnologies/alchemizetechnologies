import { useState } from "react";
import { Link } from "react-router-dom";
import MarketingFooter from "../shared/MarketingFooter.jsx";
import "./pricing.css";

const plans = [
  {
    name: "Free",
    description: "Start with core tools for marketing, sales, service, content, data, and revenue.",
    monthly: "₹0",
    annual: "₹0",
    unit: "per month",
    note: "Free for up to 2 users. No card required.",
    features: ["Free tools across Alchemize Technologies products", "Core CRM features", "Get started without a subscription"],
    action: "Get started free",
    destination: "/signup",
  },
  {
    name: "Starter",
    description: "Essential software for small teams managing customer relationships and campaigns.",
    monthly: "₹1,670",
    annual: "₹585",
    unit: "per seat / month",
    note: "Special annual price for eligible new customers.",
    features: ["500 Alchemize Technologies Credits", "1,000 marketing contacts", "Expanded limits and branding controls"],
    action: "Compare Starter limits",
    destination: "#plan-comparison",
    popular: true,
  },
  {
    name: "Professional",
    description: "Run connected campaigns, automate work, and improve performance with reporting.",
    monthly: "₹74,200",
    annual: "₹66,697",
    unit: "per month",
    note: "Includes 3 Core Seats. Additional seats start at ₹3,753/mo.",
    features: ["3,000 Alchemize Technologies Credits", "2,000 marketing contacts", "Automation, campaign tools, and advanced reporting"],
    action: "Talk to Sales",
    destination: "/contact-sales",
  },
  {
    name: "Enterprise",
    description: "Coordinate customer journeys with expanded controls, analytics, and scale.",
    monthly: "₹300,000",
    annual: "₹300,000",
    unit: "per month",
    note: "Includes 5 Core Seats. Additional seats start at ₹6,250/mo.",
    features: ["5,000 Alchemize Technologies Credits", "10,000 marketing contacts", "Advanced journey analytics and governance"],
    action: "Talk to Sales",
    destination: "/contact-sales",
  },
];

const leadFeatures = [
  ["Agent Builder", "Starter includes basic workflow automation; higher plans add advanced automation and event-based triggers."],
  ["AI agents", "The referenced catalog includes Prospecting, Nurture (Beta), Content (Beta), Customer, and Inbound agents; Customer Agent availability can depend on an existing AEO subscription."],
  ["AEO prompt tracking", "Reference tiers show 25 or 50 prompts, each checked daily across 3 answer engines; monthly answer capacity is listed at 5,000, with additional capacity available."],
  ["SEO recommendations", "Options range from basic guidance to site audits, topic suggestions, and broader optimization."],
  ["Advertising", "Reference limits range from 3 to 500 connected accounts, with audience and conversion-event allowances varying by plan."],
  ["Retargeting", "Audience limits shown range from 2 to 15 across supported plan tiers."],
  ["Ad automation", "Starter includes a limited simple workflow; paid tiers expand workflow and action limits."],
  ["Ad conversion events", "The reference lists synchronization limits of up to 50 or 100 events on eligible tiers."],
  ["CRM segments", "Reference includes up to 50 active and 1,000 static segments on a lower tier, with higher tiers allowing up to 2,000 of each."],
  ["Live chat and messaging", "Branding controls, Messenger capabilities, visitor identification, and channel options vary by subscription."],
  ["WhatsApp and messaging", "The supplied limits include up to 1,000 WhatsApp messages per month on supported tiers."],
  ["Calls to action", "Device, country, referral-source, and other targeting options depend on the selected plan."],
  ["Social media", "The listed tiers include up to 50 or 300 connected accounts and 10,000 scheduled posts per month."],
  ["Lead scoring", "Scoring limits range from 5 to 50; higher limits include AI recommendations."],
  ["Multi-account management", "Connect up to 30 Alchemize Technologies accounts in an organization when the documented account and subscription conditions are met."],
];

const automationFeatures = [
  ["Marketing email", "Free includes 2,000 sends per calendar month with branding. Paid tiers allow 5×, 10×, or 20× the marketing-contact limit in sends."],
  ["Email automation", "The reference lists one automated action at the entry level, up to 10 actions in Starter, and unlimited actions on higher tiers."],
  ["Email tools", "Deliverability insights, A/B tests, smart content, advanced personalization, and approvals depend on plan."],
  ["Programmable email", "Eligible plans can personalize messages with CRM or HubDB data; available data sources vary by tier."],
  ["Email templates and timing", "The reference includes up to 100 AI template uploads per account per month on eligible plans and lists send-time optimization as Beta."],
  ["Messaging insights", "Messaging Insights is listed as a Beta capability in the supplied reference."],
  ["Cookie management", "Create up to 100 consent banners with language and location settings; paid levels can remove platform branding."],
  ["Reporting dashboards", "Plan limits range from 10 to 100 dashboards, with up to 50 reports per dashboard."],
  ["Website analytics", "Plans range from standard web analytics to customizable traffic reporting."],
  ["Custom reporting", "The reference lists up to 100 reports and 10 million events per query on one tier, and up to 500 reports and 100 million events on another."],
  ["Revenue attribution", "Professional and Enterprise capabilities include multi-touch attribution; reference limit is 10,000 logged interactions per contact."],
  ["Customer journeys", "Journey reports support up to 15 stages and 60 months of data or 20 million events, whichever comes first."],
  ["Workflows", "Omnichannel workflow limits range from 300 across 10 teams to 1,000 across 300 teams on higher tiers."],
  ["Campaign management", "The reference lists allowances of 5,000 or 10,000 campaigns per account, depending on subscription."],
  ["Marketing Studio and Campaign Agent", "Marketing Studio and Campaign Agent are listed among the Beta marketing capabilities."],
  ["Video and Alchemize Technologies Work", "Video creation and editing and Alchemize Technologies Work are included in the supplied feature list; availability varies by plan."],
  ["Custom events", "The reference notes event-visualizer support, up to 500 event definitions, and up to 30 million completions per month."],
];

const faqs = [
  ["Are these prices in Indian rupees?", "Yes. The amounts shown here follow the INR pricing reference you provided and may change. Applicable taxes are not included."],
  ["When does the Starter offer apply?", "The referenced discounted Starter offer is for eligible new customers and may be time-limited. Check current terms before purchase."],
  ["Are onboarding fees included?", "The reference lists a one-time onboarding fee of ₹250,000 for Professional and ₹584,000 for Enterprise; confirm current requirements with Sales."],
  ["How do Alchemize Technologies Credits work?", "Credits are used by eligible AI features and agents when they perform actions. The reference describes credit packs and pay-as-you-go options, with spend controls."],
];

function FeatureTable({ title, description, features }) {
  return <section className="hp-feature-section">
    <div className="hp-container">
      <p className="hp-eyebrow">MARKETING HUB</p>
      <h2>{title}</h2>
      <p className="hp-section-intro">{description}</p>
      <div className="hp-table-scroll">
        <table className="hp-feature-table">
          <thead><tr><th scope="col">Capability</th><th scope="col">Plan details in the supplied reference</th></tr></thead>
          <tbody>{features.map(([name, detail]) => <tr key={name}><th scope="row">{name}</th><td>{detail}</td></tr>)}</tbody>
        </table>
      </div>
    </div>
  </section>;
}

export default function Pricing() {
  const [annual, setAnnual] = useState(true);

  return <div className="hp-pricing-page">
    <main>
    <section className="hp-savings-bar">
      <div className="hp-container hp-savings-inner">
        <span className="hp-savings-label">Starter savings</span>
        <p>Choose an annual subscription to see the referenced Starter discount. Offer terms apply to eligible new customers.</p>
        <a href="#hub-marketing-plans">Compare plans <span aria-hidden="true">→</span></a>
      </div>
    </section>

    <section className="hp-container hp-plan-section" id="hub-marketing-plans">
      <div className="hp-heading">
        <p className="hp-eyebrow">MARKETING HUB · PRICING</p>
        <h1>Choose the right tools for your team</h1>
        <p>Compare a free starting point with plans for growing marketing teams. Prices are displayed in INR based on the supplied reference.</p>
        <div className="hp-billing-toggle" aria-label="Billing period">
          <button type="button" aria-pressed={!annual} onClick={() => setAnnual(false)}>Pay monthly</button>
          <button type="button" aria-pressed={annual} onClick={() => setAnnual(true)}>Pay annually <span>Best value</span></button>
        </div>
      </div>
      <div className="hp-plan-grid">
        {plans.map(plan => <article className={`hp-plan-card${plan.popular ? " hp-plan-featured" : ""}`} key={plan.name}>
          {plan.popular && <p className="hp-plan-ribbon">SPECIAL STARTER PRICING</p>}
          <h2>{plan.name}</h2>
          <p className="hp-plan-description">{plan.description}</p>
          <p className="hp-plan-price">{annual ? plan.annual : plan.monthly}<span>{plan.unit}</span></p>
          {plan.monthly !== plan.annual && <p className="hp-compare-price">{annual ? "Monthly commitment: " + plan.monthly : "Annual commitment: " + plan.annual} {plan.unit}</p>}
          <p className="hp-plan-note">{plan.note}</p>
          {plan.destination.startsWith("/") ? <Link className={`hp-button${plan.popular ? "" : " hp-button-secondary"}`} to={plan.destination}>{plan.action}</Link> : <a className="hp-button" href={plan.destination}>{plan.action}</a>}
          <p className="hp-includes-title">Plan highlights</p>
          <ul>{plan.features.map(feature => <li key={feature}><span aria-hidden="true">✓</span>{feature}</li>)}</ul>
        </article>)}
      </div>
      <p className="hp-price-note">Prices shown in INR and subject to applicable tax. Discounts and availability may vary. Professional and Enterprise onboarding may require a separate one-time fee.</p>
      <div className="hp-plan-actions"><Link to="/contact-sales">View Professional &amp; Enterprise options</Link></div>
    </section>

    <section className="hp-aeo-section">
      <div className="hp-container hp-aeo-grid">
        <div><p className="hp-eyebrow">Alchemize Technologies AEO · NEW</p><h2>Understand your brand’s visibility in AI answers</h2><p>The referenced AEO product tracks prompts across answer engines, compares competitor visibility, and surfaces sources and recommendations.</p><div className="hp-aeo-price"><strong>{annual ? "₹3,753" : "₹4,170"}</strong><span>per month{annual ? " when billed annually" : ""}</span></div><p>Track 25 prompts across 3 answer engines daily. Additional prompt capacity may be purchased separately.</p><div className="hp-inline-actions"><Link className="hp-button" to="/contact-sales">Ask about the 28-day trial</Link><a href="#plan-comparison">See plan details</a></div><p className="hp-aeo-footnote">No additional subscription is required for accounts that already include AEO through Marketing Hub Professional or Enterprise.</p></div>
        <aside className="hp-aeo-includes"><h3>Included capabilities</h3><ul>{["Brand visibility tracking", "Prompt tracking and suggestions", "Competitor comparisons", "Source and citation review", "Prioritized recommendations"].map(item => <li key={item}><span aria-hidden="true">✓</span>{item}</li>)}</ul><div className="hp-stat"><strong>3×</strong><span>reported increase in lead conversion from AI in the supplied reference*</span></div><small>*Reference statistic; not an Alchemize Technologies result.</small></aside>
      </div>
    </section>

    <section className="hp-credits-section">
      <div className="hp-container hp-credits-grid">
        <div><p className="hp-eyebrow">CREDITS FOR AI FEATURES</p><h2>Set clear boundaries for AI usage</h2><p>Eligible features and agents use Alchemize Technologies Credits when they take an action. Buy credits in packs or choose pay-as-you-go where available.</p></div>
        <article><span>01</span><h3>Simple usage</h3><p>Review the actions that consumed credits and pause a feature when priorities change.</p></article>
        <article><span>02</span><h3>Predictable controls</h3><p>Configure default and action-level limits to keep usage aligned with your budget.</p></article>
      </div>
    </section>

    <section className="hp-container hp-agent-section">
      <div className="hp-agent-copy"><p className="hp-eyebrow">AI AGENTS</p><h2>Customer Agent</h2><p>Answer customer questions across channels with an AI agent that can be trained on your business information and hand off conversations to your team.</p><Link to="/customer-agent">Explore Customer Agent <span aria-hidden="true">→</span></Link></div>
      <div className="hp-agent-stats"><div><strong>65%+</strong><span>of conversations resolved automatically, as reported in the reference</span></div><div><strong>39%</strong><span>faster ticket resolution compared with teams not using Customer Agent</span></div></div>
    </section>

    <div id="plan-comparison">
      <FeatureTable title="Generate leads" description="Review the lead-generation, audience, and social tools listed for Marketing Hub plans." features={leadFeatures}/>
      <FeatureTable title="Automate marketing" description="Compare email, reporting, workflow, and customer-journey capabilities." features={automationFeatures}/>
    </div>

    <section className="hp-integration-strip"><div className="hp-container"><p className="hp-eyebrow">CONNECTED TOOLS</p><h2>Works with the tools your team already uses</h2><p>Connect your customer platform with a catalog of more than 2,000 integrations.</p><Link to="/crmintegration">Explore integrations <span aria-hidden="true">→</span></Link></div></section>

    <section className="hp-faq-section"><div className="hp-container"><p className="hp-eyebrow">NEED HELP CHOOSING?</p><h2>Frequently asked questions</h2><div className="hp-faq-list">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div><p className="hp-contact-line">Still deciding? <Link to="/contact-sales">Talk with our team</Link>.</p></div></section>
    </main>
    <MarketingFooter/>
  </div>;
}
