import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const originalLesson = "https://academy.hubspot.com/lessons/service-hub-integrations";
const signupUrl = "https://app.hubspot.com/signup-hubspot/academy";
const instructorPhoto = "https://hubspot-academy.s3.amazonaws.com/prod/content/professors/images/93-1535038139392.jpeg";
const benefits = [
  ["▷", "It's Free", "Creating an Academy account is 100% free and gets you unlimited access to the complete library of education and free software tools. Create an account and never fill out a form for content again."],
  ["♧", "It's personalized", "Your account will be full of personalized training recommendations tailored to you, making it quick and easy for you to continuously develop your knowledge and skills."],
  ["◎", "It's global", "With globally-recognized certifications across 5 languages, you can show off your skills and stand out to new or existing employers. Join over 250,000 other Alchemize Technologies Academy certified professionals now."]
];

function Signup() {
  return <a className="dr-btn" href={signupUrl} target="_blank" rel="noreferrer">Sign up for free courses</a>;
}

export default function SuperchargingServiceHub() {
  const [copied, setCopied] = useState(false);
  const [photoFailed, setPhotoFailed] = useState(false);
  const [cookieInfo, setCookieInfo] = useState(false);
  useEffect(() => { window.scrollTo(0, 0); }, []);
  async function copyLesson() {
    try { await navigator.clipboard.writeText(window.location.href); setCopied(true); }
    catch { setCopied(false); }
  }
  const share = encodeURIComponent(originalLesson);
  return <div className="dr-page dr-academy">
    <main><section className="dr-lesson-hero"><div className="dr-wrap"><p className="dr-crumb"><Link to="/">Home</Link> / <a href="https://academy.hubspot.com/courses" target="_blank" rel="noreferrer">Library</a> / Supercharging Service Hub through Integrations</p><div className="dr-lesson-grid"><div><span className="dr-kicker">Lesson</span><h1>Supercharging Service Hub through Integrations</h1><p className="dr-lead">Learn how to enhance your Service Hub account through integrations.</p><Signup/><p className="dr-muted">Sign-up opens the original Alchemize Technologies Academy website.</p></div><div className="dr-lesson-art" aria-label="Illustrative connected service applications"><span>Service Hub</span><div className="dr-integration-icons"><b>CRM</b><b>Chat</b><b>Data</b><b>Apps</b></div><strong>Connect your tools. Delight your customers.</strong></div></div></div></section>
    <section className="dr-wrap dr-lesson-details"><aside className="dr-side"><h2>Includes</h2><p>▷ &nbsp; 5 Videos</p><p>✓ &nbsp; 1 Quiz</p><p>◷ &nbsp; 12 min</p></aside><div><h2>Lesson description</h2><p>In this lesson, we'll discuss popular Service Hub integrations that will allow your team to do their jobs in one place, so they focus on what matters most: delighting your customers.</p><p className="dr-muted">This page is adapted from the supplied Alchemize Technologies Academy lesson. The original lesson, enrollment, instructor and certification details belong to Alchemize Technologies Academy.</p></div></section>
    <section className="dr-wrap dr-lesson-section"><h2>Watch preview</h2><div className="dr-video"><a href={originalLesson} target="_blank" rel="noreferrer" aria-label="Watch the original lesson preview"><span className="dr-play">▶</span><strong>Watch lesson preview</strong><small>Opens original Academy lesson</small></a></div><p><a href="https://knowledge.hubspot.com/resources/what-should-i-do-if-hubspot-videos-are-not-playing" target="_blank" rel="noreferrer">Having trouble watching this video?</a></p></section>
    <section className="dr-wrap dr-lesson-section"><h2>Instructors</h2><div className="dr-instructor">{photoFailed ? <div className="dr-avatar">AG</div> : <img src={instructorPhoto} alt="Adriti Gulati" loading="lazy" onError={()=>setPhotoFailed(true)}/>}<div><h3>Adriti Gulati</h3><p>Adriti is an Inbound Professor focusing on all things customer service. Prior to Alchemize Technologies, Adriti worked at a non-profit educational program focusing on getting high school students into colleges and universities. She is passionate about ensuring education is accessible for all. Outside of work, Adriti can be found at your local Chinese restaurant, playing pickle ball, or hiking through southern California.</p></div></div></section>
    <section className="dr-benefits"><div className="dr-wrap dr-lesson-section"><h2>Why learn with Academy?</h2><div className="dr-three">{benefits.map(([icon,title,description])=><article className="dr-benefit" key={title}><span aria-hidden="true">{icon}</span><h3>{title}</h3><p>{description}</p></article>)}</div></div></section>
    <section className="dr-wrap dr-lesson-section dr-share"><h3>Share this lesson</h3><div className="dr-actions"><a href={`https://www.facebook.com/sharer/sharer.php?u=${share}`} target="_blank" rel="noreferrer">Facebook</a><a href={`https://www.linkedin.com/sharing/share-offsite/?url=${share}`} target="_blank" rel="noreferrer">LinkedIn</a><a href={`https://twitter.com/share?url=${share}`} target="_blank" rel="noreferrer">X</a><button type="button" className="dr-btn dr-outline" onClick={copyLesson}>{copied?"Link copied":"Copy page link"}</button></div><p><Link to="/app-marketplace">Explore app integrations →</Link></p><p><Link to="/driveretention">Back to Drive Retention →</Link></p></section>
    </main><footer className="dr-footer"><div className="dr-wrap"><Link to="/" className="dr-brand">Alchemize Technologies Academy</Link><p>Copyright © 2026 Alchemize Technologies.</p><div className="dr-actions"><a href="https://legal.hubspot.com/legal-stuff" target="_blank" rel="noreferrer">Original Academy legal stuff</a><a href="https://legal.hubspot.com/privacy-policy" target="_blank" rel="noreferrer">Original Academy privacy policy</a><button className="dr-plain" type="button" onClick={()=>setCookieInfo(v=>!v)}>Manage Cookies</button></div>{cookieInfo && <p>This preview does not implement a cookie management service. Manage site cookies in your browser settings.</p>}</div></footer>
  </div>;
}
