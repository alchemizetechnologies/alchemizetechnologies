import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../../index.css";
import MarketingFooter from "../shared/MarketingFooter";

const stories = [
  { name: "Nutritional Coaching Institute Case Study", title: "Sell coaching packages", icon: "NCI", text: "With a goal to equip fitness and nutritional professionals with the tools and education they need to build successful coaching practices, the Nutritional Coaching Institute provides group and individualized coaching to some of the most talented professionals in the industry." },
  { name: "Apps Without Code Consolidates Five Tools on the Alchemize Technologies CRM Platform and Increases Conversions", title: "Sell an online course", icon: "AWC", text: "Apps Without Code increased their conversion rates, eliminated five disparate tools and saved 10-20 hours per month using payments." },
  { name: "Instrumental Group created a seamless, scalable billing process with payments", title: "Manage subscriptions", icon: "IG", text: "With simple payment links, Instrumental Group reduced accounting work, refined their marketing strategy, and elevated their customer experience." },
  { name: "International Carwash Association Increases E-commerce Sales 4x with Payments", title: "Sell digital content", icon: "ICA", text: "ICA increased sales of its consumer research study by 400% according to the supplied case study. ICA also fulfills products faster and more efficiently. What took three days before now only takes one hour — a 98% improvement." },
];

export default function PaymentsHallOfFame() {
  const [contrast, setContrast] = useState(false);
  const [expanded, setExpanded] = useState(null);
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return <div data-payment-resource="hall-of-fame" className={`alch-payres-page ${contrast ? "alch-payres-contrast" : ""}`}>
    <header className="alch-payres-header">
      <div className="alch-payres-wrap alch-payres-top"><a href="#alch-payres-hall-main">Skip to content</a><label>Language <select aria-label="Select a language"><option>English</option></select></label><label><input type="checkbox" checked={contrast} onChange={e => setContrast(e.target.checked)} /> High Contrast</label><Link to="/payments">Customer Support</Link><Link to="/sales">Contact Sales</Link><Link to="/setup-payments">Log in / setup guide</Link></div>
      <nav className="alch-payres-wrap alch-payres-nav"><Link className="alch-payres-logo" to="/">Alchemize Technologies</Link><Link to="/customerplatform">About</Link><Link to="/revenue">Products</Link><Link to="/smallbuisness">Solutions</Link><Link to="/revenue#pricing">Pricing</Link><Link to="/payments#pay-resources">Resources</Link><Link className="alch-payres-btn" to="/revenue#pricing">Start free or get a demo</Link></nav>
    </header>
    <main id="alch-payres-hall-main">
      <section className="alch-payres-hall-hero"><div className="alch-payres-wrap"><Link to="/payments">Revenue Hub / Payments</Link><h1>Payments Hall of Fame</h1><p>Alchemize Technologies payments brings commerce directly into the CRM, empowering businesses to turn their existing channels into revenue drivers. Here are best-in-class examples of customers who use payments to grow their revenue.</p><small className="alch-payres-note">Adapted reference case studies; these examples and results are not verified Alchemize Technologies customer claims.</small></div></section>
      <section className="alch-payres-wrap alch-payres-story-grid">{stories.map((story,i) => <article key={story.icon} className="alch-payres-story"><div className={`alch-payres-story-visual alch-payres-story-${i}`} aria-label="Illustrative case study graphic"><span>{story.icon}</span><small>{story.name}</small></div><div className="alch-payres-story-body"><h2>{story.title}</h2><p>{story.text}</p><button className="alch-payres-link" type="button" aria-expanded={expanded===i} onClick={() => setExpanded(expanded===i ? null : i)}>{expanded===i ? "Show less" : "Discover →"}</button>{expanded===i && <div className="alch-payres-note"><strong>{story.name}</strong><p>The full external case study was not supplied. See the summary above.</p></div>}</div></article>)}</section>
      <section className="alch-payres-hall-stat"><div className="alch-payres-wrap alch-payres-split"><div className="alch-payres-stat-visual"><strong>25%</strong><span>Less time to close a deal with Payments compared to those not using Payments</span><small>Historical reference statistic</small></div><div><h2>Set up payments</h2><p>Alchemize Technologies payments is the native payment processing option described in the reference, enabling collection of one-time and recurring payments through invoices, payment links, and quotes directly within a unified customer platform.</p><Link className="alch-payres-btn" to="/setup-payments">Set up payments</Link></div></div></section>
      <section className="alch-payres-wrap alch-payres-split alch-payres-hall-last"><div className="alch-payres-link-visual"><span>Payment links</span><strong>Checkout summary</strong><div>Coaching package <b>$150.00</b></div><div>Total <b>$150.00</b></div><span className="alch-payres-mock-btn">Pay $150.00</span><small>Illustrative preview only</small></div><div><h2>Set up payment links</h2><p>Payment links can be shared directly with your customers via email or chat, or placed directly on your website, landing page, form, meeting link and more.</p><Link className="alch-payres-btn" to="/payment-links">Learn more about payment links</Link></div></section>
    </main><MarketingFooter />
  </div>;
}
