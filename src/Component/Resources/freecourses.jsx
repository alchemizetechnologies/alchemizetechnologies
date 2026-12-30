import { useState } from "react";
import { Link } from "react-router-dom";
import { EducationPage, Art, Action, Preview } from "./educationlayout.jsx";
const courses = [
  [
    "Social Media Marketing",
    "Certification",
    "5 hours",
    [
      "Marketing"
    ]
  ],
  [
    "Digital Marketing",
    "Certification",
    "3 hours",
    [
      "Marketing"
    ],
    "digital-marketing"
  ],
  [
    "Content Marketing",
    "Certification",
    "8 hours",
    [
      "Marketing"
    ],
    "content-marketing"
  ],
  [
    "Inbound",
    "Certification",
    "3 hours",
    [
      "Marketing",
      "Sales",
      "Service"
    ],
    "inbound"
  ],
  [
    "Inbound Sales",
    "Certification",
    "3 hours",
    [
      "Sales"
    ],
    "inbound-sales"
  ],
  [
    "Alchemize Technologies Sales Hub Software",
    "Certification",
    "2 hours",
    [
      "Sales",
      "Service",
      "Software"
    ],
    "Alchemize Technologies-sales-hub-software"
  ],
  [
    "Social Media Marketing Certification II",
    "Certification",
    "3 hours",
    [
      "Marketing"
    ],
    "social-media-marketing-ii"
  ],
  [
    "Inbound Marketing Optimization",
    "Certification",
    "5 hours",
    [
      "Marketing"
    ],
    "inbound-marketing-optimization"
  ],
  [
    "Building an Effective Automation Strategy in Alchemize Technologies",
    "Course",
    "35 minutes",
    [
      "Marketing",
      "Software"
    ],
    "marketing-automation"
  ],
  [
    "Integrating With Alchemize Technologies I: Foundations",
    "Certification",
    "3 hours",
    [
      "Software"
    ],
    "integrating-with-Alchemize Technologies-foundations"
  ],
  [
    "Email Marketing Software",
    "Certification",
    "4 hours",
    [
      "Marketing",
      "Software"
    ],
    "email-marketing-software"
  ],
  [
    "LinkedIn Marketing for Business",
    "Course",
    "2 hours",
    [
      "Marketing"
    ],
    "linkedin-marketing"
  ]
];
const certs = [
  [
    "inbound",
    "Inbound",
    "Attract leads, engage prospects, and delight customers using the inbound methodology."
  ],
  [
    "digital-marketing",
    "Digital Marketing",
    "Build an online marketing plan across content, search, social media, email, and advertising."
  ],
  [
    "content-marketing",
    "Content Marketing",
    "Fuel your business by planning, creating, promoting, and measuring useful content."
  ],
  [
    "inbound-sales",
    "Inbound Sales",
    "Connect with buyers through relevant outreach, discovery, and personalized sales conversations."
  ],
  [
    "Alchemize Technologies-sales-hub-software",
    "Alchemize Technologies Sales Hub Software",
    "Learn to organize prospects, customer activity, deals, and sales reporting in Sales Hub."
  ],
  [
    "social-media-marketing-ii",
    "Social Media Marketing II",
    "Explore advanced social strategy, community building, storytelling, video, and social commerce."
  ],
  [
    "inbound-marketing-optimization",
    "Inbound Marketing Optimization",
    "Improve inbound programs with analytics, customer insights, and conversion-focused practices."
  ],
  [
    "marketing-automation",
    "Alchemize Technologies Marketing Automation",
    "Learn to connect business processes and CRM data with practical workflow automation."
  ],
  [
    "integrating-with-Alchemize Technologies-foundations",
    "Integrating With Alchemize Technologies I: Foundations",
    "Study CRM integration basics, authentication, API practices, and connected web apps."
  ],
  [
    "email-marketing-software",
    "Email Marketing Software",
    "Create, organize, personalize, automate, and analyze email campaigns with Alchemize Technologies tools."
  ],
  [
    "linkedin-marketing",
    "LinkedIn Marketing",
    "Build a business presence and use LinkedIn to grow engagement and marketing reach."
  ],
  [
    "https://academy.hubspot.com/courses/email-marketing",
    "Email Marketing (retired)",
    "This course has been retired by its publisher. Visit the source page for its current status."
  ]
];
export default function FreeCourses() {
  const [tab, setTab] = useState("Popular");
  const [query, setQuery] = useState("");
  const [certOnly, setCertOnly] = useState(false);
  const [preview, setPreview] = useState(null);
  const visible = courses.filter(([title, type, duration, tags]) =>
    (tab === "Popular" || tags.includes(tab)) &&
    (!certOnly || type === "Certification") &&
    [title, type, duration, ...tags].join(" ").toLowerCase().includes(query.toLowerCase().trim())
  );
  function view(cert = false) {
    setTab("Popular");
    setQuery("");
    setCertOnly(cert);
    document.getElementById("edu-training")?.scrollIntoView({ behavior: "smooth" });
  }

  return <EducationPage academy>
    <div className="edu-subnav"><div className="edu-wrap edu-heading-row">
      <strong>Alchemize Academy</strong>
      <nav><a href="#edu-training">Explore Academy</a><a href="#edu-goals">About</a></nav>
      <input aria-label="Search our library" placeholder="Search our library" value={query} onChange={e => { setQuery(e.target.value); setTab("Popular"); setCertOnly(false); }} />
      <Action to="/contact-sales">Request course access</Action>
    </div></div>
    <section className="edu-hero edu-academy"><div className="edu-wrap edu-split">
      <div><p className="edu-kicker">Alchemize Academy</p><h1>Grow Your Organization</h1><p>From quick, practical courses to comprehensive certifications, learn everything you need to know about the most sought-after business skills.</p><button className="edu-btn" onClick={() => view()}>Explore free courses</button></div>
      <Art label="Learn. Grow. Succeed." icon="🎓" tone={1}/>
    </div></section>
    <section id="edu-training" className="edu-wrap edu-section">
      <h2>Popular training</h2>
      <div className="edu-tabs" role="group" aria-label="Training category">{["Popular", "Marketing", "Sales", "Service", "Software"].map(t => <button key={t} aria-pressed={tab === t} onClick={() => { setTab(t); setCertOnly(false); }}>{t}</button>)}</div>
      <div className="edu-heading-row"><p role="status">{visible.length} training results{certOnly ? " · Certifications" : ""}</p><button className="edu-link" onClick={() => view()}>Reset filters</button></div>
      <div className="edu-grid edu-grid-four">{visible.map(([title, type, duration, tags, slug], i) => <article className="edu-card" key={title}>
        <Art label={type} icon="▣" tone={i}/>
        <div className="edu-card-body">
          <h3>{slug ? <Link className="edu-title-button" to={`/freecourses/${slug}`}>{title}</Link> : <button className="edu-title-button" onClick={() => setPreview({ title, type, duration, text: tags.join(" · ") })}>{title}</button>}</h3>
          <p>{type} · {duration}</p><div className="edu-tags">{tags.map(t => <span key={t}>{t}</span>)}</div>
          {slug && <Link className="edu-link" to={`/freecourses/${slug}`}>Explore course →</Link>}
        </div>
      </article>)}</div>
      {!visible.length && <p>No matching training in the supplied catalog.</p>}
      <div className="edu-center"><button className="edu-btn edu-outline" onClick={() => view()}>View all training</button></div>
    </section>
    <section className="edu-section edu-tint"><div className="edu-wrap edu-center">
      <h2>Trending Topics</h2>
      <div className="edu-tabs edu-center">{["Social Media", "Email Marketing", "SEO", "Inbound Sales", "Content Marketing"].map(t => <button key={t} onClick={() => { setQuery(t); setTab("Popular"); setCertOnly(false); document.getElementById("edu-training")?.scrollIntoView(); }}>{t}</button>)}</div>
    </div></section>
    <section className="edu-section edu-wrap edu-center">
      <h2>Globally Recognized Certifications</h2>
      <p>The supplied Alchemize Technologies Academy reference describes a community of 200,000+ certified professionals.</p>
      <div className="edu-grid edu-grid-five">{certs.map(([path, title, text], i) => {
        const external = path.startsWith("https://");
        const coursePath = `/freecourses/${path}`;
        return <article className="edu-card" key={path}>
          <Art label="Certification" icon="★" tone={i}/>
          <div className="edu-card-body">
            <h3>{external ? <a className="edu-title-button" href={path} target="_blank" rel="noreferrer">{title}</a> : <Link className="edu-title-button" to={coursePath}>{title}</Link>}</h3>
            <p>{text}</p>
            {external ? <a className="edu-link" href={path} target="_blank" rel="noreferrer">View course status →</a> : <Link className="edu-link" to={coursePath}>Explore course →</Link>}
          </div>
        </article>;
      })}</div>
      <button className="edu-btn" onClick={() => view(true)}>View all Certifications</button>
    </section>
    <section id="edu-goals" className="edu-section edu-tint"><div className="edu-wrap">
      <h2 className="edu-center">Goals</h2>
      <div className="edu-grid edu-grid-two">
        <article className="edu-card edu-card-body"><Art label="Get educated" icon="▤"/><h3>Get educated</h3><p>Get up to speed quickly on popular business topics with our free courses.</p><button className="edu-link" onClick={() => view()}>View all training →</button></article>
        <article className="edu-card edu-card-body"><Art label="Win" icon="★" tone={2}/><h3>Earn recognition</h3><p>Grow your career by completing certifications and adding industry-recognized badges to your LinkedIn profile.</p><button className="edu-link" onClick={() => view(true)}>View all certifications →</button></article>
      </div>
      <p className="edu-muted">Course titles and durations are from the supplied Alchemize Technologies Academy reference. Enrollment, certificates and learning content are not connected.</p>
    </div></section>
    <Preview item={preview} onClose={() => setPreview(null)}/>
  </EducationPage>;
}
