import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import LeadFooter from "./leadfooter.jsx";

const resources = [
  ["marketingqualifiedleads", "Marketing Qualified Lead: Everything You Need to Know About MQLs"],
  ["improveleadquality", "10 Expert Tips to Improve Lead Quality"],
  ["audiencetargeting", "Audience Targeting: What It Is and Why You Need It"],
];

function ArticleImage({ file, caption }) {
  const [failed, setFailed] = useState(false);
  return <figure className="glr-figure">
    {failed ? <div className="glr-image-placeholder"><span aria-hidden="true">▧</span><span>Image preview unavailable</span></div> : <img src={`${import.meta.env.BASE_URL}generateleads/${file}`} alt={caption} loading="lazy" onError={() => setFailed(true)} />}
    <figcaption>{caption}</figcaption>
  </figure>;
}

function Offer({ article, compact = false }) {
  return <aside className={`glr-offer${compact ? " glr-offer-compact" : ""}`}>
    <div className="glr-offer-icon" aria-hidden="true">▤</div>
    <div><h2>{article.offerTitle}</h2><p>{article.offerDescription}</p>
    {article.offerRoute ? <Link className="glr-btn" to={article.offerRoute}>{article.offerButton}</Link> : <details><summary className="glr-btn">{article.offerButton}</summary><p>The original downloadable template or kit was not supplied. This is a reference preview only.</p></details>}</div>
  </aside>;
}

export default function LeadResourceLayout({ article }) {
  const [contrast, setContrast] = useState(false);
  const [share, setShare] = useState("");
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [relatedIndex, setRelatedIndex] = useState(0);
  useEffect(() => { window.scrollTo(0, 0); setShare(""); setRelatedIndex(0); }, [article.slug]);
  const headings = article.blocks.filter(b => b.type === "heading" && b.level === 2);
  const matches = resources.filter(([, title]) => title.toLowerCase().includes(query.trim().toLowerCase()));
  async function copyLink() {
    try { await navigator.clipboard.writeText(window.location.href); setShare("Link copied"); }
    catch { setShare("Please copy the URL from your browser address bar."); }
  }
  return <main className={`glr-page${contrast ? " glr-contrast" : ""}`}>
    <a href="#glr-main">Skip to content</a>

    <div className="glr-container glr-breadcrumb"><Link to="/">Home</Link><span>›</span><Link to="/marketing">Marketing</Link><span>›</span><Link to="/generateleads">Generate Leads</Link></div>
    <section className="glr-hero"><div className="glr-container glr-hero-grid"><div><h1>{article.title}</h1><p>Written by: {article.author}</p><small>{article.updated}</small></div><Offer article={article} compact /></div></section>
    <div className="glr-container glr-layout" id="glr-main">
      <aside className="glr-sidebar"><nav aria-label="Table of contents"><h2>Table of Contents</h2>{headings.map(b => <a key={b.id} href={`#${b.id}`}>{b.text}</a>)}</nav><Link to="/generateleads">← Back to Generate Leads</Link></aside>
      <article className="glr-article"><ArticleImage file={`${article.slug}-hero.png`} caption={article.hero} /><p className="glr-source">Original article by {article.author}, published by Alchemize Technologies. Content reproduced from the supplied reference; Alchemize Technologies is the site branding.</p>
        {article.blocks.map((block, i) => {
          if (block.type === "heading") { const Heading = block.level === 3 ? "h3" : "h2"; return <Heading key={i} id={block.id}>{block.text}</Heading>; }
          if (block.type === "list") return <ul key={i}>{block.items.map((item, j) => <li key={j}>{item}</li>)}</ul>;
          if (block.type === "figure") return <ArticleImage key={i} file={block.file} caption={block.text} />;
          if (block.type === "offer") return <div key={i}><p className="glr-offer-label">{block.text}</p><Offer article={article} /></div>;
          return <p key={i}>{block.text}</p>;
        })}
        <div className="glr-topics" id="glr-topics"><strong>Topics:</strong>{article.topics.map(t => <span key={t}>{t}</span>)}</div>
        <div className="glr-share"><strong>Don't forget to share this post!</strong><button type="button" onClick={copyLink}>Copy article link</button><span role="status">{share}</span></div>
      </article>
    </div>
    <section className="glr-related" id="glr-related"><div className="glr-container"><div className="glr-row"><h2>Related Articles</h2><div className="glr-controls"><button type="button" aria-label="Previous article" onClick={() => setRelatedIndex(i => (i + article.related.length - 1) % article.related.length)}>‹</button><button type="button" aria-label="Next article" onClick={() => setRelatedIndex(i => (i + 1) % article.related.length)}>›</button></div></div><div className="glr-cards">{article.related.map((_,i) => article.related[(relatedIndex+i)%article.related.length]).map(item => <article key={item.title}><div className="glr-related-art" aria-hidden="true">▤</div><h3>{item.title}</h3><p>{item.date}</p><small>Original article URL not supplied.</small></article>)}</div><h2>More Lead Generation Resources</h2><div className="glr-cards">{resources.filter(([slug]) => slug !== article.slug).map(([slug,title]) => <article key={slug}><h3>{title}</h3><Link to={`/${slug}`}>Read article →</Link></article>)}<article><h3>Generate More Qualified Leads</h3><Link to="/generateleads">Back to Generate Leads →</Link></article></div></div></section>
    <LeadFooter prefix="glr" />
  </main>;
}
