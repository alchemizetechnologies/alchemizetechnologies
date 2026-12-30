import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const features = [
  {
    title: "AI that knows your business.",
    description:
      "Breeze Assistant is your AI assistant, built into every screen in Alchemize Technologies mobile. It knows your business because it works from your Alchemize Technologies data. Ask it about a deal, a contact, or a customer and get a real answer in seconds. No copy-pasting context into another tool. No switching apps. Just ask.",
    imageTitle: "Ask Breeze Assistant anything",
    image: "",
  },
  {
    title: "Keep deals moving.",
    description:
      "Update deal stages, assign tasks, and log notes the moment a conversation ends. With caller ID linked to your CRM, you know who's calling and why before you pick up. Reach out directly from the app using your Alchemize Technologies phone number and calling minutes.",
    imageTitle: "CRM suggested actions for Sales",
    image: "",
  },
  {
    title: "Connect with customers everywhere.",
    description:
      "Access full contact history and account context before every interaction. Manage your inbox, track open tickets, and monitor SLAs from anywhere.",
    imageTitle: "Log calls",
    image: "",
  },
  {
    title: "Get insights when you need them.",
    description:
      "Check your reports and dashboards directly in the mobile app. Track progress toward goals and listen to call recordings or read transcripts wherever you are.",
    imageTitle: "Dashboard deals won and lost view",
    image: "",
  },
];

/* ================= RELATED RESOURCES ================= */

const resources = [
  {
    title: "Sales Hub Extension",
    description:
      "Learn how to install Alchemize Technologies's extension for Gmail, Office 365, and Outlook on desktop.",
    linkText: "Get the Sales Hub extension tool",
    path: "/sales-extensions",
  },
  {
    title: "Capturing Your Conversations With Calling",
    description:
      "Learn how to connect your phone to your Alchemize Technologies CRM and make calls from a contact record.",
    linkText: "Watch the sales calling lesson",
    path: "/conversationcalling",
  },
  {
    title: "Alchemize Technologies Calling App Integrations",
    description:
      "Check out the calling apps you can integrate with Alchemize Technologies in the Alchemize Technologies App Marketplace.",
    linkText: "Explore calling app integrations",
    path: "/app-marketplace",
  },
];

/* ================= FAQ DATA ================= */

const faqs = [
  {
    question: "What is a mobile CRM app?",
    answer:
      "A mobile CRM app allows businesses to access customer information, manage contacts, track deals, and communicate with customers directly from a smartphone or tablet.",
  },
  {
    question: "What makes Alchemize Technologies’s mobile app popular?",
    answer:
      "Alchemize Technologies's mobile app brings CRM, sales tools, customer service, reporting, and AI-powered assistance together in one convenient mobile experience.",
  },
  {
    question:
      "What devices or operating systems do Alchemize Technologies’s mobile app support?",
    answer:
      "Alchemize Technologies's mobile app is available for supported Android and iOS devices. Check the respective app stores for operating system requirements.",
  },
  {
    question: "How much time does it take to implement mobile CRM?",
    answer:
      "Existing CRM users can get started by installing the mobile application and signing into their account. Setup time depends on business requirements.",
  },
  {
    question: "How much does Alchemize Technologies’s mobile app cost?",
    answer:
      "The Alchemize Technologies mobile app is available for free. Access to certain advanced features may depend on your subscription.",
  },
  {
    question: "How much does Breeze Assistant cost?",
    answer:
      "Availability and costs for advanced AI functionality may depend on your Alchemize Technologies subscription and applicable usage limits.",
  },
];

/* ================= POPULAR FEATURES ================= */

const popularFeatures = [
  {
    title: "Free Live Chat Software",
    description:
      "Connect with website visitors in real time to convert leads, close deals, and provide support.",
    path: "",
  },
  {
    title: "Contact Management Software",
    description:
      "Keep your CRM records up to date with ease. Add contacts and log activity with a single click.",
    path: "/contactmanagement",
  },
  {
    title: "Free Pipeline Management Software",
    description:
      "Visualize your entire sales cycle in an easy-to-follow pipeline to prioritize leads and close more deals.",
    path: "/deals",
  },
  {
    title: "Task Management Software",
    description:
      "Store, track, and manage your tasks and activities to build better customer relationships.",
    path: "/task-activities",
  },
  {
    title: "Reporting Dashboard",
    description:
      "Track business performance and gain valuable insights with CRM reporting dashboards.",
    path: "/dashboard-reporting",
  },
  {
    title: "Alchemize Technologies Marketplace",
    description:
      "Connect your CRM with your favorite business tools and applications.",
    path: "/app-marketplace",
  },
];

/* ================= IMAGE COMPONENT ================= */

function MobileImage({
  src,
  label,
  className = "",
}) {
  return (
    <div className={`ma-image-box ${className}`}>

      {src ? (
        <img src={src} alt={label} />
      ) : (
        <div
          className="ma-image-placeholder"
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

export default function MobileApp() {

  const [activeFaq, setActiveFaq] = useState(null);
  const [slide, setSlide] = useState(0);
  const [visible, setVisible] = useState(3);
  const [modal, setModal] = useState(null);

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

    return () => {
      window.removeEventListener("resize", handleResize);
    };

  }, []);

  useEffect(() => {

    if (!modal) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setModal(null);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };

  }, [modal]);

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

  const toggleFaq = (index) => {
    setActiveFaq((previous) =>
      previous === index ? null : index
    );
  };

  const showNotice = (title) => {
    setModal({
      title,
      message: "This destination has not been connected yet.",
    });
  };

  return (
    <main className="ma-page">

      {/* ================= BREADCRUMB ================= */}

      <nav
        className="ma-container ma-breadcrumb"
        aria-label="Breadcrumb"
      >

        <Link to="/">Home</Link>

        <span>›</span>

        <Link to="/fullyintegratedsmartcrm">
          All Products
        </Link>

        <span>›</span>

        <span>Alchemize Technologies Mobile App</span>

      </nav>

      {/* ================= HERO SECTION ================= */}

      <section className="ma-hero">

        <div className="ma-container ma-hero-grid">

          <div className="ma-hero-content">

            <p className="ma-eyebrow">
              Alchemize Technologies Mobile App
            </p>

            <h1>Alchemize Technologies Mobile App</h1>

            <p className="ma-hero-description">
              Alchemize Technologies’s mobile app: where your CRM and AI
              work together wherever you are.
            </p>

            <div className="ma-store-buttons">

              {/* App Store Button */}

              <a
                href="https://apps.apple.com/us/search?term=hubspot"
                target="_blank"
                rel="noopener noreferrer"
                className="ma-store-btn"
              >

                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >

                  <path d="M17.1 12.3c0-2 1.6-3 1.7-3.1-1-1.5-2.6-1.7-3.2-1.7-1.3-.1-2.6.8-3.3.8s-1.8-.8-2.9-.8C7.9 7.5 6.5 8.4 5.7 9.7c-1.6 2.8-.4 6.9 1.2 9.1.8 1.1 1.7 2.3 2.9 2.2 1.2 0 1.6-.8 3.1-.8 1.4 0 1.9.8 3.1.8 1.3 0 2.1-1.1 2.8-2.2.9-1.3 1.2-2.5 1.3-2.6-.1 0-3-1.2-3-3.9zM14.8 5.9c.6-.8 1.1-1.8 1-2.9-.9.1-2 .6-2.7 1.4-.6.7-1.1 1.8-1 2.8 1 .1 2-.5 2.7-1.3z" />

                </svg>

                <span>
                  <small>Download on the</small>
                  <strong>App Store</strong>
                </span>

              </a>

              {/* Google Play Button */}

              <a
                href="https://play.google.com/store/search?q=HubSpot&c=apps"
                target="_blank"
                rel="noopener noreferrer"
                className="ma-store-btn"
              >

                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >

                  <path
                    fill="#6495F8"
                    d="M3 2L14 12L3 22Z"
                  />

                  <path
                    fill="#6495F8"
                    d="M3 2L18 9L14 12Z"
                  />

                  <path
                    fill="#F8FAFF"
                    d="M14 12L18 9L22 12L18 15Z"
                  />

                  <path
                    fill="#DCE6F5"
                    d="M3 22L14 12L18 15Z"
                  />

                </svg>

                <span>
                  <small>GET IT ON</small>
                  <strong>Google Play</strong>
                </span>

              </a>

            </div>

          </div>

          <MobileImage
            src=""
            label="Alchemize Technologies mobile app showing meeting tasks and message notification"
            className="ma-hero-image"
          />

        </div>

      </section>

      {/* ================= BENEFITS SECTION ================= */}

      <section className="ma-benefits">

        <div className="ma-container ma-benefits-grid">

          <article className="ma-benefit">

            <span className="ma-check">✓</span>

            <p>
              Walking into a meeting? Ask Breeze Assistant
              for a summary of the account before you walk
              in the door.
            </p>

          </article>

          <article className="ma-benefit">

            <span className="ma-check">✓</span>

            <p>
              Just finished a call? Draft a follow-up email
              before you leave the parking lot.
            </p>

          </article>

          <article className="ma-benefit">

            <span className="ma-check">✓</span>

            <p>
              Met someone new? Log a contact in seconds,
              right from your phone.
            </p>

          </article>

        </div>

      </section>

      {/* ================= INTRODUCTION ================= */}

      <section className="ma-intro ma-section">

        <div className="ma-container ma-center">

          <h2>
            Your CRM and Breeze Assistant, together on mobile.
          </h2>

          <p>
            Your CRM and Breeze Assistant work together in
            one mobile app, so your team can close deals,
            serve customers, and get answers from anywhere.
          </p>

        </div>

      </section>

      {/* ================= FEATURE SECTIONS ================= */}

      {features.map((feature, index) => (

        <section
          key={feature.title}
          className={`ma-section ma-feature-section ${
            index % 2 !== 0 ? "ma-soft" : ""
          }`}
        >

          <div
            className={`ma-container ma-feature-grid ${
              index % 2 !== 0 ? "ma-reverse" : ""
            }`}
          >

            <div className="ma-feature-image-wrapper">

              <button
                type="button"
                className="ma-image-trigger"
                onClick={() =>
                  setModal({
                    title: feature.imageTitle,
                    image: feature.image,
                    isImage: true,
                  })
                }
              >

                <MobileImage
                  src={feature.image}
                  label={feature.imageTitle}
                  className="ma-feature-image"
                />

              </button>

              <button
                type="button"
                className="ma-enlarge"
                onClick={() =>
                  setModal({
                    title: feature.imageTitle,
                    image: feature.image,
                    isImage: true,
                  })
                }
              >

                ⊕ Click to enlarge

              </button>

            </div>

            <div className="ma-feature-content">

              <h2>{feature.title}</h2>

              <p>{feature.description}</p>

            </div>

          </div>

        </section>

      ))}

      {/* ================= CALL SECTION ================= */}

      <section className="ma-call-section">

        <div className="ma-container ma-center">

          <h2>
            Have questions? Give us a call and we'll walk
            you through it.
          </h2>

          <a
            href="tel:+18884827768"
            className="ma-call-button"
          >

            ☎ &nbsp; +1 888 482 7768

          </a>

        </div>

      </section>

      {/* ================= TESTIMONIAL ================= */}

      <section className="ma-section ma-testimonial-section">

        <div className="ma-container ma-testimonial-grid">

          <MobileImage
            src=""
            label="Kevin Tierney portrait"
            className="ma-testimonial-image"
          />

          <div className="ma-testimonial-content">

            <span className="ma-quote-mark">“</span>

            <blockquote>
              We have 50 outside salespeople that are always
              on the road that rely on the Alchemize Technologies mobile
              app. They can take their deals, tasks, and
              reminders with them. Alchemize Technologies also increased the
              visibility we have because we can back up and
              see all the relevant reports, as well as
              automate them for each rep.
            </blockquote>

            <h3>Kevin Tierney</h3>

            <p>CRM and Campaign Management Director</p>

            <strong>CommunicorpUK</strong>

            <MobileImage
              src=""
              label="CommunicorpUK logo"
              className="ma-company-logo"
            />

          </div>

        </div>

      </section>

      {/* ================= RELATED RESOURCES ================= */}

      <section className="ma-section ma-soft">

        <div className="ma-container">

          <div className="ma-center ma-section-heading">

            <h2>Related Resources</h2>

            <p>
              If you’re interested in the Alchemize Technologies mobile app,
              these related resources may help.
            </p>

          </div>

          <div className="ma-resource-grid">

            {resources.map((resource) => (

              <article
                className="ma-resource-card"
                key={resource.title}
              >

                <MobileImage
                  src=""
                  label={resource.title}
                  className="ma-resource-image"
                />

                <div className="ma-resource-body">

                  <h3>{resource.title}</h3>

                  <p>{resource.description}</p>

                  {resource.path ? (

                    <Link
                      to={resource.path}
                      className="ma-text-link"
                    >
                      {resource.linkText} →
                    </Link>

                  ) : (

                    <button
                      type="button"
                      className="ma-text-link"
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

      {/* ================= FAQ SECTION ================= */}

      <section className="ma-section ma-faq-section">

        <div className="ma-container">

          <h2 className="ma-center">
            Frequently Asked Questions
          </h2>

          <div className="ma-faq-list">

            {faqs.map((faq, index) => (

              <div
                key={faq.question}
                className={`ma-faq-item ${
                  activeFaq === index ? "ma-faq-active" : ""
                }`}
              >

                <button
                  type="button"
                  className="ma-faq-question"
                  aria-expanded={activeFaq === index}
                  aria-controls={`ma-answer-${index}`}
                  onClick={() => toggleFaq(index)}
                >

                  <span>{faq.question}</span>

                  <span className="ma-faq-icon">
                    {activeFaq === index ? "−" : "+"}
                  </span>

                </button>

                <div
                  className="ma-faq-answer"
                  id={`ma-answer-${index}`}
                  hidden={activeFaq !== index}
                >

                  <p>{faq.answer}</p>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* ================= POPULAR FEATURES ================= */}

      <section className="ma-section ma-soft ma-popular">

        <div className="ma-container">

          <div className="ma-center ma-section-heading">

            <h2>Popular Features in Alchemize Technologies</h2>

            <p>
              Alchemize Technologies’s mobile app is available for free.
              Explore additional Alchemize Technologies features below.
            </p>

          </div>

          <div className="ma-carousel">

            <button
              type="button"
              className="ma-carousel-arrow"
              onClick={previousSlide}
              aria-label="Previous"
            >
              ‹
            </button>

            <div className="ma-carousel-window">

              <div
                className="ma-carousel-track"
                style={{
                  transform: `translateX(-${
                    (slide * 100) / visible
                  }%)`,
                }}
              >

                {popularFeatures.map((feature) => (

                  <div
                    key={feature.title}
                    className="ma-carousel-slide"
                    style={{
                      flexBasis: `${100 / visible}%`,
                    }}
                  >

                    <article className="ma-popular-card">

                      <div className="ma-popular-icon">
                        ✓
                      </div>

                      <h3>

                        {feature.path ? (

                          <Link to={feature.path}>
                            {feature.title}
                          </Link>

                        ) : (

                          <button
                            type="button"
                            className="ma-title-button"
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
              className="ma-carousel-arrow"
              onClick={nextSlide}
              aria-label="Next"
            >
              ›
            </button>

          </div>

          {/* Carousel Dots */}

          <div className="ma-carousel-dots">

            {Array.from(
              { length: maxSlide + 1 },
              (_, index) => (

                <button
                  type="button"
                  key={index}
                  aria-label={`Go to slide ${index + 1}`}
                  aria-current={slide === index}
                  className={
                    slide === index ? "ma-dot-active" : ""
                  }
                  onClick={() => setSlide(index)}
                />

              )
            )}

          </div>

        </div>

      </section>

      {/* ================= IMAGE PREVIEW MODAL ================= */}

      {modal && (

        <div
          className="ma-modal-overlay"
          onClick={() => setModal(null)}
        >

          <section
            className="ma-modal"
            role="dialog"
            aria-modal="true"
            aria-label={modal.title}
            onClick={(event) => event.stopPropagation()}
          >

            <button
              type="button"
              className="ma-modal-close"
              onClick={() => setModal(null)}
              aria-label="Close"
              autoFocus
            >
              ×
            </button>

            <h3>{modal.title}</h3>

            {modal.isImage ? (

              modal.image ? (

                <img
                  src={modal.image}
                  alt={modal.title}
                  className="ma-modal-image"
                />

              ) : (

                <p>Image has not been added yet.</p>

              )

            ) : (

              <p>{modal.message}</p>

            )}

          </section>

        </div>

      )}

    </main>
  );
}