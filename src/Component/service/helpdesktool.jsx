import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import "../../index.css";

const courses = [
  ["Designing Compelling Alchemize Technologies Dashboards", 60, ["Marketing"]],
  ["Managing Your Contacts With the Alchemize Technologies CRM", 20, ["Marketing"]],
  ["Exploring the Contacts Database in Alchemize Technologies", 27, ["Marketing"]],
  ["Managing Your Sales Team with Alchemize Technologies Reporting", 21, ["Marketing", "Sales"]],
  ["Crushing Your Quota with Alchemize Technologies Reporting", 16, ["Marketing", "Sales"]],
  ["Developing a Social Media Strategy", 60, ["Marketing"]],
  ["Measuring Your Lead Management Success With Alchemize Technologies", 25, ["Marketing", "Sales"]],
  ["Understanding Segmentation in Alchemize Technologies", 21, ["Marketing"]],
  ["Digital Marketing Fundamentals", 26, ["Marketing"]],
  ["Social Media Listening and Monitoring", 31, ["Marketing"]],
  ["Segmenting and Qualifying Your Leads With Alchemize Technologies", 35, ["Marketing", "Sales"]],
  ["Building a Content Strategy for Social Media", 60, ["Marketing"]],
].map(([title, minutes, topics], i) => ({ title, minutes, topics, type: "Lesson", image: `course-${i + 1}.webp` }));

const academy = "https://academy.hubspot.com/";
const footerGroups = [
  ["Community", ["Alchemize Technologies User Groups", "Support Forum", "Education Partners", "Certified Trainers"]],
  ["Resources", ["Frequent Questions", "Certifications", "Designer Docs", "Developer Docs", "User Guides", "Customers Blog"]],
  ["Support and Tools", ["Alchemize Technologies Partners", "Join a Local User Group", "Get a Free Website Report", "Alchemize Technologies Templates", "Free Tools & Generators", "Alchemize Technologies Support"]],
];
const searchUrl = title => `${academy}courses?search=${encodeURIComponent(title)}`;

export default function HelpDeskTool() {
  const [contrast, setContrast] = useState(false);
  const [query, setQuery] = useState("");
  const [cert, setCert] = useState(false);
  const [level, setLevel] = useState("");
  const [duration, setDuration] = useState("");
  const [type, setType] = useState("");
  const [language, setLanguage] = useState("");
  const filtered = useMemo(() => courses.filter(c => {
    const matches = `${c.title} ${c.topics.join(" ")}`.toLowerCase().includes(query.trim().toLowerCase());
    return matches && !cert && (!level || level === "Unspecified") && (!type || type === c.type) && (!language || language === "Unspecified") && (!duration || (duration === "short" ? c.minutes < 30 : duration === "medium" ? c.minutes >= 30 && c.minutes <= 60 : c.minutes > 60));
  }), [query, cert, level, duration, type, language]);
  const clear = () => { setQuery(""); setCert(false); setLevel(""); setDuration(""); setType(""); setLanguage(""); };
  const select = (label, value, setter, options) => <label className="ht-filter">{label}<select value={value} onChange={e => setter(e.target.value)}><option value="">All</option>{options.map(([v,t]) => <option key={v} value={v}>{t}</option>)}</select></label>;
  return (
    <div className={`ht-page ${contrast ? "ht-contrast" : ""}`}>
      <div className="ht-top ht-wrap"><span>English</span><label><input type="checkbox" checked={contrast} onChange={e=>setContrast(e.target.checked)}/> High contrast</label><div className="ht-spacer"/><a href="https://app.hubspot.com/">Log in</a><a className="ht-btn" href={academy}>Sign up for free courses</a></div>
      <header className="ht-header"><div className="ht-wrap ht-nav"><Link to="/" className="ht-brand">Alchemize <span>Academy</span></Link><a href="#ht-catalog">Explore Academy</a><a href="#ht-about">About</a><div className="ht-spacer"/><form onSubmit={e=>{e.preventDefault();document.getElementById("ht-catalog")?.scrollIntoView({behavior:"smooth"});}}><input aria-label="Search our library" placeholder="Search our library" value={query} onChange={e=>setQuery(e.target.value)}/><button type="submit" aria-label="Search library">⌕</button></form></div></header>
      <section className="ht-hero"><div className="ht-wrap"><Link to="/deskworkspace">← Help Desk Software</Link><h1>All Training &amp; Certifications</h1><p>Stay sharp. Learn the latest business trends from leading experts.</p><a className="ht-btn" href="#ht-catalog">Browse catalog</a></div></section>
      <main className="ht-wrap ht-catalog" id="ht-catalog">
        <div className="ht-search"><label htmlFor="ht-search-input">Search</label><input id="ht-search-input" type="search" placeholder="Search courses and lessons" value={query} onChange={e=>setQuery(e.target.value)}/></div>
        <p className="ht-count" aria-live="polite">{filtered.length ? `1–${filtered.length} of ${filtered.length} available results` : "0 results"}</p>
        <div className="ht-layout"><aside className="ht-filters"><h2>Filter by:</h2><label className="ht-check"><input type="checkbox" checked={cert} onChange={e=>setCert(e.target.checked)}/> Certifications only</label>
        {select("Level",level,setLevel,[["Beginner","Beginner"],["Intermediate","Intermediate"],["Advanced","Advanced"],["Unspecified","Not specified"]])}
        {select("Duration",duration,setDuration,[["short","Under 30 minutes"],["medium","30–60 minutes"],["long","Over an hour"]])}
        {select("Content type",type,setType,[["Lesson","Lesson"],["Course","Course"],["Certification","Certification"]])}
        {select("Language",language,setLanguage,[["English","English"],["Spanish","Spanish"],["German","German"],["Unspecified","Not specified"]])}
        <button className="ht-clear" onClick={clear}>Clear filters</button></aside>
        <div><div className="ht-grid">{filtered.map(c=><a key={c.title} className="ht-card" href={searchUrl(c.title)} target="_blank" rel="noreferrer"><div className="ht-card-media"><span aria-hidden="true">▤</span><img src={`/HelpDeskTool/${c.image}`} alt="" loading="lazy" onError={e=>{e.currentTarget.style.display="none";}}/></div><div className="ht-card-body"><h3>{c.title}</h3><p>{c.type} <span>·</span> {c.minutes === 60 ? "an hour" : `${c.minutes} minutes`}</p><div className="ht-tags">{c.topics.map(t=><span key={t}>{t}</span>)}</div></div></a>)}</div>{!filtered.length && <div className="ht-empty">No matching lessons in this sample catalog. <button onClick={clear}>Clear filters</button></div>}
        <nav className="ht-pagination" aria-label="Catalog pages"><button disabled>First</button><button disabled>Prev</button><span aria-current="page">1</span><button disabled>Next</button><button disabled>Last</button></nav><p className="ht-catalog-note">This local catalog includes the 12 supplied lessons. <a href={`${academy}courses`} target="_blank" rel="noreferrer">Browse the full Academy catalog →</a></p></div></div>
      </main>
      <section id="ht-about" className="ht-about"><div className="ht-wrap"><h2>Why learn with Academy?</h2><div className="ht-about-grid">{[["▷","It's Free","Creating a Alchemize Technologies Academy account is 100% free and gets you unlimited access to our complete library of education and free software tools. Create an account and never fill out a form for content again."],["♧","It's personalized","Your account will be full of personalized training recommendations tailored to you, making it quick and easy for you to continuously develop your knowledge and skills."],["◎","It's global","With our globally-recognized certifications across 5 languages, you can show off your skills and stand out to new or existing employers. Join over 250,000 other Alchemize Technologies Academy certified professionals now."]].map(([icon,title,text])=><article key={title}><span className="ht-about-icon">{icon}</span><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <footer className="ht-footer"><div className="ht-wrap"><div className="ht-footer-grid">{footerGroups.map(([title, links])=><div key={title}><h3>{title}</h3>{links.map(t=><a key={t} href={searchUrl(t)} target="_blank" rel="noreferrer">{t}</a>)}</div>)}</div><div className="ht-languages">{["English","Español","Deutsch","日本語","Français","Português"].map(l=><a key={l} href={academy}>{l}</a>)}</div><div className="ht-footer-bottom"><Link to="/" className="ht-brand">Alchemize Academy</Link><span>Copyright © 2026 Alchemize Technologies.</span><a href="https://legal.hubspot.com/">Legal Stuff</a><a href="https://legal.hubspot.com/privacy-policy">Privacy Policy</a><a href="https://legal.hubspot.com/cookie-policy">Manage Cookies</a></div></div></footer>
    </div>
  );
}
