import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const brand = "Alchemize Technologies";
const imagePath = "/VideoMarketing/";

const benefits = [
  "Start from a blank project and record with your camera, screen, or microphone — no existing footage needed",
  "Edit with transcript-based tools, undo any change, and add overlays, audio tracks, and text in a full timeline editor.",
  "Add captions, translate for global audiences, and control volume — then publish straight to social, email, and pages."
];

const sections = [
  ["End-to-end video production, all in Alchemize Technologies", "Alchemize Technologies is a full creation and editing suite — not just a clip trimmer. Start a new project from scratch, generate a script with AI in seconds, and record directly in-browser with a built-in teleprompter. Then edit on a professional timeline, add captions and translations in one unified panel, and publish directly to your social posts, emails, and web pages. No extra tools. No tab-switching. Everything connected to your CRM.", "create-from-scratch.webp", "Create from scratch"],
  ["Start from scratch with a camera, screen recording, or AI script.", 'The create script modal lets you type your own or click "Generate with AI" to get a ready-to-use script in seconds. Once your script is ready, record with the built-in teleprompter. Your script scrolls on screen while you record and stays invisible in the final video.', "create-script.webp", "Create script"],
  ["Edit on a full timeline, not just a trimmer.", "Alchemize Technologies’ editor gives you real video editing tools. Make cuts directly in the transcript. Every edit is fully undoable, so you can experiment without fear. Add image overlays and audio tracks to your timeline for a more polished final cut. Resize text overlays in any direction, position elements precisely with arrow keys, and preview every change in real time.", "video-transcript.webp", "Video editing transcripts"],
  ["Easily add captions, translations, and volume before you hit publish.", "Before you share, Alchemize Technologies gives you the finishing tools that matter. Add captions and translations in one unified panel. AI translates your captions in a click, and each language exports as a separate video. Switch languages from a dropdown directly in the toolbar. Control video volume at the sequence level so every clip sounds right. Then publish directly to social, email, or a page.", "language-switcher.webp", "Language switcher"]
];

const resources = [
  ["Video Tips and Data", "Learn the art of video marketing with these videos, templates, tips, and resources.", "video-tips.webp", "/videotips-data"],
  ["How to Optimize Videos for YouTube Search", "Learn how to optimize your videos for YouTube.", "youtube-seo.webp", "/optimizevideos"],
  ["Lead Generation Resources", "Learn which platforms are leading in video popularity.", "lead-generation.webp", "/leadgenerationresources"]
];

const faqs = [
  ["What can I create with Alchemize Technologies’ AI-powered video marketing platform?", "The described tools support videos for social media, emails and website pages, with AI scripts, recordings and timeline editing."],
  ["Can Alchemize Technologies make videos from scratch?", "The reference describes starting a blank project, generating a script and recording without existing footage."],
  ["How do I record a video in Alchemize Technologies?", "Start a project, choose camera, screen or microphone recording, and optionally use a script with the teleprompter."],
  ["Is video hosting free?", "The supplied information does not specify video hosting prices or plan limits."],
  ["Can Alchemize Technologies add captions and translations to videos?", "The described editor includes a caption and translation panel, with separate video exports for each language."],
  ["Can I add overlays and audio tracks to an Alchemize Technologies video?", "The described timeline editor supports image and text overlays and audio tracks."]
];

const features = [
  ["Free Drag-and-Drop Website Builder", "Customize your website with an easy-to-use drag-and-drop website builder."],
  ["Website Themes & Templates", "Customize your online presence with pre-built website themes and page templates."],
  ["Blog Software", "Publish blog content that drives traffic and conversions with integrated blogging tools."]
];

const footerGroups = [
  ["Popular Features", [["All Products and Features", "/customerplatform"], ["Alchemize Technologies AEO", "/aeo"], ["Free Meeting Scheduler App", "/free-meeting-scheduler"], ["Email Tracking Software", "/free-email-tracking"], ["AI Content Writer", "/aicontentwriter"], ["AI Website Generator"], ["Email Marketing Software"], ["Lead Management Software", "/lead-management"], ["AI Prospecting Agent", "/prospecting-agent"], ["Free Website Builder", "/scalablecms"], ["Free Landing Page Builder", "/landingpages"], ["Free Online Form Builder"], ["Free Chatbot Builder", "/chatbotbuilder"], ["Free Live Chat Software", "/livechat"], ["Marketing Analytics", "/marketing-analytics"], ["Breeze Assistant"], ["Free Web Hosting"]]],
  ["Free Tools", ["See All Free Business Tools", "AI Search Grader", "AI Search Sensor", "Make My Persona", "Email Signature Generator", "Free Business Templates", "Software Comparisons Library", "Website Templates", "Connector for Claude"].map(name => [name])],
  ["Company", ["About Us", "Careers", "Management Team", "Board of Directors", "Investor Relations", "Blog", "Sustainability", "AI Instructions", "Contact Us"].map(name => [name])],
  ["Customers", [["Customer Support"], ["Join a Local User Group"]]],
  ["Partners", ["All Partner Programs", "Solutions Partner Program", "Technology Partner Program", "Alchemize Technologies for Startups", "Affiliate Program"].map(name => [name])]
];

function Preview({ file, alt, onZoom }) {
  const [failed, setFailed] = useState(false);
  const picture = failed ? <div className="vm-placeholder" role="img" aria-label={alt}><span>▷</span>{alt}</div> : <img src={`${imagePath}${file}`} alt={alt} loading="lazy" onError={() => setFailed(true)} />;
  return <figure className="vm-picture">{onZoom && !failed ? <button type="button" onClick={() => onZoom({ file, alt })}>{picture}<small>Click to enlarge</small></button> : picture}</figure>;
}

function NavLink({ to, children }) {
  return to ? <Link to={to}>{children}</Link> : <span className="vm-unavailable" title="Destination not configured">{children}</span>;
}

export default function VideoMarketing() {
  const [contrast, setContrast] = useState(false);
  const [zoom, setZoom] = useState(null);
  const [slide, setSlide] = useState(0);
  const [cookies, setCookies] = useState(false);
  const [analytics, setAnalytics] = useState(false);

  useEffect(() => { window.scrollTo(0, 0); }, []);
  useEffect(() => {
    const close = e => { if (e.key === "Escape") { setZoom(null); setCookies(false); } };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);

  const actions = <div className="vm-actions"><Link className="vm-btn vm-primary" to="/content">Get a demo</Link><Link className="vm-btn vm-outline" to="/content">Get started free</Link></div>;

  return (
    <div className={`vm-page ${contrast ? "vm-contrast" : ""}`}>
      <a className="vm-skip" href="#vm-main">Skip to content</a>
      <header className="vm-header">
        <div className="vm-container vm-top">
          <label><select aria-label="Select a language" defaultValue="English"><option>English</option></select></label>
          <button type="button" aria-pressed={contrast} onClick={() => setContrast(v => !v)}>High Contrast</button>
          <NavLink>Customer Support</NavLink><NavLink>Contact Sales</NavLink><NavLink>Log in</NavLink>
        </div>
        <nav className="vm-container vm-nav" aria-label="Main navigation">
          <Link className="vm-brand" to="/">{brand}</Link>
          <NavLink>About</NavLink><NavLink to="/customerplatform">Products</NavLink><NavLink to="/smallbuisness">Solutions</NavLink><NavLink to="/content">Pricing</NavLink><a href="#vm-resources">Resources</a>{actions}
        </nav>
      </header>
      <main id="vm-main">
        <section className="vm-hero">
          <div className="vm-container">
            <div className="vm-breadcrumb"><Link to="/content">Content Hub</Link><span>›</span><span>Video Marketing</span></div>
            <div className="vm-split">
              <div><h1>Video Editing and Creation</h1><p>Record, script with AI, and publish polished videos — all in one place, with {brand}’ CRM-connected video tools.</p>{actions}</div>
              <Preview file="hero.webp" alt="Video editing library" onZoom={setZoom} />
            </div>
            <div className="vm-benefits">{benefits.map(text => <div key={text}><b aria-hidden="true">✓</b><p>{text}</p></div>)}</div>
          </div>
        </section>
        <div className="vm-container">
          {sections.map(([title, text, file, alt], i) => <section className={`vm-split vm-section ${i % 2 === 0 ? "vm-reverse" : ""}`} key={title}><div><h2>{title}</h2><p>{text}</p></div><Preview file={file} alt={alt} onZoom={setZoom} /></section>)}
        </div>
        <section className="vm-call"><div className="vm-container"><h2>Have questions? Give us a call and we'll walk you through it.</h2><p>Reference provider contact: +1 888 482 7768</p></div></section>
        <section className="vm-container vm-section vm-center" id="vm-resources">
          <h2>Related Resources</h2><p>If you’re interested in video marketing software, these related resources may also help.</p>
          <div className="vm-grid">{resources.map(([title, text, file, url]) => <Link to={url} className="vm-card vm-resource-link" key={title}><Preview file={file} alt={title} /><div><h3>{title}</h3><p>{text}</p><span className="vm-resource-action">Read the post →</span></div></Link>)}</div>
        </section>
        <section className="vm-faq"><div className="vm-container vm-section"><h2>Frequently Asked Questions</h2><p>Get quick answers to common questions about {brand}’ video marketing features.</p><div className="vm-faq-list">{faqs.map(([q, a]) => <details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div></div></section>
        <section className="vm-container vm-section vm-center">
          <h2>Popular Features in Content Hub</h2><p>{brand}’ Video Marketing is available in Content Hub. Explore additional Content Hub features below.</p>
          <div className="vm-carousel-controls"><button type="button" onClick={() => setSlide(s => (s + features.length - 1) % features.length)}>‹ Previous</button><button type="button" onClick={() => setSlide(s => (s + 1) % features.length)}>Next ›</button></div>
          <div className="vm-grid" aria-live="polite">{features.map((_, i) => { const [title, text] = features[(slide + i) % features.length]; return <article className="vm-card vm-feature" key={title}><span aria-hidden="true">▤</span><h3>{title}</h3><p>{text}</p></article>; })}</div>
        </section>
      </main>
      <footer className="vm-footer"><div className="vm-container">
        <div className="vm-footer-grid">{footerGroups.map(([title, items]) => <div key={title}><h3>{title}</h3>{items.map(([name, to]) => <NavLink key={name} to={to}>{name}</NavLink>)}</div>)}</div>
        <div className="vm-social">{["Facebook", "Instagram", "YouTube", "Twitter", "LinkedIn", "Reddit", "TikTok"].map(name => <NavLink key={name}>{name}</NavLink>)}</div>
        <div className="vm-legal"><Link className="vm-brand" to="/">{brand}</Link><p>Copyright © 2026 {brand}.</p><div>{["Legal Center", "Privacy Policy", "Security", "Website Accessibility"].map(name => <NavLink key={name}>{name}</NavLink>)}<button type="button" onClick={() => setCookies(true)}>Manage Cookies</button></div></div>
      </div></footer>
      {zoom && <div className="vm-overlay" role="dialog" aria-modal="true" aria-label={zoom.alt} onClick={() => setZoom(null)}><button className="vm-close" type="button" autoFocus aria-label="Close image" onClick={() => setZoom(null)}>×</button><img src={`${imagePath}${zoom.file}`} alt={zoom.alt} onClick={e => e.stopPropagation()} /></div>}
      {cookies && <div className="vm-overlay" onClick={() => setCookies(false)}><section className="vm-cookie" role="dialog" aria-modal="true" aria-label="Cookie preferences" onClick={e => e.stopPropagation()}><h2>Manage Cookies</h2><p><label><input type="checkbox" checked disabled /> Essential cookies</label></p><p><label><input type="checkbox" checked={analytics} onChange={e => setAnalytics(e.target.checked)} /> Analytics cookies</label></p><button className="vm-btn vm-primary" type="button" onClick={() => { localStorage.setItem("vm-cookies", JSON.stringify({ analytics })); setCookies(false); }}>Save preferences</button><button className="vm-btn vm-outline" type="button" onClick={() => setCookies(false)}>Cancel</button></section></div>}
    </div>
  );
}
