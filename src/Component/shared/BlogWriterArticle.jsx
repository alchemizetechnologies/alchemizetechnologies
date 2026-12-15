import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AIBlogWriterFooter } from "../content/aiblogwriter.jsx";


function ArticleImage({ file, text }) {
  const [missing, setMissing] = useState(false);
  return <figure className="bga-figure">
    {missing ? <div className="bga-placeholder" role="img" aria-label={text}><div className="bga-browser"><span>● ● ●</span><div><b>{text}</b><small>Original image not supplied</small></div></div></div> : <img src={`/Content%20hub/blog-writer/${file}`} alt={text} loading="lazy" onError={() => setMissing(true)} />}
    <figcaption>{text}</figcaption>
  </figure>;
}

function Promo({ title, items }) {
  const isAction = text => /^(Get Your|Get started free|Learn more)/i.test(text);
  return <section className="bga-promo"><div className="bga-promo-art" aria-hidden="true"><span>CONTENT HUB</span><strong>{title}</strong><i>▤</i></div><div><h3>{title}</h3>{items.filter(t => !isAction(t)).map((t,i) => <p key={i}>{i ? "✓ " : ""}{t}</p>)}<Link className="bga-button" to="/aiblogwriter">{items.find(t=>/^Get /i.test(t)) || "Learn more"}</Link><small>Opens the AI Blog Writer information page; original download not supplied.</small></div></section>;
}

function Block({ block }) {
  const { kind, text, id, items, file, sourceLabel } = block;
  if (kind === "h2") return <h2 id={id}>{text}</h2>;
  if (kind === "h3") return <h3 id={id}>{text}</h3>;
  if (kind === "h4") return <h4 id={id}>{text}</h4>;
  if (kind === "table") return <div className="bga-table-wrap"><table><thead><tr>{items[0].map((cell,i)=><th scope="col" key={i}>{cell}</th>)}</tr></thead><tbody>{items.slice(1).map((r,i)=><tr key={i}>{r.map((cell,j)=>j===0?<th scope="row" key={j}>{cell}</th>:<td key={j}>{cell}</td>)}</tr>)}</tbody></table></div>;
  if (kind === "faq") return <div className="bga-faq"><p>FAQ questions from the supplied article. Answers were not included in the source.</p>{items.map(question=><details key={question}><summary>{question}</summary><p>Answer not supplied in the reference article.</p></details>)}</div>;
  if (kind === "list") return <ul>{items.map((t,i)=><li key={i}>{t}</li>)}</ul>;
  if (kind === "promo") return <Promo title={text} items={items} />;
  if (kind === "figure") return <><ArticleImage file={file} text={text} />{sourceLabel && <p className="bga-source-label">Source (original link not supplied)</p>}</>;
  if (kind === "video") return <div className="bga-video"><span aria-hidden="true">▶</span><b>{text}</b><small>Original video not supplied</small></div>;
  if (kind === "tip") return <aside className="bga-tip">{text}</aside>;
  if (kind === "tool") return <p className="bga-tool">{text}</p>;
  if (kind === "caption") return <p className="bga-source-label">{text} (original link not supplied)</p>;
  return <p>{text}</p>;
}

export default function BlogWriterArticle({ article }) {
  const related = article.related;
  const [contrast,setContrast] = useState(false);
  const [language,setLanguage] = useState(false);
  const [query,setQuery] = useState("");
  const [searched,setSearched] = useState(false);
  const [slide,setSlide] = useState(0);
  const [copied,setCopied] = useState("");
  useEffect(()=>{window.scrollTo(0,0);setQuery("");setSearched(false);setSlide(0);setCopied("");},[article]);
  const searchResults = [[article.title,"#bga-main"],[article.otherTitle,article.other],["AI Blog Writer","/aiblogwriter"]].filter(([title])=>title.toLowerCase().includes(query.trim().toLowerCase()));
  async function copyLink(){try{await navigator.clipboard.writeText(window.location.href);setCopied("Link copied");}catch{setCopied("Copy the address from your browser.");}}
  return <div className={`bga-page${contrast ? " bga-contrast" : ""}`}>
    <a className="bga-skip" href="#bga-main">Skip to content</a>
    <header className="bga-header">
      <div className="bga-shell bga-top"><div className="bga-language"><button type="button" aria-expanded={language} onClick={()=>setLanguage(v=>!v)}>◎ English : Select a language ▾</button>{language&&<span>English ✓</span>}</div><label><input type="checkbox" checked={contrast} onChange={e=>setContrast(e.target.checked)}/> High Contrast</label><Link to="/">Log in</Link></div>
      <nav className="bga-shell bga-nav" aria-label="Blog navigation"><Link to="/" className="bga-brand">Alchemize Technologies</Link><Link to="/marketing">Blogs</Link><a href="#bga-topics">Topics</a><a href="#bga-toc">Insights</a><Link to="/content">Products</Link><form onSubmit={e=>{e.preventDefault();setSearched(true);}}><input type="search" aria-label="Search Alchemize Technologies blog" placeholder="Search Alchemize Technologies' blog" value={query} onChange={e=>{setQuery(e.target.value);setSearched(false);}}/><button type="submit" aria-label="Search">⌕</button></form><Link className="bga-button" to="/aiblogwriter">Get started free</Link></nav>
      {searched&&<div className="bga-shell bga-results" role="region" aria-label="Local search results">{searchResults.length?searchResults.map(([title,path])=>path.startsWith("#")?<a key={path} href={path} onClick={()=>setSearched(false)}>{title}</a>:<Link key={path} to={path}>{title}</Link>):<p>No matching local articles.</p>}</div>}
    </header>
    <main id="bga-main" className="bga-shell">
      <div className="bga-crumb"><Link to="/">Home</Link><span>›</span><Link to="/marketing">Marketing</Link><span>›</span><span>{article.title}</span></div>
      <div className="bga-title"><h1>{article.title}</h1><p>Written by: <strong>{article.author}</strong></p><small>Reference article supplied for this website demo; original author retained. Branding adapted. Product claims and research are not verified for Alchemize Technologies.</small></div>
      <div className="bga-layout"><article className="bga-article">
        <ArticleImage file={article.heroFile} text={article.hero} />
        <p className="bga-updated">Updated: {article.date}</p>
        {article.intro.map((text,i)=><p key={i}>{text}</p>)}
        <nav className="bga-toc" id="bga-toc" aria-label="Table of contents"><h2>Table of Contents</h2><ul>{article.toc.map(([id,title])=><li key={id}><a href={`#${id}`}>{title}</a></li>)}</ul></nav>
        {article.blocks.map((block,i)=><Block key={i} block={block}/>)}
        <div className="bga-topics" id="bga-topics"><b>Topics:</b>{article.topics.map(t=><Link key={t} to="/aiblogwriter">{t}</Link>)}</div>
        <div className="bga-share"><b>Don't forget to share this post!</b><button type="button" onClick={copyLink}>Copy article link</button><span role="status">{copied}</span></div>
      </article><aside className="bga-side"><div className="bga-sticky"><div className="bga-banner"><span>CONTENT HUB</span><h2>{article.banner[0]}</h2><p>{article.banner[1]}</p><Link className="bga-button" to="/aiblogwriter">{article.banner[2]}</Link><small>AI Blog Writer information page — original resource not supplied.</small></div><Link className="bga-back" to="/aiblogwriter">← Back to AI Blog Writer</Link><Link className="bga-back" to={article.other}>{article.otherTitle} →</Link></div></aside></div>
      <section className="bga-related"><div className="bga-related-head"><h2>Related Articles</h2><div><button type="button" onClick={()=>setSlide(i=>(i+related.length-1)%related.length)} aria-label="Previous article">←</button><button type="button" onClick={()=>setSlide(i=>(i+1)%related.length)} aria-label="Next article">→</button></div></div><div className="bga-related-grid">{related.map((_,i)=>related[(slide+i)%related.length]).map(([title,date])=><article key={title}><div className="bga-related-art" aria-hidden="true">▤</div><h3>{title}</h3><p>{date}</p><small>Reference title — article route not provided</small></article>)}</div><Link className="bga-back" to={article.other}>{article.otherTitle} →</Link></section>
    </main>
    <div className="abw-page"><AIBlogWriterFooter /></div>
  </div>;
}
