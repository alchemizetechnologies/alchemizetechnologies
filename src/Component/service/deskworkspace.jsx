import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../../index.css";

const imagePath = "/DeskWorkspace/";

const features = [
  {
    title: "Scale customer support with AI and automation.",
    image: "helpdesk-ai.webp",
    alt: "AI-powered help desk recommendations",
    paragraphs: [
      "Meet rising customer expectations without expanding your headcount. Help Desk's AI-powered features work alongside your team to handle routine inquiries, surface critical insights, and speed up response times.",
      "AI helps your team with difficult tasks, like suggesting replies that learn from your best responses. It also gives agents quick information about the ticket so they can understand it better.",
      "Plus, automate multiple ticket actions with one click using support macros to make processes easier and save time. This will give your team the efficiency they need to deliver great customer experiences.",
    ],
  },
  {
    title: "Turn data into actionable insights that drive better support.",
    image: "helpdesk-reporting.webp",
    alt: "Help desk reporting and SLA dashboard",
    paragraphs: [
      "Understand what's working and where to improve with real-time reporting built for support teams.",
      "Track team performance, monitor SLA compliance, and view agent availability at a glance with the Summary tab. Dive deeper with the Analyze tab to filter and save custom reports that reveal performance trends over time.",
      "Empower leaders with the Coaching tab to explore individual performance data and deliver exceptional experiences. AI Assisted Insights helps you analyze your reporting data with short summaries and important information.",
    ],
  },
  {
    title: "Organize your team and optimize processes for maximum efficiency.",
    image: "helpdesk-sla.webp",
    alt: "Help desk SLA settings",
    paragraphs: [
      "Keep your support operation running smoothly with tools designed to deliver a seamless customer experience and scale alongside your business.",
      "Create dedicated team spaces with custom views and processes tailored to each group's needs. Advanced support operations can split or merge tickets, pause and report on SLAs, and manage rep capacity.",
      "Make sure the right person solves each problem with advanced routing and assignments. Smart routing with built-in capacity limits helps balance workloads and support good response times.",
    ],
  },
  {
    title: "Meet customers where they are with seamless support across every channel.",
    image: "helpdesk-channels.webp",
    alt: "Help desk communication channels",
    paragraphs: [
      "Connect with customers wherever they are — email, live chat, phone, SMS, WhatsApp, and more — all from one unified workspace.",
      "Get complete customer context so your team can deliver seamlessly personalized experiences every time.",
      "With Alchemize Technologies's channel APIs and extensive app marketplace integrations, you can connect to messaging or voice platforms your customers use. No more toggling between tools or losing conversation history — just seamless, integrated support.",
    ],
  },
];

const resources = [
  {
    title: "Understanding the Help Desk Tool",
    description:
      "In this Alchemize Technologies Academy lesson, learn how to set up and create a frictionless customer experience using the help desk tool.",
    image: "helpdesk-lesson.webp",
    linkText: "Watch the lesson",
    url: "/helpdesktool",
    internal: true,
  },
  {
    title: "How to Get Started With Help Desk",
    description:
      "Learn more about the powerful ways help desk can scale your customer service and create more efficiencies for your reps.",
    image: "helpdesk-guide.webp",
    linkText: "Read the article",
    url: "/helpdesk",
    internal: true,
  },
  {
    title: "Keys to Help Desk Success",
    description:
      "Follow these 13 key steps for successful help desk management.",
    image: "helpdesk-success.webp",
    linkText: "Read the blog post",
    url: "/keyshelpdesk",
    internal: true,
  },
];

const faqs = [
  {
    question: "What is a help desk?",
    answer:
      "A help desk is a centralized workspace that helps customer service teams manage customer inquiries, organize support tickets, track issues, and resolve customer requests efficiently.",
  },
  {
    question: "What makes Alchemize Technologies’s help desk popular?",
    answer:
      "Alchemize Technologies's help desk connects customer support tools with CRM data, giving agents access to customer history, conversations, automation, and reporting in one workspace.",
  },
  {
    question: "How much do Alchemize Technologies’s help desk tools cost?",
    answer:
      "Pricing depends on the selected Service Hub subscription and the features required by your business. Visit the pricing page for available plans.",
  },
  {
    question: "How much time does it take to implement a help desk?",
    answer:
      "Implementation time depends on your business requirements, connected channels, integrations, workflows, and team size.",
  },
  {
    question: "How does AI integrate with help desk software?",
    answer:
      "AI can assist support teams with suggested replies, ticket summaries, automated workflows, customer insights, and routine customer inquiries.",
  },
  {
    question: "What integrations are available with Alchemize Technologies's help desk software?",
    answer:
      "Help desk software supports integrations with communication channels, CRM tools, messaging platforms, and applications available through the app marketplace.",
  },
  {
    question: "Does Alchemize Technologies's help desk support multiple languages?",
    answer:
      "Help desk tools can support multilingual customer service operations. Language availability depends on the specific feature and connected channel.",
  },
  {
    question: "What help desk features are available in each Service Hub tier?",
    answer:
      "Available features vary by subscription. Advanced automation, SLA management, reporting, and team management capabilities may require premium plans.",
  },
];

const popularFeatures = [
  {
    icon: "🎫",
    title: "Help Desk & Ticketing Software",
    description:
      "Centralize all customer requests in one place to help your team deliver a better customer experience.",
  },
  {
    icon: "🤝",
    title: "Customer Success Management",
    description:
      "Drive proactive customer value and empower reps to manage their entire book of business in one place.",
  },
  {
    icon: "📚",
    title: "Knowledge Base Software",
    description:
      "Create a knowledge base that provides customers with the information they need to make decisions.",
  },
  {
    icon: "💬",
    title: "Live Chat Software",
    description:
      "Connect with customers in real time and provide personalized support.",
  },
  {
    icon: "📊",
    title: "Customer Feedback Software",
    description:
      "Collect valuable customer feedback and improve your customer experience.",
  },
  {
    icon: "⚙️",
    title: "Customer Service Automation",
    description:
      "Automate repetitive support tasks and help your team work more efficiently.",
  },
];

const customerLogos = [
  { name: "DoorDash", image: "doordash.webp" },
  { name: "Reddit", image: "reddit.webp" },
  { name: "Eventbrite", image: "eventbrite.webp" },
  { name: "Canva", image: "canva.webp" },
  { name: "SoundCloud", image: "soundcloud.webp" },
  { name: "Trustpilot", image: "trustpilot.webp" },
];

function DeskWorkspace() {
  const [activeFaq, setActiveFaq] = useState(null);
  const [activeImage, setActiveImage] = useState(null);
  const [slideIndex, setSlideIndex] = useState(0);

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const nextSlide = () => {
    setSlideIndex(
      (previous) => (previous + 1) % popularFeatures.length
    );
  };

  const previousSlide = () => {
    setSlideIndex(
      (previous) =>
        (previous - 1 + popularFeatures.length) %
        popularFeatures.length
    );
  };

  const visibleFeatures = Array.from(
    { length: 3 },
    (_, index) =>
      popularFeatures[
        (slideIndex + index) % popularFeatures.length
      ]
  );

  const renderFeature = (feature, reverse = false) => (
    <section
      key={feature.title}
      className={`dw-feature-section ${
        reverse ? "dw-feature-reverse" : ""
      }`}
    >
      <div className="dw-feature-inner dw-container">
        <div className="dw-feature-text">
          <h2>{feature.title}</h2>

          {feature.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        <div className="dw-feature-media">
          <button
            type="button"
            className="dw-image-button"
            onClick={() => setActiveImage(feature)}
          >
            <img
              src={imagePath + feature.image}
              alt={feature.alt}
              loading="lazy"
            />
          </button>

          <button
            type="button"
            className="dw-enlarge-button"
            onClick={() => setActiveImage(feature)}
          >
            Click to enlarge
          </button>
        </div>
      </div>
    </section>
  );

  return (
    <main className="desk-workspace-page">

      {/* Breadcrumb */}

      <div className="dw-breadcrumb dw-container">
        <Link to="/service">Service Hub</Link>
        <span>›</span>
        <span>Help Desk Software</span>
      </div>

      {/* Hero Section */}

      <section className="dw-hero">
        <div className="dw-container dw-hero-inner">
          <div className="dw-hero-content">
            <h1>Help Desk Software</h1>

            <p>
              Resolve customer requests faster with help
              desk software that connects to your CRM.
            </p>

            <div className="dw-button-group">
              <a
                href="/signup"
                className="dw-btn dw-btn-primary"
              >
                Get started free
              </a>

              <a
                href="/demo"
                className="dw-btn dw-btn-outline"
              >
                Get a demo
              </a>
            </div>
          </div>

          <div className="dw-hero-image">
            <img
              src={imagePath + "helpdesk-hero.webp"}
              alt="Help Desk user interface with ticket overview"
            />
          </div>
        </div>
      </section>

      {/* Benefits Section */}

      <section className="dw-benefits">
        <div className="dw-container dw-benefits-grid">

          <div className="dw-benefit">
            <span className="dw-check">✓</span>
            <p>
              Deliver personalized, AI-powered support with
              a complete view of every customer interaction
            </p>
          </div>

          <div className="dw-benefit">
            <span className="dw-check">✓</span>
            <p>
              Save time and reduce errors with intelligent
              automation and seamless CRM integration
            </p>
          </div>

          <div className="dw-benefit">
            <span className="dw-check">✓</span>
            <p>
              Improve agent efficiency and resolution times
              across all connected channels
            </p>
          </div>

        </div>
      </section>

      {/* AI and Automation */}

      {renderFeature(features[0], true)}

      {/* Customer Logos */}

      <section className="dw-customers">
        <div className="dw-container">
          <h2>
            311,000+ customers in over 135 countries
            grow their businesses with Alchemize Technologies
          </h2>

          <div className="dw-logo-grid">
            {customerLogos.map((logo) => (
              <div className="dw-logo-item" key={logo.name}>
                <img
                  src={imagePath + logo.image}
                  alt={logo.name}
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reporting Section */}

      {renderFeature(features[1])}

      {/* Team Management Section */}

      {renderFeature(features[2], true)}

      {/* Communication Channels Section */}

      {renderFeature(features[3])}

      {/* Contact Section */}

      <section className="dw-contact">
        <div className="dw-container dw-contact-inner">
          <div>
            <h2>Have questions?</h2>
            <p>
              Give us a call and we'll walk you through it.
            </p>
          </div>

          <a
            className="dw-contact-number"
            href="tel:+18884827768"
          >
            ☎ &nbsp; +1 888 482 7768
          </a>
        </div>
      </section>

      {/* Enterprise Section */}

      <section className="dw-enterprise">
        <div className="dw-container dw-enterprise-inner">
          <div className="dw-enterprise-icon">
            <span>✦</span>
          </div>

          <div className="dw-enterprise-content">
            <h2>Looking for enterprise features?</h2>

            <p>
              Alchemize Technologies’s customer platform offers enterprise
              software for marketing, sales, customer service,
              content management, and operations. Get premium
              versions of all our free features — and much more!
            </p>

            <a
              href="/demo"
              className="dw-btn dw-btn-primary"
            >
              Get a demo
            </a>
          </div>
        </div>
      </section>

      {/* Related Resources */}

      <section className="dw-resources">
        <div className="dw-container">

          <div className="dw-section-heading">
            <h2>Related Resources</h2>
            <p>
              If you’re interested in help desk software,
              these related resources may help.
            </p>
          </div>

          <div className="dw-resource-grid">
            {resources.map((resource) => (
              <article
                className="dw-resource-card"
                key={resource.title}
              >
                {resource.internal ? (
                  <Link to={resource.url} className="dw-resource-image-link">
                    <img src={imagePath + resource.image} alt={resource.title} loading="lazy" />
                  </Link>
                ) : (
                  <img src={imagePath + resource.image} alt={resource.title} loading="lazy" />
                )}

                <div className="dw-resource-content">
                  <h3>
                    {resource.internal ? (
                      <Link to={resource.url} className="dw-resource-title-link">
                        {resource.title}
                      </Link>
                    ) : resource.title}
                  </h3>
                  <p>{resource.description}</p>

                  {resource.internal ? (
                    <Link to={resource.url}>{resource.linkText} →</Link>
                  ) : (
                    <a href={resource.url} target="_blank" rel="noopener noreferrer">
                      {resource.linkText} →
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* FAQ Section */}

      <section className="dw-faq">
        <div className="dw-container">

          <div className="dw-section-heading">
            <h2>Frequently Asked Questions</h2>
            <p>
              Get answers about Alchemize Technologies's help desk software
              features, pricing, and implementation
            </p>
          </div>

          <div className="dw-faq-list">
            {faqs.map((faq, index) => (
              <div
                className={`dw-faq-item ${
                  activeFaq === index ? "dw-faq-active" : ""
                }`}
                key={faq.question}
              >
                <button
                  type="button"
                  className="dw-faq-question"
                  onClick={() => toggleFaq(index)}
                  aria-expanded={activeFaq === index}
                  aria-controls={`dw-faq-answer-${index}`}
                >
                  <span>{faq.question}</span>

                  <span className="dw-faq-symbol">
                    {activeFaq === index ? "−" : "+"}
                  </span>
                </button>

                {activeFaq === index && (
                  <div
                    className="dw-faq-answer"
                    id={`dw-faq-answer-${index}`}
                  >
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Popular Features Slider */}

      <section className="dw-popular">
        <div className="dw-container">

          <div className="dw-section-heading">
            <h2>Popular Features in Service Hub</h2>

            <p>
              Premium help desk features are available in
              Service Hub. Explore additional Service Hub
              features below.
            </p>
          </div>

          <div className="dw-slider-wrapper">

            <button
              type="button"
              className="dw-slider-arrow"
              onClick={previousSlide}
              aria-label="Previous features"
            >
              ‹
            </button>

            <div className="dw-popular-grid">
              {visibleFeatures.map((feature) => (
                <article
                  className="dw-popular-card"
                  key={feature.title}
                >
                  <span className="dw-popular-icon">
                    {feature.icon}
                  </span>

                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>

                  <Link to="/service">
                    Learn more →
                  </Link>
                </article>
              ))}
            </div>

            <button
              type="button"
              className="dw-slider-arrow"
              onClick={nextSlide}
              aria-label="Next features"
            >
              ›
            </button>

          </div>

          <div className="dw-slider-dots">
            {popularFeatures.map((feature, index) => (
              <button
                type="button"
                key={feature.title}
                className={
                  slideIndex === index ? "dw-dot-active" : ""
                }
                onClick={() => setSlideIndex(index)}
                aria-label={`Show feature ${index + 1}`}
                aria-pressed={slideIndex === index}
              />
            ))}
          </div>

        </div>
      </section>

      {/* Image Enlarge Modal */}

      {activeImage && (
        <div
          className="dw-modal"
          onClick={() => setActiveImage(null)}
        >
          <div
            className="dw-modal-content"
            role="dialog"
            aria-modal="true"
            aria-label={activeImage.alt}
            onClick={(event) => event.stopPropagation()}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                setActiveImage(null);
              }
            }}
          >
            <button
              type="button"
              className="dw-modal-close"
              onClick={() => setActiveImage(null)}
              aria-label="Close image"
              autoFocus
            >
              ×
            </button>

            <img
              src={imagePath + activeImage.image}
              alt={activeImage.alt}
            />
          </div>
        </div>
      )}

    </main>
  );
}

export default DeskWorkspace;