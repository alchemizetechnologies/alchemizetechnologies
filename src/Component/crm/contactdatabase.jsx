import React, { useState } from "react";
import { Link } from "react-router-dom";

const ContactDatabase = () => {
  const [highContrast, setHighContrast] = useState(false);

  const signupUrl = "https://app.hubspot.com/signup-hubspot/academy";

  const lessonUrl =
    "https://academy.hubspot.com/lessons/exploring-the-contacts-database-in-hubspot";

  const instructors = [
    {
      name: "Juanita Moreno",
      role: "Inbound Professor",
      image:
        "https://hubspot-academy.s3.amazonaws.com/prod/content/professors/images/226-1578940595782.png",
      description:
        "Juanita was born in Medellin, Colombia. She has experience implementing HubSpot CRM, developing marketing and sales strategies, and teaching inbound marketing. She is passionate about creating education for Latin America and Iberia.",
    },
    {
      name: "Christine Lee",
      role: "Inbound Professor",
      image:
        "https://hubspot-academy.s3.amazonaws.com/prod/content/professors/images/1024284-1713363998027.png",
      description:
        "Christine was born in Hong Kong and lives in New Hampshire. She is passionate about empowering others to develop their potential and helping learners grow through HubSpot Academy.",
    },
  ];

  const benefits = [
    {
      title: "It's Free",
      image: "HS_Pictograms_Video_Player.svg",
      description:
        "Creating a HubSpot Academy account is 100% free and gets you unlimited access to our complete library of education and free software tools.",
    },
    {
      title: "It's personalized",
      image: "HS_Pictograms_Collaboration.svg",
      description:
        "Your account will be full of personalized training recommendations tailored to you, making it easy to develop your knowledge and skills.",
    },
    {
      title: "It's global",
      image: "HS_Pictograms_Global_Connection.svg",
      description:
        "With globally recognized certifications across five languages, you can stand out to new or existing employers.",
    },
  ];

  return (
    <div className={`cdb-page ${highContrast ? "cm-contrast" : ""}`}>
      <div className="cm-topbar">
        <select aria-label="Language">
          <option>English</option>
          <option>Deutsch</option>
          <option>Español</option>
          <option>Français</option>
        </select>

        <label>
          <input
            type="checkbox"
            checked={highContrast}
            onChange={(e) => setHighContrast(e.target.checked)}
          />
          High Contrast
        </label>

        <a href="https://app.hubspot.com/login">Log in</a>

        <a className="cm-btn" href={signupUrl}>
          Sign up for free courses
        </a>
      </div>

      <header className="cdb-header">
        <Link to="/contactmanagement">
          <img
            className="cdb-logo"
            src="https://static.hsappstatic.net/academy-public-ui/static-1.13161/images/HubSpotAcademyOrange.svg"
            alt="HubSpot Academy"
          />
        </Link>

        <nav>
          <a href="https://academy.hubspot.com/courses">
            Explore Academy
          </a>

          <a href="https://academy.hubspot.com/what-is-hubspot-academy">
            About
          </a>
        </nav>
      </header>

      <div className="cdb-breadcrumb">
        <Link to="/contactmanagement">Home</Link>
        <span>›</span>
        <a href="https://academy.hubspot.com/courses">Library</a>
        <span>›</span>
        <span>Exploring the Contacts Database in HubSpot</span>
      </div>

      <section className="cdb-hero">
        <div className="cdb-hero-inner">
          <div>
            <p className="cdb-eyebrow">
              HubSpot Marketing Software Certification:
            </p>

            <h1>Exploring the Contacts Database in HubSpot</h1>

            <p>
              Use your contacts database to manage relationships
              and grow your business.
            </p>

            <a className="cm-btn" href={signupUrl}>
              Sign up for free courses
            </a>
          </div>

          <div className="cdb-course-visual">
            <div className="cdb-visual-icon">▤</div>
            <h2>Contacts Database</h2>
            <p>HubSpot Academy Lesson</p>
            <div className="cdb-visual-lines">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        </div>
      </section>

      <main className="cdb-main">
        <section className="cdb-description">
          <aside className="cdb-course-details">
            <h4>Available languages</h4>
            <p>English, Deutsch, Español, Français, 日本語</p>

            <h4>Includes</h4>

            <div>▷ 7 Videos</div>
            <div>✓ 1 Quiz</div>
            <div>◷ 27 min</div>
          </aside>

          <div>
            <h2>Lesson description</h2>

            <p>
              Your contacts database is what you'll use to manage
              every relationship your business has with people.
              It holds the foundational information you rely on
              to create personalized experiences for your contacts
              in a scalable way for your business.
            </p>

            <p>
              In this lesson, you'll learn how the contacts database
              works to help you grow your business.
            </p>
          </div>
        </section>

        <section className="cdb-preview">
          <h2>Watch preview</h2>

          <div className="cdb-video">
            <iframe
              src="https://play-na1.hubspotvideo.com/v/137828/id/172519662901?region=na1"
              title="Why is a Contacts Database Important"
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              loading="lazy"
            ></iframe>
          </div>

          <h3>Why is a Contacts Database Important</h3>

          <a href={lessonUrl} target="_blank" rel="noreferrer">
            Watch lesson on HubSpot Academy
          </a>
        </section>

        <section className="cdb-instructors">
          <h2>Instructors</h2>

          {instructors.map((instructor) => (
            <div className="cdb-instructor" key={instructor.name}>
              <img src={instructor.image} alt={instructor.name} />

              <div>
                <h3>{instructor.name}</h3>
                <strong>{instructor.role}</strong>
                <p>{instructor.description}</p>
              </div>
            </div>
          ))}
        </section>
      </main>

      <section className="cdb-benefits">
        <h2>Why learn with Academy?</h2>

        <div className="cdb-benefits-grid">
          {benefits.map((benefit) => (
            <div className="cdb-benefit" key={benefit.title}>
              <img
                src={`https://static.hsappstatic.net/academy-public-ui/static-1.13161/images/${benefit.image}`}
                alt={benefit.title}
              />

              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
            </div>
          ))}
        </div>

        <a className="cm-btn" href={signupUrl}>
          Sign up for free courses
        </a>
      </section>

      <section className="cdb-share">
        <h3>Share this lesson</h3>

        <div className="cm-social-links">
          <a
            href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(lessonUrl)}`}
            target="_blank"
            rel="noreferrer"
          >
            f
          </a>

          <a
            href={`https://www.linkedin.com/feed/?shareActive=true&text=${encodeURIComponent(lessonUrl)}`}
            target="_blank"
            rel="noreferrer"
          >
            in
          </a>

          <a
            href={`https://twitter.com/share?url=${encodeURIComponent(lessonUrl)}`}
            target="_blank"
            rel="noreferrer"
          >
            X
          </a>
        </div>
      </section>

      <footer className="cm-footer">
        <h2>HubSpot Academy</h2>
        <p>Copyright © 2026 HubSpot, Inc.</p>

        <a href="https://legal.hubspot.com/legal-stuff">
          Legal Stuff
        </a>

        <a href="https://legal.hubspot.com/privacy-policy">
          Privacy Policy
        </a>

        <Link to="/contactmanagement">
          Contact Management
        </Link>
      </footer>
    </div>
  );
};

export default ContactDatabase;