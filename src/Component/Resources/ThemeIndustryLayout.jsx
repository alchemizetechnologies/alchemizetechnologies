import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ToolsFooter, TemplateArt, collections, industryRoutes } from "./websitetemplates.jsx";

const PAGE_SIZE = 24;
const priceValue = (item) => item.price === "Free" ? 0 : Number(item.price.replace(/[^0-9.]/g, ""));
const ratingValue = (item) => item.rating ? parseFloat(item.rating) : -1;
const installValue = (item) => item.installs.startsWith("Fewer") ? 0 : Number(item.installs.replace(/[^0-9]/g, ""));

function ThemeImage({ item, index = 0 }) {
  return <div className={`tic-thumb tic-style-${index % 4}`} aria-hidden="true">
    <div className="tic-mock"><div className="tic-mock-nav"><b>{item.name}</b><span>● ● ●</span></div>
      <div className="tic-mock-hero"><div><strong>{item.name}</strong><i/><i/><em/></div><div className="tic-mock-picture"/></div>
      <div className="tic-mock-tiles"><i/><i/><i/></div>
    </div>
    <span className="tic-thumb-label">Illustrative layout</span>
  </div>;
}

export default function ThemeIndustryLayout({ data }) {
  const [query, setQuery] = useState("");
  const [price, setPrice] = useState("all");
  const [sort, setSort] = useState("popular");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState(null);
  const [mode, setMode] = useState("details");
  const resultsRef = useRef(null);
  const dialogRef = useRef(null);
  useEffect(() => { window.scrollTo(0, 0); }, [data.slug]);
  useEffect(() => { if (selected && !dialogRef.current?.open) dialogRef.current?.showModal(); }, [selected]);
  const results = data.items.filter(item => {
    const match = [item.name, item.vendor, ...item.features].join(" ").toLowerCase().includes(query.trim().toLowerCase());
    return match && (price === "all" || (price === "free" ? item.price === "Free" : item.price !== "Free"));
  }).sort((a,b) => {
    if (sort === "price-low") return priceValue(a)-priceValue(b);
    if (sort === "price-high") return priceValue(b)-priceValue(a);
    if (sort === "rating") return ratingValue(b)-ratingValue(a);
    if (sort === "name") return a.name.localeCompare(b.name);
    if (sort === "installs") return installValue(b)-installValue(a);
    return 0; // Preserve original marketplace's most-popular order.
  });
  const pages = Math.max(1, Math.ceil(results.length/PAGE_SIZE));
  const currentPage = Math.min(page, pages);
  const offset = (currentPage-1)*PAGE_SIZE;
  const visible = results.slice(offset,offset+PAGE_SIZE);
  const active = `/websitetemplates/${data.slug}`;
  function clearFilters() { setQuery("");setPrice("all");setSort("popular");setPage(1); }
  function show(item, nextMode) { setSelected(item);setMode(nextMode); }
  function changePage(n) {setPage(n);resultsRef.current?.scrollIntoView({block:"start",behavior:"smooth"});}
  return <div className="rt-page wt-page tic-page">
    <main>
      <div className="rt-wrap wt-market-nav"><div><Link to="/app-marketplace">Marketplace</Link> / <Link to="/websitetemplates">Template Marketplace</Link> / Themes</div><Link className="rt-btn" to="/scalablecms">Create a website</Link></div>
      <section className="wt-hero"><div className="rt-wrap rt-center">
        <p className="rt-eyebrow">Alchemize Technologies Template Marketplace</p>
        <h1>Find everything your website needs</h1>
        <form className="wt-search" onSubmit={e=>{e.preventDefault();resultsRef.current?.scrollIntoView({behavior:"smooth"});}}>
          <input type="search" placeholder="Search templates" aria-label="Search templates" value={query} onChange={e=>{setQuery(e.target.value);setPage(1);}}/>
          <button className="rt-btn" type="submit">Search</button>
        </form>
        <nav className="tic-tabs" aria-label="Template categories"><Link aria-current="page" to={active}>Themes</Link><Link to="/websitetemplates#wt-modules">Modules</Link></nav>
      </div></section>
      <div className="tic-subnav rt-wrap"><Link to="/marketing">Marketing Hub</Link><Link to="/content">Content Hub</Link><button className="rt-link" onClick={()=>resultsRef.current?.scrollIntoView({behavior:"smooth"})}>Search</button></div>
      <section className="rt-wrap tic-banner"><div><h2>Build your next website today!</h2><p>Free CMS tools include a drag-and-drop website builder.</p></div><div className="tic-signup"><button type="button" className="rt-btn" disabled>Get Your Free Account</button><small>Free-account signup is not connected.</small></div></section>
      <section ref={resultsRef} className="rt-wrap rt-section tic-catalog">
        <h2>The Best {data.title} Website Themes &amp; Templates</h2>
        <p>Build then customize your website from these free or premium website themes and templates. The supplied {data.title.toLowerCase()} CMS templates are designed by professionals for your company or organization.</p>
        <p className="tic-source">Reference catalog from the supplied Alchemize Technologies marketplace snapshot. Prices, ratings, installs and provider claims are source information, not verified Alchemize offerings. Original thumbnails and live preview URLs were not supplied.</p>
        <nav className="tic-industries" aria-label="Theme industries">{industryRoutes.map(({name,path})=><Link key={path} to={path} aria-current={path===active?"page":undefined}>{name}</Link>)}</nav>
        <div className="tic-toolbar"><div><strong role="status">{results.length?`${offset+1}–${offset+visible.length} of ${results.length} supplied matches`:"No matching themes"}</strong><small>Original marketplace: {data.total} results · {data.items.length} listings supplied</small></div>
          <div className="tic-controls"><label>Price<select value={price} onChange={e=>{setPrice(e.target.value);setPage(1);}}><option value="all">All prices</option><option value="free">Free</option><option value="paid">Premium</option></select></label>
          <label>Sort by<select value={sort} onChange={e=>{setSort(e.target.value);setPage(1);}}><option value="popular">Most popular</option><option value="installs">Most installs</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="rating">Highest rated</option><option value="name">Name A–Z</option></select></label>
          <button className="rt-link" onClick={clearFilters}>Clear filters</button></div>
        </div>
        <div className="tic-grid">{visible.map(item=><article className="tic-card" key={item.name}>
          <ThemeImage item={item} index={data.items.indexOf(item)}/>
          <div className="tic-card-body"><h3>{item.name}</h3><p className="tic-by">By {item.vendor}</p><span className="tic-type">Theme</span>
            <ul className="tic-features">{item.features.map((f,i)=><li key={i}>{f}</li>)}</ul>
            <div className="tic-meta"><strong>{item.price}</strong>{item.rating && <span aria-label={`Source rating ${item.rating}`}><span className="tic-star" aria-hidden="true">★</span> {item.rating}</span>}<span>{item.installs} installs</span></div>
            <div className="tic-actions"><button className="rt-btn" onClick={()=>show(item,"details")}>View Details</button><button className="rt-btn rt-outline" onClick={()=>show(item,"preview")}>Preview</button></div>
          </div>
        </article>)}</div>
        {!visible.length && <div className="tic-empty"><h3>No matching themes</h3><button className="rt-link" onClick={clearFilters}>Clear filters</button></div>}
        <nav className="tic-pagination" aria-label="Catalog pages"><button disabled={currentPage===1} onClick={()=>changePage(currentPage-1)}>Prev</button>{Array.from({length:Math.ceil(data.total/PAGE_SIZE)},(_,i)=>i+1).map(n=><button key={n} disabled={n>pages} title={n>pages?"Listings for this source page were not supplied":undefined} aria-current={n===currentPage?"page":undefined} onClick={()=>changePage(n)}>{n}</button>)}<button disabled={currentPage===pages} onClick={()=>changePage(currentPage+1)}>Next</button></nav>
        <p className="tic-pagination-note">Only the supplied first source page is available. Other source pages are disabled.</p>
      </section>
      <section className="wt-tint"><div className="rt-wrap rt-section"><div className="rt-section-heading"><div><h2>Browse Theme Collections</h2><p>Set of themes specifically curated for your website needs.</p></div><Link className="rt-link" to="/websitetemplates#wt-collections">View all collections</Link></div><div className="rt-grid-three">{collections.map(c=><article key={c.title} className="rt-card"><TemplateArt/><p className="rt-eyebrow">Collection</p><h3>{c.title}</h3><p>{c.description}</p><Link className="rt-link" to="/websitetemplates#wt-collections">Explore collection →</Link></article>)}</div></div></section>
    </main>
    <ToolsFooter/>
    <dialog ref={dialogRef} className="tic-dialog" onClose={()=>setSelected(null)} aria-labelledby="tic-dialog-title">
      {selected && <><div className="tic-dialog-header"><h2 id="tic-dialog-title">{selected.name}</h2><button aria-label="Close" onClick={()=>dialogRef.current?.close()}>×</button></div><p>By {selected.vendor}</p>
        {mode==="preview" ? <><p>Illustrative preview only — the actual theme screenshot and demo URL were not supplied.</p><ThemeImage item={selected} index={data.items.indexOf(selected)}/></> : <><p>Theme · {selected.price} · {selected.installs} installs{selected.rating?` · Rating ${selected.rating}`:""}</p><h3>Theme features</h3><ul className="tic-features">{selected.features.map((f,i)=><li key={i}>{f}</li>)}</ul></>}
        <div className="tic-actions"><button className="rt-btn" onClick={()=>setMode(mode==="preview"?"details":"preview")}>{mode==="preview"?"View Details":"Preview"}</button><button className="rt-btn rt-outline" onClick={()=>dialogRef.current?.close()}>Close</button></div></>}
    </dialog>
  </div>;
}
