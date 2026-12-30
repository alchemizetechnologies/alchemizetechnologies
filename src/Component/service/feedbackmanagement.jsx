import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const benefits = [
  "Create customer surveys in multiple languages that drive higher close rates",
  "Collect and share customer insights with your whole team",
  "Analyze customer feedback data to achieve more deals and greater retention"
];

const features = [
  {
    title: "Take the guesswork out of customer happiness.",
    paragraphs: [
      "Your customers are the heart of your business, and understanding their needs is key to driving retention and revenue.",
      "Alchemize Technologies's customer feedback software removes the guesswork by transforming insights into action. Create custom surveys with a variety of question types to capture meaningful feedback at every stage of the customer journey.",
      "Our powerful survey tools connect with your entire tech stack through native integrations. Tailor your surveys with a wide range of question types and a customizable template. Send your surveys via web link or email, in multiple languages, to support your global customer base.",
      "Then, use these actionable insights to identify trends, address pain points, and create more personalized experiences that deepen customer relationships and drive loyalty."
    ]
  },
  {
    title: "Collect customer service KPIs and share them with your team.",
    paragraphs: [
      "Want to evaluate customer loyalty? Curious how customers feel about your customer service experience?",
      "Choose from pre-built net promoter score (NPS), customer effort score (CES), and customer satisfaction (CSAT) surveys to gauge customer loyalty at every touch point. Integrate survey results with tools like Jira, Slack, and custom dashboards to ensure customer feedback drives action across your entire organization."
    ]
  },
  {
    title: "Use feedback surveys to uncover growth opportunities.",
    paragraphs: [
      "Monitor your customer happiness closely and take immediate action on your insights with built-in feedback dashboards.",
      "Send automatic surveys and watch as customer feedback starts flowing into your dashboard. Support multiple languages with localized survey templates that maintain your brand voice across different regions and markets. Identify opportunities to improve specific points in the customer journey, measure your customers’ happiness, and identify trends that help you create an even better customer service strategy."
    ]
  }
];

const resources = [
  ["Customer Feedback Strategy Guide", "Learn how to gather, share, and implement a customer feedback strategy that will skyrocket your business growth.", "Read the guide", "/feedbackstrategy"],
  ["Tutorial: Setting Up Customer Feedback", "Learn how to use and set up the customer feedback software in Alchemize Technologies Service Professional or Enterprise.", "Sign up for the free lesson", "/customerfeedback"],
  ["Free Customer Satisfaction Survey Templates", "Create customer surveys to measure customer satisfaction and improve your customer experience.", "Download free templates", "/customersatisfactionsurvey"]
];

const faqs = [
  ["What is customer feedback software?", "Customer feedback software helps teams collect, organize, and analyze feedback through surveys and reporting tools."],
  ["What are popular features of customer feedback tools?", "Common features include customizable surveys, NPS, CES and CSAT measurements, automated delivery, and analytics dashboards."],
  ["How do you keep track of customer feedback?", "Centralize survey responses in a dashboard, monitor trends, and assign follow-up actions to the relevant teams."],
  ["How much does Alchemize Technologies’s customer feedback software cost?", "Pricing depends on your selected Service Hub subscription. Consult the Service Hub pricing information for details."],
  ["How does customer feedback software integrate with other systems?", "Supported integrations can connect feedback data with CRM records, reporting tools, and collaboration platforms."],
  ["Does Alchemize Technologies's customer feedback software support multiple languages?", "Multilingual survey templates help teams collect feedback from customers in different languages."],
  ["What customer feedback features are available in different Service Hub tiers?", "Survey types, reporting, and automation availability depend on the selected subscription."]
];

const popular = [
  ["▤", "Help Desk & Ticketing Software", "Centralize all customer requests in one place to help your team deliver a better customer experience.", "/deskworkspace"],
  ["♙", "Customer Success Management", "Drive proactive customer value and empower reps to manage their entire book of business in one place.", "/customersuccessworkspace"],
  ["▣", "Knowledge Base Software", "Create a knowledge base that provides customers with the information they need to make decisions.", "/service"],
  ["⚙", "Automated Customer Service", "Automate routine customer service tasks and support requests.", "/automatedcustomerservice"],
  ["▥", "Service Analytics", "Measure team performance and customer satisfaction.", "/serviceanalytics"],
  ["☏", "Omnichannel Communication", "Connect with customers across multiple channels.", "/omnichannelcom"]
];

export default function FeedbackManagement() {
  const [activeFaq, setActiveFaq] = useState(null);
  const [slide, setSlide] = useState(0);
  const [visible, setVisible] = useState(3);
  useEffect(() => {
    window.scrollTo(0, 0);
    const resize = () => {
      setVisible(window.innerWidth <= 600 ? 1 : window.innerWidth <= 900 ? 2 : 3);
      setSlide(0);
    };
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);
  const max = popular.length - visible;
  const buttons = <div className="fbm-buttons"><Link className="fbm-primary" to="/demo">Get a demo</Link><Link className="fbm-secondary" to="/14daytrial">Start 14-day free trial</Link></div>;
  const feature = (item, i) => (
    <article key={item.title} className={`fbm-feature ${i === 1 ? "fbm-reverse" : ""}`}>
      <div className={`fbm-feature-image fbm-image-${i + 1}`}>{/* Add screenshot here */}</div>
      <div><h2>{item.title}</h2>{item.paragraphs.map(p => <p key={p}>{p}</p>)}</div>
    </article>
  );
  return (
    <main className="fbm-page">
      <div className="fbm-breadcrumb fbm-container"><Link to="/service">Service Hub</Link><span>›</span><span>Customer Feedback Software</span></div>
      <section className="fbm-hero"><div className="fbm-container fbm-hero-grid">
        <div><h1>Customer Feedback Software</h1><p>Transform customer feedback into actions that help you drive greater customer loyalty and higher close rates.</p>{buttons}</div>
        <div className="fbm-hero-image">{/* Add feedback analytics screenshot here */}</div>
      </div></section>
      <section className="fbm-benefits"><div className="fbm-container fbm-three">{benefits.map(b => <div className="fbm-benefit" key={b}><span aria-hidden="true">✓</span><p>{b}</p></div>)}</div></section>
      <section className="fbm-container">{feature(features[0], 0)}</section>
      <section className="fbm-trust"><div className="fbm-container"><h3>311,000+ customers in over 135 countries grow their businesses with Alchemize Technologies</h3><div className="fbm-logos">{/* Add customer logos here */}</div></div></section>
      <section className="fbm-container">{features.slice(1).map((f, i) => feature(f, i + 1))}</section>
      <section className="fbm-contact"><div className="fbm-container fbm-contact-inner"><span aria-hidden="true">☎</span><div><h3>Have questions?</h3><p>Give us a call and we'll walk you through it.</p></div><a href="tel:+18884827768">+1 888 482 7768</a></div></section>
      <section className="fbm-section"><div className="fbm-container"><div className="fbm-heading"><h2>Related Resources</h2><p>If you’re interested in customer feedback software, these related resources may help.</p></div><div className="fbm-three">{resources.map(([title, description, action, url]) => <article className="fbm-card" key={title}><div className="fbm-resource-image">{/* Add resource image here */}</div><div className="fbm-card-body"><h3><Link to={url}>{title}</Link></h3><p>{description}</p><Link to={url}>{action} →</Link></div></article>)}</div></div></section>
      <section className="fbm-section fbm-faq"><div className="fbm-container"><div className="fbm-heading"><h2>Frequently Asked Questions</h2><p>Get answers to your questions about Alchemize Technologies’s customer feedback software.</p></div><div className="fbm-faq-list">{faqs.map(([q,a],i) => <div className="fbm-faq-item" key={q}><button type="button" aria-expanded={activeFaq === i} aria-controls={`fbm-answer-${i}`} onClick={() => setActiveFaq(activeFaq === i ? null : i)}><span>{q}</span><span aria-hidden="true">{activeFaq === i ? "−" : "+"}</span></button><div id={`fbm-answer-${i}`} hidden={activeFaq !== i}><p>{a}</p></div></div>)}</div></div></section>
      <section className="fbm-section"><div className="fbm-container"><div className="fbm-heading"><h2>Popular Features in Service Hub</h2><p>Customer feedback software is available in Service Hub. Explore additional Service Hub features below.</p></div><div className="fbm-carousel"><button type="button" className="fbm-prev" aria-label="Previous features" onClick={() => setSlide(s => s === 0 ? max : s - 1)}>‹</button><div className="fbm-window"><div className="fbm-track" style={{transform: `translateX(-${slide * 100 / visible}%)`}}>{popular.map(([icon,title,description,url]) => <div key={title} className="fbm-slide" style={{flexBasis: `${100 / visible}%`}}><Link to={url} className="fbm-popular-card"><span aria-hidden="true">{icon}</span><h3>{title}</h3><p>{description}</p><strong>Learn more →</strong></Link></div>)}</div></div><button type="button" className="fbm-next" aria-label="Next features" onClick={() => setSlide(s => s >= max ? 0 : s + 1)}>›</button></div><div className="fbm-dots">{Array.from({length: max + 1}, (_,i) => <button key={i} type="button" className={slide === i ? "fbm-active" : ""} aria-label={`Go to slide ${i + 1}`} onClick={() => setSlide(i)} />)}</div></div></section>
    </main>
  );
}
