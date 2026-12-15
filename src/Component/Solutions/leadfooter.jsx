import { Link } from "react-router-dom";
const footerColumns = [
  [
    "Popular Features",
    [
      "All Products and Features",
      "Alchemize Technologies AEO",
      "Free Meeting Scheduler App",
      "Email Tracking Software",
      "AI Content Writer",
      "AI Website Generator",
      "Email Marketing Software",
      "Lead Management Software",
      "AI Prospecting Agent",
      "Free Website Builder",
      "Free Landing Page Builder",
      "Free Online Form Builder",
      "Free Chatbot Builder",
      "Free Live Chat Software",
      "Marketing Analytics",
      "Breeze Assistant",
      "Free Web Hosting"
    ]
  ],
  [
    "Free Tools",
    [
      "See All Free Business Tools",
      "AI Search Grader",
      "AI Search Sensor",
      "Make My Persona",
      "Email Signature Generator",
      "Free Business Templates",
      "Software Comparisons Library",
      "Website Templates",
      "Connector for Claude"
    ]
  ],
  [
    "Company",
    [
      "About Us",
      "Careers",
      "Management Team",
      "Board of Directors",
      "Investor Relations",
      "Blog",
      "Sustainability",
      "Contact Us"
    ]
  ],
  [
    "Customers",
    [
      "Customer Support",
      "Join a Local User Group"
    ]
  ],
  [
    "Partners",
    [
      "All Partner Programs",
      "Solutions Partner Program",
      "Technology Partner Program",
      "Alchemize Technologies for Startups",
      "Affiliate Program"
    ]
  ]
];
const routes = {
  "Alchemize Technologies AEO": "/aeo", "AI Search Grader": "/ai-search-grader",
  "Free Meeting Scheduler App": "/free-meeting-scheduler", "Email Tracking Software": "/free-email-tracking",
  "AI Content Writer": "/aicontentwriter", "Lead Management Software": "/lead-management",
  "AI Prospecting Agent": "/prospecting-agent", "Free Landing Page Builder": "/landingpages",
  "Free Chatbot Builder": "/chatbotbuilder", "Free Live Chat Software": "/livechat",
  "Marketing Analytics": "/marketing-analytics", "Breeze Assistant": "/breezeassistant",
  "Software Comparisons Library": "/compare-aeo-tools"
};
export default function LeadFooter({ prefix = "gl" }) {
  return <footer className={`${prefix}-footer`}><div className={`${prefix}-container`}>
    <div className={`${prefix}-footer-grid`}>{footerColumns.map(([title, items]) => <div className={`${prefix}-footer-column`} key={title}><h3>{title}</h3>{items.map(item => routes[item] ? <Link key={item} to={routes[item]}>{item}</Link> : <span key={item}>{item}</span>)}</div>)}</div>
    <div className={`${prefix}-social`}>{[["Facebook","f"],["Instagram","◎"],["YouTube","▶"],["Twitter","𝕏"],["LinkedIn","in"],["Reddit","◉"],["TikTok","♪"]].map(([name, icon]) => <span key={name} aria-label={name}>{icon}</span>)}</div>
    <div className={`${prefix}-footer-bottom`}><Link className={`${prefix}-footer-logo`} to="/">Alchemize Technologies</Link><p>Copyright © 2026 Alchemize Technologies.</p><div className={`${prefix}-legal-links`}>{["Legal Center","Privacy Policy","Security","Website Accessibility","Manage Cookies"].map(item => <span key={item}>{item}</span>)}</div></div>
  </div></footer>;
}
