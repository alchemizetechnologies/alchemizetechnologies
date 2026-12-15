import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const brand = "Alchemize Technologies";
const asset = "/CMSTraining/";

const audience = [
  "Small business owners and entrepreneurs looking to streamline their website management and marketing efforts with Content Hub",
  "Marketing managers seeking to improve their online inbound marketing strategies using Content Hub",
  "Digital marketers aiming to optimize their website and drive conversions through Content Hub"
];

const learning = [
  "Designing and creating user-friendly, high-performing websites with Content Hub",
  "Techniques to optimize website content for improved search engine visibility",
  `Integrating ${brand} CRM with Content Hub for personalized website experiences`
];

const instructors = [
  {
    name: "Rachel Sheldon",
    role: "",
    image: "rachel-sheldon.webp",
    description: `Rachel is an Inbound Professor on the ${brand} Academy team focused on educating and inspiring people about the ${brand} CMS.`
  },
  {
    name: "Jenn Sanchez",
    role: "Professional Professor",
    image: "jenn-sanchez.webp",
    description: `Jenn is a Professional Professor at ${brand} Academy. She holds a Master's degree in Instructional Technology and has a passion for creating a safe, judgment-free space where adult learners can thrive. Outside of work, you'll find her lost in a fantasy novel, treasure-hunting at thrift stores for one-of-a-kind finds, or experimenting in the kitchen with a new recipe that may or may not go as planned.`
  },
  {
    name: "Jorie Munroe",
    role: "",
    image: "jorie-munroe.webp",
    description: "Hailing from the wintry north of Vermont, Jorie is a data nerd in perpetual search of cheeky banter and caffeine. When not exploring with their husband and aussiedoodle, they're typically trying to keep their houseplants alive (and probably failing) and listening to a podcast about ghosts and ghouls. Sour candy connoisseur and wannabe mead-maker."
  }
];

const lessons = [
  [`Fundamentals of the ${brand} Content Hub`, 24, "fundamentals.webp"],
  ["Fundamentals of a Great Website User Experience", 21, "user-experience.webp"],
  [`Creating Pages in the ${brand} Content Hub`, 22, "creating-pages.webp"],
  [`Understanding Blogging in ${brand}`, 21, "blogging.webp"],
  [`Optimizing Your Website For Search Engines in ${brand}`, 33, "seo.webp"],
  [`Analyzing Your Website Performance in the ${brand} Content Hub`, 18, "analytics.webp"],
  [`Organizing and Managing Assets in the ${brand} Content Hub`, 17, "assets.webp"],
  [`Using the ${brand} CRM With the Content Hub`, 22, "crm.webp"],
  [`${brand} Content Hub For Marketers Course Next Steps`, 11, "next-steps.webp"]
];

const reasons = [
  {
    icon: "▷",
    title: "It's Free",
    description: `Creating an ${brand} Academy account is 100% free and gets you unlimited access to our complete library of education and free software tools. Create an account and never fill out a form for content again.`
  },
  {
    icon: "♧",
    title: "It's personalized",
    description: "Your account will be full of personalized training recommendations tailored to you, making it quick and easy for you to continuously develop your knowledge and skills."
  },
  {
    icon: "◎",
    title: "It's global",
    description: `With our globally-recognized certifications across 5 languages, you can show off your skills and stand out to new or existing employers. Join over 250,000 other ${brand} Academy certified professionals now.`
  }
];

function Picture({ file, alt, fallback }) {
  const [failed, setFailed] = useState(false);

  return failed ? (
    <div
      className="cmt-placeholder"
      role="img"
      aria-label={alt}
    >
      {fallback}
    </div>
  ) : (
    <img
      src={`${asset}${file}`}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}

export default function CMSTraining() {
  const [contrast, setContrast] = useState(false);
  const [query, setQuery] = useState("");
  const [preview, setPreview] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [notice, setNotice] = useState("");
  const [cookies, setCookies] = useState(false);
  const [analytics, setAnalytics] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const close = (event) => {
      if (event.key === "Escape") {
        setPreview(false);
        setCookies(false);
      }
    };

    window.addEventListener("keydown", close);

    return () => {
      window.removeEventListener("keydown", close);
    };
  }, []);

  const filteredLessons = lessons.filter(([title]) =>
    title.toLowerCase().includes(query.trim().toLowerCase())
  );

  const handleSearch = (event) => {
    event.preventDefault();

    document
      .getElementById("cmt-curriculum")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  const shareCourse = (platform) => {
    const url = encodeURIComponent(window.location.href);

    const links = {
      Facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
      LinkedIn: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
      X: `https://twitter.com/intent/tweet?url=${url}`
    };

    window.open(
      links[platform],
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div
      className={`cmt-page ${
        contrast ? "cmt-contrast" : ""
      }`}
    >
      {/* HEADER */}

      <header className="cmt-header">
        <div className="cmt-container cmt-top">
          <span>English</span>

          <button
            type="button"
            aria-pressed={contrast}
            onClick={() => setContrast(!contrast)}
          >
            High contrast
          </button>

          <form onSubmit={handleSearch}>
            <input
              type="search"
              placeholder="Search our library"
              aria-label="Search our library"
              value={query}
              onChange={(event) =>
                setQuery(event.target.value)
              }
            />

            <button type="submit" aria-label="Search">
              ⌕
            </button>
          </form>

          <button
            onClick={() =>
              setNotice("Login is not connected yet.")
            }
          >
            Log in
          </button>

          <button
            className="cmt-button"
            onClick={() =>
              setNotice("Course registration is not connected yet.")
            }
          >
            Sign up for free courses
          </button>
        </div>

        <nav className="cmt-container cmt-nav">
          <Link to="/" className="cmt-brand">
            {brand}
            <small>Academy</small>
          </Link>

          <a href="#cmt-curriculum">
            Explore Academy
          </a>

          <a href="#cmt-why">
            About
          </a>
        </nav>
      </header>

      {notice && (
        <div
          className="cmt-container cmt-notice"
          role="status"
        >
          {notice}

          <button onClick={() => setNotice("")}>
            ×
          </button>
        </div>
      )}

      <main className="cmt-container">

        {/* BREADCRUMB */}

        <div className="cmt-crumb">
          <Link to="/">Home</Link>
          <span> › </span>
          <Link to="/scalablecms">Library</Link>
          <span> › </span>
          <span>CMS for Marketers</span>
        </div>

        {/* COURSE HERO */}

        <section className="cmt-hero">
          <div className="cmt-hero-content">
            <p className="cmt-eyebrow">
              {brand} Content Hub for Marketers:
            </p>

            <h1>CMS for Marketers</h1>

            <p>
              Learn to create a high-performing website
              using Content Hub with {brand} Academy’s
              Content for Marketers Certification Course.
              Gain insights into website user experience,
              design principles, and search engine
              optimization techniques to attract, engage,
              and convert visitors into customers.
              Discover how the {brand} CRM integrates with
              Content Hub to personalize website experiences.
              This course requires a Content Hub account
              to complete. Earn your Content Hub
              certification today and take your website
              to the next level.
            </p>

            <h2>Who is this for?</h2>

            <ul>
              {audience.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h2>What you'll learn</h2>

            <ul>
              {learning.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h2>Available languages</h2>

            <p>English</p>
          </div>

          {/* CERTIFICATION CARD */}

          <aside className="cmt-summary">
            <h2>Includes</h2>

            <div className="cmt-stats">
              {[
                ["✧", "1 Certification"],
                ["▤", "9 Lessons"],
                ["▷", "30 Videos"],
                ["?", "8 Quizzes"],
                ["✓", "4 Practical Exercises"],
                ["◷", "3 hr 9 min"]
              ].map(([icon, label]) => (
                <span key={label}>
                  <b>{icon}</b>
                  {label}
                </span>
              ))}
            </div>

            <div className="cmt-certificate">
              <p className="cmt-eyebrow">
                Certificate Preview
              </p>

              <strong>
                {brand} Content Hub for Marketers
              </strong>

              <p>
                The bearer of this certificate is deemed
                capable and skilled in the methodology of
                the above topic. They have been tested on
                best practices and are capable of applying
                them in a practical meaningful way.
              </p>

              <span>
                CEO Yamini Rangan (source course)
              </span>

              <b>Academy</b>
            </div>

            <p>
              Grow your skillset by completing
              industry-recognized certifications and
              adding them to your LinkedIn profile.
            </p>

            <p>
              Get certified today, and join the 200,000+
              professionals who've advanced their career
              with {brand} Academy.
            </p>

            <button
              className="cmt-button"
              onClick={() => {
                setVideoFailed(false);
                setPreview(true);
              }}
            >
              ▷ Watch preview
            </button>
          </aside>
        </section>

        {/* INSTRUCTORS */}

        <section className="cmt-section">
          <h2>Instructors</h2>

          <div className="cmt-instructors">
            {instructors.map((instructor) => (
              <article key={instructor.name}>
                <Picture
                  file={instructor.image}
                  alt={`Photo of ${instructor.name}`}
                  fallback={instructor.name
                    .split(" ")
                    .map((word) => word[0])
                    .join("")}
                />

                <div>
                  <h3>{instructor.name}</h3>

                  {instructor.role && (
                    <b>{instructor.role}</b>
                  )}

                  <p>{instructor.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* CURRICULUM */}

        <section
          className="cmt-section"
          id="cmt-curriculum"
        >
          <h2>Curriculum</h2>

          <div className="cmt-lessons">
            {filteredLessons.map(
              ([title, duration, image]) => (
                <article key={title}>
                  <Picture
                    file={image}
                    alt={`Thumbnail for ${title}`}
                    fallback="▷"
                  />

                  <div>
                    <h3>{title}</h3>

                    <p>Lesson · {duration} min</p>

                    <details>
                      <summary>Read more</summary>

                      <p>
                        {title} — {duration}-minute lesson
                        in the CMS for Marketers course.
                        Full lesson content is not connected yet.
                      </p>
                    </details>
                  </div>
                </article>
              )
            )}

            {filteredLessons.length === 0 && (
              <div>
                <p>No matching lessons found.</p>

                <button onClick={() => setQuery("")}>
                  Clear search
                </button>
              </div>
            )}
          </div>
        </section>

        {/* MORE LIKE THIS */}

        <section className="cmt-section">
          <h2>More like this</h2>

          <article className="cmt-related">
            <Picture
              file="enterprise.webp"
              alt="Powering Your Website With Content Hub Enterprise"
              fallback="Content Hub Enterprise"
            />

            <div>
              <h3>
                Powering Your Website With Content
                Hub Enterprise
              </h3>

              <p>Course · 44 minutes</p>

              <span>Marketing</span>
            </div>
          </article>
        </section>

        {/* WHY ACADEMY */}

        <section
          className="cmt-section cmt-why"
          id="cmt-why"
        >
          <h2>Why learn with Academy?</h2>

          <div>
            {reasons.map((item) => (
              <article key={item.title}>
                <span className="cmt-icon">
                  {item.icon}
                </span>

                <h3>{item.title}</h3>

                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* SHARE COURSE */}

        <section className="cmt-share">
          <h2>Share this course</h2>

          {["Facebook", "LinkedIn", "X"].map(
            (platform) => (
              <button
                key={platform}
                onClick={() => shareCourse(platform)}
              >
                {platform}
              </button>
            )
          )}
        </section>
      </main>

      {/* FOOTER */}

      <footer className="cmt-footer">
        <div className="cmt-container">
          <p>Copyright © 2026 {brand}.</p>

          <button
            onClick={() =>
              setNotice("Legal page is not configured.")
            }
          >
            Legal Stuff
          </button>

          <button
            onClick={() =>
              setNotice("Privacy policy is not configured.")
            }
          >
            Privacy Policy
          </button>

          <button onClick={() => setCookies(true)}>
            Manage Cookies
          </button>
        </div>
      </footer>

      {/* VIDEO PREVIEW MODAL */}

      {preview && (
        <div
          className="cmt-overlay"
          onClick={() => setPreview(false)}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-label="Course preview"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="cmt-close"
              aria-label="Close"
              onClick={() => setPreview(false)}
            >
              ×
            </button>

            <h2>CMS for Marketers – Course Preview</h2>

            {!videoFailed ? (
              <video
                controls
                autoPlay
                src={`${asset}preview.mp4`}
                onError={() => setVideoFailed(true)}
              />
            ) : (
              <p>
                Preview video is currently unavailable.
                Add preview.mp4 to the CMSTraining folder.
              </p>
            )}
          </section>
        </div>
      )}

      {/* COOKIE PREFERENCES */}

      {cookies && (
        <div
          className="cmt-overlay"
          onClick={() => setCookies(false)}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-label="Cookie preferences"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="cmt-close"
              onClick={() => setCookies(false)}
            >
              ×
            </button>

            <h2>Cookie Preferences</h2>

            <p>Manage your cookie preferences.</p>

            <label>
              <input type="checkbox" checked disabled />
              {" "}Essential Cookies
            </label>

            <label>
              <input
                type="checkbox"
                checked={analytics}
                onChange={(event) =>
                  setAnalytics(event.target.checked)
                }
              />
              {" "}Analytics Cookies
            </label>

            <button
              className="cmt-button"
              onClick={() => {
                localStorage.setItem(
                  "cmt-cookie-preferences",
                  JSON.stringify({ essential: true, analytics })
                );
                setCookies(false);
              }}
            >
              Save preferences
            </button>
          </section>
        </div>
      )}
    </div>
  );
}