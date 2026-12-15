import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../../index.css";

const steps = [
  {
    "title": "1. Define the goals and metrics for your team.",
    "paragraphs": [
      "One of the first things to consider when running a successful help desk is what \"successful\" means to your organization. Support teams can easily get bloated, tax resources, and frustrate customers if left without a strategy and direction.",
      "First, understand exactly what level of customer service you're currently providing customers and where your gaps are. This can give you a vision for how your help desk can enhance the customer experience for your organization.",
      "Then, decide exactly how you'll implement for those goals and measure the success of your implementation. Response rate, first time resolution, and net promoter score are all examples of customer success metrics that can give you insight into how well your operations are functioning."
    ]
  },
  {
    "title": "2. Use software that's easy and accessible.",
    "paragraphs": [
      "Help desk management software can streamline how your customer support team receives and responds to requests. Help desk software may include options for ticketing, knowledge bases, and CRM integration.",
      "Keep in mind that you hired your support team for their empathy, communication, and problem-solving skills. Your help desk software should be simple enough that each of your team members should be able to learn and use it with ease, regardless of existing technical aptitude."
    ]
  },
  {
    "title": "3. Don't create an entirely new process.",
    "paragraphs": [
      "When investing in help desk software, some companies consider throwing out their original processes and starting from scratch. While this can be enticing, doing so will waste time as you'll have to completely re-train your service reps. Additionally, this can become confusing for customers who are used to your existing system.",
      "Instead of changing your entire process, use the help desk to simplify and improve your current system. This will let your agents refocus their time on quality conversations with customers, rather than learning a new workflow."
    ]
  },
  {
    "title": "4. Centralize necessary information.",
    "paragraphs": [
      "Some support tickets can require multiple touch points, and there's not always a guarantee that the customer will work with the same rep throughout the process. That's why it's extremely important to be able to see all past conversations in a centralized location to enable your reps to pick up where the previous rep left off.",
      "In addition, you want to centralize your resources as well so that reps can find documentation related to the ticket quickly and easily. Categories of assets should be gathered in a single location (such as a knowledge base) with a specific organization system and/or search feature."
    ]
  },
  {
    "title": "5. Direct reps to write detailed ticket notes.",
    "paragraphs": [
      "Active listening is a core part of providing excellent customer service. As they practice this skill, they should also be thinking about how the information they gather is documented for the other reps on the team and the organization at large. Otherwise, that active listening goes out the window once the ticket changes hands, causing frustration for both the customer and the next rep down the line.",
      "After all, having a centralized repository is only useful if the information is good. Support ticket notes should:",
      "Restate the question or issue",
      "Outline the customer's goals",
      "Provide additional context on blockers",
      "Indicate the priority level",
      "Confirm what action items are associated with the ticket"
    ]
  },
  {
    "title": "6. Design any client-facing help desk features based on user experience.",
    "paragraphs": [
      "User experience is the overall emotions, attitudes, and experiences a person has while using a product or service. Designing for user experience means creating products and services that provide meaningful experiences for your users -- typically with a simple, engaging interface and an efficient process for achieving goals."
    ]
  },
  {
    "title": "7. Implement what you learn from your customers.",
    "paragraphs": [
      "Similarly, your help desk should be based on the needs and desires of customers. Your agents should regularly collect customer feedback, asking them what they like and dislike about the help desk. Making changes based on customer feedback ensures a stronger user experience and improves customer satisfaction.",
      "Also, be sure to pay attention to what kinds of questions people ask, what grievances they have most about your product/service, and other insights from your customer service efforts. These insights can lead to product/service improvements as well as efficiency improvements to your support operation."
    ]
  },
  {
    "title": "8. Grow and expand slowly.",
    "paragraphs": [
      "Every company wants to grow. However, if you grow too fast, you're more likely to crash and burn. This is because your organization might not be able to support a massive increase in workload without having resources to manage them.",
      "Instead, focus on growing through smaller projects. Each team member can plan these projects based on developments they'd like to see in the organization. Not only do these projects give agents something to work on outside of their day-to-day responsibilities, but they also help build a stronger, more well-rounded organization."
    ]
  },
  {
    "title": "9. Automate what you can.",
    "paragraphs": [
      "Automation can improve the efficiency of your support department by eliminating or reducing effort on manual or tedious tasks.",
      "For example, you can easily automate updates on service requests through emails or a ticketing system. This keeps customers in the loop so they know your team is hard at work and will update them as soon as their problem is solved. Not only does this save time for the rep, but it also reduces the number of emails made by the customer. They'll trust your rep will get back to them so don't have to continuously reach out for more information.",
      "Features such as canned responses and templates can also reduce time spent in repetitive conversations but still give the customer the attention they need as they're walked through their concern."
    ]
  },
  {
    "title": "10. Use routing to improve efficiency.",
    "paragraphs": [
      "With the right help desk software, you have the capability to automatically route tickets to the correct contact within a department. This can reduce confusion about who's working on what, and eliminate \"collisions\" where multiple reps unknowingly respond to the same issue."
    ]
  },
  {
    "title": "11. Treat every customer interaction as a ticket.",
    "paragraphs": [
      "Every customer interaction is important. Therefore every interaction should result with a new service ticket. This not only helps your team keep track of open cases, but it also provides your business with up-to-date information about your customers. You'll know every problem they've had with your company, making it easier to provide personalized and proactive customer service.",
      "Additionally, this best practice should extend to the communication medium as well. Whether it's an email, phone call, in-person conversation, social media message, alert, or online request, each incoming message should be processed as a new ticket. This is one of the core fundamentals for creating an omni-channel experience."
    ]
  },
  {
    "title": "12. Personalize where possible.",
    "paragraphs": [
      "Knowledge base articles, automation tools, and canned responses or templates are helpful for efficiency. At the same time, customers crave the personal touch. It's possible that the individual you're helping already reviewed your knowledge base or needs clarification on the process.",
      "Always address the customer by name during interactions, understand exactly what they need, and identify whether the resources you provide are able to meet that need."
    ]
  },
  {
    "title": "13. Prioritize transparency with customers.",
    "paragraphs": [
      "Your team should prioritize transparency with customers. Being honest and straightforward builds customer rapport and enhances your relationship with your customer base. Help desk software helps you double-down on transparency by improving the communication process between your reps and customers."
    ]
  }
];
const software = [
  {
    "name": "HubSpot",
    "paragraphs": [
      "HubSpot's help desk software includes a one-stop dashboard where you can enter, adjust, and track customer tickets. Features like ticket automation, routing, and prioritization create a more efficient, organized process that leaves no room for forgotten or misplaced tickets. The help desk can process tickets from a variety of sources, such as online forms, live chat, and email.",
      "The software also includes a knowledge base feature where agents can produce articles, documents, and FAQ pages that are indexed in search engines. Having this information publicly available helps customers find solution without having to reach out to your customer service team. You can also integrate HubSpot products with hundreds of apps, such as Zapier, Eventbrite, SurveyMonkey, and WordPress."
    ],
    "price": "Price: Free",
    "image": "hubspot.webp"
  },
  {
    "name": "Freshdesk",
    "paragraphs": [
      "Freshdesk has a shared inbox so reps can easily view, assign, prioritize, and merge tickets. Its omnichannel system supports phone, email, live chat, website, and social media.",
      "The self-service portal is great for both employees and customers. Customers can communicate with other users via community forums and browse articles on the knowledge base. Freshdesk integrates with several types of apps, such as productivity, CRM, e-commerce, file sharing, issue tracking, surveys, and more."
    ],
    "price": "Price: Free",
    "image": "freshdesk.webp"
  },
  {
    "name": "Kayako",
    "paragraphs": [
      "Beyond ticket creation and automation, Kayako offers a full view of the customer's journey including prior purchases, inquiries, and issues. Kayako can receive tickets from email, live chat, phone, Twitter, Facebook, and self-service.",
      "The self-service portal includes articles that can be rated and reviewed by customers, so agents can improve existing content and add new articles when needed. The software can also be integrated with apps such as Facebook, LinkedIn, and Slack."
    ],
    "price": "Price: $15/month",
    "image": "kayako.webp"
  }
];
const intro = [
  "Your help desk is the center of your customer service team. It helps your business provide customer-centric service through automating and organizing their daily workflow. By supplying employees with the tools they need to quickly answer questions, your company creates a more powerful service cycle.",
  "However, your help desk can only do so much. With information coming in through multiple channels, you need to have a system in place to keep your help desk running smoothly. After all, optimizing your help desk software is the key to maximizing its benefit to your company.",
  "With this in mind, take a look at the section below for some best practices you can use when managing a help desk."
];
const conclusion = "The key to running a help desk and choosing help desk software is to keep your customers in mind. Understanding how you can provide them with an amazing experience will drive your support strategy. From there, following the above best practices and using help desk software can help you stay on track with your metrics and goals.";
const author = "Swetha Amaresan is a Senior Coordinator on the Paramount Global Kids & Family Program Marketing Team. Her professional experience includes Peacock project management, the NBCUniversal Page Program, and the HubSpot Blog. Her expertise in global program marketing, influencer marketing, project management, and the media industry, coupled with her lifelong passion for writing, has helped her provide HubSpot readers with real-world marketing anecdotes and advice. Swetha lives in Manhattan and enjoys reading murder mystery novels, going to the gym, and singing Taylor Swift songs in her free time.";

const related = ["The Top 18 Help Desk Metrics and Best Practices", "Top 15 free web-based help desk software & ticketing systems", "Customer service software for enterprises: Best options that scale with growth"];
const footer = {"Popular Features": ["All Products and Features", "Email Tracking Software", "AI Content Writer", "Lead Management Software", "Free Live Chat Software"], "Free Tools": ["AI Search Grader", "Make My Persona", "Free Business Templates", "Website Templates"], Company: ["About Us", "Careers", "Management Team", "Blog", "Contact Us"], Customers: ["Customer Support", "Join a Local User Group"], Partners: ["Solutions Partner Program", "Technology Partner Program", "Affiliate Program"]};
function Promo() {
  return <section className="kh-promo"><h2>Free Help Desk & Ticketing Software</h2><p>Keep track of customer requests in one unified help desk that connects to your CRM database.</p><ul>{["Provide personalized, AI-powered support to your customers", "Save time, reduce errors, and streamline service processes", "Improve rep efficiency & time to resolution", "And more!"].map(item => <li key={item}>{item}</li>)}</ul><Link className="kh-btn" to="/deskworkspace">Get started free</Link></section>;
}
export default function KeysHelpDesk() {
  const [contrast, setContrast] = useState(false);
  const [search, setSearch] = useState("");
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const copy = async () => { try { await navigator.clipboard.writeText(window.location.href); setCopied(true); setCopyError(false); } catch { setCopyError(true); } };
  return <div className={`kh-page ${contrast ? "kh-contrast" : ""}`}>
    <a className="kh-skip" href="#kh-article">Skip to content</a>
    <header className="kh-header"><div className="kh-container kh-top"><span>English</span><button onClick={() => setContrast(v => !v)} aria-pressed={contrast}>High Contrast</button><a href="https://app.hubspot.com/">Log in</a></div><div className="kh-container kh-nav"><Link className="kh-brand" to="/">Alchemize Blogs</Link><nav><a href="#kh-steps">Topics</a><a href="#kh-software">Insights</a><Link to="/service">Products</Link></nav><form action="https://blog.hubspot.com/search" method="get"><input name="q" type="search" aria-label="Search blog" placeholder="Search blog" value={search} onChange={e=>setSearch(e.target.value)}/><button type="submit">Search</button></form><Link className="kh-btn" to="/deskworkspace">Get started free</Link></div></header>
    <main className="kh-container" id="kh-article"><div className="kh-breadcrumb"><Link to="/">Home</Link> › <Link to="/service">Service</Link> › <Link to="/deskworkspace">Help Desk</Link></div>
    <div className="kh-heading"><span>Customer Support</span><h1>Help Desk Management: 13 Key Steps to Follow for Success</h1><p>By: Swetha Amaresan · Updated: 05/14/25</p></div>
    <div className="kh-hero"><img src="/KeysHelpDesk/hero.webp" alt="Email interface and help desk communications"/><div className="kh-hero-promo"><small>FREE HELP DESK & TICKETING SOFTWARE</small><h2>Get started with HubSpot's free Help Desk & Ticketing software.</h2><Link className="kh-btn" to="/deskworkspace">Get Free Help Desk Software</Link></div></div>
    <div className="kh-layout"><aside className="kh-sidebar"><h3>Related Reading</h3>{related.map(title=><a key={title} href={`https://blog.hubspot.com/search?q=${encodeURIComponent(title)}`} target="_blank" rel="noreferrer">{title}</a>)}<h3>Table of contents</h3>{steps.map((step,i)=><a key={i} href={`#kh-step-${i+1}`}>{step.title}</a>)}<a href="#kh-software">Help Desk Management Software</a></aside>
    <article className="kh-article">{intro.map(p=><p key={p}>{p}</p>)}<Link className="kh-inline-cta" to="/deskworkspace">Get Started with HubSpot's Help Desk Software for Free →</Link><div id="kh-steps">{steps.map((step,i)=><React.Fragment key={step.title}><section id={`kh-step-${i+1}`}><h2>{step.title}</h2>{step.paragraphs.map((p,j)=>i===4 && j>=2 ? null : <p key={j}>{p}</p>)}{i===4 && <ul>{step.paragraphs.slice(2).map(p=><li key={p}>{p}</li>)}</ul>}</section>{i===1 && <Promo/>}</React.Fragment>)}</div>
    <section id="kh-software"><h2>Help Desk Management Software</h2><p>Finding the right software can help your team implement these best practices. Here are three options from the original article.</p><Promo/>{software.map((item,i)=><section key={item.name}><h3>{i+1}. {item.name}</h3>{item.paragraphs.slice(0,1).map(p=><p key={p}>{p}</p>)}<img className="kh-software-image" src={`/KeysHelpDesk/${item.image}`} alt={`${item.name} help desk dashboard`} loading="lazy"/><small>Source: {item.name}</small>{item.paragraphs.slice(1).map(p=><p key={p}>{p}</p>)}<p><strong>{item.price}</strong> (as listed in the original article)</p></section>)}</section><p>{conclusion}</p><p><a href="https://blog.hubspot.com/service">Customer First Templates</a></p><p><em>Editor's note: This post was originally published in July 2019 and has been updated for comprehensiveness.</em></p><section className="kh-author"><h3>Author: Swetha Amaresan</h3><p>{author}</p></section><div className="kh-share"><strong>Don't forget to share this post!</strong><button onClick={copy}>{copied ? "Copied!" : "Copy link"}</button>{copyError && <span>Copy the URL from your address bar.</span>}</div></article></div></main>
    <footer className="kh-footer"><div className="kh-container"><div className="kh-footer-grid">{Object.entries(footer).map(([title,items])=><div key={title}><h3>{title}</h3>{items.map(item=><a key={item} href={`https://www.hubspot.com/search?q=${encodeURIComponent(item)}`}>{item}</a>)}</div>)}</div><div className="kh-footer-bottom"><Link to="/">Alchemize Technologies</Link><p>Copyright © 2026 Alchemize Technologies.</p><a href="https://legal.hubspot.com/">Legal Center</a><a href="https://legal.hubspot.com/privacy-policy">Privacy Policy</a></div></div></footer>
  </div>;
}
