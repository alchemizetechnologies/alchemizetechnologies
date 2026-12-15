
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const signupUrl = "https://app.hubspot.com/signup";

/* ================= IMAGE PATHS ================= */

const images = {"hero": "", "overview": "", "share": "", "analytics": "", "personalize": "", "inbox": "", "marketingGuide": "", "templatesGuide": "", "salesTemplates": ""};

/* ================= FEATURE DATA ================= */

const features = [
  {
    "title": "Send personalized emails in less time to close more deals.",
    "description": "Stop reps from having to write the same emails repeatedly. With Sales Hub's AI-powered email templates tool, your team can easily reuse your top-performing email templates to save time and repurpose the copy you know works. Personalize emails and send them directly from your Gmail, Outlook, or Office 365 inbox. Prospects will receive the attention they deserve, while your reps will get hours back to focus on what moves deals forward.",
    "image": images.overview,
    "imageTitle": "HubSpot email templates builder drafting email in inbox"
  },
  {
    "title": "Turn winning emails into templates your team can share.",
    "description": "Rather than trying to recreate emails that work, simply save the messages that drive results as templates. In one click, your team will have access to proven email templates that can be customized for any situation. That means less time writing and more time selling.",
    "image": images.share,
    "imageTitle": "Collection of email templates shown in HubSpot email templates software"
  },
  {
    "title": "Optimize email templates based on real insights.",
    "description": "Identify your most successful email templates with built-in reporting. With HubSpot’s email template builder, you can understand which templates drive the results you care about, including real-time open rates, click data, and engagement metrics. Your team can confidently duplicate the messages that drive results and retire those that don’t.",
    "image": images.analytics,
    "imageTitle": "HubSpot email templates analytics showing bar chart of sends, opens, clicks, and replies"
  },
  {
    "title": "Personalize one-on-one emails at scale with AI.",
    "description": "Personalize email content for every prospect to keep them engaged and loyal. Draft sales templates with AI to use in one-on-one emails and sequences. Add personalization tokens, relevant documents, meeting links, and videos to your emails in a few clicks to tailor them to each prospect.",
    "image": images.personalize,
    "imageTitle": "HubSpot email templates interface showing ability to add personalization tokens"
  },
  {
    "title": "View, edit, and send email templates from your inbox.",
    "description": "Stop switching between platforms. Work out of an inbox with HubSpot’s email template builder, which is compatible with the apps you already use, including Gmail, Outlook, and Office 365. Save, view, and tailor email templates to your recipients all from your inbox to save time and drive the best results.",
    "image": images.inbox,
    "imageTitle": "List of HubSpot email templates shown in email inbox"
  }
];

/* ================= RELATED RESOURCES ================= */

const resources = [
  {
    "title": "Email Marketing Guide",
    "description": "Learn email marketing best practices in this free guide, from strategy to list-building to tracking.",
    "linkText": "Get the email marketing guide",
    "image": images.marketingGuide,
    "path": "/emailmarketingguide"
  },
  {
    "title": "Email Templates Guide",
    "description": "Learn how to personalize one-on-one emails at scale with this in-depth guide on sales email templates.",
    "linkText": "Learn more about sales templates",
    "image": images.templatesGuide,
    "path": "/emailtemplateguide"
  },
  {
    "title": "50 Free Sales Email Templates",
    "description": "Find inspiration for your next sales email with these free templates that actually convert.",
    "linkText": "Download sales email templates",
    "image": images.salesTemplates,
    "path": "/salesemailtemplate"
  }
];

/* ================= FAQ DATA ================= */

const faqs = [
  {
    "question": "What are email templates?",
    "answer": "Email templates are reusable messages that can be customized for individual recipients and shared across a team."
  },
  {
    "question": "How much does HubSpot’s email template builder cost?",
    "answer": "Free and premium features are available. Limits and advanced capabilities depend on the subscription."
  },
  {
    "question": "How much time does it take to implement email templates?",
    "answer": "You can start with a reusable message and customize it. Team rollout and inbox integration may require additional setup."
  },
  {
    "question": "Are there best practices for creating and sending sales email templates?",
    "answer": "Keep messages concise, personalize relevant details, use a clear call to action, and review performance. Respect recipient preferences and applicable email rules."
  },
  {
    "question": "How do I create a sales email?",
    "answer": "Define your goal, write a relevant subject line, explain the value to the prospect, and include a clear next step."
  },
  {
    "question": "Can I create personalized sales emails with HubSpot’s template builder?",
    "answer": "Templates can include personalization tokens and recipient-specific content. Review the final message before sending."
  },
  {
    "question": "How do I use email templates?",
    "answer": "Select a saved template, customize it for the recipient, check the details, and send through your connected inbox."
  },
  {
    "question": "What are the benefits of using email templates for sales teams?",
    "answer": "Templates reduce repetitive writing, help teams share effective messaging, and support more consistent outreach."
  },
  {
    "question": "Does HubSpot's email template builder include AI features?",
    "answer": "AI-assisted drafting and customization are described in the product overview. Availability can depend on your plan."
  },
  {
    "question": "Can I track email template performance and ROI?",
    "answer": "Reporting can help track opens, clicks and engagement. Connect these metrics with conversions and costs to evaluate ROI."
  }
];

/* ================= POPULAR FEATURES ================= */

const popularFeatures = [
  {
    "title": "Free Meeting Scheduler",
    "description": "Add a meeting scheduler link to your website and emails to book more appointments.",
    "path": "/free-meeting-scheduler"
  },
  {
    "title": "Free Email Tracking Software",
    "description": "Get notified when leads open your emails so you can close more deals with timely follow-ups.",
    "path": "/free-email-tracking"
  },
  {
    "title": "Sales Automation Tools",
    "description": "Automate lead rotation, follow-ups, and more with workflows and sequences that drive efficiency.",
    "path": "/sales-automation"
  },
  {
    "title": "AI Content Writer",
    "description": "Generate engaging content with AI.",
    "path": "/aicontentwriter"
  },
  {
    "title": "Contact Management Software",
    "description": "Keep CRM records up to date.",
    "path": "/contactmanagement"
  },
  {
    "title": "Free CRM Software",
    "description": "Manage customer relationships in one place.",
    "path": "/fullyintegratedsmartcrm"
  }
];

/* ================= FOOTER DATA ================= */

const footerGroups = [
  {
    title: "Popular Features",
    items: [
      ["All Products and Features", "/fullyintegratedsmartcrm"],
      ["HubSpot AEO", "/aeo"],
      ["Free Meeting Scheduler App", "/free-meeting-scheduler"],
      ["Email Tracking Software", "/free-email-tracking"],
      ["AI Content Writer", "/aicontentwriter"],
      ["AI Website Generator", ""],
      ["Email Marketing Software", ""],
      ["Lead Management Software", "/lead-management"],
      ["AI Prospecting Agent", "/prospecting-agent"],
      ["Free Website Builder", ""],
      ["Free Landing Page Builder", ""],
      ["Free Online Form Builder", ""],
      ["Free Chatbot Builder", "/chatbotbuilder"],
      ["Free Live Chat Software", ""],
      ["Marketing Analytics", "/marketing-analytics"],
      ["Breeze Assistant", "/alchemize-assistant"],
      ["Free Web Hosting", ""],
    ],
  },
  {
    title: "Free Tools",
    items: [
      ["See All Free Business Tools", ""],
      ["AI Search Grader", ""],
      ["AI Search Sensor", ""],
      ["Make My Persona", ""],
      ["Email Signature Generator", ""],
      ["Free Business Templates", ""],
      ["Software Comparisons Library", ""],
      ["Website Templates", ""],
      ["Connector for Claude", ""],
    ],
  },
  {
    title: "Company",
    items: [
      ["About Us", ""],
      ["Careers", ""],
      ["Management Team", ""],
      ["Board of Directors", ""],
      ["Investor Relations", ""],
      ["Blog", ""],
      ["Sustainability", ""],
      ["Contact Us", ""],
    ],
  },
  {
    title: "Customers",
    items: [
      ["Customer Support", ""],
      ["Join a Local User Group", ""],
    ],
  },
  {
    title: "Partners",
    items: [
      ["All Partner Programs", ""],
      ["Solutions Partner Program", ""],
      ["Technology Partner Program", ""],
      ["HubSpot for Startups", ""],
      ["Affiliate Program", ""],
    ],
  },
];

/* ================= IMAGE COMPONENT ================= */

function EmailTemplateImage({
  src,
  label,
  className = "",
}) {
  return (
    <div className={`et-image-box ${className}`}>
      {src ? (
        <img src={src} alt={label} loading="lazy" />
      ) : (
        <div
          className="et-image-placeholder"
          role="img"
          aria-label={label}
        >
          {/* Add your image here */}
        </div>
      )}
    </div>
  );
}

/* ================= MAIN COMPONENT ================= */

export default function EmailTemplates() {
  const [activeFaq, setActiveFaq] = useState(null);
  const [slide, setSlide] = useState(0);
  const [visible, setVisible] = useState(3);
  const [modal, setModal] = useState(null);
  const [highContrast, setHighContrast] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);

    const handleResize = () => {
      setVisible(
        window.innerWidth <= 600
          ? 1
          : window.innerWidth <= 900
          ? 2
          : 3
      );

      setSlide(0);
    };

    handleResize();

    window.addEventListener("resize", handleResize);

    return () =>
      window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setModal(null);
        setActiveMenu(null);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () =>
      window.removeEventListener("keydown", handleEscape);
  }, []);

  const maxSlide = Math.max(
    0,
    popularFeatures.length - visible
  );

  const nextSlide = () => {
    setSlide((previous) =>
      previous >= maxSlide ? 0 : previous + 1
    );
  };

  const previousSlide = () => {
    setSlide((previous) =>
      previous === 0 ? maxSlide : previous - 1
    );
  };

  const showNotice = (title) => {
    setModal({
      title,
      message:
        "This destination has not been connected yet.",
    });
  };

  const showImage = (feature) => {
    setModal({
      title: feature.imageTitle,
      image: feature.image,
      isImage: true,
    });
  };

  const summarize = async (name, url) => {
    const prompt = "Summarize this email template builder product overview: " + features.map(f => f.title + " " + f.description).join("\n\n");
    try {
      await navigator.clipboard.writeText(prompt);
      setModal({ title: name, message: "Summary prompt copied. Open the assistant and paste it to generate a summary.", assistantUrl: url });
    } catch {
      setModal({ title: name, message: "Copy the prompt below and paste it into the assistant.", prompt, assistantUrl: url });
    }
  };

  const toggleFaq = (index) => {
    setActiveFaq((previous) =>
      previous === index ? null : index
    );
  };

  return (
    <main
      className={`et-page ${
        highContrast ? "et-high-contrast" : ""
      }`}
    >
      <a
        href="#et-main-content"
        className="et-skip-link"
      >
        Skip to content
      </a>

      {/* ================= TOP HEADER ================= */}

      <div className="et-topbar">
        <div className="et-container et-topbar-inner">
          <div className="et-top-left">
            <div className="et-menu-wrapper">
              <button
                type="button"
                onClick={() =>
                  setActiveMenu(
                    activeMenu === "language"
                      ? null
                      : "language"
                  )
                }
              >
                ◎ English ▾
              </button>

              {activeMenu === "language" && (
                <div className="et-dropdown">
                  <button
                    type="button"
                    onClick={() => setActiveMenu(null)}
                  >
                    English ✓
                  </button>
                </div>
              )}
            </div>

            <label className="et-contrast">
              <input
                type="checkbox"
                checked={highContrast}
                onChange={(e) =>
                  setHighContrast(e.target.checked)
                }
              />
              High Contrast
            </label>
          </div>

          <div className="et-top-right">
            <a href="https://help.hubspot.com/">
              Customer Support
            </a>

            <a href="tel:+18884827768">
              Contact Sales
            </a>

            <a href="https://app.hubspot.com/login">
              Log in
            </a>

            <button
              type="button"
              onClick={() => showNotice("About")}
            >
              About
            </button>
          </div>
        </div>
      </div>

      {/* ================= NAVBAR ================= */}

      <header className="et-navbar">
        <div className="et-container et-nav-inner">
          <Link to="/" className="et-brand">
            HubSp<span>o</span>t
          </Link>

          <nav className="et-nav-links">
            <div className="et-menu-wrapper">
              <button
                type="button"
                aria-expanded={activeMenu === "products"}
                onClick={() =>
                  setActiveMenu(
                    activeMenu === "products"
                      ? null
                      : "products"
                  )
                }
              >
                Products ▾
              </button>

              {activeMenu === "products" && (
                <div className="et-dropdown">
                  <Link to="/marketing">
                    Marketing Hub
                  </Link>

                  <Link to="/sales">Sales Hub</Link>

                  <Link to="/service">Service Hub</Link>

                  <Link to="/content">Content Hub</Link>

                  <Link to="/data">Data Hub</Link>

                  <Link to="/fullyintegratedsmartcrm">
                    Smart CRM
                  </Link>
                </div>
              )}
            </div>

            <div className="et-menu-wrapper">
              <button
                type="button"
                aria-expanded={activeMenu === "solutions"}
                onClick={() =>
                  setActiveMenu(
                    activeMenu === "solutions"
                      ? null
                      : "solutions"
                  )
                }
              >
                Solutions ▾
              </button>

              {activeMenu === "solutions" && (
                <div className="et-dropdown">
                  <Link to="/smallbuisness">
                    Small Businesses
                  </Link>

                  <Link to="/customerplatform">
                    Customer Platform
                  </Link>

                  <Link to="/app-marketplace">
                    App Marketplace
                  </Link>
                </div>
              )}
            </div>

            <a href="https://www.hubspot.com/pricing">
              Pricing
            </a>

            <div className="et-menu-wrapper">
              <button
                type="button"
                aria-expanded={activeMenu === "resources"}
                onClick={() =>
                  setActiveMenu(
                    activeMenu === "resources"
                      ? null
                      : "resources"
                  )
                }
              >
                Resources ▾
              </button>

              {activeMenu === "resources" && (
                <div className="et-dropdown">
                  <a href="https://academy.hubspot.com/">
                    HubSpot Academy
                  </a>

                  <a href="https://www.hubspot.com/resources">
                    Free Resources
                  </a>

                  <a href="#et-faq" onClick={() => setActiveMenu(null)}>
                    FAQs
                  </a>
                </div>
              )}
            </div>
          </nav>

          <a
            href={signupUrl}
            className="et-btn et-nav-btn"
          >
            Get started free
          </a>
        </div>
      </header>

      {/* ================= BREADCRUMB ================= */}

      <nav
        className="et-container et-breadcrumb"
        aria-label="Breadcrumb"
        id="et-main-content"
      >
        <Link to="/sales">
          Sales Hub
        </Link>

        <span>›</span>

        <span>Free Email Template Builder</span>
      </nav>

      {/* ================= HERO ================= */}

      <section className="et-hero">
        <div className="et-container et-hero-grid">
          <div className="et-hero-content">
            <p className="et-eyebrow">
              Sales Hub
            </p>

            <h1>
              Free Email Template Builder
            </h1>

            <p className="et-hero-description">
              Use AI-powered, shareable, and customizable email templates that are proven to help your team close deals.
            </p>

            <a href={signupUrl} className="et-btn">
              Get started free
            </a>

            <small className="et-note">
              No credit card required. Free and premium
              features available.
            </small>
          </div>

          <EmailTemplateImage
            src={images.hero}
            label="HubSpot email template builder showing edit template interface"
            className="et-hero-image"
          />
        </div>
      </section>

      {/* ================= BENEFITS ================= */}

      <section className="et-benefits">
        <div className="et-container et-benefits-grid">
          <article>
            <span className="et-check">✓</span>
            <p>
              Send sales sequences that generate more leads with AI-powered customization
            </p>
          </article>

          <article>
            <span className="et-check">✓</span>
            <p>
              Share proven templates that drive higher email click-through rates across your team
            </p>
          </article>

          <article>
            <span className="et-check">✓</span>
            <p>
              Easily track opens, clicks, and conversions
            </p>
          </article>
        </div>
      </section>

      {/* ================= FEATURE SECTIONS ================= */}

      {features.map((feature, index) => (
        <section
          key={feature.title}
          className={`et-section ${
            index % 2 === 0 ? "et-soft" : ""
          }`}
        >
          <div
            className={`et-container et-feature-grid ${
              index % 2 !== 0 ? "et-reverse" : ""
            }`}
          >
            <div className="et-feature-content">
              <h2>{feature.title}</h2>

              {feature.description.split("\n\n").map((paragraph, i) => <p key={i}>{paragraph}</p>)}
              {index === 0 && (
                <div className="et-summary">
                  <p>Let AI summarize this page in seconds. Choose your favorite AI assistant below:</p>
                  <div className="et-summary-links">
                    {[["ChatGPT", "https://chatgpt.com/"], ["Perplexity", "https://www.perplexity.ai/"], ["Claude", "https://claude.ai/"], ["Gemini", "https://gemini.google.com/"], ["Grok", "https://grok.com/"]].map(([name, url]) => (
                      <button key={name} type="button" onClick={() => summarize(name, url)}>{name}</button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="et-feature-media">
              <button
                type="button"
                className="et-image-trigger"
                onClick={() => showImage(feature)}
                aria-label={`Enlarge ${feature.imageTitle}`}
              >
                <EmailTemplateImage
                  src={feature.image}
                  label={feature.imageTitle}
                  className="et-feature-image"
                />
              </button>

              <button
                type="button"
                className="et-enlarge"
                onClick={() => showImage(feature)}
              >
                ⊕ Click to enlarge
              </button>
            </div>
          </div>
        </section>
      ))}

      {/* ================= CONTACT SALES ================= */}

      <section className="et-call-section">
        <div className="et-container et-center">
          <h2>
            Have questions? Give us a call and we'll walk
            you through it.
          </h2>

          <a
            href="tel:+18884827768"
            className="et-call-button"
          >
            ☎ &nbsp; +1 888 482 7768
          </a>
        </div>
      </section>

      <section className="et-section et-enterprise">
        <div className="et-container et-center">
          <h2>Looking for enterprise features?</h2>
          <p>HubSpot’s customer platform offers enterprise software for marketing, sales, customer service, content management, and operations. Get premium versions of all our free features — and much more!</p>
          <a className="et-btn" href="https://www.hubspot.com/products/get-demo">Get a demo</a>
        </div>
      </section>

      {/* ================= RELATED RESOURCES ================= */}

      <section className="et-section et-soft">
        <div className="et-container">
          <div className="et-center et-heading">
            <h2>Related Resources</h2>

            <p>
              If you’re interested in email template builder,
              these related resources may help.
            </p>
          </div>

          <div className="et-resource-grid">
            {resources.map((resource) => (
              <article
                className="et-resource-card"
                key={resource.title}
              >
                <EmailTemplateImage
                  src={resource.image}
                  label={resource.title}
                  className="et-resource-image"
                />

                <div className="et-resource-body">
                  <h3><Link to={resource.path}>{resource.title}</Link></h3>

                  <p>{resource.description}</p>

                  {resource.path ? (
                    <Link
                      to={resource.path}
                      className="et-text-link"
                    >
                      {resource.linkText} →
                    </Link>
                  ) : resource.url ? (
                    <a
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="et-text-link"
                    >
                      {resource.linkText} →
                    </a>
                  ) : (
                    <button
                      type="button"
                      className="et-text-link"
                      onClick={() =>
                        showNotice(resource.title)
                      }
                    >
                      {resource.linkText} →
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FAQ ================= */}

      <section
        className="et-section et-faq-section"
        id="et-faq"
      >
        <div className="et-container">
          <h2 className="et-center">
            Frequently Asked Questions
          </h2>
          <p className="et-center">Get answers to common questions about HubSpot's email template builder.</p>

          <div className="et-faq-list">
            {faqs.map((faq, index) => (
              <article
                key={faq.question}
                className={`et-faq-item ${
                  activeFaq === index
                    ? "et-faq-active"
                    : ""
                }`}
              >
                <button
                  type="button"
                  className="et-faq-question"
                  aria-expanded={activeFaq === index}
                  aria-controls={`et-answer-${index}`}
                  onClick={() => toggleFaq(index)}
                >
                  <span>{faq.question}</span>

                  <span className="et-faq-icon">
                    {activeFaq === index ? "−" : "+"}
                  </span>
                </button>

                <div
                  className="et-faq-answer"
                  id={`et-answer-${index}`}
                  hidden={activeFaq !== index}
                >
                  <p>{faq.answer}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================= POPULAR FEATURES ================= */}

      <section className="et-section et-soft">
        <div className="et-container">
          <div className="et-center et-heading">
            <h2>Popular Features in Sales Hub</h2>

            <p>
              Email template builder is available in Sales Hub. Explore additional Sales Hub features below.
            </p>
          </div>

          <div className="et-carousel">
            <button
              type="button"
              className="et-carousel-arrow"
              onClick={previousSlide}
              aria-label="Previous"
            >
              ‹
            </button>

            <div className="et-carousel-window">
              <div
                className="et-carousel-track"
                style={{
                  transform: `translateX(-${
                    (slide * 100) / visible
                  }%)`,
                }}
              >
                {popularFeatures.map((feature) => (
                  <div
                    className="et-carousel-slide"
                    key={feature.title}
                    style={{
                      flexBasis: `${100 / visible}%`,
                    }}
                  >
                    <article className="et-popular-card">
                      <div className="et-popular-icon">
                        ✦
                      </div>

                      <h3>
                        {feature.path ? (
                          <Link to={feature.path}>
                            {feature.title}
                          </Link>
                        ) : (
                          <button
                            type="button"
                            className="et-title-button"
                            onClick={() =>
                              showNotice(feature.title)
                            }
                          >
                            {feature.title}
                          </button>
                        )}
                      </h3>

                      <p>{feature.description}</p>
                    </article>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              className="et-carousel-arrow"
              onClick={nextSlide}
              aria-label="Next"
            >
              ›
            </button>
          </div>

          <div className="et-carousel-dots">
            {Array.from(
              { length: maxSlide + 1 },
              (_, index) => (
                <button
                  key={index}
                  type="button"
                  className={
                    slide === index ? "et-dot-active" : ""
                  }
                  aria-label={`Go to slide ${index + 1}`}
                  aria-current={slide === index}
                  onClick={() => setSlide(index)}
                />
              )
            )}
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}

      <footer className="et-footer">
        <div className="et-container">
          <div className="et-footer-grid">
            {footerGroups.map((group) => (
              <div
                className="et-footer-column"
                key={group.title}
              >
                <h4>{group.title}</h4>

                {group.items.map(([title, path]) =>
                  path ? (
                    <Link key={title} to={path}>
                      {title}
                    </Link>
                  ) : (
                    <button
                      key={title}
                      type="button"
                      onClick={() => showNotice(title)}
                    >
                      {title}
                    </button>
                  )
                )}
              </div>
            ))}
          </div>

          <div className="et-footer-social">
            {[
              ["Facebook", "https://www.facebook.com/hubspot"],
              ["Instagram", "https://www.instagram.com/hubspot/"],
              ["YouTube", "https://www.youtube.com/@HubSpot"],
              ["Twitter", "https://twitter.com/HubSpot"],
              ["LinkedIn", "https://www.linkedin.com/company/hubspot/"],
              ["Reddit", "https://www.reddit.com/r/hubspot/"],
              ["TikTok", "https://www.tiktok.com/@hubspot"],
            ].map(([name, url]) => (
              <a
                key={name}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {name}
              </a>
            ))}
          </div>

          <div className="et-footer-bottom">
            <Link to="/" className="et-footer-brand">
              HubSpot
            </Link>

            <p>Copyright © 2026 HubSpot, Inc.</p>

            <div className="et-legal-links">
              <a href="https://legal.hubspot.com/">
                Legal Center
              </a>

              <a href="https://legal.hubspot.com/privacy-policy">
                Privacy Policy
              </a>

              <a href="https://www.hubspot.com/security">
                Security
              </a>

              <button
                type="button"
                onClick={() =>
                  showNotice("Website Accessibility")
                }
              >
                Website Accessibility
              </button>

              <button
                type="button"
                onClick={() =>
                  showNotice("Manage Cookies")
                }
              >
                Manage Cookies
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* ================= MODAL ================= */}

      {modal && (
        <div
          className="et-modal-overlay"
          onClick={() => setModal(null)}
        >
          <section
            className="et-modal"
            role="dialog"
            aria-modal="true"
            aria-label={modal.title}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="et-modal-close"
              aria-label="Close"
              autoFocus
              onClick={() => setModal(null)}
            >
              ×
            </button>

            <h3>{modal.title}</h3>

            {modal.isImage ? (
              modal.image ? (
                <img
                  src={modal.image}
                  alt={modal.title}
                  className="et-modal-image"
                />
              ) : (
                <div className="et-modal-placeholder">
                  Image has not been added yet.
                </div>
              )
            ) : (
              <div><p>{modal.message}</p>{modal.prompt && <textarea className="et-prompt" readOnly value={modal.prompt} aria-label="Summary prompt" />}{modal.assistantUrl && <a className="et-btn" href={modal.assistantUrl} target="_blank" rel="noopener noreferrer">Open {modal.title}</a>}</div>
            )}
          </section>
        </div>
      )}
    </main>
  );
}
