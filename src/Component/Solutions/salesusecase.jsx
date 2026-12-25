import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import LeadFooter from "./leadfooter.jsx";

function Actions() {
  return <div className="su-actions">
    <Link className="su-button su-primary" to="/demo">Get a demo</Link>
    <Link className="su-button su-secondary" to="/signup">Get started free</Link>
  </div>;
}

function Visual({ title, rows }) {
  return <div className="su-visual" aria-label={title} role="img">
    <div className="su-window"><i/><i/><i/><span>Sales Hub • Preview</span></div>
    <div className="su-screen"><strong>{title}</strong>
      {rows.map((row, index) => <div className="su-screen-row" key={row}>
        <span className="su-screen-number">{index + 1}</span><span>{row}</span>
        <span className="su-screen-bar" style={{width: `${72 - index * 12}px`}}/>
      </div>)}
      <small>Illustrative interface</small>
    </div>
  </div>;
}

function Stats({ values }) {
  return <div className="su-stats">{values.map(([value, label]) => <div key={value + label}><strong>{value}</strong><p>{label}</p></div>)}</div>;
}

function Comparison({ rows }) {
  return <div className="su-table-wrap">
    <table className="su-table"><thead><tr>{["Capability", "Sales Hub", "Point Solutions", "Legacy CRM"].map(x => <th key={x}>{x}</th>)}</tr></thead>
      <tbody>{rows.map(row => <tr key={row}><th scope="row">{row}</th><td>Listed capability</td><td>Not specified</td><td>Not specified</td></tr>)}</tbody>
    </table>
    <p className="su-note">The pasted reference lists capabilities, but does not preserve the original comparison marks by column. Competitor ratings are not inferred.</p>
  </div>;
}

function CasePanel({ item }) {
  return <article className="su-case-panel">
    <span className="su-kicker">Case Study · {item.brand}</span>
    <h3>{item.title}</h3><p>{item.industry}</p>
    <blockquote>{item.quote}<cite>{item.author}</cite></blockquote>
    <h4>The Challenge</h4><p>{item.challenge}</p>
    <h4>The Transformation</h4><p>{item.transformation}</p>
    <h4>Key Outcomes</h4><ul>{item.outcomes.map(x => <li key={x}>{x}</li>)}</ul>
    <p className="su-note">Original HubSpot customer case study supplied in the reference. Full external case-study URL not supplied.</p>
  </article>;
}

export default function SalesUseCase({ content: c }) {
  const [selected, setSelected] = useState(0);
  const [contrast, setContrast] = useState(false);
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return <main className={`su-page ${contrast ? "su-contrast" : ""}`}>
    <div className="su-utility"><div className="su-wrap su-utility-inner"><a href="#su-main">Skip to content</a><span>English</span><label><input type="checkbox" checked={contrast} onChange={e => setContrast(e.target.checked)} /> High Contrast</label><Link to="/sales">Customer Support</Link><Link to="/sales">Contact Sales</Link><Link to="/">Log in</Link></div></div>
    <header className="su-hero" id="su-main"><div className="su-wrap su-split">
      <div><div className="su-breadcrumb"><Link to="/generateleads">Home</Link> / <Link to="/sales">Sales Hub</Link></div><h1>{c.title}</h1>{c.subtitle && <h2>{c.subtitle}</h2>}<p>{c.intro}</p><Actions /></div>
      <Visual title={c.hero} rows={c.steps.map(s => s.title)} />
    </div></header>
    <section className="su-section su-roi"><div className="su-wrap"><h2>{c.roiTitle}</h2><p>{c.roiIntro}</p><details className="su-roi-details"><summary>Download ROI report — source information</summary><p>Original report file or download URL was not supplied. The figures below reproduce the supplied HubSpot reference and are not verified Alchemize Technologies results.</p></details><Stats values={c.stats}/><p className="su-note">Source: supplied HubSpot Sales Hub reference. Figures are not Alchemize Technologies customer outcomes.</p></div></section>
    <nav className="su-anchor-nav" aria-label="Page sections"><div className="su-wrap">{[["problem","Problem"],["solution","Solution"],["cases","Case Studies"],["faq","FAQs"]].map(([id,label]) => <a key={id} href={`#su-${id}`}>{label}</a>)}</div></nav>
    <section className="su-section" id="su-problem"><div className="su-wrap su-narrow"><h2>{c.problemTitle}</h2>{c.problem.map(p => <p key={p}>{p}</p>)}<blockquote>{c.quote}<cite>{c.author}</cite><small>Original customer testimonial from supplied HubSpot material.</small></blockquote>{c.problemEnd.map(p => <p key={p}>{p}</p>)}</div></section>
    <section className="su-section su-solution" id="su-solution"><div className="su-wrap"><div className="su-center"><h2>{c.solutionTitle}</h2><p>{c.solutionIntro}</p></div><Comparison rows={c.table}/>
      <div className="su-steps">{c.steps.map((step,index) => <article className="su-step" key={step.title}>
        <div className={`su-split ${index % 2 ? "su-reverse" : ""}`}><div><span className="su-kicker">{step.title}</span><h3>{step.question}</h3><p>{step.description}</p><ul>{step.points.map((point,i) => <li key={point}>{step.links[i] ? <Link to={step.links[i]}>{point}</Link> : point}</li>)}</ul></div><Visual title={step.visual} rows={step.points}/></div>
        <div className="su-story"><div><span className="su-kicker">{step.brand}</span><p>{step.story}</p><details><summary>Read case study summary</summary><p>{step.story}</p><small>Original customer example; full case study link not supplied.</small></details></div><Stats values={step.stats}/></div>
      </article>)}</div>
    </div></section>
    <section className="su-section"><div className="su-wrap"><h2 className="su-center">{c.differenceTitle}</h2><div className="su-three">{c.differences.map(([title,desc],i) => <article className="su-card" key={title}><span className="su-card-icon">0{i+1}</span><h3>{title}</h3><p>{desc}</p></article>)}</div></div></section>
    <section className="su-section su-case-section" id="su-cases"><div className="su-wrap"><div className="su-center"><h2>{c.caseTitle}</h2><p>{c.caseIntro}</p></div><div className="su-tabs" role="group" aria-label="Customer case studies">{c.tabs.map((tab,i) => <button type="button" key={tab} aria-pressed={selected === i} onClick={() => setSelected(i)}>{tab}</button>)}</div>{selected === 0 ? <CasePanel item={c.case}/> : <article className="su-case-panel"><h3>{c.tabs[selected]}</h3><p>The full case study for this tab was not included in the supplied reference.</p>{c.steps.filter(s => s.brand === c.tabs[selected] || s.brand.startsWith(c.tabs[selected])).map(s => <div key={s.brand}><p>{s.story}</p><Stats values={s.stats}/></div>)}</article>}</div></section>
    <section className="su-section" id="su-faq"><div className="su-wrap su-narrow"><h2>{c.faqTitle}</h2><div className="su-faq">{c.faqs.map(question => <details key={question}><summary>{question}</summary><p>The supplied reference contains this question but does not include the original answer.</p></details>)}</div></div></section>
    <section className="su-section su-final"><div className="su-wrap su-center"><h2>{c.cta}</h2><p>{c.ctaText}</p><Actions />{c.ctaNote && <p className="su-note">{c.ctaNote}</p>}</div></section>
    <section className="su-section"><div className="su-wrap su-center"><h2>Explore other use cases</h2><div className="su-three">{[["/generateleads","Generate high-quality leads"],["/automatemarketing","Create campaigns efficiently with automation and AI"],[c.other,c.otherLabel]].map(([path,label]) => <Link key={path} className="su-card su-related" to={path}>{label} →</Link>)}</div></div></section>
    <LeadFooter />
  </main>;
}
