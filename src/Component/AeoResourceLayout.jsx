import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export function ResourceLayout({ children, academy = false, brand = "Tools" }) {
  const [contrast, setContrast] = useState(false);
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return <main className={`aer-page${contrast ? " aer-contrast" : ""}`}>
    <header className="aer-header"><div className="aer-container aer-utility"><a href="#aer-main">Skip to content</a><select aria-label="Select your language" defaultValue="English"><option>English</option></select><label><input type="checkbox" checked={contrast} onChange={e => setContrast(e.target.checked)} /> High contrast</label><Link to="/">Log in</Link></div>
      <div className="aer-container aer-nav"><Link className="aer-brand" to="/">Alchemize Technologies {academy ? "Academy" : brand}</Link><nav aria-label="Resource navigation"><Link to="/aeo-guide">AEO Guide</Link><Link to="/aeo">AEO Software</Link>{academy && <><Link to="/academy-course">Explore Academy</Link><Link to="/academy-course">Sign up for free courses</Link></>}</nav></div></header>
    <div className="aer-container aer-crumb"><Link to="/aeo-guide">AEO Guide</Link><span>›</span><span>{academy ? "Library" : "Related Resources"}</span></div>
    <div id="aer-main">{children}</div>
    <footer className="aer-footer"><div className="aer-container"><strong>Alchemize Technologies</strong><p>Copyright © 2026 Alchemize Technologies.</p><nav aria-label="Resource footer"><Link to="/aeo-guide">Back to AEO Guide</Link><Link to="/aeo">AEO Software</Link><Link to="/">Home</Link></nav><small>Reference layout: Legal Center · Privacy Policy · Security · Website Accessibility · Manage Cookies</small></div></footer>
  </main>;
}
export function FAQ({ items }) {
  return <section className="aer-section aer-faq"><div className="aer-container"><h2>Frequently Asked Questions</h2>{items.map(([q,a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section>;
}
export function Visual({ title, rows, label = "ILLUSTRATIVE PREVIEW" }) {
  return <div className="aer-visual"><div className="aer-window"><span>● ● ●</span><strong>{title}</strong></div><div className="aer-visual-body"><small>{label}</small><h3>{title}</h3>{rows.map(([text, value],i) => <div className="aer-visual-row" key={text}><span>{text}</span><strong>{value}</strong><div><i style={{width:`${Math.max(20,90-i*19)}%`}}/></div></div>)}</div></div>;
}
export function ReferenceNote({ children }) { return <p className="aer-note">{children || "Adapted from the supplied reference. Product features and statistics are not independently verified for Alchemize Technologies."}</p>; }
export function SummaryAccess({ title, children, button = "Access the report" }) {
  const [open,setOpen] = useState(false);
  return <div className="aer-access"><button className="aer-btn" type="button" aria-expanded={open} onClick={()=>setOpen(v=>!v)}>{open ? "Close preview" : button}</button>{open && <div className="aer-access-panel"><h3>{title}</h3>{children}<ReferenceNote>The original downloadable publication was not supplied. This is a preview of the provided landing-page content, not the full report or guide.</ReferenceNote></div>}</div>;
}
