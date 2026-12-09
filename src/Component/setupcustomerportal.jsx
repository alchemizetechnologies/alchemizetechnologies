import { Children, cloneElement, isValidElement, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

const sections = [
  ["before-you-get-started", "Before you get started"],
  ["set-up-a-support-portal", "Set up a support portal"],
  ["manage-support-portal-settings", "Manage support portal settings"],
];

function ArticleImage({ file, form = false }) {
  const [missing, setMissing] = useState(false);
  const [expanded, setExpanded] = useState(false);
  useEffect(() => {
    if (!expanded) return;
    const close = e => { if (e.key === "Escape") setExpanded(false); };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [expanded]);
  const preview = missing ? (
    <div className="scp-preview">
      <div className="scp-preview-bar">Customer Portal <span>Setup</span></div>
      <div className="scp-preview-body">
        <div className="scp-preview-steps">{["Domain", "Select form", "Ticket settings", "Configure access"].map((step, i) => <span className={i === (form ? 1 : 0) ? "scp-current-step" : ""} key={step}>{i + 1}. {step}</span>)}</div>
        <h3>{form ? "Select form" : "Set up your support portal"}</h3>
        {form ? <><div className="scp-fake-field">○ No support form</div><div className="scp-fake-field">◉ Create a basic support form</div><b>Button text to open form</b><div className="scp-fake-field">Submit a support request</div><b>Form title</b><div className="scp-fake-field">Support form</div></> : <><b>Portal name</b><div className="scp-fake-field">Customer support portal</div><b>Portal domain</b><div className="scp-fake-field">support.example.com ▾</div><b>Slug</b><div className="scp-fake-field">support</div></>}
        <span className="scp-fake-next">{form ? "Next: Choose ticket settings" : "Next: Select form"}</span>
        <small>Illustrative preview — not an actual product screenshot</small>
      </div>
    </div>
  ) : <img src={`/Service%20hub/${file}.webp`} alt={file} onError={() => setMissing(true)} />;
  return <figure className="scp-figure">
    <button className="scp-image-button" type="button" onClick={() => setExpanded(true)} aria-label={`Enlarge ${file}`}>{preview}</button>
    <figcaption>{file} · Click to enlarge</figcaption>
    {expanded && <div className="scp-overlay" onClick={() => setExpanded(false)}><div className="scp-dialog" role="dialog" aria-modal="true" aria-label={file} onClick={e => e.stopPropagation()}><button autoFocus className="scp-close" type="button" aria-label="Close" onClick={() => setExpanded(false)}>×</button>{preview}</div></div>}
  </figure>;
}

// Highlight matching article text without inserting raw HTML.
function highlight(node, query) {
  if (!query) return node;
  if (typeof node === "string") {
    const lower = node.toLowerCase();
    const needle = query.toLowerCase();
    const parts = [];
    let from = 0, index = lower.indexOf(needle);
    while (index !== -1) {
      parts.push(node.slice(from, index));
      parts.push(<mark data-scp-match key={index}>{node.slice(index, index + needle.length)}</mark>);
      from = index + needle.length;
      index = lower.indexOf(needle, from);
    }
    if (!parts.length) return node;
    parts.push(node.slice(from));
    return parts;
  }
  if (Array.isArray(node)) return Children.map(node, child => highlight(child, query));
  if (isValidElement(node) && node.props.children != null) return cloneElement(node, {}, highlight(node.props.children, query));
  return node;
}

function ArticleContent() {
  return <>
    <h1>Set up a support portal</h1>
    <p className="scp-updated">Last updated: December 7, 2026</p>
    <div className="scp-subscription"><p>Available with any of the following subscriptions, except where noted:</p><div><strong>Service Hub</strong><span>Professional, Enterprise</span></div></div>
    <p>A support portal is a login-protected space where customers can access and manage their support tickets. Typically, customers can access the support portal via the knowledge base, but you can also share a link to the portal directly with your customers.</p>
    <div className="scp-note"><strong>Please note:</strong> this article applies to the updated support portal experience, which replaces the legacy customer portal. If you've already created a customer portal, it's recommended to migrate to the updated experience.</div>
    <div className="scp-permissions"><strong>Permissions required</strong><p>Customer portal settings permissions are required to to set up the support portal.</p></div>
    <section id="before-you-get-started">
      <h2>Before you get started</h2>
      <p>Before setting up your support portal, please note the following:</p>
      <ul><li>Only tickets will appear in the support portal:<ul><li>Conversations not associated with a ticket will not appear in the support portal. This includes messages sent to chat, Facebook Messenger, form, or team email channels connected to the conversation inbox or help desk.</li><li>Tickets do not require an associated conversation to appear in the support portal.</li></ul></li><li>If you have Sensitive Data settings enabled, attachments sent through the Alchemize Technologies cannot be accessed outside of Alchemize Technologies. As a result, customers won't be able to view sensitive files in the support portal.</li></ul>
    </section>
    <section id="set-up-a-support-portal">
      <h2>Set up a support portal</h2>
      <p>Before turning on a support portal, you need to connect a domain, select an inbox or help desk to receive portal tickets, and configure customer access settings.</p>
      <ol>
        <li>In your Alchemize Technologies account, click <strong>More</strong>, then navigate to <strong>Service &gt; Customer Portal</strong>. If More doesn't appear in your account, navigate to Service &gt; Customer Portal directly.</li>
        <li>Click <strong>Get Started.</strong></li>
        <li>Enter a <strong>Portal name.</strong> This is the title that'll appear in the browser tab when customers are logged into the support portal.</li>
        <li>Click the <strong>Portal domain</strong> dropdown menu and select a domain. In the <strong>Slug</strong> field, enter the slug that'll appear at the end of your URL.
          <ul><li>If you don't have a domain connected, learn how to connect a domain to Alchemize Technologies.</li><li>Support portals hosted on a Alchemize Technologies provided system domain (e.g., hs-sites or hubspotpagebuilder) will not send membership emails to a membership access group.</li><li>The support portal will appear in the primary language set for your domain.<ul><li>If you change your domain's language in your Domains &amp; URLs settings, the support portal language will also update. Learn more about managing your domain languages.</li><li>To translate your support portal into other languages, learn how to translate the support portal.</li></ul></li></ul>
          <ArticleImage file="customer-portal-domain-name" />
        </li>
        <li>Click <strong>Next: Select form.</strong><ul><li>If you don't want to connect a form to your support portal, click <strong>No support form.</strong></li><li>To create and connect a support form, click <strong>Create a basic support form</strong> and enter the following fields:<ul><li><strong>Button text to open form:</strong> the text users click to open the support form.</li><li><strong>Form title:</strong> the name of the support form shown at the top of the form.</li></ul></li></ul><ArticleImage file="customer-portal-support-form" form /></li>
        <li>Click <strong>Next: Choose ticket settings.</strong><ul><li>To choose a default inbox where new tickets are sent, click the dropdown menu and select an inbox or help desk.</li><li>In the <strong>Customer ticket permissions</strong> section, select from the following options:<ul><li><strong>Only tickets they're associated with:</strong> when a contact logs into the support portal, only the tickets that are associated with their contact record will appear.</li><li><strong>All tickets from their company:</strong> when a contact logs into the support portal, any tickets that are associated with their primary company record, in addition to the tickets associated to their contact record, will appear.</li><li><strong>Selected customers can see company tickets:</strong> contacts who meet the defined criteria can view company tickets. To select the properties that contacts must meet to view company tickets, click <strong>Manage contact properties.</strong> In the right panel, set up your filter criteria.</li></ul></li></ul></li>
        <li>Click <strong>Next: Configure access.</strong><ul><li>In the <strong>Visitor Access</strong> section, select an option:<ul><li><strong>Access group membership required:</strong> grant specific contacts access using access groups. Click the dropdown menu and select the access groups to give access to. A simple registration email will be sent to the list of contacts. Learn how to customize the registration email.</li><li><strong>Self-registration required:</strong> allow anyone to register and create their own login for the support portal. To select this option, you must have self-registration enabled in your private content settings.</li></ul></li></ul></li>
        <li>Click <strong>Finish Setup.</strong></li>
      </ol>
      <div className="scp-note"><strong>Please note:</strong> registration related emails will be sent to a contact's member email property.</div>
    </section>
    <section id="manage-support-portal-settings"><h2>Manage support portal settings</h2><p>After you've set up your support portal, configure its settings. For example, you can edit the portal's domain, customize how tickets appear, manage consent notice settings, add a support form, or let customers edit their profiles. Learn more about managing the support portal.</p></section>
  </>;
}

export function CustomerPortalArticle() {
  const [query, setQuery] = useState("");
  const [count, setCount] = useState(0);
  const [current, setCurrent] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [language, setLanguage] = useState(false);
  const [activeSection, setActiveSection] = useState(sections[0][0]);
  const article = useRef(null);
  const search = useRef(null);
  useEffect(() => { window.scrollTo(0, 0); }, []);
  useEffect(() => {
    const marks = article.current?.querySelectorAll("mark[data-scp-match]") || [];
    setCount(marks.length);
    setCurrent(0);
  }, [query]);
  function move(delta) {
    const marks = article.current?.querySelectorAll("mark[data-scp-match]");
    if (!marks?.length) return;
    const next = current === 0 ? (delta > 0 ? 1 : marks.length) : ((current - 1 + delta + marks.length) % marks.length) + 1;
    marks.forEach(mark => mark.classList.remove("scp-active-match"));
    marks[next - 1].classList.add("scp-active-match");
    marks[next - 1].scrollIntoView({ behavior: "smooth", block: "center" });
    setCurrent(next);
  }
  return <div className="scp-page">
    <a className="scp-skip" href="#scp-article">Skip to content</a>
    <header className="scp-header">
      <div className="scp-wrap scp-topbar">
        <div className="scp-language"><button type="button" onClick={() => setLanguage(v => !v)} aria-expanded={language}>◎ English : Select a language ▾</button>{language && <div className="scp-language-menu">English ✓</div>}</div>
        <form className="scp-top-search" onSubmit={e => { e.preventDefault(); search.current?.focus(); search.current?.scrollIntoView({ block: "center" }); }}><input aria-label="Search the Knowledge Base" placeholder="Search the Knowledge Base" value={query} onChange={e => setQuery(e.target.value)} /><button type="submit" aria-label="Find in this article">⌕</button></form>
        <div className="scp-top-actions"><Link to="/">Go to my account</Link><Link className="scp-button scp-outline" to="/service">Get a demo</Link><Link className="scp-button" to="/service">Get started free</Link></div>
      </div>
      <div className="scp-wrap scp-nav"><Link to="/knowledgebasesoftware" className="scp-logo">Alchemize Technologies <span>Knowledge Base</span></Link><nav aria-label="Knowledge Base navigation"><Link to="/knowledgebasesoftware">Help Center</Link><Link to="/knowledgebasearticles">Documentation ▾</Link><Link to="/academy-course">Training</Link><Link to="/service">Community</Link><Link to="/marketing">Blogs</Link></nav></div>
    </header>
    <div className="scp-wrap scp-breadcrumb"><Link to="/knowledgebasesoftware">Knowledge Base</Link><span>›</span><Link to="/smartcrm">CRM</Link><span>›</span><Link to="/deskworkspace">Inbox</Link><span>›</span><span>Set up a support portal</span></div>
    <main className="scp-wrap scp-layout">
      <article className="scp-article" id="scp-article" ref={article}>{highlight(ArticleContent(), query.trim())}
        <div className="scp-feedback"><h3>Was this article helpful?</h3><div>{["Yes", "No"].map(answer => <button type="button" key={answer} aria-pressed={feedback === answer} onClick={() => setFeedback(answer)}>{answer}</button>)}</div>{feedback && <p role="status">Feedback selected: {feedback}. (Local preview)</p>}<p>This form is used for documentation feedback only. <Link to="/service">Learn how to get help with Alchemize Technologies.</Link></p></div>
      </article>
      <aside className="scp-sidebar"><div className="scp-sticky"><label htmlFor="scp-search">Search this article</label><div className="scp-search-box"><input id="scp-search" ref={search} value={query} onChange={e => setQuery(e.target.value)} placeholder="Search" onKeyDown={e => { if (e.key === "Enter") move(e.shiftKey ? -1 : 1); }} /><button type="button" onClick={() => move(-1)} disabled={!count} aria-label="Previous match">↑</button><button type="button" onClick={() => move(1)} disabled={!count} aria-label="Next match">↓</button></div><div className="scp-count" aria-live="polite">{current} / {count}</div><h3>Table of contents</h3><nav className="scp-toc" aria-label="Table of contents">{sections.map(([id, title]) => <a key={id} className={activeSection === id ? "scp-active" : ""} href={`#${id}`} onClick={() => setActiveSection(id)}>{title}</a>)}</nav><h3>Related content</h3><p>Manage settings for private content</p><Link to="/knowledgebasesoftware">New to Alchemize Technologies? Use these guides to get started.</Link><Link className="scp-back" to="/customerportal">← Back to Customer Portal</Link></div></aside>
    </main>
    <footer className="scp-footer"><div className="scp-wrap"><Link className="scp-logo" to="/">Alchemize Technologies</Link><p>Copyright © 2026 Alchemize Technologies.</p><div className="scp-legal"><span>Legal Stuff</span><span>Privacy Policy</span><span>Manage Cookies</span></div></div></footer>
  </div>;
}

export default function SetupCustomerPortal() {
  return <CustomerPortalArticle />;
}
