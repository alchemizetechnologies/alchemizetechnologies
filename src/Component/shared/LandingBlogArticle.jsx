import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { LandingPagesFooter } from "../content/landingpages.jsx";

const related = [
  ["How to improve brand visibility in AI search: 8 data-backed content changes to try", "Dec 03, 2026"],
  ["Zero-click searches (and how to win more with your strategy)", "Nov 16, 2026"],
  ["Website homepage design: My favorite 32 examples to inspire you", "Dec 15, 2025"]
];

function ArticleImage({ file, text }) {
  const [missing, setMissing] = useState(false);
  return <figure className="lpa-figure">
    {missing ? <div className="lpa-placeholder" role="img" aria-label={text}><div className="lpa-browser"><span>● ● ●</span><div><b>{text}</b><small>Original image not supplied</small></div></div></div> : <img src={`/Content%20hub/landing-blog/${file}`} alt={text} loading="lazy" onError={() => setMissing(true)} />}
    <figcaption>{text}</figcaption>
  </figure>;
}

function Promo({ title, items }) {
  const isAction = text => /^(Get Your|Get started free|Learn more)/i.test(text);
  return <section className="lpa-promo"><div className="lpa-promo-art" aria-hidden="true"><span>CONTENT HUB</span><strong>{title}</strong><i>▤</i></div><div><h3>{title}</h3>{items.filter(t => !isAction(t)).map((t,i) => <p key={i}>{i ? "✓ " : ""}{t}</p>)}<Link className="lpa-button" to="/landingpages">{items.find(t=>/^Get /i.test(t)) || "Learn more"}</Link><small>Opens the landing page builder information page; original download not supplied.</small></div></section>;
}

function Block({ block }) {
  const { kind, text, id, items, file, sourceLabel } = block;
  if (kind === "h2") return <h2 id={id}>{text}</h2>;
  if (kind === "h3") return <h3 id={id}>{text}</h3>;
  if (kind === "h4") return <h4 id={id}>{text}</h4>;
  if (kind === "list") return <ul>{items.map((t,i)=><li key={i}>{t}</li>)}</ul>;
  if (kind === "promo") return <Promo title={text} items={items} />;
  if (kind === "figure") return <><ArticleImage file={file} text={text} />{sourceLabel && <p className="lpa-source-label">Source (original link not supplied)</p>}</>;
  if (kind === "video") return <div className="lpa-video"><span aria-hidden="true">▶</span><b>{text}</b><small>Original video not supplied</small></div>;
  if (kind === "tip") return <aside className="lpa-tip">{text}</aside>;
  if (kind === "tool") return <p className="lpa-tool">{text}</p>;
  if (kind === "caption") return <p className="lpa-source-label">{text} (original link not supplied)</p>;
  return <p>{text}</p>;
}

export default function LandingBlogArticle({ article }) {
  const [contrast,setContrast] = useState(false);
  const [language,setLanguage] = useState(false);
  const [query,setQuery] = useState("");
  const [searched,setSearched] = useState(false);
  const [slide,setSlide] = useState(0);
  const [copied,setCopied] = useState("");
  useEffect(()=>{window.scrollTo(0,0);setQuery("");setSearched(false);setSlide(0);setCopied("");},[article]);
  const searchResults = [[article.title,"#lpa-main"],[article.otherTitle,article.other],["Free Landing Page Builder","/landingpages"]].filter(([title])=>title.toLowerCase().includes(query.trim().toLowerCase()));
  async function copyLink(){try{await navigator.clipboard.writeText(window.location.href);setCopied("Link copied");}catch{setCopied("Copy the address from your browser.");}}
  return <div className={`lpa-page lpb-page${contrast ? " lpa-contrast" : ""}`}>
    <a className="lpa-skip" href="#lpa-main">Skip to content</a>
    <header className="lpa-header">
      <div className="lpa-shell lpa-top"><div className="lpa-language"><button type="button" aria-expanded={language} onClick={()=>setLanguage(v=>!v)}>◎ English : Select a language ▾</button>{language&&<span>English ✓</span>}</div><label><input type="checkbox" checked={contrast} onChange={e=>setContrast(e.target.checked)}/> High Contrast</label><Link to="/">Log in</Link></div>
      <nav className="lpa-shell lpa-nav" aria-label="Blog navigation"><Link to="/" className="lpa-brand">Alchemize Technologies</Link><Link to="/marketing">Blogs</Link><a href="#lpa-topics">Topics</a><a href="#lpa-toc">Insights</a><Link to="/content">Products</Link><form onSubmit={e=>{e.preventDefault();setSearched(true);}}><input type="search" aria-label="Search Alchemize Technologies blog" placeholder="Search Alchemize Technologies' blog" value={query} onChange={e=>{setQuery(e.target.value);setSearched(false);}}/><button type="submit" aria-label="Search">⌕</button></form><Link className="lpa-button" to="/landingpages">Get started free</Link></nav>
      {searched&&<div className="lpa-shell lpa-results" role="region" aria-label="Local search results">{searchResults.length?searchResults.map(([title,path])=>path.startsWith("#")?<a key={path} href={path} onClick={()=>setSearched(false)}>{title}</a>:<Link key={path} to={path}>{title}</Link>):<p>No matching local articles.</p>}</div>}
    </header>
    <main id="lpa-main" className="lpa-shell">
      <div className="lpa-crumb"><Link to="/">Home</Link><span>›</span><Link to="/marketing">Marketing</Link><span>›</span><span>{article.title}</span></div>
      <div className="lpa-title"><h1>{article.title}</h1><p>Written by: <strong>{article.author}</strong></p><small>Reference article supplied for this website demo; original author retained. Branding adapted. Product claims and research are not verified for Alchemize Technologies.</small></div>
      <div className="lpa-layout"><article className="lpa-article">
        <ArticleImage file={article.heroFile} text={article.hero} />
        <p className="lpa-updated">Updated: {article.date}</p>
        <nav className="lpa-toc" id="lpa-toc" aria-label="Table of contents"><h2>Table of Contents</h2><ul>{article.toc.map(([id,title])=><li key={id}><a href={`#${id}`}>{title}</a></li>)}</ul></nav>
        {article.blocks.map((block,i)=><Block key={i} block={block}/>)}
        <div className="lpa-topics" id="lpa-topics"><b>Topics:</b>{article.topics.map(t=><Link key={t} to="/landingpages">{t}</Link>)}</div>
        <div className="lpa-share"><b>Don't forget to share this post!</b><button type="button" onClick={copyLink}>Copy article link</button><span role="status">{copied}</span></div>
      </article><aside className="lpa-side"><div className="lpa-sticky"><div className="lpa-banner"><span>CONTENT HUB</span><h2>{article.banner[0]}</h2><p>{article.banner[1]}</p><Link className="lpa-button" to="/landingpages">{article.banner[2]}</Link><small>Builder information page — original resource not supplied.</small></div><Link className="lpa-back" to="/landingpages">← Back to Free Landing Page Builder</Link><Link className="lpa-back" to={article.other}>{article.otherTitle} →</Link></div></aside></div>
      <section className="lpa-related"><div className="lpa-related-head"><h2>Related Articles</h2><div><button type="button" onClick={()=>setSlide(i=>(i+related.length-1)%related.length)} aria-label="Previous article">←</button><button type="button" onClick={()=>setSlide(i=>(i+1)%related.length)} aria-label="Next article">→</button></div></div><div className="lpa-related-grid">{related.map((_,i)=>related[(slide+i)%related.length]).map(([title,date])=><article key={title}><div className="lpa-related-art" aria-hidden="true">▤</div><h3>{title}</h3><p>{date}</p><small>Reference title — article route not provided</small></article>)}</div><Link className="lpa-back" to={article.other}>{article.otherTitle} →</Link></section>
    </main>
    <LandingPagesFooter />
  </div>;
}
