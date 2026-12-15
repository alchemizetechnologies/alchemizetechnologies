import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import MarketingFooter from "./MarketingFooter";

export default function BillingBlogLayout({ article }) {
  const [contrast, setContrast] = useState(false);
  const [search, setSearch] = useState("");
  const [notice, setNotice] = useState("");
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    setSearch("");
    setNotice("");
  }, [pathname]);
  const headings = article.blocks.filter((b) => b.type === "h2");
  const tools = article.blocks.filter((b) => b.type === "h3" && !b.text.startsWith("Q:"));
  const other = pathname === "/billingmodel" ? "/billingsoftware" : "/billingmodel";
  const otherTitle = other === "/billingsoftware" ? "13 Best Subscription Billing Software Tools" : "What’s a Subscription Business Model & How Does It Work?";
  const promoAction = () => setNotice("The original downloadable report was not included in this reference. A file or download service can be connected here.");
  const calculator = (key) => (
    <aside className="bb-calculator" key={key}>
      <div className="bb-calc-art" aria-hidden="true">∑<small> CUSTOMER SERVICE METRICS</small></div>
      <div>
        <h3>Free Customer Service Metrics Calculator</h3>
        <p>Calculate your business's key metrics and KPIs for customer support, service, and success with this free template.</p>
        <ul><li>Customer Acquisition Cost</li><li>Customer Lifetime Value</li><li>Customer Satisfaction Score</li><li>And More!</li></ul>
        <button className="bb-button" type="button" onClick={promoAction}>Get Your Free Template</button>
        <Link className="bb-inline" to="/customer-service-metrics">Learn more</Link>
      </div>
    </aside>
  );
  function renderBlock(b, i) {
    switch (b.type) {
      case "h2": return <h2 id={b.id} key={i}>{b.text}</h2>;
      case "h3": return <h3 id={b.id} key={i}>{b.text}</h3>;
      case "best": return <p className="bb-best" key={i}><strong>Best for:</strong>{b.text.slice(9)}</p>;
      case "price": return <p className="bb-price" key={i}><strong>Price:</strong>{b.text.slice(6)}</p>;
      case "cta": return <p key={i}><Link className="bb-inline" to={b.to}>{b.text}</Link></p>;
      case "calculator": return calculator(i);
      case "media": return (
        <figure className="bb-figure" key={i}>
          <div className="bb-media" role="img" aria-label={`Illustrative graphic: ${b.text}`}>
            <div className="bb-media-window"><div className="bb-media-top">● ● ● <span>{b.text}</span></div><div className="bb-media-body"><div className="bb-media-menu"><i/><i/><i/><i/></div><div className="bb-media-data"><div className="bb-media-cards"><i/><i/><i/></div><div className="bb-media-bars">{[42, 68, 54, 80, 65, 94].map((h, n) => <i key={n} style={{height:`${h}%`}}/>)}</div></div></div></div>
          </div>
          <figcaption>{b.text} — illustrative preview; original media not supplied.</figcaption>
        </figure>
      );
      case "list": return <ul className={b.links ? "bb-tool-list" : ""} key={i}>{b.items.map((t, n) => <li key={t}>{b.links && tools[n] ? <a href={`#${tools[n].id}`}>{t}</a> : t}</li>)}</ul>;
      default: return <p key={i}>{b.text}</p>;
    }
  }
  const submitSearch = (e) => {
    e.preventDefault();
    const q = search.trim().toLowerCase();
    if (!q) return;
    const match = [...headings, ...tools].find((b) => b.text.toLowerCase().includes(q));
    if (match) { document.getElementById(match.id)?.scrollIntoView({behavior:"smooth"}); setNotice(""); }
    else setNotice("No matching heading in this article. Try another search term.");
  };
  const share = async () => {
    try { await navigator.clipboard.writeText(window.location.href); setNotice("Article link copied."); }
    catch { setNotice("Copy the article link from your browser address bar."); }
  };
  return (
    <div className={`bb-page${contrast ? " bb-contrast" : ""}`}>
      <header className="bb-header">
        <div className="bb-container bb-top">
          <a href="#bb-main">Skip to content</a>
          <select aria-label="Select a language" defaultValue="English"><option>English</option></select>
          <label><input type="checkbox" checked={contrast} onChange={(e) => setContrast(e.target.checked)}/> High Contrast</label>
          <Link to="/subscriptionbilling">Log in</Link>
        </div>
        <nav className="bb-container bb-nav" aria-label="Blog navigation">
          <Link className="bb-logo" to="/">Alchemize Technologies</Link>
          <div className="bb-navlinks"><Link to="/service">Blogs</Link><a href="#bb-article">Topics</a><a href="#bb-related">Insights</a><Link to="/revenue">Products</Link></div>
          <form className="bb-search" onSubmit={submitSearch}><input aria-label="Search Alchemize Technologies blog" placeholder="Search Alchemize Technologies' blog" value={search} onChange={(e) => setSearch(e.target.value)}/><button aria-label="Search article" type="submit">⌕</button></form>
          <Link className="bb-button" to="/revenue#pricing">Get started free</Link>
        </nav>
      </header>
      <main id="bb-main" className="bb-container">
        <div className="bb-breadcrumb"><Link to="/">Home</Link><span>›</span><Link to={article.category === "Service" ? "/service" : "/sales"}>{article.category}</Link><span>›</span><span>{article.title}</span></div>
        <section className="bb-hero">
          <div><span className="bb-tag">{article.tag}</span><h1>{article.title}</h1><p className="bb-byline">By: <a href="#bb-author">{article.author}</a></p><p className="bb-byline">Updated: {article.updated}</p></div>
          <aside className="bb-promo"><div className="bb-promo-art"><span aria-hidden="true">{article.toc ? "▤" : "$"}</span><strong>{article.promo.title}</strong></div><p>{article.promo.text}</p>{article.toc ? <button className="bb-button" type="button" onClick={promoAction}>{article.promo.action}</button> : <Link className="bb-button" to="/payment-links">{article.promo.action}</Link>}</aside>
        </section>
        {notice && <p className="bb-notice" role="status">{notice} <button type="button" onClick={() => setNotice("")}>Dismiss</button></p>}
        <div className="bb-content-grid">
          <aside className="bb-sidebar">
            {article.toc && <section><h2>Table of Contents</h2><nav aria-label="Table of contents">{headings.map((h) => <a key={h.id} href={`#${h.id}`}>{h.text}</a>)}</nav></section>}
            <section id="bb-related"><h2>Related Reading</h2>{article.related.map((r) => <div className="bb-related-item" key={r.title}><strong>{r.title}</strong><small>{r.meta}</small></div>)}<Link className="bb-related-link" to={other}>{otherTitle} →</Link><Link className="bb-related-link" to="/subscriptionbilling#sb-resources">Subscription Management →</Link></section>
          </aside>
          <article className="bb-article" id="bb-article">
            <p className="bb-disclaimer">Adapted from the supplied article for a frontend design preview. The original publication date, author attribution and historical figures are retained. Rebranded product descriptions, pricing and capabilities are illustrative, not verified Alchemize Technologies offers or author endorsements.</p>
            {article.blocks.map(renderBlock)}
            <section className="bb-author" id="bb-author"><div className="bb-avatar" aria-hidden="true">{article.author.split(" ").map((s) => s[0]).join("")}</div><div><small>Original article author</small><h3>{article.author}</h3><p>{article.bio}</p></div></section>
            <div className="bb-share"><strong>Don't forget to share this post!</strong><button type="button" className="bb-button" onClick={share}>Copy article link</button>{notice && <span role="status">{notice}</span>}</div>
            <div className="bb-bottom-links"><Link to="/subscriptionbilling#sb-resources">← Back to Related Resources</Link><Link to={other}>{otherTitle} →</Link></div>
          </article>
        </div>
      </main>
      <MarketingFooter />
    </div>
  );
}
