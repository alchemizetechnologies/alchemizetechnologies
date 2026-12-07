import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
const title = "What is CRM?";
const meta = "";
const blocks = [
  {
    "kind": "h2",
    "text": "Definition of CRM",
    "id": "section-0"
  },
  {
    "kind": "p",
    "text": "Customer Relationship Management (CRM) is a technology system that helps businesses manage interactions with current and potential customers by organizing, automating, and synchronizing sales, marketing, customer service, and technical support processes."
  },
  {
    "kind": "h3",
    "text": "What is a CRM System?",
    "id": "section-2"
  },
  {
    "kind": "p",
    "text": "Customer Relationship Management (CRM) software centralizes customer data and interactions across all touchpoints in your business. According to Digital Silk, the global CRM market is estimated to reach over $145 billion in 2029, making it one of the largest software categories."
  },
  {
    "kind": "p",
    "text": "A CRM system acts as your business's single source of truth for customer information. It captures every interaction—from the first website visit to post-purchase support—creating a complete picture of each customer relationship. Unlike scattered spreadsheets or disconnected tools, CRM brings everything together in one accessible platform."
  },
  {
    "kind": "h3",
    "text": "Core Components of CRM",
    "id": "section-5"
  },
  {
    "kind": "p",
    "text": "Every CRM system is built on four foundational components:"
  },
  {
    "kind": "p",
    "text": "Contact Management: Store detailed profiles of every lead, prospect, and customer with their complete interaction history"
  },
  {
    "kind": "p",
    "text": "Deal Pipeline: Visualize and track sales opportunities through customizable stages from initial contact to closed deal"
  },
  {
    "kind": "p",
    "text": "Activity Tracking: Automatically log emails, calls, meetings, and notes to maintain comprehensive communication records"
  },
  {
    "kind": "p",
    "text": "Analytics & Reporting: Generate real-time insights on sales performance, team productivity, and revenue forecasts"
  },
  {
    "kind": "h3",
    "text": "How CRM Fits into Business Growth",
    "id": "section-11"
  },
  {
    "kind": "p",
    "text": "CRM systems drive growth by creating predictable, scalable processes. Businesses using CRM report 29% higher sales revenue (AnswerIQ, 2025). This impressive growth comes from multiple factors working together: shorter sales cycles through better lead qualification, higher win rates achieved through personalized engagement at scale, increased customer lifetime value via targeted retention strategies, and data-driven decisions backed by comprehensive analytics. When these elements combine, businesses transform from reactive to proactive, from chaotic to systematic."
  },
  {
    "kind": "p",
    "text": "HubSpot for Growing Teams"
  },
  {
    "kind": "p",
    "text": "Find out how HubSpot helps growing teams close more deals, keep data clean, and get more out of every customer interaction."
  },
  {
    "kind": "p",
    "text": "Learn more"
  },
  {
    "kind": "h2",
    "text": "CRM vs Other Business Tools",
    "id": "section-16"
  },
  {
    "kind": "h3",
    "text": "How is a CRM Different from a CDP or Marketing Automation?",
    "id": "section-17"
  },
  {
    "kind": "p",
    "text": "Understanding the distinction between business tools helps you invest in the right technology:"
  },
  {
    "kind": "table",
    "text": "CRM tool comparison",
    "headers": [
      "Tool Type",
      "Primary Purpose",
      "Key Users",
      "Best For",
      "Data Focus"
    ],
    "rows": [
      [
        "CRM",
        "Manage customer relationships",
        "Sales & Service",
        "Individual interactions & deals",
        "Contact-level data"
      ],
      [
        "CDP",
        "Unify customer data",
        "Marketing & Analytics",
        "Behavioral analysis",
        "Anonymous & known users"
      ],
      [
        "Marketing Automation",
        "Execute campaigns",
        "Marketing",
        "Email & lead nurturing",
        "Campaign performance"
      ],
      [
        "ERP",
        "Run operations",
        "Operations & Finance",
        "Inventory & accounting",
        "Transactional data"
      ],
      [
        "Spreadsheets",
        "Manual tracking",
        "Any small team",
        "Basic lists",
        "Static information"
      ]
    ]
  },
  {
    "kind": "h3",
    "text": "Key Differentiators of CRM",
    "id": "section-25"
  },
  {
    "kind": "p",
    "text": "CRM stands apart through its relationship-centric approach, focusing on building and maintaining customer connections over time rather than just storing data. It's inherently action-oriented, driving next steps and follow-ups to keep deals moving forward. The collaborative nature enables entire teams to work together seamlessly on accounts and deals. Most importantly, CRM is process-driven, enforcing consistent sales and service methodologies that scale with your business."
  },
  {
    "kind": "p",
    "text": "We needed a system that would help us see opportunities sooner and nurture them consistently. HubSpot gave us that — and more."
  },
  {
    "kind": "p",
    "text": "Whitney Summers"
  },
  {
    "kind": "p",
    "text": "Associate and Senior Marketing Manager"
  },
  {
    "kind": "p",
    "text": "DTJ Design"
  },
  {
    "kind": "p",
    "text": "Read the case study"
  },
  {
    "kind": "h2",
    "text": "Choosing and Implementing CRM",
    "id": "section-32"
  },
  {
    "kind": "h3",
    "text": "Who Needs a CRM?",
    "id": "section-33"
  },
  {
    "kind": "p",
    "text": "Every growing business reaches a tipping point where manual tracking becomes unsustainable. You need a CRM if you're experiencing lost opportunities from forgetting to follow up with interested prospects, or if your customer information is scattered across emails, spreadsheets, and sticky notes creating dangerous data silos."
  },
  {
    "kind": "p",
    "text": "Other critical signs include:"
  },
  {
    "kind": "p",
    "text": "Team confusion: Sales reps stepping on each other's toes or duplicating efforts"
  },
  {
    "kind": "p",
    "text": "Scaling challenges: Growth stalling because processes can't keep up with demand"
  },
  {
    "kind": "p",
    "text": "Poor visibility: No clear picture of your sales pipeline or team performance"
  },
  {
    "kind": "h3",
    "text": "When is the Right Time to Adopt a CRM?",
    "id": "section-39"
  },
  {
    "kind": "p",
    "text": "The best time to implement CRM is before you feel overwhelmed. Specific triggers that indicate it's time include managing more than 10 active deals or 50 contacts, hiring your second salesperson, or spending over 2 hours weekly on administrative tasks. If you're losing track of customer conversations or actively planning to scale your business, these are clear signals that manual methods won't sustain your growth."
  },
  {
    "kind": "h3",
    "text": "How Do I Choose a CRM?",
    "id": "section-41"
  },
  {
    "kind": "p",
    "text": "Evaluate CRM platforms across five critical dimensions:"
  },
  {
    "kind": "h3",
    "text": "1. Ease of Use",
    "id": "section-43"
  },
  {
    "kind": "p",
    "text": "The best CRM is one your team will actually use. Look for an intuitive interface that requires minimal training, mobile apps for field access, clean modern design, and logical navigation that makes sense from day one."
  },
  {
    "kind": "h3",
    "text": "2. Scalability",
    "id": "section-45"
  },
  {
    "kind": "p",
    "text": "Your CRM should grow with your business through flexible pricing models, no restrictive limits on contacts or data, advanced features available when needed, and international capabilities for future expansion."
  },
  {
    "kind": "h3",
    "text": "3. Integration Ecosystem",
    "id": "section-47"
  },
  {
    "kind": "p",
    "text": "Pre-built connectors to your existing tools"
  },
  {
    "kind": "p",
    "text": "Open API for custom integrations"
  },
  {
    "kind": "p",
    "text": "Marketplace of add-ons and extensions"
  },
  {
    "kind": "p",
    "text": "Native suite of complementary tools"
  },
  {
    "kind": "h3",
    "text": "4. Support & Resources",
    "id": "section-52"
  },
  {
    "kind": "p",
    "text": "24/7 customer support across multiple channels"
  },
  {
    "kind": "p",
    "text": "Comprehensive knowledge base and documentation"
  },
  {
    "kind": "p",
    "text": "Active user community for peer support"
  },
  {
    "kind": "p",
    "text": "Professional services for complex needs"
  },
  {
    "kind": "h3",
    "text": "5. Total Cost of Ownership",
    "id": "section-57"
  },
  {
    "kind": "p",
    "text": "Consider all costs beyond the sticker price: license fees per user, implementation and setup costs, training requirements, integration expenses, and ongoing maintenance needs."
  },
  {
    "kind": "image",
    "text": "HUBSPOT_shot_34-2"
  },
  {
    "kind": "h3",
    "text": "How Do I Move from Spreadsheets to a CRM?",
    "id": "section-60"
  },
  {
    "kind": "p",
    "text": "Follow this proven migration path for smooth transition:"
  },
  {
    "kind": "p",
    "text": "Week 1: Data Preparation"
  },
  {
    "kind": "p",
    "text": "Audit existing spreadsheets to understand your data"
  },
  {
    "kind": "p",
    "text": "Clean duplicate and outdated information"
  },
  {
    "kind": "p",
    "text": "Standardize formatting across all sources"
  },
  {
    "kind": "p",
    "text": "Map spreadsheet fields to CRM properties"
  },
  {
    "kind": "p",
    "text": "Week 2: System Setup"
  },
  {
    "kind": "p",
    "text": "Import cleaned data in stages (companies → contacts → deals)"
  },
  {
    "kind": "p",
    "text": "Configure pipeline stages to match your process"
  },
  {
    "kind": "p",
    "text": "Set up user permissions and access controls"
  },
  {
    "kind": "p",
    "text": "Connect email and calendar integrations"
  },
  {
    "kind": "p",
    "text": "Week 3: Team Enablement"
  },
  {
    "kind": "p",
    "text": "Train power users first as internal champions"
  },
  {
    "kind": "p",
    "text": "Document new processes and workflows"
  },
  {
    "kind": "p",
    "text": "Create quick-win automations for immediate value"
  },
  {
    "kind": "p",
    "text": "Establish adoption metrics and goals"
  },
  {
    "kind": "p",
    "text": "Common Migration Challenges & Solutions: Deal with dirty data by deduplicating before import. Overcome resistance to change by demonstrating immediate time savings. Manage complex processes by starting simple and iterating based on user feedback."
  },
  {
    "kind": "h3",
    "text": "How Do I Control Who Can See What in the CRM?",
    "id": "section-78"
  },
  {
    "kind": "p",
    "text": "Modern CRMs offer sophisticated permission controls to protect sensitive data while enabling collaboration."
  },
  {
    "kind": "p",
    "text": "User Roles define broad access levels:"
  },
  {
    "kind": "p",
    "text": "Admin: Full system access for configuration"
  },
  {
    "kind": "p",
    "text": "Manager: Team data visibility for coaching"
  },
  {
    "kind": "p",
    "text": "Rep: Own records only for privacy"
  },
  {
    "kind": "p",
    "text": "Read-only: View without editing capabilities"
  },
  {
    "kind": "p",
    "text": "Data Permissions provide granular control through property-level restrictions on sensitive fields, record-level access to specific accounts, team-based segmentation by department, and geographic limitations by territory."
  },
  {
    "kind": "p",
    "text": "Security Best Practices:"
  },
  {
    "kind": "p",
    "text": "Enable two-factor authentication for all users"
  },
  {
    "kind": "p",
    "text": "Conduct regular permission audits quarterly"
  },
  {
    "kind": "p",
    "text": "Track user activity logs for compliance"
  },
  {
    "kind": "p",
    "text": "Implement data retention policies"
  },
  {
    "kind": "h3",
    "text": "How Do I Figure Out if a CRM is Worth the Cost?",
    "id": "section-91"
  },
  {
    "kind": "p",
    "text": "Calculate CRM ROI using both quantifiable returns and soft benefits:"
  },
  {
    "kind": "p",
    "text": "Quantifiable Returns:"
  },
  {
    "kind": "p",
    "text": "Time saved: Hours saved weekly × hourly rate × 52 weeks"
  },
  {
    "kind": "p",
    "text": "Revenue increase: Conversion improvement % × average deal value"
  },
  {
    "kind": "p",
    "text": "Cost reduction: Eliminated tools + efficiency gains"
  },
  {
    "kind": "p",
    "text": "Example ROI Calculation: A single sales rep saving 5 hours weekly at $50/hour over 52 weeks saves $13,000 annually. A 10% conversion improvement on a $500K pipeline generates $50,000 additional revenue. Eliminating 3 redundant tools at $200/month saves $2,400 yearly. Total benefit of $65,400 against a CRM cost of $600 yields an ROI of 10,800%."
  },
  {
    "kind": "p",
    "text": "Soft Benefits include improved customer satisfaction leading to referrals, better team collaboration reducing conflicts, reduced stress from automated workflows, and enhanced professional brand image."
  },
  {
    "kind": "p",
    "text": "Unlock More With Smart CRM"
  },
  {
    "kind": "p",
    "text": "Other CRMs simply store data. HubSpot's Smart CRM understands it. Get the intelligent data foundation your teams need to take the best next action, every time."
  },
  {
    "kind": "p",
    "text": "Learn more"
  },
  {
    "kind": "h2",
    "text": "Essential CRM Features & Setup",
    "id": "section-102"
  },
  {
    "kind": "h3",
    "text": "What's the Basic CRM Setup (Contacts, Companies, Deals)?",
    "id": "section-103"
  },
  {
    "kind": "p",
    "text": "A properly configured CRM includes three foundational elements:"
  },
  {
    "kind": "h3",
    "text": "1. Contacts & Companies",
    "id": "section-105"
  },
  {
    "kind": "p",
    "text": "Contacts represent individual people within your CRM. Each contact record includes basic information like name, email, phone, and title, along with communication preferences and complete interaction history. You can add personal notes and context to remember important details about each relationship."
  },
  {
    "kind": "p",
    "text": "Companies represent the organizations these contacts work for. Company records contain:"
  },
  {
    "kind": "p",
    "text": "Firmographic data (size, industry, location)"
  },
  {
    "kind": "p",
    "text": "All associated contacts in one view"
  },
  {
    "kind": "p",
    "text": "Total account value and potential"
  },
  {
    "kind": "p",
    "text": "Complete engagement history"
  },
  {
    "kind": "h3",
    "text": "2. Deal Pipeline",
    "id": "section-112"
  },
  {
    "kind": "p",
    "text": "Your pipeline visualizes the entire sales journey from first touch to closed deal:"
  },
  {
    "kind": "p",
    "text": "Stages: Customize to match your sales process (e.g., Discovery → Demo → Negotiation → Closed)"
  },
  {
    "kind": "p",
    "text": "Probability: Weight each stage for accurate forecasting"
  },
  {
    "kind": "p",
    "text": "Automation: Trigger tasks and notifications at stage changes"
  },
  {
    "kind": "p",
    "text": "Reporting: Track conversion rates between stages"
  },
  {
    "kind": "h3",
    "text": "3. Activities & Tasks",
    "id": "section-118"
  },
  {
    "kind": "p",
    "text": "Consistent follow-up drives sales success. CRM keeps momentum with automated task creation based on deal stage or time delays. Email and meeting logging happens automatically through integrations. Follow-up reminders ensure nothing gets forgotten, while team members can collaborate through shared notes and activity feeds on each record."
  },
  {
    "kind": "h3",
    "text": "Which Integrations are \"Must-Have\" for Most Teams?",
    "id": "section-120"
  },
  {
    "kind": "p",
    "text": "Integrate Apps"
  },
  {
    "kind": "p",
    "text": "Essential integrations multiply CRM value by connecting your entire tech stack:"
  },
  {
    "kind": "p",
    "text": "Communication Tools"
  },
  {
    "kind": "p",
    "text": "Email providers (Gmail, Outlook) - Auto-log all correspondence"
  },
  {
    "kind": "p",
    "text": "Calendar systems - Sync meetings and availability"
  },
  {
    "kind": "p",
    "text": "Phone/VoIP - Click-to-call and call logging"
  },
  {
    "kind": "p",
    "text": "Productivity Platforms"
  },
  {
    "kind": "p",
    "text": "Document sharing (Google Drive, Dropbox)"
  },
  {
    "kind": "p",
    "text": "Team chat (Slack, Microsoft Teams)"
  },
  {
    "kind": "p",
    "text": "Video conferencing (Zoom, Google Meet)"
  },
  {
    "kind": "p",
    "text": "Business Systems"
  },
  {
    "kind": "p",
    "text": "Accounting software (QuickBooks, Xero)"
  },
  {
    "kind": "p",
    "text": "E-commerce platforms (Shopify, WooCommerce)"
  },
  {
    "kind": "p",
    "text": "Customer support (Zendesk, Intercom)"
  },
  {
    "kind": "p",
    "text": "Marketing Tools"
  },
  {
    "kind": "p",
    "text": "Email marketing platforms"
  },
  {
    "kind": "p",
    "text": "Social media management"
  },
  {
    "kind": "p",
    "text": "Website analytics"
  },
  {
    "kind": "h3",
    "text": "Advanced Features That Scale",
    "id": "section-139"
  },
  {
    "kind": "p",
    "text": "As your business grows, leverage advanced capabilities:"
  },
  {
    "kind": "p",
    "text": "Workflow automation: Eliminate repetitive tasks like data entry and follow-up emails"
  },
  {
    "kind": "p",
    "text": "Lead scoring: Use behavior and demographics to prioritize high-value opportunities"
  },
  {
    "kind": "p",
    "text": "Custom reporting: Build dashboards for any metric that matters to your business"
  },
  {
    "kind": "p",
    "text": "AI assistance: Get intelligent recommendations and predictive insights"
  },
  {
    "kind": "p",
    "text": "HubSpot"
  },
  {
    "kind": "p",
    "text": "Ready to see these features in action?"
  },
  {
    "kind": "p",
    "text": "HubSpot's CRM checks every box on this list and more. With an integrated CRM that connects your essential business tools together, you can unlock more growth. Try it for free, no credit card required."
  },
  {
    "kind": "p",
    "text": "Get started free"
  },
  {
    "kind": "p",
    "text": "Get a demo"
  },
  {
    "kind": "h2",
    "text": "Why HubSpot CRM?",
    "id": "section-150"
  },
  {
    "kind": "image",
    "text": "HUBSPOT_shot_35_0183"
  },
  {
    "kind": "h3",
    "text": "The HubSpot Difference",
    "id": "section-152"
  },
  {
    "kind": "p",
    "text": "HubSpot CRM stands apart with a unique philosophy: powerful doesn't mean complicated, and business growth shouldn't be held back by software limitations."
  },
  {
    "kind": "p",
    "text": "Forever Free, Actually Free"
  },
  {
    "kind": "p",
    "text": "Unlimited users at no cost"
  },
  {
    "kind": "p",
    "text": "Up to 1 million contacts included"
  },
  {
    "kind": "p",
    "text": "Core features never expire"
  },
  {
    "kind": "p",
    "text": "No credit card required to start"
  },
  {
    "kind": "p",
    "text": "All-in-One Platform"
  },
  {
    "kind": "p",
    "text": "Unlike cobbled-together solutions requiring multiple vendors, HubSpot provides native integration between marketing, sales, and service hubs. Unified customer data flows across all tools automatically. The consistent user experience reduces training time while maintaining a single source of truth for all customer data."
  },
  {
    "kind": "p",
    "text": "Built for How You Work"
  },
  {
    "kind": "p",
    "text": "Set up in minutes, not months"
  },
  {
    "kind": "p",
    "text": "Intuitive interface teams actually use"
  },
  {
    "kind": "p",
    "text": "Powerful automation without complexity"
  },
  {
    "kind": "p",
    "text": "Scales from startup to enterprise"
  },
  {
    "kind": "h3",
    "text": "Customer Success Metrics",
    "id": "section-166"
  },
  {
    "kind": "p",
    "text": "Real results from real businesses demonstrate HubSpot's impact:"
  },
  {
    "kind": "p",
    "text": "\"Unifying our data in HubSpot transformed how we operate. What used to take multiple systems and spreadsheets is now a single, shared view"
  },
  {
    "kind": "p",
    "text": "—empowering every team to move faster, act smarter, and deliver better outcomes.\" - Matthew Ruxton, Manager at Ignite Reading"
  },
  {
    "kind": "p",
    "text": "After 6 months, HubSpot customers:"
  },
  {
    "kind": "p",
    "text": "Generate 3x more leads"
  },
  {
    "kind": "p",
    "text": "Close 94% more deals closed"
  },
  {
    "kind": "p",
    "text": "Increase ticket resolution rate by 57%"
  },
  {
    "kind": "p",
    "text": "Source: HubSpot's 2025 ROI Report"
  },
  {
    "kind": "h3",
    "text": "Getting Started is Simple",
    "id": "section-175"
  },
  {
    "kind": "p",
    "text": "Sign up free in under 2 minutes"
  },
  {
    "kind": "p",
    "text": "Import contacts with our migration wizard"
  },
  {
    "kind": "p",
    "text": "Connect email for automatic logging"
  },
  {
    "kind": "p",
    "text": "Invite your team and start collaborating"
  },
  {
    "kind": "p",
    "text": "See results from day one"
  }
];
const faqs = [
  [
    "What is CRM software?",
    "Software for organizing customer information and interactions."
  ],
  [
    "What is a CRM system used for on a daily basis?",
    "Tracking contacts, deals, activities, and follow-ups."
  ],
  [
    "What are the benefits of a CRM?",
    "Centralized information, collaboration and more consistent processes."
  ],
  [
    "What is the difference between CRM and other business software?",
    "CRM focuses on customer relationships; other systems focus on campaigns, operations or analytics."
  ],
  [
    "How long does CRM implementation take?",
    "It depends on data migration, configuration and training."
  ],
  [
    "How do I ensure my team actually uses the CRM?",
    "Train users, simplify workflows, and track adoption."
  ],
  [
    "How much does CRM cost?",
    "Cost depends on plan, seats and implementation."
  ],
  [
    "Why should CRMs replace spreadsheets?",
    "CRM provides shared records, automation and activity history."
  ]
];
const knowledge = false;
const product = true;
const related = [];
const footer = [["Popular Features", ["All Products and Features", "HubSpot AEO", "Free Meeting Scheduler App", "Email Tracking Software", "AI Content Writer", "AI Website Generator", "Email Marketing Software", "Lead Management Software", "AI Prospecting Agent", "Free Website Builder", "Free Landing Page Builder", "Free Online Form Builder", "Free Chatbot Builder", "Free Live Chat Software", "Marketing Analytics", "Breeze Assistant", "Free Web Hosting"]], ["Free Tools", ["See All Free Business Tools", "AI Search Grader", "AI Search Sensor", "Make My Persona", "Email Signature Generator", "Free Business Templates", "Software Comparisons Library", "Website Templates", "Connector for Claude"]], ["Company", ["About Us", "Careers", "Management Team", "Board of Directors", "Investor Relations", "Blog", "Sustainability", "Contact Us"]], ["Customers", ["Customer Support", "Join a Local User Group"]], ["Partners", ["All Partner Programs", "Solutions Partner Program", "Technology Partner Program", "HubSpot for Startups", "Affiliate Program"]]];

export default function Crm() {
 const [contrast,setContrast]=useState(false), [query,setQuery]=useState(""), [position,setPosition]=useState(0), [feedback,setFeedback]=useState(""), [notice,setNotice]=useState(""), [expanded,setExpanded]=useState(false);
 useEffect(()=>{window.scrollTo(0,0);},[]);
 useEffect(()=>{const close=e=>{if(e.key==='Escape')setNotice("");};window.addEventListener('keydown',close);return()=>window.removeEventListener('keydown',close);},[]);
 const toc=blocks.filter(b=>b.kind==='h2');
 const hits=query.trim()?blocks.map((b,i)=>b.text.toLowerCase().includes(query.trim().toLowerCase())?i:-1).filter(i=>i>=0):[];
 const jump=delta=>{if(!hits.length)return;const n=(position+delta+hits.length)%hits.length;setPosition(n);document.getElementById('crr-block-'+hits[n])?.scrollIntoView({behavior:'smooth',block:'center'});};
 const linkMap={"Manually create records":"/contactmanagement","Understand the import tool":"/crmimport","Connect and use HubSpot data sync":"/datasync"};
 const cta=<Link className="crr-btn" to="/fullyintegratedsmartcrm">Get started free</Link>;
 return <main className={`crr-page ${contrast?'crr-contrast':''}`}>
 <a className="crr-skip" href="#crr-article">Skip to content</a>
 <header className="crr-header"><div className="crr-wrap crr-top"><label>Language <select aria-label="Language"><option>English</option></select></label><label><input type="checkbox" checked={contrast} onChange={e=>setContrast(e.target.checked)}/> High Contrast</label>{knowledge?<a href="https://app.hubspot.com/login">Go to my account</a>:<><a href="https://help.hubspot.com/">Customer Support</a><a href="https://app.hubspot.com/login">Log in</a></>}<a href="https://www.hubspot.com/products/get-demo">Get a demo</a></div><div className="crr-wrap crr-nav"><Link className="crr-brand" to="/">HubSpot {knowledge?'Knowledge Base':product?'':'Blogs'}</Link><nav>{(knowledge?['Help Center','Documentation','Training','Community','Blogs']:product?['About','Products','Solutions','Pricing','Resources']:['Blogs','Topics','Insights','Products']).map(t=><button type="button" key={t} onClick={()=>setNotice(t+': destination not connected in this demo.')}>{t} ▾</button>)}</nav>{cta}</div></header>
 {knowledge&&<div className="crr-banner">Upcoming support closure (ET): On Tuesday, December 8th, our phone support will be closed from 7:00 AM to 7:00 PM in observance of a regional holiday. However, our Chat and Email will remain available. Premium Support subscribers will continue to have 24/7 access to all support channels.</div>}
 <div className="crr-wrap crr-crumb"><Link to="/">Home</Link> › <Link to="/fullyintegratedsmartcrm">{knowledge?'Knowledge Base / Get Started':product?'HubSpot Free CRM':'Sales'}</Link> › {title}</div>
 <section className={product?'crr-hero':'crr-wrap crr-title'}>{product?<div className="crr-wrap crr-hero-grid"><div><p>HubSpot Free CRM</p><h1>{title}</h1><p>Discover how CRM software transforms customer relationships into business growth. From understanding core features to choosing the right platform, get everything you need to make an informed decision.</p>{cta} <a className="crr-outline" href="https://www.hubspot.com/products/get-demo">Get a demo</a></div><div className="crr-image" role="img" aria-label="Customer journey illustration placeholder"/></div>:<><h1>{title}</h1><p>{meta}</p></>}</section>
 {product&&<nav className="crr-tabs crr-wrap">{toc.map(b=><a key={b.id} href={'#'+b.id}>{b.text}</a>)}<a href="#crr-related">Related Resources</a><a href="#crr-faq">FAQs</a></nav>}
 {!knowledge&&!product&&<section className="crr-wrap crr-promo"><div className="crr-image" role="img" aria-label="CRM software screenshot placeholder"/><div><h2>FREE CRM SOFTWARE</h2><p>CRM software from startup to enterprise.</p>{cta}</div></section>}
 <div className={`crr-wrap crr-layout ${product?'crr-product-layout':''} ${knowledge?'crr-kb-layout':''}`}>
 {!product&&<aside className="crr-side"><h3>Table of Contents</h3>{toc.map(b=><a key={b.id} href={'#'+b.id}>{b.text}</a>)}{faqs.length>0&&<a href="#crr-faq">Frequently Asked Questions</a>}<h3>Related {knowledge?'content':'Reading'}</h3>{related.map(t=><p key={t}>{t}</p>)}<Link to="/fullyintegratedsmartcrm">← Back to Smart CRM</Link></aside>}
 <article id="crr-article" className="crr-article">
 {knowledge&&<div className="crr-search"><label htmlFor="crr-search-input">Search this article</label><input id="crr-search-input" value={query} onChange={e=>{setQuery(e.target.value);setPosition(0);}} placeholder="Search this article"/><small>{hits.length?`${position+1} / ${hits.length}`:'0 / 0'}</small><button disabled={!hits.length} onClick={()=>jump(-1)}>Previous</button><button disabled={!hits.length} onClick={()=>jump(1)}>Next</button></div>}
 {blocks.map((b,i)=>{const cls=hits.includes(i)?'crr-hit':'';const id='crr-block-'+i;return <div key={i} id={id} className={cls}>{b.kind==='h2'?<h2 id={b.id}>{b.text}</h2>:b.kind==='h3'?<h3 id={b.id}>{b.text}</h3>:b.kind==='image'?<figure><div className="crr-image" role="img" aria-label={b.text}/><figcaption>{b.text}</figcaption></figure>:b.kind==='table'?<div className="crr-table-wrap"><table><thead><tr>{b.headers.map(t=><th key={t}>{t}</th>)}</tr></thead><tbody>{b.rows.slice(0,expanded?b.rows.length:5).map((r,j)=><tr key={j}>{r.map((c,k)=><td key={k}>{c}</td>)}</tr>)}</tbody></table>{b.rows.length>5&&<button className="crr-btn" onClick={()=>setExpanded(v=>!v)}>{expanded?'Show fewer rows':'View all rows'}</button>}</div>:<p>{linkMap[b.text]?<Link to={linkMap[b.text]}>{b.text}</Link>:b.text}</p>}{knowledge&&b.text.startsWith('Check my import file')&&<Link className="crr-btn" to="/alchemize-assistant">Try it in Breeze</Link>}</div>})}
 {product&&<section id="crr-related"><h2>Related Resources</h2><div className="crr-cards">{[['Free CRM Software','Unify your customer data on one platform.','/fullyintegratedsmartcrm'],['Integrate Your Tech Stack','Connect your essential business tools.','/app-marketplace'],['Set Up Your HubSpot CRM Database','Learn about the main components of CRM.','/crmdatabase']].map(([t,d,path])=><article key={t}><div className="crr-image" role="img" aria-label={t}/><h3><Link to={path}>{t}</Link></h3><p>{d}</p><Link to={path}>Learn more →</Link></article>)}</div><h2>Maximize Value With HubSpot’s Free CRM</h2><p>HubSpot's platform combines CRM, marketing, sales, and service tools in one powerful solution.</p>{cta}</section>}
 {faqs.length>0&&<section id="crr-faq"><h2>{product?'Frequently Asked Questions':'Frequently Asked Questions About CRM Integration Tools'}</h2>{faqs.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>}
 {knowledge?<section className="crr-feedback"><h3>Was this article helpful?</h3>{['Yes','No'].map(v=><button key={v} onClick={()=>setFeedback(v)}>{v}</button>)}{feedback&&<p>Feedback selected: {feedback}. This demo does not submit feedback.</p>}<p>This form is used for documentation feedback only.</p></section>:!product&&<section className="crr-feedback"><h3>Don't forget to share this post!</h3><button onClick={async()=>{try{await navigator.clipboard.writeText(window.location.href);setNotice('Link copied');}catch{setNotice('Copy the address from your browser.');}}}>Copy article link</button><a href={'https://www.linkedin.com/sharing/share-offsite/?url='+encodeURIComponent(window.location.href)} target="_blank" rel="noreferrer">LinkedIn</a></section>}
 {!product&&<div className="crr-related"><h2>Related content</h2><Link to="/crm">What is CRM?</Link><Link to="/crmdatabase">Manage your CRM database</Link><Link to="/crmintegration">What is CRM integration?</Link></div>}</article></div>
 <footer className="crr-footer"><div className="crr-wrap crr-footer-grid">{!knowledge&&footer.map(([heading,items])=><section key={heading}><h3>{heading}</h3>{items.map((t,i)=><button key={i} onClick={()=>setNotice(t+': destination not connected in this demo.')}>{t}</button>)}</section>)}</div><div className="crr-wrap crr-footer-bottom"><Link to="/">HubSpot</Link><p>Copyright © 2026 HubSpot, Inc.</p><a href="https://legal.hubspot.com/legal-stuff">Legal Stuff</a> · <a href="https://legal.hubspot.com/privacy-policy">Privacy Policy</a> · <button onClick={()=>setNotice('Cookie settings are not connected in this demo.')}>Manage Cookies</button></div></footer>
 {notice&&<div className="crr-overlay" onClick={()=>setNotice('')}><section role="dialog" aria-modal="true" aria-label="Information" onClick={e=>e.stopPropagation()}><p>{notice}</p><button autoFocus onClick={()=>setNotice('')}>Close</button></section></div>}
 </main>;
}
