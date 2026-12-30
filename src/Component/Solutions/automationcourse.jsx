import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ResourceFooter, ResourceBack } from "./automationresourceui.jsx";

const audience = [
  "Small business owners looking to streamline business operations and save time",
  "Marketers interested in learning marketing automation best practices",
  "Individuals seeking to develop their knowledge of business automation"
];
const learning = [
  "Understand the importance of having set business processes before implementing automation",
  "Use workflow actions to automate daily tasks and improve business efficiency",
  "Automate processes across your business in marketing, operations, and more"
];
const instructors = [
  { name: "Anni Kim", initials: "AK", bio: "Anni Kim is a former Inbound Professor for Alchemize Technologies Academy. She focused on educating the world about automation and integrations. When she's not filming in the studio, she's probably traveling the world in some top-notch sneakers and sampling all the local cuisine." },
  { name: "Courtney Sembler", initials: "CS", bio: "Courtney hails from San Francisco, CA, and moved to Boston, MA to work for Alchemize Technologies in 2015. In the original course profile, she was Senior Team Manager for Alchemize Technologies Academy Education, leading Inbound Professors. She was a previous Inbound Professor focused on email marketing, GDPR, and contact management. She is devoted to education, environmental programs, and is a true email geek." }
];
const lessons = [
  ["How to Decide if It's Time to Implement Automation", "11 min", "Understand the importance of having set business processes before implementing automation."],
  ["Using CRM Data to Trigger Automation", "12 min", "Use CRM data and workflow actions to automate daily tasks and improve business efficiency."],
  ["Connect Business Processes to Workflow Actions", "12 min", "Automate processes across your business in marketing, operations, and more."]
];
const related = [
  ["Using Workflows to Power Your Inbound Strategy", "15 minutes", "Marketing · Sales · Service"],
  ["Understanding Workflows", "29 minutes", "Marketing"],
  ["Organizing and Streamlining Workflows", "15 minutes", "Marketing · Sales"]
];
const benefits = [
  ["▷", "It's Free", "The reference Academy offers free access to its library of education and free software tools."],
  ["♧", "It's personalized", "Personalized training recommendations make it quick and easy to continuously develop your knowledge and skills."],
  ["◎", "It's global", "Globally recognized certifications across five languages help you show off your skills. The original course material cites over 250,000 certified professionals."]
];
export default function AutomationCourse() {
  const [contrast, setContrast] = useState(false);
  const [query, setQuery] = useState("");
  const [shareStatus, setShareStatus] = useState("");
  useEffect(() => { window.scrollTo(0, 0); }, []);
  async function copyCourse() {
    try { await navigator.clipboard.writeText(window.location.href); setShareStatus("Course link copied."); }
    catch { setShareStatus("Copy the course URL from your browser address bar."); }
  }
  return <div className={`amr-page amr-academy ${contrast ? "amr-contrast" : ""}`}>
    <div className="amr-top"><div className="amr-wrap amr-top-inner"><span>English</span><button type="button" className="amr-plain" aria-pressed={contrast} onClick={() => setContrast(v => !v)}>High contrast</button><a href="#amr-curriculum">Explore Academy</a><a href="#amr-benefits">About</a></div></div>
    <div className="amr-wrap amr-academy-nav"><strong>Alchemize Technologies Academy</strong><label className="amr-search"> <span>Search our library</span><input type="search" placeholder="Search lessons" value={query} onChange={e => setQuery(e.target.value)} /></label></div>
    <div className="amr-wrap"><ResourceBack /><p className="amr-crumb"><Link to="/">Home</Link> / Library / Marketing Automation Course</p></div>
    <section className="amr-hero amr-course-hero"><div className="amr-wrap amr-split"><div><p className="amr-kicker">Business Automation Course:</p><h1>Alchemize Technologies Marketing Automation Course</h1><p>Implement an automation strategy for your business! Discover how automation can help you streamline business and marketing workflows. Learn to utilize CRM data effectively to optimize your daily tasks and save valuable time!</p><a href="#amr-curriculum" className="amr-button">Explore course</a><p className="amr-note">Adapted from the supplied Alchemize Technologies Academy course. This is a reference course overview, not an enrollment or certification service.</p></div><div className="amr-illustration" aria-hidden="true"><span className="amr-art-label">BUSINESS AUTOMATION</span><span className="amr-art-icon">↳</span><div className="amr-art-flow"><span>CRM data</span><span>Workflow</span><span>Automation</span></div><small>3 lessons · 35 min</small></div></div></section>
    <main className="amr-wrap amr-section amr-course-layout"><div><section><h2>Who is this for?</h2><ul>{audience.map(x => <li key={x}>{x}</li>)}</ul></section><section><h2>What you'll learn</h2><ul>{learning.map(x => <li key={x}>{x}</li>)}</ul></section><section><h2>Instructors</h2><p className="amr-note">Instructors from the original Alchemize Technologies Academy reference.</p>{instructors.map(x => <article className="amr-instructor" key={x.name}><span className="amr-avatar" aria-hidden="true">{x.initials}</span><div><h3>{x.name}</h3><p>{x.bio}</p></div></article>)}</section></div><aside className="amr-panel amr-includes"><h3>Available languages</h3><p>English (reference text)</p><h3>Includes</h3>{["3 Lessons", "8 Videos", "3 Quizzes", "1 Practical Exercise", "35 min"].map(x => <p key={x}>✓ {x}</p>)}</aside></main>
    <section id="amr-curriculum" className="amr-soft amr-section"><div className="amr-wrap"><h2>Curriculum</h2>{lessons.filter(x => x[0].toLowerCase().includes(query.toLowerCase())).map(([title, time, text], i) => <article className="amr-lesson" key={title}><div className="amr-thumbnail" aria-hidden="true">{i + 1}</div><div><h3>{title}</h3><p>Lesson · {time}</p><details><summary>Read more</summary><p>{text}</p></details></div></article>)}{!lessons.some(x => x[0].toLowerCase().includes(query.toLowerCase())) && <p>No matching lessons.</p>}</div></section>
    <section className="amr-wrap amr-section"><h2>More like this</h2><div className="amr-grid">{related.map(([title, time, tags]) => <article className="amr-card" key={title}><div className="amr-card-art">▤</div><div className="amr-card-body"><h3>{title}</h3><p>Lesson · {time}</p><p className="amr-tags">{tags}</p></div></article>)}</div></section>
    <section id="amr-benefits" className="amr-soft amr-section"><div className="amr-wrap"><h2>Why learn with Academy?</h2><div className="amr-grid">{benefits.map(([icon, title, text]) => <article className="amr-card amr-card-body" key={title}><span className="amr-benefit-icon" aria-hidden="true">{icon}</span><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
    <section className="amr-wrap amr-section amr-center"><h2>Share this course</h2><button type="button" className="amr-button" onClick={copyCourse}>Copy course link</button><p role="status">{shareStatus}</p></section><ResourceFooter />
  </div>;
}
