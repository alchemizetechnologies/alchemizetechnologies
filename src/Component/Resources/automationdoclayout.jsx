import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { DevShell } from "./developerresource.jsx";

const pages = [
  { id: "customworkflowactions", label: "Workflows", title: "Build custom workflow actions" },
  { id: "webhooksjournal", label: "Webhooks", title: "Webhooks journal and management APIs" },
  { id: "customobjects", label: "Custom objects", title: "Custom object records API guide" },
  { id: "appcards", label: "App cards", title: "App cards overview" },
  { id: "apireference", label: "APIs", title: "2026-09 API reference" },
  { id: "agenttools", label: "Agent tools", title: "Agents and tools overview" },
];

export function DocCode({ language = "text", code }) {
  const [status, setStatus] = useState("");
  async function copyCode() {
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(code);
      setStatus("Copied!");
    } catch {
      setStatus("Select and copy the code manually.");
    }
  }
  useEffect(() => {
    if (!status) return;
    const timer = window.setTimeout(() => setStatus(""), 3500);
    return () => window.clearTimeout(timer);
  }, [status]);
  return <div className="ad-code">
    <div className="ad-code-bar"><span>{language}</span><button type="button" onClick={copyCode}>Copy code</button></div>
    <pre tabIndex={0}><code>{code}</code></pre>
    {status && <p className="ad-copy-status" role="status">{status}</p>}
  </div>;
}

export function DocImage({ src, alt }) {
  const [failed, setFailed] = useState(false);
  return <figure className="ad-figure">
    {!failed ? <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} /> : <div className="ad-image-fallback">Screenshot unavailable. <a href={src} target="_blank" rel="noopener noreferrer">Open original image</a>.</div>}
    <figcaption>{alt} (Alchemize Technologies reference)</figcaption>
  </figure>;
}

export function DocNotice({ type = "note", children }) {
  return <aside className={`ad-notice ad-notice-${type}`}><strong className="ad-notice-label">{type.toUpperCase()}</strong>{children}</aside>;
}

export function AutomationDoc({ active, title, description, sections = [], children }) {
  const { pathname, hash } = useLocation();
  const position = pages.findIndex(page => page.id === active);
  const previous = pages[position - 1];
  const next = pages[position + 1];
  useEffect(() => {
    const previousTitle = document.title;
    document.title = `${title} | Alchemize Developer Docs`;
    return () => { document.title = previousTitle; };
  }, [title]);
  useEffect(() => {
    if (!hash) { window.scrollTo(0, 0); return; }
    const id = hash.slice(1);
    const frame = window.requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
    return () => window.cancelAnimationFrame(frame);
  }, [pathname, hash]);
  return <DevShell>
    <div className="ad-page">
      <div className="ad-top"><div className="ad-container ad-breadcrumb" aria-label="Breadcrumb">
        <Link to="/developertools">Developer Tools</Link><span aria-hidden="true">›</span>
        <Link to="/automatenext">Automation</Link><span aria-hidden="true">›</span><span aria-current="page">{pages[position]?.label}</span>
      </div></div>
      <div className="ad-container ad-layout">
        <aside className="ad-sidebar"><nav aria-label="Automation documentation"><p className="ad-sidebar-heading">Developer documentation</p><Link className="ad-back" to="/automatenext">← Automation overview</Link><h2>Core automation tools</h2>{pages.map(page => <Link key={page.id} className={`ad-nav-item${active === page.id ? " ad-nav-active" : ""}`} to={`/${page.id}`} aria-current={active === page.id ? "page" : undefined}>{page.label}</Link>)}</nav></aside>
        <article className="ad-article" id="ad-article">
          <header id="ad-top"><p className="ad-eyebrow">Developer documentation</p><h1>{title}</h1>{description && <p className="ad-description">{description}</p>}<p className="ad-source">Reference: supplied Alchemize Technologies developer documentation. API names, versions, examples and platform restrictions refer to Alchemize Technologies, not verified Alchemize APIs.</p></header>
          <details className="ad-mobile-toc"><summary>On this page</summary><nav aria-label="Mobile table of contents"><a href="#ad-top">Overview</a>{sections.map(section => <a className={section.level > 2 ? "ad-toc-sub" : ""} key={section.id} href={`#${section.id}`}>{section.label}</a>)}</nav></details>
          <div className="ad-content">{children}</div>
          <nav className="ad-pagination" aria-label="Previous and next documentation pages">{previous ? <Link to={`/${previous.id}`}><small>← Previous</small><strong>{previous.title}</strong></Link> : <Link to="/automatenext"><small>← Back</small><strong>Automation overview</strong></Link>}{next ? <Link to={`/${next.id}`}><small>Next →</small><strong>{next.title}</strong></Link> : <Link to="/automatenext"><small>Return →</small><strong>Automation overview</strong></Link>}</nav>
        </article>
        <aside className="ad-toc"><nav aria-label="On this page"><p className="ad-sidebar-heading">On this page</p><a href="#ad-top">Overview</a>{sections.map(section => <a className={section.level > 2 ? "ad-toc-sub" : ""} key={section.id} href={`#${section.id}`}>{section.label}</a>)}</nav></aside>
      </div>
    </div>
  </DevShell>;
}
