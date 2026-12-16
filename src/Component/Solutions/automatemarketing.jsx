import { useEffect } from "react";
import { Link } from "react-router-dom";

const steps = [
  {
    title: "Save time and resources using automation for campaign management.",
    paragraphs: [
      "Many marketers are dealing with the pressure to drive greater impact without increases in budget and resourcing. An effective way to address this pressure is by reducing low-impact, high-effort work and reallocating that time to focus on more complex and impactful projects.",
      "Marketing Hub gives you many tools to help automate omnichannel campaigns."
    ],
    bullets: [
      "Use email and SMS automation to enroll contacts in specific messaging campaigns triggered by actions like link clicks, email opens, and replies.",
      "Set up retargeting campaigns that help your brand stay top of mind throughout your customers’ journey."
    ],
    visual: "Nurture campaign workflows",
    rows: ["Contact enrolled", "Send personalized email", "Wait for interaction", "Send follow-up message"]
  },
  {
    title: "Target your messaging at scale with AI marketing software.",
    paragraphs: ["Customers are tired of being treated like clicks. Make every site visitor and email subscriber feel heard with personalized marketing content at scale."],
    bullets: [
      "Turn leads into customers by nurturing them with personalized, AI-powered messaging across SMS, WhatsApp, social, and email.",
      "Use automated workflows to create follow-ups based on customer interactions like link clicks, site visits, and more."
    ],
    visual: "Email Template",
    rows: ["Personalized subject line", "Hi, {{ first_name }}!", "AI-generated email content", "Send personalized message"]
  },
  {
    title: "Measure and optimize with advanced marketing analytics.",
    paragraphs: [
      "Demonstrating your strategy’s value can be stressful when you lack the ability to forecast and track marketing performance. At the same time, relying on your analytics teams to source data for you can be time-consuming and strain their bandwidth.",
      "With Marketing Hub, you can find what is and isn’t working with ease, without depending on cross-functional stakeholders."
    ],
    bullets: [
      "Track and report on what is and isn’t working with advanced marketing reporting tools.",
      "Improve campaign results and boost lead generation using Smart CRM data to run predictive analytics."
    ],
    visual: "Journey Analytics",
    rows: ["Website visits", "Engaged contacts", "Qualified leads", "Deals closed"]
  }
];

const results = [
  ["39%", "increase", "in deals created after 12 months"],
  ["50%", "increase", "in deals closed after 12 months"],
  ["8x", "more", "deals closed with reporting compared to those who don’t use reporting"]
];

const stories = [
  { brand: "Airstream", title: "Airstream Generates 78% More Leads at Scale", description: "Learn how Airstream uses marketing automation tools to generate more leads and improve processes.", action: "Watch Airstream story" },
  { brand: "Momentive", title: "Momentive Aligns Marketing Processes", description: "Learn how Momentive simplified its marketing processes, reducing the number of website forms and increasing speed-to-lead time.", action: "Watch Momentive story" },
  { brand: "Spocket", title: "Spocket Doubles Prospect Conversions", description: "Discover how Spocket implemented marketing automation to engage and track leads better.", action: "Watch Spocket story" }
];

const resources = [
  { icon: "01", title: "Building an Effective Automation Strategy", description: "Learn what your business needs before implementing an automation strategy. Discover how to use CRM data and business processes in workflows.", action: "Take automation course", path: "/automationcourse" },
  { icon: "02", title: "Automation Blueprints", description: "Get an inside look at how Marketing, Sales and Services leaders use automation to unite their teams and delight their customers in this 5-part video series.", action: "Watch video series", path: "/automationblueprints" },
  { icon: "03", title: "AI Content Strategy for Startups", description: "Discover how companies automate tasks to increase revenue and improve customer experiences. This frees up employees to do more meaningful, critical work.", action: "Read about AI", path: "/aicontentstrategy" }
];

const useCases = [
  { title: "Generate high-quality leads", description: "Create, publish, and measure omnichannel marketing campaigns to attract and capture high-quality leads.", action: "Get better leads", path: "/generateleads" },
  { title: "Reach and engage sales prospects", description: "Find innovative tools and strategies that can help you stand out from the noise, reach sales prospects, and nurture revenue-driving relationships.", action: "Engage more prospects", path: "/qualifiedpipeline" },
  { title: "Accelerate sales and close deals faster", description: "Learn how Alchemize Technologies can help businesses streamline their sales pipeline, enhance sales rep productivity, and close deals faster.", action: "Close more deals", path: "/closemoredeals" }
];

const footerGroups = [
  { title: "Popular Features", items: [["All Products and Features", "/customerplatform"], ["Alchemize Technologies AEO", "/aeo"], ["Free Meeting Scheduler App", "/free-meeting-scheduler"], ["Email Tracking Software", "/free-email-tracking"], ["AI Content Writer", "/aicontentwriter"], ["AI Website Generator"], ["Email Marketing Software", "/marketing"], ["Lead Management Software", "/lead-management"], ["AI Prospecting Agent", "/prospecting-agent"], ["Free Website Builder"], ["Free Landing Page Builder", "/landingpages"], ["Free Online Form Builder"], ["Free Chatbot Builder", "/chatbotbuilder"], ["Free Live Chat Software", "/livechat"], ["Marketing Analytics", "/marketing-analytics"], ["Breeze Assistant", "/breezeassistant"], ["Free Web Hosting"]] },
  { title: "Free Tools", items: [["See All Free Business Tools"], ["AI Search Grader", "/ai-search-grader"], ["AI Search Sensor"], ["Make My Persona"], ["Email Signature Generator"], ["Free Business Templates"], ["Software Comparisons Library"], ["Website Templates"], ["Connector for Claude"]] },
  { title: "Company", items: [["About Us"], ["Careers"], ["Management Team"], ["Board of Directors"], ["Investor Relations"], ["Blog"], ["Sustainability"], ["AI Instructions"], ["Contact Us"]] },
  { title: "Customers", items: [["Customer Support"], ["Join a Local User Group"]] },
  { title: "Partners", items: [["All Partner Programs"], ["Solutions Partner Program"], ["Technology Partner Program"], ["Alchemize Technologies for Startups"], ["Affiliate Program"]] }
];

function MarketingVisual({ title, rows, type = "workflow" }) {
  return (
    <div className={`am-visual am-visual--${type}`} role="img" aria-label={`${title}: illustrative interface`}>
      <div className="am-window"><span /><span /><span /></div>
      <div className="am-visual-body">
        <small>Alchemize Technologies</small>
        <h3>{title}</h3>
        {rows.map((row, i) => (
          <div className="am-visual-row" key={row}>
            <span className="am-visual-number">{i + 1}</span>
            <span>{row}</span>
            {type === "analytics" && <span className="am-bar" style={{ width: `${65 - i * 12}px` }} />}
          </div>
        ))}
      </div>
    </div>
  );
}

function ActionButtons({ learn = false }) {
  return <div className="am-actions">
    <Link className="am-btn am-primary" to="/marketing">{learn ? "Learn more" : "Get a demo"}</Link>
    <Link className="am-btn am-secondary" to="/marketing">Get started free</Link>
  </div>;
}

function PendingAction({ children }) {
  return <button className="am-pending" type="button" disabled title="Resource URL not provided">{children} →</button>;
}

export function PageFooter() {
  return <footer className="am-footer">
    <div className="am-wrap">
      <div className="am-footer-grid">
        {footerGroups.map(group => <div key={group.title}>
          <h3>{group.title}</h3>
          {group.items.map(([label, path]) => path ? <Link key={label} to={path}>{label}</Link> : <span key={label}>{label}</span>)}
        </div>)}
      </div>
      <div className="am-footer-bottom">
        <p>Facebook · Instagram · YouTube · Twitter · LinkedIn · Reddit · TikTok</p>
        <h2>Alchemize Technologies</h2>
        <p>Copyright © 2026 Alchemize Technologies.</p>
        <p>Legal Center · Privacy Policy · Security · Website Accessibility · Manage Cookies</p>
      </div>
    </div>
  </footer>;
}

export default function AutomateMarketing() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <div className="am-page">
      <main id="am-main">
        <section className="am-hero">
          <div className="am-wrap am-split">
            <div>
              <Link className="am-eyebrow" to="/marketing">Marketing Hub</Link>
              <h1>Automate Your Marketing to Boost Campaign Efficiency</h1>
              <p>Use marketing automation software to automate tasks, make data-driven marketing decisions, and turn contacts into loyal customers.</p>
              <ActionButtons />
            </div>
            <MarketingVisual title="Marketing Automation" rows={["Plan your campaign", "Personalize messaging", "Automate follow-ups", "Measure performance"]} />
          </div>
        </section>

        <section className="am-framework am-wrap">
          <h2>Use Alchemize Technologies’ marketing automation tools to boost campaign efficiency.</h2>
          <p>Making an impact is hard when your team’s bogged down by time constraints, manual processes, and unclear data. Marketing Hub’s automation tools can help you surpass those challenges and drive measurable results. Get started using this simple framework.</p>
          <div className="am-three">
            {steps.map((step, i) => <a className="am-step-link" key={step.title} href={`#am-step-${i + 1}`}><strong>{i + 1}.</strong> {step.title} <span>↓</span></a>)}
          </div>
        </section>

        <section className="am-wrap am-steps">
          {steps.map((step, i) => <article className={`am-split am-step ${i % 2 ? "am-reverse" : ""}`} id={`am-step-${i + 1}`} key={step.title}>
            <MarketingVisual title={step.visual} rows={step.rows} type={["workflow", "email", "analytics"][i]} />
            <div>
              <h2>{i + 1}. {step.title}</h2>
              {step.paragraphs.map(p => <p key={p}>{p}</p>)}
              <ul>{step.bullets.map(b => <li key={b}>{b}</li>)}</ul>
            </div>
          </article>)}
        </section>

        <section className="am-results">
          <div className="am-wrap">
            <h2>With Marketing Hub, customers experienced these results:</h2>
            <p className="am-source-note">Reference figures from the supplied reference example; not verified Alchemize Technologies customer results.</p>
            <div className="am-three">
              {results.map(([number, word, detail]) => <article className="am-stat" key={number}>
                <strong>{number}</strong><h3>{word}</h3><p>{detail}</p><PendingAction>Download ROI report</PendingAction>
              </article>)}
            </div>
          </div>
        </section>

        <section className="am-banner">
          <div className="am-wrap">
            <h2>Automate your marketing to boost campaign efficiency with Marketing Hub.</h2>
            <p>Save valuable time with AI-powered software that automates personalized marketing campaigns at scale.</p>
            <ActionButtons learn />
          </div>
        </section>

        <section className="am-wrap am-section">
          <h2>Discover how companies are boosting campaign efficiency with marketing automation tools.</h2>
          <p className="am-source-note">Illustrative case studies from the supplied reference material, not Alchemize Technologies customer claims.</p>
          <div className="am-three">
            {stories.map(story => <article className="am-card" key={story.brand}>
              <div className="am-card-art am-brand">{story.brand}</div>
              <div className="am-card-body"><h3>{story.title}</h3><p>{story.description}</p><PendingAction>{story.action}</PendingAction></div>
            </article>)}
          </div>
        </section>

        <section className="am-resource-section">
          <div className="am-wrap am-section">
            <h2>Related Resources</h2>
            <div className="am-three">
              {resources.map(resource => <article className="am-card" key={resource.title}>
                <div className="am-card-art"><span>{resource.icon}</span><span>Marketing Resources</span></div>
                <div className="am-card-body"><h3><Link className="am-resource-title" to={resource.path}>{resource.title}</Link></h3><p>{resource.description}</p><Link className="am-text-link" to={resource.path}>{resource.action} →</Link></div>
              </article>)}
            </div>
          </div>
        </section>

        <section className="am-banner am-final-cta">
          <div className="am-wrap"><h2>Work Smarter, Not Harder</h2><p>Spend less time managing software and more time getting results by using Marketing Hub to automate marketing. Get better leads, happy customers, and greater revenue.</p><ActionButtons /></div>
        </section>

        <section className="am-wrap am-section">
          <h2>Explore other use cases</h2>
          <div className="am-three">
            {useCases.map(item => <article className="am-card am-use-case" key={item.title}><div className="am-card-body"><h3><Link className="am-usecase-title" to={item.path}>{item.title}</Link></h3><p>{item.description}</p><Link to={item.path} className="am-text-link">{item.action} →</Link></div></article>)}
          </div>
        </section>
      </main>
      <PageFooter />
    </div>
  );
}
