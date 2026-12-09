import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

const title = "Create and customize knowledge base articles";
const navigate = "In your Alchemize Technologies account, click More, then navigate to Service > Knowledge Base. If More doesn't appear in your account, navigate to Service > Knowledge Base directly.";
const sections = [
  { id: "before", title: "Before you get started", items: [
    "Before creating and customizing knowledge base articles, review the requirements and considerations.",
    "Seats required: An assigned Service Hub seat is required to create and customize knowledge base articles.",
    "Permissions required: Service Access with Knowledge base articles permission is required to create and customize knowledge base articles."
  ] },
  { id: "limits", title: "Understand limits & considerations", list: [
    "These tools are only available for migrated knowledge bases. Learn more about migrating your knowledge base.",
    "For knowledge bases that haven't been migrated, learn more about creating and customizing a legacy knowledge base.",
    "Accounts with Service Hub Professional subscriptions can create one knowledge base, with up to 2,000 articles.",
    "Accounts with Service Hub Enterprise subscriptions can create up to 100 knowledge bases, with up to 10,000 total articles.",
    "Visitors who haven't signed in can't view a category if all articles within the category have their visibility set to Single sign-on (SSO) required or Access group membership required."
  ] },
  { id: "create", title: "Create a knowledge base article", ordered: true, list: [
    navigate,
    "In the top right, click Create article.",
    "In the content editor, enter a title and subtitle. Then, write the body of the article.",
    "Apply formatting and add assets like videos, links, and images using the rich text toolbar in the body of the article. Learn more about editing content with the rich text toolbar."
  ], note: "Please note: some styling options, such as colors and fonts, must be edited in the knowledge base theme." },
  { id: "settings", title: "Customize a knowledge base article's settings", items: [
    "Customize the article’s URL slug, language, categories, tags, meta description, visibility, and head HTML."
  ], ordered: true, list: [
    navigate,
    "Click the name of an article.",
    "In the content editor, click Settings in the top right.",
    "To customize the URL, enter a new URL slug in the Article URL field. To edit the root URL for all knowledge base articles, click Edit the root URL in settings. You'll be redirected to the knowledge base settings page.",
    "To set the language of the article, click the Article language dropdown menu and select a language. Learn more about managing knowledge base articles in multiple languages.",
    "To assign a category to the article, click the Category dropdown menu and select a category. If the selected category is missing translations for any language in your knowledge base, add the required translations before saving. Learn more about using categories and translating category names.",
    "To assign a subcategory to the article, click the Subcategory dropdown menu and select a subcategory.",
    'To add a tag to the article, click the Tags dropdown menu and select a tag, or type a new tag, then click + Add "[name of your new tag]" tag. Adding tags to an article will widen the search results it appears in.',
    "In the Meta description field, enter a description. This description will appear in search results below the article title.",
    "To change the visibility of the article, select an option in the Control audience access section:",
    "To add a code snippet to the head HTML of the article, enter the code snippet in the Head HTML field.",
    "When finished, click X to close the settings in the top right."
  ] },
  { id: "preview", title: "Preview a knowledge base article", ordered: true, list: [
    navigate, "Click the name of an article.", "In the editor, click Preview in the top right.",
    "To preview the article across different device types, click the mobile icon or the tablet icon. By default, the desktop icon will be selected.",
    "To open the preview in a new tab, click Open in a new tab in the top right.",
    "To share the preview, click Copy link in the top right. The preview will only be visible to other Alchemize Technologies users in the account.",
    "When finished, click Back in the top left."
  ] },
  { id: "publish", title: "Publish a knowledge base article", items: [
    "Publish a knowledge base article to take the article live. You can also schedule a knowledge base article to publish or unpublish at a later date and time."
  ] },
  { id: "publish-now", title: "Publish an article", sub: true, ordered: true, list: [navigate, "Click the name of an article.", "In the editor, click Publish or Update in the top right."] },
  { id: "schedule", title: "Schedule to publish or unpublish an article", sub: true, ordered: true, list: [
    navigate, "Click the name of an article.",
    "In the editor, click the dropdown menu next to Publish and select Scheduling options in the top right.",
    "In the dialog box, click Schedule publish or Schedule update on the Schedule publish tab. If you're unpublishing the article, click Schedule unpublish on the Schedule unpublish tab.",
    "Click the date field and select the date when the article will be published or unpublished.",
    "Click the time field and select the time when the article will be published or unpublished.",
    "When you're finished, click Schedule."
  ] }
];
const visibility = [
  "Public: select this option to make the article's content available to any visitor.",
  "Access group membership required: select this option to require visitors to register to view the article. Learn more about setting up registration for private content.",
  "Single sign-on (SSO) required: select this option to require visitors to log in with your SSO provider. This option is only available if SSO has been set up for the domain where your knowledge base is hosted. Learn more about setting up SSO for your content."
];

export default function KnowledgeBaseArticles() {
  const [query, setQuery] = useState("");
  const [libraryQuery, setLibraryQuery] = useState("");
  const [libraryOpen, setLibraryOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [count, setCount] = useState(0);
  const [feedback, setFeedback] = useState("");
  const contentRef = useRef(null);
  const marks = useRef([]);
  useEffect(() => { window.scrollTo(0, 0); }, []);
  useEffect(() => {
    marks.current = Array.from(contentRef.current?.querySelectorAll("mark") || []);
    setCount(marks.current.length);
    setActive(0);
    marks.current.forEach((node, i) => node.classList.toggle("kbr-current", i === 0));
  }, [query]);
  const highlight = (text) => {
    const q = query.trim();
    if (!q) return text;
    const pattern = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return text.split(new RegExp(`(${pattern})`, "gi")).map((part, i) =>
      i % 2 ? <mark key={i}>{part}</mark> : part
    );
  };
  const move = (delta) => {
    if (!marks.current.length) return;
    const next = (active + delta + marks.current.length) % marks.current.length;
    setActive(next);
    marks.current.forEach((node, i) => node.classList.toggle("kbr-current", i === next));
    marks.current[next].scrollIntoView({ behavior: "smooth", block: "center" });
  };
  return (
    <div className="kbr-page kbr-doc">
      <a className="kbr-skip" href="#kbr-article">Skip to content</a>
      <div className="kbr-top"><div className="kbr-shell kbr-nav"><label>English <select aria-label="Select a language"><option>English</option></select></label><form className="kbr-search-form" onSubmit={e => { e.preventDefault(); setLibraryOpen(true); }}><input aria-label="Search the Knowledge Base" type="search" placeholder="Search the Knowledge Base" value={libraryQuery} onChange={e => { setLibraryQuery(e.target.value); setLibraryOpen(false); }} /><button type="submit">Search</button></form><Link to="/knowledgebasesoftware">Help Center</Link><a href="https://app.hubspot.com/">Go to my account</a><Link to="/service" className="kbr-button">Get a demo</Link><Link to="/service">Get started free</Link></div>{libraryOpen && <div className="kbr-shell kbr-results">{[[title,"/knowledgebasearticles"],["Setting Up Your Alchemize Technologies Knowledge Base","/knowledgebasetutorials"],["Creating & Managing a Knowledge Base","/create-manage-knowledge-base"]].filter(([name]) => name.toLowerCase().includes(libraryQuery.trim().toLowerCase())).map(([name,path]) => <Link to={path} key={path} onClick={() => setLibraryOpen(false)}>{name}</Link>)}{![[title],["Setting Up Your Alchemize Technologies Knowledge Base"],["Creating & Managing a Knowledge Base"]].some(([name]) => name.toLowerCase().includes(libraryQuery.trim().toLowerCase())) && <p>No matching local resources.</p>}</div>}</div>
      <header className="kbr-header"><div className="kbr-shell kbr-nav"><Link className="kbr-brand" to="/knowledgebasesoftware">Alchemize Technologies Knowledge Base</Link><Link to="/knowledgebasesoftware">Documentation</Link><Link to="/knowledgebasetutorials">Training</Link><a href="https://community.hubspot.com/">Community</a><Link to="/create-manage-knowledge-base">Blogs</Link></div></header>
      <div className="kbr-shell kbr-crumb"><Link to="/knowledgebasesoftware">Knowledge Base</Link> › <Link to="/service">Service</Link> › <Link to="/knowledgebasesoftware">Knowledge Base</Link> › {title}</div>
      <div className="kbr-shell kbr-doc-grid">
        <article id="kbr-article" ref={contentRef}>
          <h1>{highlight(title)}</h1><p className="kbr-muted">Last updated: August 10, 2026</p>
          <div className="kbr-callout"><p>Available with any of the following subscriptions, except where noted:</p><strong>Service Hub</strong><p>Professional, Enterprise</p><span className="kbr-pill">Seats required</span></div>
          <p>{highlight("Create and customize knowledge base articles to answer common questions about your business. Knowledge base articles help visitors find organized, self-service information without contacting your team.")}</p>
          {sections.map(s => <section id={s.id} key={s.id}>
            {s.sub ? <h3>{highlight(s.title)}</h3> : <h2>{highlight(s.title)}</h2>}
            {s.items?.map((p,i) => <p key={i}>{highlight(p)}</p>)}
            {s.list && (() => { const Tag = s.ordered ? "ol" : "ul"; return <Tag>{s.list.map((p,i) => <li key={i}>{highlight(p)}{s.id === "settings" && i === 3 && <div className="kbr-settings-demo"><strong>Article settings</strong><label>Article URL</label><div>knowledge.example.com / getting-started</div><small>Edit the root URL in settings</small><label>Article language</label><div>English ▾</div><p className="kbr-muted">Illustrative settings preview</p></div>}{s.id === "settings" && i === 9 && <ul>{visibility.map(v => <li key={v}>{highlight(v)}</li>)}</ul>}</li>)}</Tag>; })()}
            {s.note && <div className="kbr-callout">{highlight(s.note)}</div>}
          </section>)}
          <div className="kbr-feedback"><strong>Was this article helpful?</strong><div>{["Yes", "No"].map(v => <button className="kbr-outline" type="button" aria-pressed={feedback === v} onClick={() => setFeedback(v)} key={v}>{v}</button>)}</div>{feedback && <p role="status">Your selection: {feedback}. Feedback is local to this demo and is not submitted.</p>}<p>This form is used for documentation feedback only. <a href="https://help.hubspot.com/">Learn how to get help with Alchemize Technologies.</a></p></div>
        </article>
        <aside className="kbr-sidebar"><label htmlFor="kbr-search">Search this article</label><input id="kbr-search" type="search" placeholder="Search this article" value={query} onChange={e => setQuery(e.target.value)} /><div className="kbr-search-nav"><span>{count ? active + 1 : 0} / {count}</span><button type="button" onClick={() => move(-1)} disabled={!count} aria-label="Previous match">↑</button><button type="button" onClick={() => move(1)} disabled={!count} aria-label="Next match">↓</button></div><h3>Table of contents</h3>{sections.filter(s => !s.sub && !["before", "limits"].includes(s.id)).map(s => <a key={s.id} href={`#${s.id}`}>{s.title}</a>)}<h3>Related content</h3><Link to="/knowledgebasetutorials">Setting Up Your Knowledge Base</Link><Link to="/create-manage-knowledge-base">Creating & Managing a Knowledge Base</Link></aside>
      </div>
      <div className="kbr-shell kbr-related"><h2>New to Alchemize Technologies? Use these guides to get started.</h2><Link to="/knowledgebasetutorials">Watch the lesson →</Link></div>
      <footer className="kbr-simple-footer"><div className="kbr-shell kbr-nav"><strong>Alchemize Technologies</strong><span>Copyright © 2026 Alchemize Technologies.</span><a href="https://legal.hubspot.com/">Legal Stuff</a><a href="https://legal.hubspot.com/privacy-policy">Privacy Policy</a><a href="https://legal.hubspot.com/cookie-policy">Manage Cookies</a></div></footer>
    </div>
  );
}
