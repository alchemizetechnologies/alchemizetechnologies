import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../../index.css";

const topics = [
  ["Switch from Stripe to Alchemize Technologies payments and bring your payment processing directly into the CRM", "Commerce Product Updates · payments, product-updates", 1, "1.4k", "Sep 2025"],
  ["Unveiling Commerce Hub: Your Top Questions Answered! Discover the Power of the Latest Product.", "Community Blog · announcement", 2, "2.2k", "Oct 2023"],
  ["Estimating card payment costs via Stripe for a non-US/UK/Canada entity", "Revenue · professional", 5, "78", "19d"],
  ["Payment Processing Fee Based on Payment Type", "RevOps Discussions · revops", 4, "4.9k", "Jul 2025"],
  ["Credit card payment fees", "Ideas · payments", 69, "22.2k", "Dec 2025"],
];
const headings = ["Topic", "Replies", "Views", "Activity"];
export default function PaymentProcessingPricing() {
  const [query, setQuery] = useState("");
  const [liked,setLiked] = useState(false);
  const [sort,setSort] = useState({index:0, direction:0});
  useEffect(() => { window.scrollTo(0,0); }, []);
  const filtered = topics.filter(t => t.join(" ").toLowerCase().includes(query.toLowerCase()));
  const sorted = sort.direction ? [...filtered].sort((a,b) => {
    const col = [0,2,3,4][sort.index];
    const count = v => parseFloat(v) * (String(v).endsWith("k") ? 1000 : 1);
    const date = v => v === "19d" ? Date.UTC(2026,10,25) : Date.parse(v);
    const cmp = col===2 || col===3 ? count(a[col])-count(b[col]) : col===4 ? date(a[col])-date(b[col]) : String(a[col]).localeCompare(String(b[col]));
    return sort.direction*cmp;
  }) : filtered;
  return <div data-payment-resource="pricing" className="alch-payres-page alch-payres-community">
    <header className="alch-payres-community-header"><div className="alch-payres-wrap alch-payres-nav"><a href="#alch-payres-community-main">Skip to main content</a><Link className="alch-payres-logo" to="/">Alchemize Technologies Community</Link><input type="search" placeholder="Search related topics" aria-label="Search related topics" value={query} onChange={e=>setQuery(e.target.value)} /><Link to="/revenue#pricing">Sign Up</Link><Link to="/setup-payments">Log In / setup guide</Link><span>EN</span></div></header>
    <main className="alch-payres-community-main alch-payres-wrap" id="alch-payres-community-main"><Link to="/payments">← Back to Payments</Link><h1>Unpacking Revenue Hub Billing/Payments Pricing</h1><p className="alch-payres-tags"><Link to="/revenue">Revenue</Link><span>payments</span></p>
      <div className="alch-payres-post"><div className="alch-payres-avatar">JC</div><article><div className="alch-payres-author"><strong>JackCoopersmith</strong><span>Product Team · Original reference author</span><time>Apr 2025</time></div>
      <div className="alch-payres-note">Archived April 2025 reference, rebranded for this UI. Fees, eligibility and promotions are not verified Alchemize Technologies pricing. The older US-only availability statement is retained as historical context, not a current eligibility rule.</div>
      <div className="alch-payres-pricing-visual"><small>Revenue Hub Billing / Payments</small><h2>Simple transaction-based pricing</h2><div><span>Native payments <b>0.5%</b></span><span>Stripe processing <b>0.75%</b></span></div><small>Illustrative reconstruction of reference screenshot</small></div>
      <p>Payment pricing can be confusing — from different payment methods to billing charges to processor choices to all of the little fees that can add up. With Revenue Hub we're trying to keep things simple. Let's unpack exactly how we're approaching this.</p>
      <h2>Monthly cost and commitment</h2><p>No monthly cost, no minimums, no commitments, nothing! Fees are only incurred when payments are actually processed with Revenue Hub (literally clicking the “pay” button on a Revenue Hub checkout page).</p>
      <h2>The two “types” of fees</h2><p>Revenue Hub began as a payment processor (Alchemize Technologies payments in this adaptation) and expanded into subscription management and milestone billing. Because of this, the reference describes:</p><ul><li>Processing fees that are industry standard.</li><li>A “platform fee” to access and leverage the billing platform.</li></ul>
      <h2>Payment processor choice - the engine to power the Hub</h2><p>This is one of the bigger factors when it comes to cost and is the first step when configuring Revenue Hub. The reference offers two choices:</p><ul><li>Stripe payment processing. Your Stripe processing fees + .75% platform fee which is uncapped on all transactions.</li><li>Alchemize Technologies payments. Standard processing fees + .5% platform fee, capped at $10 for ACH. The reference describes this as the more cost effective option.</li></ul><p>Both processors function the same way within the platform in the reference — like the engine of a car, working behind the scenes.</p>
      <h2>Other considerations regarding processor choice</h2><ul><li>In the April 2025 reference, outside the United States, Stripe payment processing was the only option (at that time).</li><li>For migrating subscriptions, Stripe payment processing was the only option described at that time.</li></ul>
      <h2>I'm still confused, give me an example</h2><p>Let's break down the cost of a $9k transaction…</p><h3>With Alchemize Technologies payments (reference):</h3><ul><li>Credit/debit card - $306. $261 for processing (2.9% of $9k) + $45 for platform fee (.5% of $9k)</li><li>ACH: $20 ($10 cap for processing + $10 cap for platform fee)</li></ul><h3>With Stripe payment processing:</h3><ul><li>Credit/debit card - $328.50. $261 for processing (2.9% of $9k) + $67.50 for platform fee (.75% of $9k)</li><li>ACH: $72.50 ($5 cap for processing + .75% platform fee)</li></ul>
      <div className="alch-payres-table-scroll"><table><thead><tr><th>$9,000 transaction</th><th>Native payments</th><th>Stripe</th></tr></thead><tbody><tr><td>Credit/debit card</td><td>$306</td><td>$328.50</td></tr><tr><td>ACH</td><td>$20</td><td>$72.50</td></tr></tbody></table></div>
      <p><Link to="/revenue#pricing">Explore Revenue Hub pricing →</Link> (original pricing calculator not provided).</p>
      <h2>How does this compare to platforms completely separate from Alchemize Technologies/Revenue Hub?</h2><p>The historical reference compares the pricing models of competitors:</p><ul><li>Stripe billing is .7% on top of processing fees.</li><li>Chargebee is $599/month for the first $100k in volume, then is .75% on top of processing fees.</li></ul><p>Payment processing is separated from billing, just as Revenue Hub separates its platform fee from processing fees. Keeping commerce and CRM data connected is the goal of Commerce Hub.</p>
      <h2>Final thoughts</h2><p>The reference explains that aggregating customers can enable lower rates, and aims to provide processor choices while helping businesses save money where possible.</p>
      <div className="alch-payres-pricing-visual"><h3>Processing fees + Platform fee</h3><p>Compare card and ACH transaction fees before choosing a payment processor.</p><Link to="/setup-payments">Read the setup guide →</Link></div>
      <button className="alch-payres-outline" type="button" aria-pressed={liked} onClick={()=>setLiked(!liked)}>{liked ? "✓ Me too" : "Me too"} · {liked?3:2}</button><div className="alch-payres-post-stats"><span>27.2k views</span><span>0 replies</span><span>2 links</span></div>
      <div className="alch-payres-no-replies"><b>Sort by: New</b><p>No replies yet.</p><p className="alch-payres-note">Community replies require an account; this is a frontend reference page.</p></div></article></div>
      <section className="alch-payres-related-topics"><h2>Related topics</h2><div className="alch-payres-table-scroll"><table><thead><tr>{headings.map((h,i)=><th key={h}><button className="alch-payres-sort" onClick={()=>setSort({index:i,direction:sort.index===i && sort.direction===1 ? -1:1})}>{h} {sort.index===i&&sort.direction!==0?(sort.direction===1?"↑":"↓"):"↕"}</button></th>)}</tr></thead><tbody>{sorted.map(t=><tr key={t[0]}><td><strong>{t[0]}</strong><small>{t[1]}</small></td><td>{t[2]}</td><td>{t[3]}</td><td>{t[4]}</td></tr>)}</tbody></table>{!sorted.length&&<p>No matching topics.</p>}</div></section>
    </main><footer className="alch-payres-community-footer"><div className="alch-payres-wrap"><Link className="alch-payres-logo" to="/">Alchemize Technologies</Link><p>Copyright © 2026 Alchemize Technologies.</p><p>Legal Center · Privacy Policy · DSA Statement · Community Terms of Use · Cookie Policy · Privacy · Manage Cookies</p></div></footer>
  </div>;
}
