import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const audience = [
  "Small business owners looking to streamline customer support and provide self-service options",
  "Customer support specialists seeking to enhance customer experience and reduce support ticket volume",
  "Individuals interested in learning how to implement a knowledge base for their organization"
];
const learning = [
  "Understand the benefits of implementing a knowledge base for customer support",
  "Write clear and effective self-service documentation",
  "Create and manage a knowledge base using HubSpot"
];
const why = [
  ["▷", "It's Free", "Creating a HubSpot Academy account is 100% free and gets you unlimited access to our complete library of education and free software tools. Create an account and never fill out a form for content again."],
  ["♧", "It's personalized", "Your account will be full of personalized training recommendations tailored to you, making it quick and easy for you to continuously develop your knowledge and skills."],
  ["◎", "It's global", "With our globally-recognized certifications across 5 languages, you can show off your skills and stand out to new or existing employers. Join over 250,000 other HubSpot Academy certified professionals now."]
];
const lessonUrl = "https://academy.hubspot.com/lessons/setting-up-your-knowledge-base?brand=pixelwhisk";
export default function KnowledgeBaseTutorials() {
  const [contrast, setContrast] = useState(false);
  const [search, setSearch] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState("");
  useEffect(() => { window.scrollTo(0, 0); }, []);
  const share = async () => { try { await navigator.clipboard.writeText(window.location.href); setCopied("Link copied"); } catch { setCopied("Copy the page URL from your browser."); } };
  const matches = [
    ["Setting Up Your HubSpot Knowledge Base", "/knowledgebasetutorials"],
    ["Create and customize knowledge base articles", "/knowledgebasearticles"],
    ["Creating & Managing a Knowledge Base", "/create-manage-knowledge-base"]
  ].filter(([name]) => name.toLowerCase().includes(search.trim().toLowerCase()));
  return <div className={`kbr-page kbr-academy${contrast ? " kbr-contrast" : ""}`}>
    <a className="kbr-skip" href="#kbr-lesson">Skip to content</a>
    <div className="kbr-top"><div className="kbr-shell kbr-nav"><span>English</span><label><input type="checkbox" checked={contrast} onChange={e => setContrast(e.target.checked)} /> High contrast</label><form className="kbr-search-form" onSubmit={e => { e.preventDefault(); setSubmitted(true); }}><input type="search" aria-label="Search our library" placeholder="Search our library" value={search} onChange={e => { setSearch(e.target.value); setSubmitted(false); }} /><button type="submit">Search</button></form><a href="https://app.hubspot.com/">Log in</a><a className="kbr-button" href="https://academy.hubspot.com/">Sign up for free courses</a></div>{submitted && <div className="kbr-shell kbr-results" role="status">{matches.length ? matches.map(([name,path]) => <Link key={path} to={path} onClick={() => setSubmitted(false)}>{name}</Link>) : <p>No matching local resources.</p>}</div>}</div>
    <header className="kbr-header"><div className="kbr-shell kbr-nav"><Link className="kbr-brand" to="/knowledgebasetutorials">HubSpot Academy</Link><a href="https://academy.hubspot.com/">Explore Academy</a><a href="https://academy.hubspot.com/">About</a></div></header>
    <main id="kbr-lesson">
      <div className="kbr-shell kbr-crumb"><Link to="/">Home</Link> › <Link to="/knowledgebasetutorials">Library</Link> › <Link to="/service">Service Hub Software</Link> › Setting Up Your HubSpot Knowledge Base</div>
      <section className="kbr-academy-hero"><div className="kbr-shell kbr-two"><div><p className="kbr-kicker">Knowledge Base Training:</p><h1>Setting Up Your HubSpot Knowledge Base</h1><p>Discover how knowledge bases can allow customers to help themselves with HubSpot Academy’s Setting Up Your Knowledge Base lesson. Leverage HubSpot’s powerful CRM to create key documentation that enables customer self-service, saving time and resources.</p><a className="kbr-button" href={lessonUrl} target="_blank" rel="noopener noreferrer">Watch preview ↗</a></div><a href={lessonUrl} target="_blank" rel="noopener noreferrer" className="kbr-video"><span>▶</span><strong>Setting Up Your Knowledge Base</strong><small>Open the original Academy lesson</small></a></div></section>
      <section className="kbr-shell kbr-lesson-grid"><div><h2>Who is this for?</h2><ul>{audience.map(x => <li key={x}>{x}</li>)}</ul><h2>What you'll learn</h2><ul>{learning.map(x => <li key={x}>{x}</li>)}</ul><h2>Lesson description</h2><p>76% of customers prefer using self service over speaking with an agent by phone. Self service documentation allows your customers to help themselves, therefore saving your company time and money. In this lesson, you'll learn what exactly self service is, how to write self service documentation, and how to create said documentation in HubSpot.</p><a href={lessonUrl} target="_blank" rel="noopener noreferrer" className="kbr-outline">Watch preview</a><h2>Instructors</h2><div className="kbr-instructor"><div className="kbr-avatar" aria-hidden="true">AG</div><div><h3>Adriti Gulati</h3><p>Adriti is an Inbound Professor focusing on all things customer service. Prior to HubSpot, Adriti worked at a non-profit educational program focusing on getting high school students into colleges and universities. She is passionate about ensuring education is accessible for all. Outside of work, Adriti can be found at your local Chinese restaurant, playing pickle ball, or hiking through southern California.</p></div></div></div><aside className="kbr-lesson-info"><h3>Available languages</h3><p>See the original lesson for available languages.</p><h3>Includes</h3><p>▷ 5 Videos</p><p>☑ 1 Quiz</p><p>◷ 28 min</p><a href={lessonUrl} className="kbr-button" target="_blank" rel="noopener noreferrer">Open lesson</a></aside></section>
      <section className="kbr-shell kbr-related"><h2>More like this</h2><a href="https://academy.hubspot.com/" className="kbr-resource" target="_blank" rel="noopener noreferrer"><div className="kbr-resource-icon">▷</div><h3>Setting up your Knowledge Base for Success</h3><p>Lesson · 10 minutes · Service</p><small>Browse on Academy ↗</small></a></section>
      <section className="kbr-why"><div className="kbr-shell"><h2>Why learn with Academy?</h2><div className="kbr-three">{why.map(([icon,heading,text]) => <article key={heading}><span className="kbr-resource-icon">{icon}</span><h3>{heading}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="kbr-shell kbr-related"><h2>Share this lesson</h2><div className="kbr-share"><a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(lessonUrl)}`} target="_blank" rel="noopener noreferrer">Facebook</a><a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(lessonUrl)}`} target="_blank" rel="noopener noreferrer">LinkedIn</a><a href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(lessonUrl)}`} target="_blank" rel="noopener noreferrer">X</a><button type="button" onClick={share}>Copy local link</button></div><p role="status">{copied}</p></section>
    </main>
    <footer className="kbr-simple-footer"><div className="kbr-shell kbr-nav"><span>Copyright © 2026 HubSpot, Inc.</span><a href="https://legal.hubspot.com/">Legal Stuff</a><a href="https://legal.hubspot.com/privacy-policy">Privacy Policy</a><a href="https://legal.hubspot.com/cookie-policy">Manage Cookies</a></div></footer>
  </div>;
}
