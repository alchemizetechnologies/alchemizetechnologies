import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { OnboardingFooter } from "./onboarding.jsx";
import { popularServiceRoutes, accreditedServiceRoutes } from "./popularServiceRoutes.js";

const PAGE_SIZE = 12;
const tiers = ["Elite", "Diamond", "Platinum", "Gold", "Solutions Partner"];

export default function PartnerDirectoryLayout({ data }) {
  const [query, setQuery] = useState("");
  const [tier, setTier] = useState("");
  const [rating, setRating] = useState("");
  const [sort, setSort] = useState("relevance");
  const [page, setPage] = useState(1);
  const resultsRef = useRef(null);
  const activePath = [...popularServiceRoutes, ...accreditedServiceRoutes].find((item) => item.name === data.service)?.path || "";

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  function update(setter, value) {
    setter(value);
    setPage(1);
  }

  function clearFilters() {
    setQuery("");
    setTier("");
    setRating("");
    setSort("relevance");
    setPage(1);
  }

  const results = data.partners.filter((partner) => {
    const text = `${partner.name} ${partner.by} ${partner.description}`.toLowerCase();
    return text.includes(query.trim().toLowerCase()) &&
      (!tier || partner.tier === tier) &&
      (!rating || Number(partner.rating) >= Number(rating));
  }).sort((a, b) => {
    if (sort === "rating") return Number(b.rating) - Number(a.rating);
    if (sort === "name") return a.name.localeCompare(b.name);
    if (sort === "tier") return tiers.indexOf(a.tier) - tiers.indexOf(b.tier);
    return 0; // Preserve the original listing order.
  });

  const pageCount = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const start = (currentPage - 1) * PAGE_SIZE;
  const visible = results.slice(start, start + PAGE_SIZE);

  function changePage(value) {
    setPage(value);
    resultsRef.current?.scrollIntoView({ block: "start" });
  }

  return (
    <div className="onb-page">
      <main className="pdl-page">
        <nav className="pdl-market" aria-label="Marketplace navigation">
          <div className="pdl-container pdl-market-top">
            <Link className="pdl-back" to="/hire-a-solution-partner">← Back</Link>
            <form className="pdl-search" onSubmit={(e) => {
              e.preventDefault();
              resultsRef.current?.scrollIntoView({ block: "start" });
            }}>
              <input type="search" placeholder="Search" aria-label="Search partners"
                value={query} onChange={(e) => update(setQuery, e.target.value)} />
              <button type="submit">Search</button>
            </form>
            <Link to="/hire-a-solution-partner">All Solutions Partners</Link>
            <Link to="/developerquickstartguide">Build</Link>
          </div>
        </nav>

        <section className="pdl-container pdl-section">
          <p className="pdl-kicker">Alchemize Technologies Marketplace</p>
          <h1>{data.service}</h1>
          <p className="pdl-source-note">
            Reference directory preview. Names, descriptions, tiers and ratings are from the supplied Alchemize Technologies directory snapshot; they are not verified Alchemize Technologies partnerships or ratings.
          </p>
          {data.sourceNote && <p className="pdl-source-note">{data.sourceNote}</p>}
          <div className="pdl-layout">
            <aside className="pdl-filters" aria-label="Partner filters">
              <div className="pdl-filter-heading">
                <h2>Filters</h2>
                <button type="button" className="pdl-text-button" onClick={clearFilters}>Clear all</button>
              </div>
              <h3 id="pdl-service-label">Service</h3>
              <div aria-labelledby="pdl-service-label" className="pdl-service-list">
                {popularServiceRoutes.map(({ name, path }) => (
                  <Link key={path} to={path} aria-current={path === activePath ? "page" : undefined}>{name}</Link>
                ))}
              </div>
              <h3 id="pdl-accreditation-label" className="pdl-accreditation-heading">Accredited partners</h3>
              <div aria-labelledby="pdl-accreditation-label" className="pdl-service-list pdl-accreditation-list">
                {accreditedServiceRoutes.map(({ name, path }) => (
                  <Link key={path} to={path} aria-current={path === activePath ? "page" : undefined}>{name}</Link>
                ))}
              </div>
              <label htmlFor="pdl-tier">Partner tier</label>
              <select id="pdl-tier" value={tier} onChange={(e) => update(setTier, e.target.value)}>
                <option value="">All tiers</option>
                {tiers.map((name) => <option key={name}>{name}</option>)}
              </select>
              <label htmlFor="pdl-rating">Minimum rating</label>
              <select id="pdl-rating" value={rating} onChange={(e) => update(setRating, e.target.value)}>
                <option value="">All ratings</option>
                <option value="5">5.0</option>
                <option value="4.9">4.9+</option>
                <option value="4.5">4.5+</option>
                <option value="4">4.0+</option>
              </select>
            </aside>

            <div className="pdl-results" ref={resultsRef}>
              <div className="pdl-toolbar">
                <div>
                  <h2>{data.sourceCount.toLocaleString("en-US")} results for Solutions Partners</h2>
                  <p>Original source total · {data.partners.length} supplied listings</p>
                  <p role="status">{results.length ? `Showing ${start + 1}–${start + visible.length} of ${results.length} available matches` : "0 available matches"}</p>
                </div>
                <label className="pdl-sort">Sort by:
                  <select value={sort} onChange={(e) => update(setSort, e.target.value)}>
                    <option value="relevance">Relevance</option>
                    <option value="rating">Highest rated</option>
                    <option value="name">Name (A–Z)</option>
                    <option value="tier">Partner tier</option>
                  </select>
                </label>
              </div>
              <div className="pdl-grid">
                {visible.map((partner) => (
                  <article className="pdl-card" key={partner.id}>
                    <div className="pdl-card-head">
                      <div className="pdl-avatar" aria-hidden="true">{partner.name.trim().slice(0, 2).toUpperCase()}</div>
                      <div>
                        <h3>{partner.name}</h3>
                        <p className="pdl-by">By {partner.by}</p>
                      </div>
                    </div>
                    {partner.description.length > 240 ? (
                      <details className="pdl-description">
                        <summary>{partner.description.slice(0, 240).trim()}… <span>Read more</span></summary>
                        <p>{partner.description}</p>
                      </details>
                    ) : <p className="pdl-description">{partner.description}</p>}
                    <div className="pdl-card-bottom">
                      <span className="pdl-tier">{partner.tier}</span>
                      <span className="pdl-rating" aria-label={`Source rating ${partner.rating} out of 5`}><span aria-hidden="true">★</span> {partner.rating}</span>
                    </div>
                  </article>
                ))}
              </div>
              {!visible.length && <div className="pdl-empty"><h3>No matching partners</h3><p>Try changing your search or filters.</p><button type="button" onClick={clearFilters}>Clear all</button></div>}
              <nav className="pdl-pagination" aria-label="Partner result pages">
                <button type="button" disabled={currentPage === 1} onClick={() => changePage(currentPage - 1)}>Prev</button>
                {Array.from({ length: pageCount }, (_, i) => i + 1).map((n) => (
                  <button type="button" key={n} aria-current={n === currentPage ? "page" : undefined} aria-label={`Page ${n}`} onClick={() => changePage(n)}>{n}</button>
                ))}
                <button type="button" disabled={currentPage === pageCount} onClick={() => changePage(currentPage + 1)}>Next</button>
              </nav>
            </div>
          </div>
        </section>
      </main>
      <OnboardingFooter />
    </div>
  );
}
