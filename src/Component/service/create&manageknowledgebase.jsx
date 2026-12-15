import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import MarketingFooter from "../shared/MarketingFooter";

const toc = [
  ["what", "What is a knowledge base?"],
  ["benefits", "What are the benefits and challenges of a knowledge base?"],
  ["create-guide", "How to Create a Knowledge Base"],
  ["invest", "Investing in Knowledge Base Software"]
];
const blocks = [
  {
    "kind": "p",
    "text": "When 80% of knowledge is tacit, documenting that knowledge becomes critical — especially in a digital world. That’s where a knowledge base comes in."
  },
  {
    "kind": "p",
    "text": "Knowledge bases can benefit your company in various ways, from sharing internal materials to helping customers learn about your product."
  },
  {
    "kind": "template",
    "text": "→ Access Now: Free Knowledge Base Article Template"
  },
  {
    "kind": "p",
    "text": "Learn everything you need to know to set up an effective knowledge base within your organization."
  },
  {
    "kind": "toc"
  },
  {
    "kind": "h2",
    "id": "what",
    "text": "What is a knowledge base?"
  },
  {
    "kind": "p",
    "text": "A knowledge base is a comprehensive online resource that stores verified company information. This information can be internal knowledge which your team can refer to whenever they need to learn more about a specific area or topic. A knowledge base can also be used as a public help center for customers to refer to."
  },
  {
    "kind": "p",
    "text": "With 67% of consumers preferring to solve issues on their own, a knowledge base is essential for communicating critical information about a product, account, or company."
  },
  {
    "kind": "h3",
    "text": "Knowledge Base vs. Wiki"
  },
  {
    "kind": "p",
    "text": "While these terms are often used interchangeably, they’re not synonyms. Let’s dive deeper into each one."
  },
  {
    "kind": "p",
    "text": "A company wiki resembles Wikipedia. It acts as storage for all of the company’s information. Employees can freely share knowledge in written format, review it, and update it if necessary. But unlike Wikipedia, which is accessible to the entire world, a wiki is reserved only for a company’s employees."
  },
  {
    "kind": "p",
    "text": "A knowledge base, on the other hand, is more formal than a wiki and should be used to communicate more concrete information. It includes important company information and processes, such as FAQs, video demos, and product knowledge. And because they’re often customer-facing channels, knowledge bases call for stricter controls when it comes to what data is shared."
  },
  {
    "kind": "visual",
    "text": "Help center example"
  },
  {
    "kind": "h3",
    "text": "When to Use a Knowledge Base or a Wiki"
  },
  {
    "kind": "p",
    "text": "If you’re interested in creating a database for internal team members to share ideas, that’s where a wiki comes in. Wikis are internal databases that are more collaborative in nature. Any employee can contribute to it and write about anything they like — moderation comes after."
  },
  {
    "kind": "p",
    "text": "Since anyone from within the company can share information, new content appears more frequently, as it’s published instantly. However, this comes at a price. Wikis might include content that’s inaccurate or irrelevant."
  },
  {
    "kind": "p",
    "text": "In contrast, knowledge bases are better for sharing information with external stakeholders. The content tends to be more complete, comprehensive, and uniform."
  },
  {
    "kind": "p",
    "text": "New or updated content in a knowledge base must be reviewed by a moderator before going live. While this makes the process slower, it also makes the knowledge base more reliable and authoritative than a wiki."
  },
  {
    "kind": "h2",
    "id": "benefits",
    "text": "What are the benefits and challenges of a knowledge base?"
  },
  {
    "kind": "p",
    "text": "A knowledge base can be a game-changing tool for sharing critical information, support, and best practices with a distributed audience. However, there are also challenges to be aware of if you want to get the most out of your knowledge base."
  },
  {
    "kind": "p",
    "text": "Here are some advantages and potential risks of running a knowledge base, and how to address them."
  },
  {
    "kind": "h3",
    "text": "Knowledge Base Benefits"
  },
  {
    "kind": "h3",
    "text": "1. Single Source of Truth"
  },
  {
    "kind": "p",
    "text": "Knowledge bases make a world of difference when it comes to information discoverability."
  },
  {
    "kind": "p",
    "text": "If you’re setting up an internal knowledge base for employees, your team won’t wonder where they can find answers, nor do they have to worry about conflicting information."
  },
  {
    "kind": "p",
    "text": "For customer-facing databases, help centers act as the single source of truth. Customers don’t have to wonder if the information they’re seeing about a product or their account is accurate. They also don’t need to turn to Google to find the answers when it’s all right there in your organization’s knowledge base."
  },
  {
    "kind": "p",
    "text": "Plus, not everyone within an organization has editing rights, reducing the risk of file duplicates or factual errors."
  },
  {
    "kind": "h3",
    "text": "2. Knowledge Retention"
  },
  {
    "kind": "p",
    "text": "Another impactful benefit of a knowledge base is being able to retain knowledge, specifically within your internal teams."
  },
  {
    "kind": "p",
    "text": "Employees come and go. And as soon as they leave, not only do you lose a great team member, but also all the knowledge they’ve gathered about their role, the product, or processes. It can be a massive setback for the company if you weren’t able to document that employee’s knowledge before they left."
  },
  {
    "kind": "p",
    "text": "If you actively encourage your team members to regularly share their expertise — whether in written or video format — you can retain at least part of that knowledge. This will not only serve your existing employees but also be of great help to new ones."
  },
  {
    "kind": "h3",
    "text": "3. Customer Support"
  },
  {
    "kind": "p",
    "text": "Did you know 81% of customers attempt to take care of support issues themselves before reaching out to a customer representative? Additionally, 77% of customers view companies more positively if they provide self-service options."
  },
  {
    "kind": "p",
    "text": "Since customers are looking for self-service resources, a knowledge base is essential to meet those expectations."
  },
  {
    "kind": "p",
    "text": "Use your knowledge base to build a library of helpful articles. Consider what questions customers have most often and base your articles around the solutions. Your help center articles can cover everything from account settings to product walkthroughs to tips for getting the most out of certain features."
  },
  {
    "kind": "p",
    "text": "Better yet, you can refine your knowledge base articles by collecting feedback. A simple “Was this article helpful?” button could do wonders."
  },
  {
    "kind": "h3",
    "text": "4. Maintaining Consistency"
  },
  {
    "kind": "p",
    "text": "Consistency is about more than unequivocal answers. It’s also about the company image and employee productivity."
  },
  {
    "kind": "p",
    "text": "For internal teams, for example, including an After Action Review library as part of the wider knowledge base helps employees follow company guidelines with a recommended course of action for complex situations. Agents can see how others tackled similar issues while staying aligned with company policy."
  },
  {
    "kind": "h3",
    "text": "5. Better Productivity and Automation"
  },
  {
    "kind": "p",
    "text": "Few things at work are as frustrating as spending hours searching for information. You know it’s somewhere, but you just don’t know exactly where. By keeping knowledge in a single place, you save people from wasting their time searching for information or disturbing their colleagues. This increases team productivity and saves time spent on repetitive tasks."
  },
  {
    "kind": "h3",
    "text": "6. Increased Team Alignment"
  },
  {
    "kind": "p",
    "text": "Not only can a knowledge base aid in customer support as a self-service tool, but it can also be a great way for departments to align."
  },
  {
    "kind": "p",
    "text": "In fact, data from HubSpot found that leaders who say their customer service team is aligned with their sales team are 75% more likely to say their customer service strategy was effective."
  },
  {
    "kind": "p",
    "text": "For example, if sales and customer support collaborate on learning more about their customers, they’ll likely identify questions or concerns they see come up often. They can then pass this information on to product marketing — or whoever manages the company’s help center — so that team can add or update articles that better address customers’ needs."
  },
  {
    "kind": "h3",
    "text": "7. Training Benefits"
  },
  {
    "kind": "p",
    "text": "Knowledge bases can also help you train and onboard new staff."
  },
  {
    "kind": "p",
    "text": "How? You can use content in the knowledge base to supplement traditional on-site training with self-paced guides. Your senior staff members can stay focused on their daily work instead of dedicating several hours or days to training sessions."
  },
  {
    "kind": "p",
    "text": "Using a knowledge base as a training tool is much more seamless than having to call, email, or interrupt more senior colleagues. A simple search of the knowledge base for the information can give new employees the information they need without disrupting workflows."
  },
  {
    "kind": "h3",
    "text": "Knowledge Base Challenges"
  },
  {
    "kind": "p",
    "text": "While the benefits of a knowledge base far outweigh the challenges, being aware of the challenges can help you be proactive about them."
  },
  {
    "kind": "h3",
    "text": "1. Staying Up-to-Date"
  },
  {
    "kind": "p",
    "text": "Since things change at your company over time, you’ll need to continuously check your knowledge base for accuracy. This can be daunting, particularly if you’ve built a massive knowledge ecosystem. If it’s hard to notify the moderator about an outdated resource, there’s a risk that some employees may not do so."
  },
  {
    "kind": "p",
    "text": "The best way to tackle this issue is to schedule regular checkups — for example, once a quarter — where each department checks the validity of articles from their field."
  },
  {
    "kind": "h3",
    "text": "2. Including Enough Information to Support Self-Service"
  },
  {
    "kind": "p",
    "text": "If you want your knowledge base to serve as a self-support tool, it’s important to include sufficient information. It is not a mere FAQ, but thorough documentation walking customers through set-up, usage, and troubleshooting. If your knowledge base is not adequate, customers will still have to call your help line after being frustrated by the lack of information in the knowledge base."
  },
  {
    "kind": "p",
    "text": "To overcome this challenge, someone from a different department can read and follow the instructions you’ve written. They can check for ambiguity, missing steps, and redundancies. Also, record and address any problems about your articles that users flag."
  },
  {
    "kind": "h3",
    "text": "3. Maintaining Security"
  },
  {
    "kind": "p",
    "text": "Maintaining your knowledge base security must be a top priority. As it stores all the key company information, some of which might be confidential, you’ll need to ensure that it doesn’t fall into the wrong hands."
  },
  {
    "kind": "p",
    "text": "When choosing the right platform for your knowledge base, make sure that it’s protected from data leaks and unauthorized access. Then, carefully consider which employees should be granted editing and moderating permissions."
  },
  {
    "kind": "h3",
    "text": "4. Encouraging Employees to Share Knowledge"
  },
  {
    "kind": "p",
    "text": "Certain team members might be reluctant to contribute to your knowledge base. Some may lack the time, while others will be tentative about sharing their expertise."
  },
  {
    "kind": "p",
    "text": "This might not be a huge inconvenience for you as long as they’re available for any ad hoc assistance. But what happens when one of your organization’s key figures leaves the company? Unfortunately, they’ll take all that invaluable, first-hand knowledge with them."
  },
  {
    "kind": "p",
    "text": "That’s why it’s so important to get buy-in from your staff and encourage employees to contribute to your knowledge base from day one."
  },
  {
    "kind": "h2",
    "id": "create-guide",
    "text": "How to Create a Knowledge Base"
  },
  {
    "kind": "h3",
    "text": "Step 1: Choose a knowledge base software."
  },
  {
    "kind": "p",
    "text": "The software you choose to create your knowledge base will become the foundation for this channel, so it’s important to choose the right one for your organization."
  },
  {
    "kind": "p",
    "text": "Before you choose a software, decide what your knowledge base will be used for. For example, do you plan to use it for help center articles or as an internal training database for employees? From there, take a look at the software’s features to see if it’ll work for your organization."
  },
  {
    "kind": "p",
    "text": "HubSpot’s knowledge base software is user-friendly, both for customers and employees. In addition to creating a library of help center articles, you can analyze the performance and engagement of your articles. HubSpot’s knowledge base is also AI-powered and will provide article recommendations based on what customers are looking for."
  },
  {
    "kind": "visual",
    "text": "Knowledge base software preview"
  },
  {
    "kind": "h3",
    "text": "Step 2: Decide what topics you’ll cover."
  },
  {
    "kind": "p",
    "text": "Once you’ve determined whether your knowledge base is for internal content or customer-facing content, decide what topics you’ll cover."
  },
  {
    "kind": "p",
    "text": "If you’re creating an employee knowledge base, you can include topics like onboarding materials, benefits policies, or employee training guides. Or, if you want to create a knowledge base for your sales team, your database can include sales decks, customer data, and marketing collateral."
  },
  {
    "kind": "p",
    "text": "If you’re creating a knowledge base to use for a help center, your articles should be comprehensive. Topics will likely include product tutorials, account set-up, and billing information. Listen to your customers to identify which topics they’ll want to read and make sure your articles answer their questions."
  },
  {
    "kind": "h3",
    "text": "Step 3: Create visuals."
  },
  {
    "kind": "p",
    "text": "The key to creating visuals for your knowledge base is to focus less on how it looks and more on how it helps the customer."
  },
  {
    "kind": "p",
    "text": "The most helpful “how-to” self-service articles include plenty of screenshots. When writing a knowledge base article about a step-by-step process, the visuals should match each step, whether it’s an image, video, or animation of what the screen looks like throughout the process. This helps users understand how to navigate the platform and ensures they follow the instructions correctly."
  },
  {
    "kind": "p",
    "text": "Whether you choose to include product screenshots or video explainers and walkthroughs, make sure your visuals are detailed and current. They should ideally match your current product UI so customers know they’re in the right place."
  },
  {
    "kind": "visual",
    "text": "A help center article using HubSpot’s knowledge base software"
  },
  {
    "kind": "h3",
    "text": "Step 4: Keep it updated."
  },
  {
    "kind": "p",
    "text": "When visiting a help center, one thing that always instills confidence for consumers is seeing a recently updated article. This tells them that the company behind the help center is actively updating its knowledge base to communicate the most up-to-date information."
  },
  {
    "kind": "visual",
    "text": "A recently updated help center article in HubSpot’s knowledge base"
  },
  {
    "kind": "p",
    "text": "When you’re creating your knowledge base, make sure there’s a team dedicated to updating articles on a regular basis. Anytime there’s a product update or new release, updating help center articles should be a top priority."
  },
  {
    "kind": "h3",
    "text": "Step 5: Analyze knowledge base performance."
  },
  {
    "kind": "p",
    "text": "Another key step when creating a knowledge base is to regularly analyze article performance."
  },
  {
    "kind": "p",
    "text": "The primary purpose of a knowledge base is to communicate helpful information and be a central source of truth. To ensure that your content is effective, you need to dig into the insights. Which articles are customers reading the most? How do they rate the content?"
  },
  {
    "kind": "p",
    "text": "HubSpot’s knowledge base software provides insights and customer feedback on which articles they interact with. The data will also let you know how customers rate each article, indicating the topics, writing style, and solutions they found most effective."
  },
  {
    "kind": "h2",
    "id": "invest",
    "text": "Investing in Knowledge Base Software"
  },
  {
    "kind": "p",
    "text": "Knowledge bases boast many benefits, including helping your company retain internal knowledge and making great training databases for employees to reference asynchronously."
  },
  {
    "kind": "p",
    "text": "However, the biggest benefit of a knowledge base is for customer support. Self-service options are essential for today’s customers. They prefer to solve their issues on their own, and knowledge bases help them do that."
  },
  {
    "kind": "p",
    "text": "If you want to provide a supportive channel for your customers, it’s worth investing in a user-friendly, data-backed knowledge base software."
  }
];

export default function CreateManageKnowledgeBase() {
  const [contrast, setContrast] = useState(false);
  const [copied, setCopied] = useState("");
  useEffect(() => { window.scrollTo(0, 0); }, []);
  const copyLink = async () => { try { await navigator.clipboard.writeText(window.location.href); setCopied("Link copied"); } catch { setCopied("Copy the URL from your browser."); } };
  const downloadTemplate = () => {
    const text = "# Knowledge Base Article Template\n\nTitle:\nSubtitle:\nAudience:\nOverview:\nPrerequisites:\nSteps:\nTroubleshooting:\nRelated articles:\nLast updated:\n";
    const url = URL.createObjectURL(new Blob([text], { type: "text/markdown" }));
    const a = document.createElement("a"); a.href = url; a.download = "knowledge-base-article-template.md"; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  return <><div className={`kbr-page kbr-guide${contrast ? " kbr-contrast" : ""}`}>
    <a className="kbr-skip" href="#kbr-guide-content">Skip to content</a>
    <div className="kbr-top"><div className="kbr-shell kbr-nav"><span>English</span><label><input type="checkbox" checked={contrast} onChange={e => setContrast(e.target.checked)} /> High Contrast</label><Link to="/service">Customer Support</Link><Link to="/service">Contact Sales</Link><a href="https://app.hubspot.com/">Log in</a></div></div>
    <header className="kbr-header"><div className="kbr-shell kbr-nav"><Link className="kbr-brand" to="/">HubSpot</Link><a href="https://www.hubspot.com/company">About</a><Link to="/service">Products</Link><Link to="/service">Solutions</Link><a href="https://www.hubspot.com/pricing">Pricing</a><Link to="/knowledgebasesoftware">Resources</Link><Link to="/service" className="kbr-button">Start free or get a demo</Link></div></header>
    <section className="kbr-guide-hero"><div className="kbr-shell"><h1>Creating &amp; Managing a Knowledge Base</h1><p>How to Create, Manage, and Optimize Your Knowledge Base to Improve Customer Success and Happiness</p><button className="kbr-button" type="button" onClick={downloadTemplate}>Download Now: Free Knowledge Base Article Template</button><small>Locally created editable starter template</small></div></section>
    <nav className="kbr-guide-nav" aria-label="Guide sections"><div className="kbr-shell">{toc.map(([id,label]) => <a key={id} href={`#${id}`}>{label}</a>)}</div></nav>
    <div className="kbr-shell kbr-guide-grid"><aside className="kbr-sidebar"><h3>Share this guide</h3><button className="kbr-outline" type="button" onClick={copyLink}>Copy link</button><p role="status">{copied}</p><a href="mailto:?subject=Creating%20a%20Knowledge%20Base">Email</a><h3>Table of Contents</h3>{toc.map(([id,label]) => <a key={id} href={`#${id}`}>{label}</a>)}</aside><article id="kbr-guide-content">
      {blocks.map((b,i) => {
        if (b.kind === "h2") return <h2 id={b.id} key={i}>{b.text}</h2>;
        if (b.kind === "h3") return <h3 key={i}>{b.text}</h3>;
        if (b.kind === "toc") return <div className="kbr-callout" key={i}><h3>Table of Contents</h3><ul>{toc.slice(0,3).map(([id,label]) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}</ul></div>;
        if (b.kind === "template") return <p key={i}><button className="kbr-outline" onClick={downloadTemplate} type="button">{b.text}</button></p>;
        if (b.kind === "visual") return <figure className="kbr-guide-visual" key={i}><div className="kbr-visual-head">Knowledge Base</div><h3>How can we help you?</h3><div className="kbr-visual-search">⌕ Search for articles</div><div className="kbr-three">{["Getting started","Account settings","Troubleshooting"].map(t => <div className="kbr-callout" key={t}>{t}</div>)}</div><figcaption>{b.text} — illustrative preview, not an original screenshot</figcaption></figure>;
        return <p key={i}>{b.text}</p>;
      })}
      <div className="kbr-instructor"><div className="kbr-avatar" aria-hidden="true">AB</div><div><small>Created By</small><h3>Alex Birkett</h3><p>Growth Marketing Manager @ HubSpot (source attribution)</p></div></div>
      <div className="kbr-callout"><h3>Get early access to knowledge base software</h3><p>HubSpot is releasing knowledge base software in 2018. Get notified when it's ready for action.</p><p className="kbr-muted">Historical promotional text from the supplied guide; not a current offer.</p><Link to="/knowledgebasesoftware" className="kbr-button">Explore knowledge base software</Link></div>
    </article></div>
  </div><MarketingFooter /></>;
}
