import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const intro = [
  "Customer loyalty (NPS) surveys measure how likely your customers are to recommend your company to other people. Customers rate your company on a scale of 0 to 10, then answer a follow-up question based on their score. Send this type of survey through email, or display it on any web page that has the Alchemize Technologies tracking code installed.",
  "For example, Sprocket Supply Co., an eCommerce company selling sustainable office supplies, emails a loyalty survey to customers 30 days after their first order. When a customer gives a score of 6 or lower, a workflow creates a task for the support team to follow up. When a customer gives a score of 9 or higher, a workflow sends an email asking for a product review.",
  "To measure how satisfied customers are with a specific interaction instead, learn how to create customer satisfaction surveys."
];
const sections = [
  {
    "title": "Create a customer loyalty survey",
    "blocks": [
      [
        "notice",
        "Subscription required Service Hub Professional or Enterprise is required to create customer loyalty surveys."
      ],
      [
        "notice",
        "Seats required An assigned Service Hub seat is required to create customer loyalty surveys."
      ],
      [
        "notice",
        "Permissions required Service Access with Feedback surveys Edit permissions is required to create, edit, and delete customer loyalty surveys."
      ],
      [
        "notice",
        "Permissions required Marketing Access permissions, including Edit and Publish access to the Email tool, are required to send customer loyalty surveys with email."
      ],
      [
        "p",
        "In your Alchemize Technologies account, click More, then navigate to Service > Feedback Surveys. If More doesn't appear in your account, navigate to Service > Feedback Surveys directly."
      ],
      [
        "li",
        "In the upper right, click Create survey."
      ],
      [
        "li",
        "In the left sidebar, click Customer loyalty, then click Next."
      ],
      [
        "p",
        "Select a delivery method:"
      ],
      [
        "li",
        "Email: send the survey to your contacts by email. Contacts don't need to be set as marketing contacts to receive an email survey."
      ],
      [
        "li",
        "Web page: display the survey on your site where customers regularly visit. The Alchemize Technologies tracking code must be installed."
      ],
      [
        "li",
        "In the upper right, click Create."
      ]
    ]
  },
  {
    "title": "Customize survey settings and appearance",
    "blocks": [
      [
        "p",
        "The settings on the Survey tab depend on your delivery method. Email surveys include sender, subject line, and greeting settings, while web page surveys include a position on the page. Both include language, company name, and theme settings."
      ],
      [
        "h",
        "Customize an email survey"
      ],
      [
        "li",
        "On the Survey tab, in the sidebar editor, click the Survey language dropdown menu and select a language."
      ],
      [
        "li",
        "To show your company name in the survey question, enter the company name in the Company name field."
      ],
      [
        "li",
        "To set your company's website, enter the URL in the Company URL field."
      ],
      [
        "li",
        "To choose who the survey comes from, click the From name dropdown menu and select a name, then click the From address dropdown menu and select an email address. Any user's name and email address in your account is available."
      ],
      [
        "li",
        "To write the email subject, enter text in the Subject line field. To add a personalization token, click Personalization token. For example, replace the default subject line, Hey, how are we doing?, with How'd we do on your order, [First name]?"
      ],
      [
        "li",
        "To set the office address in the email footer, click the Advanced settings section, then click the dropdown menu and select an address."
      ],
      [
        "li",
        "To change the text at the top of the survey, click to the Email body section, then enter text in the Greeting field."
      ],
      [
        "li",
        "To style the survey, click to expand the Theme section:"
      ],
      [
        "li",
        "To add an image, toggle the Featured image switch on."
      ],
      [
        "li",
        "To set the theme color, select a default color, enter a hexadecimal value, or click the color picker."
      ],
      [
        "li",
        "In the preview on the right, review the survey, then click the Feedback tab to continue customizing the survey."
      ],
      [
        "h",
        "Customize a web page survey"
      ],
      [
        "li",
        "On the Survey tab, in the sidebar editor, click the Survey language dropdown menu and select a language."
      ],
      [
        "li",
        "To show your company name in the survey question, enter the company name in the Company name field."
      ],
      [
        "li",
        "To choose where the survey appears on the page, click the Position section, then select an option (e.g., Slide-in callout left). For example, Sprocket Supply Co. selects Slide-in box right so the survey doesn't cover the order summary on the left side of its page."
      ],
      [
        "li",
        "To set the theme color, click the Theme section, then select a default color, enter a hexadecimal value, or click the color picker."
      ],
      [
        "li",
        "In the preview on the right, review the survey, then click the Feedback tab to continue customizing the survey."
      ]
    ]
  },
  {
    "title": "Customize feedback questions",
    "blocks": [
      [
        "p",
        "Customize the feedback questions displayed after customers select a score. Each score range has its own feedback question:"
      ],
      [
        "li",
        "0 - 6 Detractors: customers who are unlikely to recommend your company."
      ],
      [
        "li",
        "7 - 8 Passive: customers who are neutral."
      ],
      [
        "li",
        "9 - 10 Promoters: customers who are likely to recommend your company."
      ],
      [
        "li",
        "To customize the feedback questions:"
      ],
      [
        "li",
        "On the Feedback tab, in the sidebar editor, click a score range tab (e.g., 0–6 Detractors)."
      ],
      [
        "li",
        "To change the feedback question, update the question text. For example, Sprocket Supply Co. asks detractors, What could we improve about your order or our products?"
      ],
      [
        "li",
        "Repeat the steps for the other score ranges."
      ],
      [
        "li",
        "In the preview on the right, review the feedback question for each score range, then click the Thank you tab."
      ],
      [
        "p",
        "The Feedback tab is displayed with the score range options including Detractors, Passive, and Promotors. Each score range has a Follow-up question field that can be customized."
      ]
    ]
  },
  {
    "title": "Customize the thank you message",
    "blocks": [
      [
        "p",
        "Customize the message displayed to customers after they submit their score. Each score range (0–6 Detractors, 7–8 Passive, and 9–10 Promoters) has its own response message."
      ],
      [
        "li",
        "To customize the thank you message:"
      ],
      [
        "li",
        "On the Thank you tab, in the sidebar editor, click a score range tab (e.g., 9–10 Promoters)."
      ],
      [
        "li",
        "To add an image to the message, toggle the Featured image switch on. To replace the image, click Replace."
      ],
      [
        "li",
        "To describe the image, enter text in the Alt text field."
      ],
      [
        "li",
        "To change the heading above the message, enter text in the Header text field."
      ],
      [
        "li",
        "To set the thank you message, enter text in the Body text field. For example, Sprocket Supply Co. thanks promoters and asks them to leave a product review."
      ],
      [
        "li",
        "Repeat the steps for the other score ranges."
      ],
      [
        "li",
        "In the preview on the right, review each thank you message, then click the Recipients tab for an email survey, or the Targeting tab for a web page survey."
      ]
    ]
  },
  {
    "title": "Choose recipients and targeting",
    "blocks": [
      [
        "p",
        "Choose which contacts receive the survey, when and where it's delivered, and how often. For email surveys, click the Recipients tab. For web page surveys, click the Targeting tab."
      ],
      [
        "h",
        "Choose who receives the survey"
      ],
      [
        "li",
        "On the Recipients tab (email) or the Targeting tab (web page), in the Choose who you want to survey section, select which contacts receive the survey:"
      ],
      [
        "li",
        "Became a customer date: contacts who became a customer more than 30 days ago. This is the default filter."
      ],
      [
        "li",
        "Contact criteria: contacts who meet filter criteria based on contact, company, deal, ticket, and survey response properties."
      ],
      [
        "li",
        "Static contact segments: contacts in a static segment."
      ],
      [
        "li",
        "If you selected Contact criteria, click Create criteria, then set up the criteria:"
      ],
      [
        "li",
        "To choose which contacts receive the survey, on the Criteria tab, click Add filter, then add contact properties or associated object properties. For example, Sprocket Supply Co. adds a filter for contacts whose Recent deal close date is Last week."
      ],
      [
        "li",
        "To survey contacts who already meet the criteria in an email survey, click the Options tab, then toggle the Do you want to include existing contacts? switch on."
      ],
      [
        "li",
        "To send another email survey to contacts who were already surveyed, toggle the Do you want to resurvey contacts? switch on, then select the conditions that trigger a resurvey."
      ],
      [
        "li",
        "In the bottom left, click Apply."
      ],
      [
        "li",
        "If you selected Static contact segments, click the Send to dropdown menu and select a segment. For example, Sprocket Supply Co. selects a segment of wholesale customers."
      ],
      [
        "notice",
        "Please note:"
      ],
      [
        "li",
        "The survey uses a cloned version of the static segment you select. If you update the original segment after you publish the survey, the changes aren't included in the survey."
      ],
      [
        "li",
        "After the survey is sent, you can't change the segment selection."
      ],
      [
        "li",
        "To confirm how many contacts the survey will reach, review the Estimated recipients count for email surveys or the Estimated audience count for web page surveys."
      ],
      [
        "h",
        "Choose when to send an email survey"
      ],
      [
        "li",
        "On the Recipients tab, in the When section, select when to send the survey:"
      ],
      [
        "li",
        "When the recipient meets the criteria: send the survey as soon as a contact meets the criteria."
      ],
      [
        "li",
        "Add delay: wait before sending the survey once a contact meets the criteria. For example, Sprocket Supply Co. adds a delay so customers receive the survey after their order arrives."
      ],
      [
        "h",
        "Choose where and when a web page survey appears"
      ],
      [
        "li",
        "On the Targeting tab, in the Where section, click the Website URL dropdown menu and select a website URL or query parameter, then click the is all pages dropdown menu and select a condition. For example, Sprocket Supply Co. targets its order confirmation page."
      ],
      [
        "li",
        "To target more pages, click Add rule."
      ],
      [
        "li",
        "To exclude pages or query parameters, click Add exclusion rule."
      ],
      [
        "li",
        "To show the survey on mobile devices, select the Show survey on small screen sizes checkbox."
      ],
      [
        "li",
        "To choose when the survey appears, in the When section, select an option:"
      ],
      [
        "li",
        "[#] seconds after the web page loads: enter the number of seconds to wait after the page loads. A minimum of 2 seconds is recommended."
      ],
      [
        "li",
        "On 50% page scroll: show the survey after a visitor scrolls halfway down the page."
      ],
      [
        "h",
        "Set how often the survey is sent or shown"
      ],
      [
        "li",
        "On the Recipients tab (email) or the Targeting tab (web page), in the Frequency section, select an option:"
      ],
      [
        "li",
        "Recurring: send or show the survey again after a set period. Click the dropdown menu and select how often."
      ],
      [
        "li",
        "One off: send or show the survey once."
      ],
      [
        "notice",
        "Please note:"
      ],
      [
        "li",
        "If you select Recurring, contacts must meet the survey criteria every time the survey is sent or shown."
      ],
      [
        "li",
        "If a contact dismisses the survey without completing it, the survey reappears after 14 days, then at the interval you selected."
      ],
      [
        "li",
        "To continue, click the Automation tab."
      ]
    ]
  },
  {
    "title": "Set up survey automation",
    "blocks": [
      [
        "p",
        "Choose who is notified about survey responses, send reminders, and set up follow-up actions."
      ],
      [
        "h",
        "Set up notifications and campaigns"
      ],
      [
        "li",
        "On the Automation tab, in the Who gets notified about new survey responses? section, click the Add users or teams dropdown menu and select the users and teams to receive email and in-app notifications for new responses."
      ],
      [
        "li",
        "To only send notifications for responses that include comments, select the Only send notifications for survey responses that contain comments checkbox."
      ],
      [
        "li",
        "To track the survey in a marketing campaign, in the Campaigns section, click the Select campaigns dropdown menu and select one or more campaigns."
      ],
      [
        "h",
        "Send a reminder for an email survey"
      ],
      [
        "li",
        "On the Automation tab, to remind customers to complete the survey, toggle the Send survey reminder email switch on."
      ],
      [
        "p",
        "Click the Schedule a reminder dropdown menu and select how many days after the survey is sent to resend it."
      ],
      [
        "notice",
        "Please note: if you turn on the reminder after you publish a survey, the reminder only applies to newly enrolled contacts. Contacts who already received the survey don't receive the reminder."
      ],
      [
        "h",
        "Automate follow-up actions"
      ],
      [
        "li",
        "On the Automation tab, in the Automate your follow-up actions section, click Create workflow in the column for the score range you want to automate: 0–6 Detractors, 7–8 Passives, or 9-10 Promoters."
      ],
      [
        "li",
        "Select the actions to automate, or click See more to view other actions. For example, Sprocket Supply Co. creates a workflow for 0–6 Detractors that creates a task for the support team, and a workflow for 9–10 Promoters that sends an email asking for a product review. Learn more about workflow actions."
      ],
      [
        "notice",
        "Please note: customer loyalty survey workflows don't appear in the workflows tool (Automation > Workflows). Edit these workflows only from the Automation tab of the survey."
      ]
    ]
  },
  {
    "title": "Preview and publish the survey",
    "blocks": [
      [
        "p",
        "Preview and test the survey before you publish it. After you publish, the survey is live."
      ],
      [
        "h",
        "Preview and test the survey"
      ],
      [
        "li",
        "To see how the survey appears on desktop, tablet, and mobile, in the upper right, click the Actions dropdown menu and select Preview."
      ],
      [
        "li",
        "To send yourself an email survey or view a web page survey on a test page, click the Actions dropdown menu and select Test survey."
      ],
      [
        "h",
        "Publish the survey"
      ],
      [
        "li",
        "In the upper right, click Review and Publish."
      ],
      [
        "li",
        "To take the survey live, click Publish."
      ]
    ]
  }
];

function ArticleBlocks({ blocks }) {
  const nodes = [];
  for (let i = 0; i < blocks.length; i++) {
    const [kind, text] = blocks[i];
    if (kind === "li") {
      const start = i;
      const items = [text];
      while (blocks[i + 1]?.[0] === "li") items.push(blocks[++i][1]);
      nodes.push(<ul key={start}>{items.map((item, j) => <li key={j}>{item}</li>)}</ul>);
    } else if (kind === "h") nodes.push(<h3 key={i}>{text}</h3>);
    else if (kind === "notice") nodes.push(<aside key={i} className="dr-notice">{text}</aside>);
    else nodes.push(<p key={i}>{text}</p>);
  }
  return nodes;
}

function SurveyPreview() {
  const [score, setScore] = useState(null);
  return <div className="dr-survey-preview">
    <span className="dr-kicker">Illustrative NPS survey preview</span>
    <h3>How likely are you to recommend our company?</h3>
    <div className="dr-score-row">{Array.from({length: 11}, (_, i) => <button type="button" key={i} className={score === i ? "dr-score selected" : "dr-score"} aria-pressed={score === i} onClick={() => setScore(i)}>{i}</button>)}</div>
    <div className="dr-score-labels"><span>Not at all likely</span><span>Extremely likely</span></div>
    {score !== null && <div className="dr-notice" aria-live="polite"><strong>{score <= 6 ? "Detractors" : score <= 8 ? "Passive" : "Promoters"}</strong><p>{score <= 6 ? "What could we improve about your order or our products?" : "Example follow-up question can be customized in the Feedback tab."}</p></div>}
  </div>;
}

export default function CustomerLoyalitySurvey() {
  const [query, setQuery] = useState("");
  const [feedback, setFeedback] = useState("");
  useEffect(() => { window.scrollTo(0, 0); }, []);
  const matches = sections.map((section, i) => ({section, i})).filter(({section}) => JSON.stringify(section).toLowerCase().includes(query.trim().toLowerCase()));
  return <div className="dr-page">
    <main className="dr-wrap dr-doc-layout" id="dr-article">
      <article className="dr-article"><p className="dr-crumb"><Link to="/service">Knowledge Base</Link> / <Link to="/service">Service</Link> / <Link to="/feedbackmanagement">Feedback Surveys</Link></p><h1>Create and conduct customer loyalty surveys</h1><p className="dr-muted">Last updated: November 9, 2026</p><div className="dr-notice"><strong>Available with any of the following subscriptions, except where noted:</strong><p>Service Hub · Professional, Enterprise</p><strong>Seats required</strong></div>
      {intro.map((text,i) => <p key={i}>{text}</p>)}<p><Link to="/customersatisfactionsurvey">Learn how to create customer satisfaction surveys →</Link></p><p className="dr-muted">Adapted from the supplied Alchemize Technologies documentation. Product requirements and setup instructions describe the original reference; they are not verified Alchemize Technologies functionality.</p>
      {matches.map(({section,i}) => <section key={section.title} id={`dr-section-${i}`} className="dr-section"><h2>{section.title}</h2><ArticleBlocks blocks={section.blocks}/>{i===2 && <SurveyPreview/>}</section>)}
      {!matches.length && <p>No matching sections.</p>}
      <section className="dr-feedback"><h2>Was this article helpful?</h2><div className="dr-actions">{["Yes","No"].map(value=><button key={value} type="button" className="dr-btn dr-outline" aria-pressed={feedback===value} onClick={()=>setFeedback(value)}>{value}</button>)}</div><p aria-live="polite">{feedback ? `You selected ${feedback}. Feedback is local to this preview.` : "This form is used for documentation feedback only."}</p></section>
      <section className="dr-section"><h2>Related content</h2><p>New to Alchemize Technologies? Use these guides to get started.</p><p><Link to="/customerserviceguide">Guide to Customer Service Software →</Link></p><p><Link to="/superchargingservicehub">Supercharging Service Hub through Integrations →</Link></p><p><Link to="/driveretention">Back to Drive Retention →</Link></p></section></article>
      <aside className="dr-sidebar"><div className="dr-side"><label htmlFor="dr-search">Search this article</label><input id="dr-search" placeholder="Search the Knowledge Base" value={query} onChange={e=>setQuery(e.target.value)}/><p className="dr-muted" aria-live="polite">{query ? `${matches.length} / ${sections.length} sections` : "Search by keyword"}</p></div><nav className="dr-side" aria-label="Table of contents"><h3>Table of contents</h3>{matches.map(({section,i})=><a key={i} href={`#dr-section-${i}`}>{section.title}</a>)}</nav></aside>
    </main><footer className="dr-footer"><div className="dr-wrap"><Link to="/" className="dr-brand">Alchemize Technologies</Link><p>Copyright © 2026 Alchemize Technologies.</p><p>Legal Stuff · Privacy Policy · Manage Cookies</p></div></footer>
  </div>;
}
