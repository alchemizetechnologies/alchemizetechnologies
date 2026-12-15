import React, { useEffect } from "react";
import { Link } from "react-router-dom";

const related = [
  ["customersuccess", "What Is Customer Success?"],
  ["customersuccessmetrics", "15 Key Customer Success Metrics"],
  ["scailingcustomersuccess", "Guide to Scaling Customer Success"]
];

export default function CustomerSuccessArticle({ article }) {
  useEffect(() => { window.scrollTo(0, 0); }, [article.slug]);
  const headingId = (i) => `${article.slug}-section-${i}`;
  const others = related.filter(([slug]) => slug !== article.slug);
  return (
    <main className="csblog-page">
      <div className="csblog-top">
        <Link to="/">Home</Link><span>›</span>
        <Link to="/service">Service</Link><span>›</span>
        <Link to="/customersuccessworkspace">Customer Success</Link>
      </div>
      <header className="csblog-hero">
        <div className="csblog-wrap csblog-hero-grid">
          <div><span className="csblog-category">Customer Success</span>
            <h1>{article.title}</h1>
            <p>By: <strong>{article.author}</strong></p>
            <p>Updated: {article.date}</p>
          </div>
          <div className="csblog-image csblog-hero-image" aria-hidden="true">{/* Add article hero image here */}</div>
        </div>
      </header>
      <div className="csblog-wrap csblog-layout">
        <aside className="csblog-sidebar">
          <div className="csblog-offer">
            <div className="csblog-image csblog-offer-image" aria-hidden="true" />
            <h3>{article.cta}</h3>
            <p>Explore customer success resources and service tools.</p>
            <Link className="csblog-btn" to="/customersuccessworkspace">Learn more</Link>
          </div>
          <nav aria-label="Table of contents" className="csblog-toc">
            <h3>Table of Contents</h3>
            {article.sections.map((section,i) => section.title && <a key={i} href={`#${headingId(i)}`}>{section.title}</a>)}
          </nav>
          <div className="csblog-related"><h3>Related Reading</h3>
            {others.map(([slug,title]) => <Link key={slug} to={`/${slug}`}>{title}</Link>)}
          </div>
        </aside>
        <article className="csblog-article">
          {article.sections.map((section,i) => (
            <section key={i} id={headingId(i)}>
              {section.title && <h2>{section.title}</h2>}
              {section.blocks.map(([kind,value],j) => {
                if(kind === "image") return <figure key={j}><div className="csblog-image" aria-hidden="true" /> <figcaption>{value}</figcaption></figure>;
                if(kind === "h3") return <h3 key={j}>{value}</h3>;
                if(kind === "table") return <div className="csblog-table-wrap" key={j}><table><thead><tr>{value[0].map((cell,k)=><th key={k}>{cell}</th>)}</tr></thead><tbody>{value.slice(1).map((r,k)=><tr key={k}>{r.map((cell,l)=><td key={l}>{cell}</td>)}</tr>)}</tbody></table></div>;
                if(value.startsWith("Read: Scaling Customer Success")) return <p key={j}><Link to="/scailingcustomersuccess">{value}</Link></p>;
                return <p key={j}>{value}</p>;
              })}
            </section>
          ))}
          <div className="csblog-author"><div className="csblog-avatar" aria-hidden="true" /><div><small>Author</small><h3>{article.author}</h3></div></div>
          <button className="csblog-btn" type="button" onClick={async () => { try { await navigator.clipboard.writeText(window.location.href); } catch { window.prompt("Copy article link",window.location.href); } }}>Copy article link</button>
        </article>
      </div>
      <section className="csblog-bottom"><div className="csblog-wrap"><h2>Related Reading</h2><div className="csblog-cards">{others.map(([slug,title])=><Link key={slug} to={`/${slug}`}><div className="csblog-image" aria-hidden="true"/><h3>{title}</h3><span>Read the blog post →</span></Link>)}</div><Link to="/customersuccessworkspace">← Customer Success Workspace</Link></div></section>
    </main>
  );
}
