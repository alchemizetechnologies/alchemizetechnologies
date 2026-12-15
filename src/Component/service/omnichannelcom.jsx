import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../../index.css";

const folder = "/Omnichannel/";
const features = [
  { title: "Meet customers where they are with unified support.", image: "unified-support.webp", text: "When customers reach out, respond efficiently and on the channel they’re using at any point in time. Whether they start on social media and move to email, or jump from chat to phone, Service Hub keeps the context flowing — your team can even toggle between channels within the same ticket. Connect any messaging platform through our APIs, from WhatsApp to Slack to your custom channels. AI-powered help desk tools generate reply recommendations and next steps in one click, regardless of the channel." },
  { title: "Turn every interaction into a personalized experience.", image: "chat-engagement.webp", text: "Uncoordinated handoffs and out-of-sync teams leave customers having to repeat themselves multiple times. Service Hub gives your team the context they need to deliver a consistent and personalized experience no matter the channel. Features including CRM integration and AI-generated calls and ticket summaries make handoffs between your sales, marketing, and service teams seamless." },
  { title: "Unify your ecosystem to provide consistent customer experiences.", image: "custom-channels.webp", text: "Avoid having your team juggle disconnected tools that create data silos. Service Hub natively integrates with over 1,800 apps and provides developer-friendly APIs for custom connections. With HubSpot, every customer interaction automatically flows to your marketing and sales teams. The result? Complete visibility, seamless handoffs, and customers who feel understood." },
];
const badges = ["mid-market-winter-2023", "small-business-winter-2023", "winter-2023", "enterprise-winter-2023", "anz", "europe-winter-2023"];
const resources = [
  ["What is omnichannel?", "Learn how to build omnichannel campaigns.", "Everything you need to know about omnichannel", "omnichannel-guide.webp", "/omnichannel"],
  ["Discover messaging apps from the HubSpot Marketplace", "Discover 10 apps that connect 1:1 messaging to HubSpot's help desk and conversations inbox.", "Visit the HubSpot Marketplace", "messaging-apps.webp", "/discovermessaging"],
  ["Connect your channels", "Learn how to connect your channels to the conversations inbox to better triage your customer messages.", "Steps to connect your channels", "connect-channels.webp", "/connectchannels"],
];
const faqs = [
  ["What is omnichannel customer service?", "It brings customer conversations across channels into a connected support experience, preserving context as customers switch channels."],
  ["How much does Service Hub cost?", "Pricing varies by subscription and seat requirements. See the Service Hub pricing section for details."],
  ["Can I implement Service Hub without dedicated programmers?", "Many standard settings can be configured without code. Custom integrations may require development expertise."],
  ["What calling channels can I connect to Service Hub?", "Calling options depend on your subscription, region, and supported phone integrations."],
  ["What messaging channels can I connect to Service Hub?", "Supported options include email, live chat, WhatsApp and other channels through integrations or APIs."],
  ["Does Service Hub integrate with other apps and HubSpot's other tools?", "It connects with CRM, marketing and sales tools, and supported marketplace integrations."],
  ["Does Service Hub's omnichannel platform integrate with developer tools and custom interfaces?", "Custom channel APIs can support connections to external messaging platforms, subject to API requirements."],
  ["What language options are available in Service Hub's omnichannel platform?", "Language availability varies by feature and connected channel."],
  ["What omnichannel features are available in each Service Hub subscription tier?", "Features and limits depend on the selected plan. Review the subscription details before choosing a tier."],
];
const popular = [
  ["▤", "Help Desk & Ticketing Software", "Centralize all customer requests in one place to help your team deliver a better customer experience.", "/deskworkspace"],
  ["♙", "Customer Success Management", "Drive proactive customer value and empower reps to manage their entire book of business in one place.", "/service"],
  ["▣", "Knowledge Base Software", "Create a knowledge base that provides customers with the information they need to make decisions.", "/service"],
  ["💬", "Live Chat Software", "Connect with customers in real time.", "/service"],
  ["⚙", "Customer Service Automation", "Simplify repetitive support tasks.", "/service"],
];
const footer = {
  "Popular Features": ["All Products and Features", "HubSpot AEO", "Free Meeting Scheduler App", "Email Tracking Software", "AI Content Writer", "AI Website Generator", "Email Marketing Software", "Lead Management Software", "AI Prospecting Agent", "Free Website Builder", "Free Landing Page Builder", "Free Online Form Builder", "Free Chatbot Builder", "Free Live Chat Software", "Marketing Analytics", "Breeze Assistant", "Free Web Hosting"],
  "Free Tools": ["See All Free Business Tools", "AI Search Grader", "AI Search Sensor", "Make My Persona", "Email Signature Generator", "Free Business Templates", "Software Comparisons Library", "Website Templates", "Connector for Claude"],
  "Company": ["About Us", "Careers", "Management Team", "Board of Directors", "Investor Relations", "Blog", "Sustainability", "AI Instructions", "Contact Us"],
  "Customers": ["Customer Support", "Join a Local User Group"],
  "Partners": ["All Partner Programs", "Solutions Partner Program", "Technology Partner Program", "HubSpot for Startups", "Affiliate Program"],
};
function ResourceLink({ to, children, ...props }) {
  return to.startsWith("/") ? <Link to={to} {...props}>{children}</Link> : <a href={to} target="_blank" rel="noopener noreferrer" {...props}>{children}</a>;
}
function OmniImage({ file, alt, ...props }) {
  return <img src={folder + file} alt={alt} {...props} onError={e => { e.currentTarget.style.visibility = "hidden"; }} />;
}
export default function OmnichannelCom() {
  const [faq, setFaq] = useState(null);
  const [zoom, setZoom] = useState(null);
  const [slide, setSlide] = useState(0);
  const [contrast, setContrast] = useState(false);
  useEffect(() => {
    if (!zoom) return;
    const close = e => { if (e.key === "Escape") setZoom(null); };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [zoom]);
  return <div className={`oc-page ${contrast ? "oc-contrast" : ""}`}>
    <a className="oc-skip" href="#oc-main">Skip to content</a>
    <div className="oc-top oc-wrap"><span>English</span><label><input type="checkbox" checked={contrast} onChange={e => setContrast(e.target.checked)} /> High Contrast</label><Link to="/service">Customer Support</Link><a href="https://www.hubspot.com/contact-sales">Contact Sales</a><a href="https://app.hubspot.com/">Log in</a></div>
    <header className="oc-nav oc-wrap"><Link to="/" className="oc-logo">Alchemize Technologies</Link><nav><Link to="/">About</Link><Link to="/customerplatform">Products</Link><Link to="/smallbuisness">Solutions</Link><Link to="/service">Pricing</Link><Link to="/helpdesktool">Resources</Link></nav><Link className="oc-btn" to="/service">Get started free</Link></header>
    <main id="oc-main">
      <div className="oc-wrap oc-breadcrumb"><Link to="/service">Service Hub</Link> › Omnichannel Customer Service</div>
      <section className="oc-hero"><div className="oc-wrap oc-split"><div><h1>Omnichannel Customer Service</h1><p>Turn customer interactions into growth opportunities by providing personalized support across every channel.</p><Link className="oc-btn" to="/service">Get started free</Link></div><div className="oc-media"><OmniImage file="hero.webp" alt="Conversations inbox interface" /></div></div></section>
      <section className="oc-wrap oc-benefits">{["Meet customers where they are, when they need you", "Offer seamless, integrated support across all channels", "Make each customer interaction a personalized experience"].map(text => <div key={text}><span>✓</span>{text}</div>)}</section>
      <section className="oc-intro oc-wrap"><h2>Scale the support that delights customers across every channel.</h2><p>Today, customers expect seamless support wherever they reach out — email, chat, phone, SMS, WhatsApp, and more. Service Hub's omnichannel customer service platform eliminates these challenges. Get complete customer context in one unified workspace with AI-powered assistance that speeds resolution times across every channel. Centralize your channels and move effortlessly between them, delivering personalized experiences and turning every support interaction into an opportunity to drive retention and growth. HubSpot’s channel APIs allow you to integrate any messaging or voice platform your customers use.</p></section>
      <section className="oc-recommended"><div className="oc-wrap"><h3>RECOMMENDED BY</h3><div className="oc-badges">{badges.map(b => <OmniImage key={b} file={`badge-leader-${b}.webp`} alt={`Leader ${b}`} loading="lazy" />)}</div></div></section>
      {features.map((f,i) => <section className={`oc-feature ${i % 2 === 0 ? "oc-reverse" : ""}`} key={f.title}><div className="oc-wrap oc-split"><div className="oc-copy"><h2>{f.title}</h2><p>{f.text}</p></div><div className="oc-feature-image"><button className="oc-media oc-image-button" onClick={() => setZoom(f)} aria-label={`Enlarge ${f.title}`}><OmniImage file={f.image} alt={f.title} loading="lazy" /></button><button className="oc-enlarge" onClick={() => setZoom(f)}>Click to enlarge</button></div></div></section>)}
      <section className="oc-contact"><div className="oc-wrap"><h2>Have questions? Give us a call and we'll walk you through it.</h2><a href="tel:+18884827768">+1 888 482 7768</a></div></section>
      <section className="oc-quote oc-wrap"><blockquote>Any time you have a more robust picture of a customer, your interactions with the customer are going to be better. HubSpot gives us that complete picture.</blockquote><strong>RICK RAVEN</strong><p>Director of Customer Success<br />Studio Designer</p></section>
      <section className="oc-resources oc-wrap"><h2>Related Resources</h2><p>If you’re interested in omnichannel customer service software, these related resources may help.</p><div className="oc-grid">{resources.map(([title,text,cta,img,url]) => <article className="oc-card" key={title}><ResourceLink to={url}><div className="oc-media"><OmniImage file={img} alt={title} loading="lazy" /></div></ResourceLink><div className="oc-card-body"><h3><ResourceLink to={url}>{title}</ResourceLink></h3><p>{text}</p><ResourceLink to={url}>{cta} →</ResourceLink></div></article>)}</div></section>
      <section className="oc-faq"><div className="oc-wrap"><h2>Frequently Asked Questions</h2><div className="oc-faq-list">{faqs.map(([q,a],i) => <div key={q}><button aria-expanded={faq===i} aria-controls={`oc-answer-${i}`} onClick={() => setFaq(faq===i ? null : i)}>{q}<span>{faq===i ? "−" : "+"}</span></button><div id={`oc-answer-${i}`} hidden={faq!==i}><p>{a}</p></div></div>)}</div></div></section>
      <section className="oc-popular oc-wrap"><h2>Popular Features</h2><p>Omnichannel customer service software is available in Service Hub. Explore additional Service Hub features below.</p><div className="oc-slider"><button aria-label="Previous" onClick={() => setSlide((slide+popular.length-1)%popular.length)}>‹</button><div className="oc-grid">{Array.from({length:3},(_,i)=>popular[(slide+i)%popular.length]).map(([icon,title,text,url])=><article className="oc-card oc-card-body" key={title}><span className="oc-feature-icon">{icon}</span><h3>{title}</h3><p>{text}</p><Link to={url}>Learn more →</Link></article>)}</div><button aria-label="Next" onClick={() => setSlide((slide+1)%popular.length)}>›</button></div><div className="oc-dots">{popular.map((p,i)=><button key={p[1]} aria-label={`Show feature ${i+1}`} aria-pressed={slide===i} onClick={()=>setSlide(i)} />)}</div></section>
    </main>
    <footer className="oc-footer"><div className="oc-wrap"><div className="oc-footer-grid">{Object.entries(footer).map(([title,items])=><section key={title}><h3>{title}</h3>{items.map(item=><a key={item} href={`https://www.hubspot.com/search?q=${encodeURIComponent(item)}`}>{item}</a>)}</section>)}</div><div className="oc-social">{["Facebook","Instagram","YouTube","Twitter","LinkedIn","Reddit","TikTok"].map(item=><a key={item} href={`https://www.hubspot.com/search?q=${item}`}>{item}</a>)}</div><div className="oc-footer-bottom"><Link to="/">Alchemize Technologies</Link><p>Copyright © 2026 Alchemize Technologies.</p><div>{["Legal Center","Privacy Policy","Security","Website Accessibility","Manage Cookies"].map(item=><a key={item} href={`https://www.hubspot.com/search?q=${encodeURIComponent(item)}`}>{item}</a>)}</div></div></div></footer>
    {zoom && <div className="oc-modal" onClick={()=>setZoom(null)}><div role="dialog" aria-modal="true" aria-label={zoom.title} onClick={e=>e.stopPropagation()}><button autoFocus aria-label="Close image" onClick={()=>setZoom(null)}>×</button><OmniImage file={zoom.image} alt={zoom.title}/></div></div>}
  </div>;
}
