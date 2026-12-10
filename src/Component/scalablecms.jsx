import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const imagePath = "/ScalableCMS/";
const brands = ["ClassPass", "World Wildlife Fund", "Calm", "Coca-Cola Northeast", "Randstad"];

const sections = [
  ["Build a beautiful website to grow your business.", "Your website is one of the most important tools you have to engage your audience and grow your business. But a website is much more than just content. It includes forms, live chat, analytics, and more.\n\nAlchemize Technologies makes it simple to create a remarkable business website. Our free CMS software includes a theme library, a drag-and-drop editor, premium cloud hosting, website analytics, and much more. Get everything you need to get your business up and running online, no developer required.", "overview.webp", "Website overview"],
  ["Start building your business website in no time.", "Building a professional website can be tricky without technical knowledge or coding skills. Alchemize Technologies's free CMS tools empower you to build your website quickly and easily with flexible themes, a drag-and-drop page editor, and more. Create a website by yourself, or work with developers for advanced customization.", "visual-editor.webp", "Visual editor"],
  ["Get a truly free CMS.", "Don’t invest time and energy building your website just to find out you only get it for a limited time trial period. Alchemize Technologies's free content management system includes custom domains, premium hosting, and more to grow your presence online. No credit card required.", "domains.webp", "Domains and URLs"],
  ["Understand what’s driving impact.", "When you don’t know how your website is performing, it is difficult to grow your business. Don’t get bogged down with third-party reporting platforms and endless spreadsheets. Our free CMS tools include website analytics at your fingertips to help your business make data-driven decisions to drive growth.", "analytics.webp", "Website analytics"],
  ["Delight your customers with a CMS that integrates across the customer platform.", "Building a website with Alchemize Technologies’s content management tools gives you access to all the features included with Alchemize Technologies’s customer platform. This means you have everything you need to build a website, launch marketing campaigns, capture leads, and follow up with them in one place. Your team saves time with easy-to-use integrated software, and your customers receive delightful experiences every time.", "drag-drop.webp", "Drag-and-drop page editing"]
];

const resources = [
  ["Content Hub Overview", "Learn about our premium content management software, and how you can use these powerful tools to grow your business faster.", "Learn about Content Hub", "/content"],
  ["CMS Training for Marketers", "Get certified in Alchemize Technologies’s CMS, and learn the ins and outs of building a website on Alchemize Technologies.", "Get CMS certified", "/cmstraining"],
  ["Developer Quick Start Guide", "Have a developer? Share this guide with them to get them up and running on the CMS in no time at all.", "Share the developer guide", "/developerquickstartguide"]
];

const faqs = [
  ["What is a free CMS?", "A free content management system is a set of tools you can use to host, build, and manage a website. Many free CMS tools offer entry-level features that get more powerful as you upgrade to premium editions."],
  ["What are the main features of a CMS platform?", "CMS platforms come with everything you need to build and manage a website. This can include tools for content editing, like Alchemize Technologies’s drag-and-drop page editor, and tools for designing the entire look and feel of your website, like our flexible themes. As a SaaS CMS, you’ll also have access to Alchemize Technologies’s premium hosting, providing you with an easy way to get started with your website. A CMS platform will also include tools to help you report on the success of your website, like Alchemize Technologies’s website analytics dashboard."],
  ["What is the difference between a CMS and a CRM?", "Though \"CMS\" and \"CRM\" sound similar, they are not the same thing. A CMS is the platform that enables you to build, edit, and host your website. A CRM (customer relationship management) is software for organizing and connecting with your organization's prospects, leads, and contacts. The best CMS is one that integrates seamlessly with your CRM, allowing you to generate leads and turn those leads into customers all in one place."],
  ["Do I need a developer to use Alchemize Technologies’s free CMS tools?", "Not at all. Thanks to features like our flexible themes and drag-and-drop page editor, you can get started with Alchemize Technologies’s CMS tools without any technical skills. As your website's needs become more advanced, and you want more complex or customized web elements, you can still work with a developer to get the most out of Content Hub and the rest of the Alchemize Technologies customer platform."],
  ["Can I use Alchemize Technologies’s CMS to build an ecommerce website?", "If you’re looking to build an ecommerce website, you have a number of different options with Content Hub. Our payments tool allows qualified US customers to add payment links directly to any website built with Content Hub, making it easy to securely generate revenue off your website.  And, if you’re already using Shopify for your ecommerce store, you can leverage our Shopify integration for a seamless integration between the two platforms."]
];

const features = [
  ["Free Drag-and-Drop Website Builder", "Customize your website with an easy-to-use drag-and-drop website builder.", null],
  ["Website Themes & Templates", "Customize your online presence with pre-built website themes and page templates.", null],
  ["Blog Software", "Publish blog content that drives traffic and conversions with integrated blogging tools.", "/aiblogwriter"],
  ["Free CMS Tools", "Free CMS tools for building a business website that drives traffic, generates leads, and grows revenue.", "/scalablecms"],
  ["Free Web Hosting", "Host your site on a fully managed and optimized infrastructure that scales with you.", null],
  ["Free SSL Certificate", "Secure your content and lead data with standard SSL on all Alchemize Technologies-hosted content.", null],
  ["Custom Domain Connection", "Inspire consumer trust and brand recognition by connecting your custom domain to your website.", null],
  ["Activity Logs", "Protect website performance and security by monitoring what your users change on your website.", null],
  ["Dynamic Content", "Dynamically update content across your website quickly using CRM objects or HubDB.", null],
  ["Calls-to-Action", "Convert visitors into leads with calls-to-action you can personalize, test, and optimize.", null],
  ["Video Hosting", "Embed videos and measure their performance in marketing and customer service collateral.", null],
  ["Free Landing Page Builder", "Create and test beautiful landing pages that generate leads and look great on any device.", "/landingpages"],
  ["List Segmentation", "Create a targeted list of contacts to deliver more personalized marketing campaigns.", "/audience-segments"],
  ["Ads Software", "Create targeted ad campaigns, and see which ads are turning prospects into customers.", "/ads"],
  ["Free Online Form Builder", "Fill your CRM with leads from your website using a powerful online form builder.", null],
  ["Free Newsletter Builder", "Create beautiful, engaging emails and send them to targeted contact lists.", null],
  ["SEO Marketing Software", "Use in-editor SEO recommendations to increase organic search traffic.", "/increaseorganictraffic"],
  ["Free AI Content Generator", "Generate blog posts, website copy, social posts, and more with Alchemize Technologies's AI content generator.", "/aicontentwriter"],
  ["AI Website Generator", "Easily build a website with an AI website generator that creates designs based on simple prompts.", null],
  ["Free Meta Description Generator", "Use AI to generate compelling meta descriptions and titles that boost clickthrough rates in search.", null],
  ["AI Paragraph Rewriter", "Easily generate, edit, and repurpose copy with an AI paragraph rewriter.", null],
  ["User Permissions", "Keep your teams organized and efficient by granting every user access to the right assets.", "/user-permissions"],
  ["Free Chatbot Builder", "Qualify leads, book meetings, provide customer support, and scale one-to-one conversations with chatbots.", "/chatbotbuilder"],
  ["Free Live Chat Software", "Connect with website visitors in real time to convert leads, close deals, and provide support.", "/livechat"],
  ["Case Study Generator", "Publish case studies easily by uploading transcripts or notes to Alchemize Technologies and letting the case study generator do the work.", null],
  ["Podcast Software", "Create and publish podcasts easily to engage your customers.", null]
];

const footerGroups = [
  ["Popular Features", [["All Products and Features", "/"], ["Alchemize Technologies AEO", "/aeo"], ["Free Meeting Scheduler App", "/free-meeting-scheduler"], ["Email Tracking Software", "/free-email-tracking"], ["AI Content Writer", "/aicontentwriter"], ["AI Website Generator", null], ["Email Marketing Software", "/emailmarketingguide"], ["Lead Management Software", "/lead-management"], ["AI Prospecting Agent", "/prospecting-agent"], ["Free Website Builder", null], ["Free Landing Page Builder", "/landingpages"], ["Free Online Form Builder", null], ["Free Chatbot Builder", "/chatbotbuilder"], ["Free Live Chat Software", "/livechat"], ["Marketing Analytics", "/marketing-analytics"], ["Breeze Assistant", "/alchemize-assistant"], ["Free Web Hosting", null]]],
  ["Free Tools", [["See All Free Business Tools", null], ["AI Search Grader", null], ["AI Search Sensor", null], ["Make My Persona", null], ["Email Signature Generator", null], ["Free Business Templates", null], ["Software Comparisons Library", null], ["Website Templates", null], ["Connector for Claude", null]]],
  ["Company", [["About Us", null], ["Careers", null], ["Management Team", null], ["Board of Directors", null], ["Investor Relations", null], ["Blog", null], ["Sustainability", null], ["Contact Us", null]]],
  ["Customers", [["Customer Support", null], ["Join a Local User Group", null]]],
  ["Partners", [["All Partner Programs", null], ["Solutions Partner Program", null], ["Technology Partner Program", null], ["Alchemize Technologies for Startups", null], ["Affiliate Program", null]]]
];

function PageLink({ to, children, className = "" }) {
  return to ? <Link className={className} to={to}>{children}</Link> :
    <span className={`${className} scm-unavailable`} title="Destination not configured">{children}</span>;
}

function Preview({ file, alt, onZoom }) {
  const [failed, setFailed] = useState(false);
  const body = failed ? (
    <div className="scm-placeholder">
      <div className="scm-preview-bar"><i/><i/><i/></div>
      <div className="scm-preview-body"><aside/><div><b/><em/><em/><div className="scm-preview-tiles"><i/><i/><i/></div></div></div>
      <span>{alt}</span>
    </div>
  ) : <img src={`${imagePath}${file}`} alt={alt} onError={() => setFailed(true)} />;
  return onZoom && !failed ? (
    <figure className="scm-figure"><button type="button" onClick={() => onZoom({ file, alt })}>{body}<span>Click to enlarge</span></button></figure>
  ) : <figure className="scm-figure">{body}</figure>;
}

export default function ScalableCMS() {
  const [zoom, setZoom] = useState(null);
  const [contrast, setContrast] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (!zoom) return;
    const close = (e) => { if (e.key === "Escape") setZoom(null); };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [zoom]);

  const buttons = (
    <div className="scm-actions">
      <Link className="scm-btn scm-primary" to="/content">Get started free</Link>
      <Link className="scm-btn scm-outline" to="/content">Get a demo</Link>
    </div>
  );

  function renderSection([title, body, file, alt], reverse = false) {
    return <section key={title} className={`scm-split ${reverse ? "scm-reverse" : ""}`}>
      <div className="scm-copy"><h2>{title}</h2>{body.split("\n\n").map((paragraph, i) => <p key={i}>{paragraph}</p>)}</div>
      <Preview file={file} alt={alt} onZoom={setZoom}/>
    </section>;
  }

  return (
    <div className={`scm-page ${contrast ? "scm-contrast" : ""}`}>
      <a className="scm-skip" href="#scm-main">Skip to content</a>
      <header className="scm-header">
        <div className="scm-top scm-container">
          <span>English</span>
          <button type="button" aria-pressed={contrast} onClick={() => setContrast(v => !v)}>High Contrast</button>
          <PageLink>Customer Support</PageLink><PageLink>Contact Sales</PageLink><PageLink>Log in</PageLink>
        </div>
        <nav className="scm-nav scm-container" aria-label="Main navigation">
          <Link className="scm-brand" to="/">Alchemize Technologies</Link>
          <PageLink>About</PageLink><Link to="/customerplatform">Products</Link>
          <Link to="/smallbuisness">Solutions</Link><Link to="/content">Pricing</Link><PageLink>Resources</PageLink>
          {buttons}
        </nav>
      </header>
      <main id="scm-main">
        <section className="scm-hero">
          <div className="scm-container">
            <div className="scm-breadcrumb"><Link to="/content">Content Hub</Link><span>›</span><span>Free CMS Tools</span></div>
            <div className="scm-split">
              <div className="scm-copy"><h1>Free CMS Tools</h1><p>Build a website for your business with Alchemize Technologies’ free CMS software to drive traffic, generate leads, and grow revenue.</p>{buttons}</div>
              <Preview file="hero.webp" alt="CMS design templates"/>
            </div>
            <div className="scm-benefits">
              {["Get premium cloud hosting and powerful security features", "Modify your site with flexible themes and drag-and-drop editing", "Craft a delightful customer journey with content tools that integrate seamlessly with your Alchemize Technologies customer platform"].map(text => <div key={text}><span aria-hidden="true">✓</span><p>{text}</p></div>)}
            </div>
          </div>
        </section>
        <div className="scm-container">
          {renderSection(sections[0])}
          <section className="scm-trust"><h3>Trusted By</h3><div className="scm-logos">{brands.map((name, i) => <div key={name}><img src={`${imagePath}${["classpass","wwf","calm","cocacola","randstad"][i]}.webp`} alt="" onError={e => {e.currentTarget.hidden = true;}}/><span>{name}</span></div>)}</div></section>
          {sections.slice(1).map((section, i) => renderSection(section, i % 2 === 0))}
        </div>
        <section className="scm-call"><div className="scm-container"><h2>Have questions? Give us a call and we'll walk you through it.</h2><PageLink className="scm-btn scm-outline">Contact Sales</PageLink></div></section>
        <section className="scm-container scm-section"><h2>Related Resources</h2><p>If you’re interested in Alchemize Technologies' free CMS, these related resources may help.</p>
          <div className="scm-resource-grid">{resources.map(([title, desc, action, to], i) => <Link to={to} className="scm-card scm-resource-card" key={title}><Preview file={`resource-${i + 1}.webp`} alt={title}/><div><h3>{title}</h3><p>{desc}</p><span className="scm-link">{action} →</span></div></Link>)}</div>
        </section>
        <section className="scm-faq scm-section"><div className="scm-container"><h2>Frequently Asked Questions</h2><div className="scm-faq-list">{faqs.map(([q,a]) => <details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div></div></section>
        <section className="scm-container scm-section"><h2>Popular Features in Content Hub</h2><p>Free content management tools are available in Content Hub. Explore additional Content Hub features below.</p><div className="scm-feature-grid">{features.map(([title, desc, to]) => <PageLink to={to} className="scm-feature" key={title}><h3>{title}</h3><p>{desc}</p></PageLink>)}</div></section>
      </main>
      <footer className="scm-footer"><div className="scm-container"><div className="scm-footer-grid">{footerGroups.map(([title, items]) => <div key={title}><h3>{title}</h3>{items.map(([name,to]) => <PageLink to={to} key={name}>{name}</PageLink>)}</div>)}</div>
      <div className="scm-social">{["Facebook","Instagram","YouTube","Twitter","LinkedIn","Reddit","TikTok"].map(name => <PageLink key={name}>{name}</PageLink>)}</div>
      <div className="scm-legal"><Link className="scm-brand" to="/">Alchemize Technologies</Link><p>Copyright © 2026 Alchemize Technologies.</p><div>{["Legal Center","Privacy Policy","Security","Website Accessibility"].map(name => <PageLink key={name}>{name}</PageLink>)}</div></div></div></footer>
      {zoom && <div className="scm-modal" role="dialog" aria-modal="true" aria-label={zoom.alt} onClick={() => setZoom(null)}><button type="button" autoFocus aria-label="Close image" onClick={() => setZoom(null)}>×</button><img src={`${imagePath}${zoom.file}`} alt={zoom.alt} onClick={e => e.stopPropagation()}/></div>}
    </div>
  );
}
