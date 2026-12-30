import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import MarketingFooter from "../shared/MarketingFooter";

const benefits = [
  "Create self-serve help articles in multiple languages that are optimized for search",
  "Easily browse knowledge base articles by topic to reduce resolution time",
  "Fill content gaps with AI-powered insights to close more deals"
];

const sections = [
  {
    type: "library",
    title: "Empower your customers to find the answers they need.",
    paragraphs: [
      "Give your customers the ability to self-serve with a knowledge base that provides instant solutions to their challenges and questions. Our AI-powered knowledge base enables customers to easily search for articles based on topic, whether they’re on mobile or desktop, in their preferred language.",
      "With native integrations to your support tools and multi-language publishing capabilities, you can serve global customers while connecting knowledge gaps to your development. You’ll also get recommendations and insights about which articles you should create. That means you can empower customers while giving your support team time back to focus on complex issues."
    ]
  },
  {
    type: "editor",
    title: "Build a unique library of help articles.",
    paragraphs: [
      "Turn customers’ most frequently asked support questions into a comprehensive, search-optimized knowledge base. Customize the look and feel of your knowledge base with CMS tools, collaborate with your team through comments and approvals, and create content faster with Breeze Assistant’s AI capabilities. Available in Professional and Enterprise Service Hub tiers, advanced features include multi-language article management and API integrations for automated content workflows."
    ]
  },
  {
    type: "articles",
    title: "Improve efficiency across your customer support team.",
    paragraphs: [
      "Improve your customer support team’s efficiency and productivity by eliminating repetitive questions. Smart CRM tracks which knowledge base articles have already been seen by customers, preventing redundant information sharing. Integration with Slack and other communication tools ensures your team stays informed about knowledge gaps, while multi-language support helps global teams collaborate effectively. Plus, your knowledge base serves as a quick reference tool for your team, helping them instantly find answers to unfamiliar questions."
    ]
  },
  {
    type: "analytics",
    title: "Measure, improve, and evolve your knowledge base.",
    paragraphs: [
      "It’s not enough to simply create several help articles and hope they meet the needs of your customers. Use a built-in reporting dashboard to measure the impact of your articles and improve your knowledge base over time. Analytics track performance across different languages and regions, while API connections allow custom reporting integrations with your business intelligence tools. Within your dashboard, you can easily clone knowledge base articles, add custom filters, and uncover content gaps. Use these insights to build out a more robust and comprehensive knowledge base for your customers."
    ]
  }
];

const resources = [
  {
    icon: "▤",
    title: "How to Create Knowledge Base Articles",
    description: "Learn how to create and edit knowledge base articles so your customers can resolve issues on their own time.",
    action: "Learn to create knowledge base articles",
    url: "/knowledgebasearticles"
  },
  {
    icon: "▷",
    title: "Tutorial: Setting Up Your Knowledge Base",
    description: "Learn how to help your customers help themselves through a knowledge base.",
    action: "Watch the lesson",
    url: "/knowledgebasetutorials"
  },
  {
    icon: "▧",
    title: "Creating & Managing a Knowledge Base",
    description: "Check out this guide on how to create, manage, and optimize your knowledge base.",
    action: "Read the knowledge base guide",
    url: "/create-manage-knowledge-base"
  }
];

const faqs = [
  ["What is knowledge base software, and how does it work?", "Knowledge base software organizes FAQs, troubleshooting guides, and help articles into a searchable library where customers can find answers independently."],
  ["Can I measure the effectiveness of my knowledge base?", "Article views, helpfulness ratings, search activity, and unanswered searches can help you identify useful articles and areas for improvement."],
  ["What are the benefits of using knowledge base software for customer service?", "A knowledge base helps customers find answers faster, reduces repetitive support requests, and gives support teams more time for complex issues."],
  ["How easy is it to set up Alchemize Technologies’s knowledge base software?", "Create your knowledge base, customize its theme, organize categories, and publish articles. Alchemize Technologies also provides setup documentation and training."],
  ["How much is knowledge base software?", "Pricing depends on your subscription and requirements. Review the relevant Service Hub plan for availability and pricing."],
  ["What integrations are available with Alchemize Technologies’s knowledge base software?", "Knowledge base workflows can connect with compatible CRM, support, communication, and API integrations. Availability depends on your setup."],
  ["Does the knowledge base software support multiple languages?", "Multilingual publishing lets teams organize translated articles and help customers find content in their preferred language, depending on their subscription."],
  ["What knowledge base features are available in different Service Hub editions?", "The supplied product description highlights Professional and Enterprise knowledge base features. Review the plan details for specific limits and availability."]
];

const features = [
  { icon: "▤", title: "Help Desk & Ticketing Software", description: "Centralize all customer requests in one place to help your team deliver a better customer experience.", url: "/helpdesk" },
  { icon: "♙", title: "Customer Success Management", description: "Drive proactive customer value and empower reps to manage their entire book of business in one place.", url: "/customersuccessworkspace" },
  { icon: "▧", title: "Knowledge Base Software", description: "Create a knowledge base that provides customers with the information they need to make decisions.", url: "/knowledgebasesoftware" },
  { icon: "♡", title: "Feedback Management", description: "Understand customer feedback with surveys and actionable insights.", url: "/feedbackmanagement" },
  { icon: "▥", title: "Service Analytics", description: "Measure customer support performance with reporting and insights.", url: "/serviceanalytics" },
  { icon: "↗", title: "Deal Progression (Beta)", description: "Identify upsell opportunities and strengthen retention with AI-generated follow-ups.", url: "/deal-progression" }
];

const articles = [
  ["Getting started with your account", "Getting started", "1,248", 88],
  ["Reset your account password", "Account settings", "956", 76],
  ["Manage your billing information", "Billing", "782", 62],
  ["Connect your integrations", "Integrations", "624", 48]
];

function KnowledgeVisual({ type = "library" }) {
  const names = {
    library: "Help Center", editor: "Article editor",
    articles: "Knowledge base articles", analytics: "Knowledge base analytics"
  };
  return (
    <div className="kbs-window" aria-hidden="true">
      <div className="kbs-window-bar">
        <span>● ● ●</span><strong>{names[type]}</strong><small>English ▾</small>
      </div>
      {type === "library" ? (
        <>
          <div className="kbs-search-preview">
            <strong>How can we help you?</strong>
            <div className="kbs-fake-search">⌕ Search for answers...</div>
          </div>
          <div className="kbs-topic-grid">
            {["Getting started", "Account settings", "Billing", "Integrations"].map((name, i) => (
              <div key={name}><span>{["▤", "⚙", "▣", "◎"][i]}</span><b>{name}</b><small>{i + 3} articles</small></div>
            ))}
          </div>
        </>
      ) : type === "editor" ? (
        <div className="kbs-editor-preview">
          <aside><b>Theme settings</b>{["Colors", "Typography", "Header", "Footer"].map(x => <span key={x}>{x}</span>)}</aside>
          <div className="kbs-paper"><small>Article draft</small><h3>Getting started</h3><div className="kbs-toolbar">B　I　U　☷　↗</div><p>Welcome! Follow these steps to set up your account.</p><div className="kbs-line"/><div className="kbs-line short"/><div className="kbs-line"/><span className="kbs-tag">Draft · Review pending</span></div>
        </div>
      ) : (
        <div className="kbs-table-preview">
          {type === "analytics" && <div className="kbs-metrics"><div><small>Total views</small><b>3,610</b></div><div><small>Helpful</small><b>92%</b></div><div><small>Articles</small><b>48</b></div></div>}
          <div className="kbs-table-heading"><b>{type === "analytics" ? "Article performance" : "All articles"}</b><span>Filter ▾</span></div>
          {articles.map(([name, category, views, width]) => (
            <div className="kbs-table-row" key={name}><div><b>{name}</b><small>{category}</small></div>{type === "analytics" ? <div className="kbs-bar-track"><i style={{ width: `${width}%` }}/><small>{views}</small></div> : <span className="kbs-tag">Published</span>}</div>
          ))}
        </div>
      )}
      <div className="kbs-window-foot">Illustrative interface · Sample data</div>
    </div>
  );
}

function KnowledgeBaseSoftware() {
  const [start, setStart] = useState(0);
  const [preview, setPreview] = useState("library");
  const dialogRef = useRef(null);

  useEffect(() => { window.scrollTo({ top: 0, left: 0, behavior: "instant" }); }, []);

  const visibleFeatures = Array.from({ length: 3 }, (_, i) => features[(start + i) % features.length]);
  const move = (step) => setStart(current => (current + step + features.length) % features.length);
  const enlarge = (type) => { setPreview(type); dialogRef.current?.showModal(); };

  const buttons = (
    <div className="kbs-actions">
      <Link className="kbs-btn kbs-primary" to="/demo">Get a demo</Link>
      <Link className="kbs-btn kbs-secondary" to="/14daytrial">Start 14-day free trial</Link>
    </div>
  );

  return (
    <>
      <main className="kbs-page">
        <nav className="kbs-breadcrumb" aria-label="Breadcrumb"><div className="kbs-container"><Link to="/service">Service Hub</Link><span>›</span><span>Knowledge Base Software</span></div></nav>
        <section className="kbs-hero"><div className="kbs-container kbs-hero-grid"><div><p className="kbs-eyebrow">Service Hub</p><h1>Knowledge Base Software</h1><p>Enable customers to get answers quickly with AI-powered knowledge base software that increases ticket close rates.</p>{buttons}</div><KnowledgeVisual /></div></section>
        <section className="kbs-benefits"><div className="kbs-container kbs-benefit-grid">{benefits.map(item => <div key={item}><span>✓</span><p>{item}</p></div>)}</div></section>
        <section className="kbs-content kbs-container">
          {sections.map((section, i) => (
            <article className={`kbs-feature ${i % 2 ? "kbs-reverse" : ""}`} key={section.type}>
              <button type="button" className="kbs-visual-button" onClick={() => enlarge(section.type)} aria-label={`Enlarge ${section.type} preview`}><KnowledgeVisual type={section.type}/><span className="kbs-enlarge">⌕ Click to enlarge</span></button>
              <div className="kbs-copy"><h2>{section.title}</h2>{section.paragraphs.map(p => <p key={p}>{p}</p>)}</div>
            </article>
          ))}
        </section>
        <section className="kbs-contact"><div className="kbs-container"><h2>Have questions? Give us a call and we’ll walk you through it.</h2><a href="tel:+18884827768">+1 888 482 7768</a><small>Alchemize Technologies reference contact</small></div></section>
        <section className="kbs-resources kbs-container">
          <div className="kbs-heading">
            <h2>Related Resources</h2>
            <p>
              If you’re interested in knowledge base software,
              these related resources may help.
            </p>
          </div>
          <div className="kbs-card-grid">
            {resources.map((resource) => (
                <Link
                  className="kbs-card kbs-resource-link"
                  key={resource.title}
                  to={resource.url}
                >
                  <div className="kbs-resource-art">
                    <span aria-hidden="true">{resource.icon}</span>
                  </div>
                  <div className="kbs-card-body">
                    <h3>{resource.title}</h3>
                    <p>{resource.description}</p>
                    <span className="kbs-resource-action">
                      {resource.action} →
                    </span>
                  </div>
                </Link>
            ))}
          </div>
        </section>
        <section className="kbs-faq"><div className="kbs-container kbs-faq-grid"><div><h2>Frequently Asked Questions</h2><p>Get answers to common questions about knowledge base software.</p></div><div>{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></div></section>
        <section className="kbs-popular kbs-container"><div className="kbs-heading"><h2>Popular Features in Service Hub</h2><p>Knowledge base software is available in Service Hub. Explore additional Service Hub features below.</p></div><div className="kbs-carousel-controls"><button type="button" onClick={() => move(-1)} aria-label="Previous features">← Previous</button><button type="button" onClick={() => move(1)} aria-label="Next features">Next →</button></div><div className="kbs-card-grid" aria-live="polite">{visibleFeatures.map(feature => <Link className="kbs-popular-card" key={feature.title} to={feature.url}><span>{feature.icon}</span><h3>{feature.title}</h3><p>{feature.description}</p><b>Learn more →</b></Link>)}</div></section>
        <dialog className="kbs-dialog" ref={dialogRef} aria-label="Enlarged knowledge base interface"><form method="dialog"><button type="submit" aria-label="Close preview">×</button></form><KnowledgeVisual type={preview}/></dialog>
      </main>
      <MarketingFooter />
    </>
  );
}

export default KnowledgeBaseSoftware;
