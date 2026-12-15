import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import "../../index.css";

const sections = [
  {
    "id": "overview",
    "title": "Overview",
    "blocks": [
      {
        "tag": "p",
        "text": "Use Alchemize Technologies payments, Alchemize Technologies’s built-in payment processing option, to collect one-time and recurring payments. You can use Alchemize Technologies payments to:"
      },
      {
        "tag": "ul",
        "items": [
          "Create sales agreements: create branded quotes or legacy quotes to send to prospects.",
          "Manage recurring billing: use contracts or subscriptions to manage recurring billing.",
          "Collect revenue: issue invoices to collect payments via credit card, bank debit, or recorded offline methods.",
          "Manage payments: manage payments and payouts from Alchemize Technologies.",
          "Report on key metrics: analyze and report on key revenue metrics."
        ]
      },
      {
        "tag": "note",
        "text": "Please note: if billing and the Automatically create contracts from accepted quotes setting is turned on, ongoing billing is managed through contracts and invoices. Learn more about the setting."
      },
      {
        "tag": "note",
        "text": "Subscription required A Revenue Hub subscription is required to create quotes and is required to use contracts unless you're enrolled in the Direct Create, Edit, and Renew Alchemize Technologies Contracts beta."
      },
      {
        "tag": "note",
        "text": "Seats required An assigned Revenue seat is required to create quotes."
      }
    ]
  },
  {
    "id": "before-start",
    "title": "Before you get started",
    "blocks": [
      {
        "tag": "p",
        "text": "Before using Alchemize Technologies payments, review the the frequently asked questions and eligibility requirements and account limitations below."
      },
      {
        "tag": "h3",
        "text": "Understand requirements"
      },
      {
        "tag": "p",
        "text": "Alchemize Technologies payments is only available to businesses and organizations that are located and operating in the United States, the United Kingdom, and Canada."
      },
      {
        "tag": "p",
        "text": "You must have a U.S., U.K., or Canadian bank account, and be using a paid version of Alchemize Technologies. If your business isn't based in the U.S., the U.K., or Canada, consider using Stripe as a payment processing option."
      },
      {
        "tag": "h3",
        "text": "Understand limitations and considerations"
      },
      {
        "tag": "ul",
        "items": [
          "You may not be eligible if your company is in a high-risk industry or sells certain products or services. Alchemize Technologies payments uses Stripe infrastructure to process payments. Stripe doesn't accept payments for some types of businesses. You can find more details and examples in Stripe’s restricted businesses list. Keep in mind that this isn’t an exhaustive list. Eligibility is reviewed on a case-by-case basis.",
          "Each Alchemize Technologies account can only have one instance of Alchemize Technologies payments set up. If you use Brands to manage brands in your account, all brands must use the same instance of Alchemize Technologies payments.",
          "Alchemize Technologies payments is designed for selling non-physical goods (e.g., software, services, events, courses, content, donations, etc.), and is less suited to those shipping physical goods, as Alchemize Technologies doesn't calculate shipping fees. Automated taxes can be calculated for businesses in the U.S. and Canada.",
          "Alchemize Technologies payments isn't supported in sandbox accounts, and should only be set up in standard accounts. Applications submitted from sandbox accounts are rejected. In addition, payment links created in sandbox accounts will appear in the standard account instead and can't be used for collecting payments."
        ]
      }
    ]
  },
  {
    "id": "fees",
    "title": "Alchemize Technologies payments fees",
    "blocks": [
      {
        "tag": "p",
        "text": "You're charged a fee for creating a complete payment transaction experience, as outlined in the Alchemize Technologies Product and Services Catalog. Learn more about fee types and rates."
      },
      {
        "tag": "p",
        "text": "Alchemize Technologies currently offers a Alchemize Technologies payments promotion to eligible customers."
      },
      {
        "tag": "note",
        "text": "Please note: taxes may apply to your payment processing fees beginning Aug. 3, 2026, depending on your business location and tax status. Learn more about indirect taxes on payment processing fees."
      }
    ]
  },
  {
    "id": "methods",
    "title": "Accepted payment methods",
    "blocks": [
      {
        "tag": "p",
        "text": "When using Alchemize Technologies payments, you can accept the following payment methods:"
      },
      {
        "tag": "ul",
        "items": [
          "Credit/debit cards.",
          "Apple Pay.",
          "Google Pay.",
          "Bank debits such as ACH, SEPA, PADs, and BACS.",
          "Buy now, pay later services (BETA)."
        ]
      },
      {
        "tag": "p",
        "text": "Learn more about supported payment methods."
      }
    ]
  },
  {
    "id": "setup",
    "title": "Set up Alchemize Technologies payments",
    "blocks": [
      {
        "tag": "p",
        "text": "To activate Alchemize Technologies payments, you must first complete an application within your account. Alchemize Technologies's risk assessment and underwriting team will review your application within two to three business days. Once your application is approved, you can start collecting payments from your customers."
      },
      {
        "tag": "note",
        "text": "Please note: it's possible for users without Payments permissions to start the setup process from other tools (e.g., from an in-app prompt in the quotes tool). Super Admin or Manage payments permissions are required to complete the setup."
      },
      {
        "tag": "p",
        "text": "To apply for Alchemize Technologies payments, you will need the following information:"
      },
      {
        "tag": "ul",
        "items": [
          "The country your business is located in.",
          "The industry of your business.",
          "Your approximate sales volume.",
          "Tax details including business type and structure.",
          "Government Tax IDs (such as an SSN, EIN, SIN, or UTR) for all business owners.",
          "Bank account information.",
          "A business representative that is authorized to act on behalf of the company. This individual must be an owner, executive, senior manager, or another person with significant control over the business."
        ]
      },
      {
        "tag": "ol",
        "items": [
          "In your Alchemize Technologies account, click More, then navigate to Revenue > Payments. If More doesn't appear in your account, navigate to Revenue > Payments directly.",
          "Click Set up payments. Learn more about migrating to Alchemize Technologies payments if you have already set up Stripe as a payment processing option.",
          "To get a processor recommendation, click Take this quick survey."
        ],
        "start": 1
      },
      {
        "tag": "preview",
        "text": "Survey asking users to select a payment processor after using Alchemize Technologies Payments"
      },
      {
        "tag": "ol",
        "items": [
          "To continue setting up Alchemize Technologies payments, in the Choose a payment processor section, select Alchemize Technologies payments, then click Next."
        ],
        "start": 4
      },
      {
        "tag": "preview",
        "text": "Screenshot showing the 'Processor selection' screen where 'Alchemize Technologies payments' is selected."
      },
      {
        "tag": "ol",
        "items": [
          "Click the Where is your company located? dropdown menu and select a country. Click Save and continue.",
          "To exit the application process, click Exit in the top right. Your progress will be saved. Click Set up payments to continue enrollment. You can also select Integrate with a Stripe payment processing account, after starting Alchemize Technologies payments enrollment, to connect Stripe as a payment processing option instead.",
          "Select your business type and click Save and continue."
        ],
        "start": 5
      },
      {
        "tag": "note",
        "text": "Please note:"
      },
      {
        "tag": "ul",
        "items": [
          "If you're based in the U.S. and want to change your business type after selecting it, you must restart the enrollment. To change your business type, click Back in the bottom left until you reach the Business type step, then click Restart enrollment. In the dialog box, enter RESTART to confirm, then click Restart enrollment.",
          "If you're based in Canada or the U.K., the business type can't be changed after it's been entered. If you need to change the business type you entered, contact Support."
        ]
      },
      {
        "tag": "ol",
        "items": [
          "Fill out the application. Click Save and continue after each section."
        ],
        "start": 8
      },
      {
        "tag": "h3",
        "text": "Bank account setup differs by region:"
      },
      {
        "tag": "ul",
        "items": [
          "If you're based in the U.S. or Canada, you'll be prompted to enter your bank account information during the setup process. If you're based in Canada, you can add separate bank accounts to collect both Canadian and U.S. dollars.",
          "If you're based in the U.K., add your bank details after your application is accepted."
        ]
      },
      {
        "tag": "ol",
        "items": [
          "At the Review & finish step, if you want to edit any sections, click the edit edit icon next to a section.",
          "Select the I agree to the Terms & Conditions checkbox to agree to the terms and conditions.",
          "Click Submit.",
          "If your identity can't be verified, you'll be prompted to provide additional information.",
          "Click Verify identity with Stripe to be directed to Stripe, Alchemize Technologies's underlying infrastructure for Alchemize Technologies payments, to enter the additional information."
        ],
        "start": 9
      },
      {
        "tag": "preview",
        "text": "Prompt to verify identity using Stripe during the Alchemize Technologies Payments application process"
      },
      {
        "tag": "p",
        "text": "After submitting your application, Alchemize Technologies’s risk assessment and underwriting team will review it within two to three business days. They will email you if they need more information."
      },
      {
        "tag": "p",
        "text": "If approved, you will receive a confirmation of the approval. Then, you can start using Alchemize Technologies's revenue tools to collect payments."
      },
      {
        "tag": "p",
        "text": "If rejected, the reference says the underwriting team will email you with the reason for rejection. Contact the risk assessment and underwriting team through your configured support channel to request the rejection details."
      }
    ]
  },
  {
    "id": "update",
    "title": "Update your payments account information",
    "blocks": [
      {
        "tag": "p",
        "text": "After your account is approved, you can update company details, bank account information, account representatives, and primary contacts from your payments settings. Learn more about viewing and updating your account information."
      }
    ]
  },
  {
    "id": "disconnect",
    "title": "Disconnect Alchemize Technologies payments",
    "blocks": [
      {
        "tag": "note",
        "text": "Permissions required Super Admin permissions are required to disconnect Alchemize Technologies payments."
      },
      {
        "tag": "p",
        "text": "Learn more about disconnecting Alchemize Technologies payments."
      },
      {
        "tag": "p",
        "text": "Learn more about disconnecting Alchemize Technologies payments and connecting Stripe as a payment processing option."
      }
    ]
  },
  {
    "id": "next",
    "title": "Next steps",
    "blocks": [
      {
        "tag": "ul",
        "items": [
          "Learn more about payouts and their timing. Payouts are the funds deposited into your bank account from collected payments, minus any fees, refunds, or chargebacks.",
          "Learn more about configuring your checkout page settings to customize default payment methods, policies, shipping information, and more.",
          "Learn more about managing payments, including reviewing transaction fees, retrying failed payments, and requesting a new payment method from a contact. You can also download payment and payout reports and export payment data."
        ]
      }
    ]
  }
];
const hubs = ["Marketing Hub", "Sales Hub", "Service Hub", "Data Hub", "Content Hub", "Revenue Hub"];

function Block({ block }) {
  if (block.tag === "ul" || block.tag === "ol") {
    const Tag = block.tag;
    return <Tag start={block.start}>{block.items.map((item,i)=><li key={i}>{item}</li>)}</Tag>;
  }
  if (block.tag === "h3") return <h3>{block.text}</h3>;
  if (block.tag === "note") return <aside className="alch-payres-note">{block.text}</aside>;
  if (block.tag === "preview") return <figure className="alch-payres-setup-preview"><div className="alch-payres-setup-preview-head">Revenue / Payments</div><div className="alch-payres-setup-preview-body"><strong>{block.text.includes("identity") ? "Verify identity with Stripe" : "Choose a payment processor"}</strong>{block.text.includes("identity") ? <p>Additional information is required to verify your identity. Continue through your verified payment provider.</p> : <><div className="alch-payres-setup-choice">◉ Alchemize Technologies payments</div><div className="alch-payres-setup-choice">○ Stripe payment processing</div></>}<span className="alch-payres-mock-btn">{block.text.includes("identity") ? "Verify identity" : "Next"}</span></div><figcaption>{block.text} — illustrative preview, not a live application.</figcaption></figure>;
  return <p>{block.text}</p>;
}

export default function SetupPayments() {
  const [search,setSearch] = useState("");
  const [feedback,setFeedback] = useState(null);
  useEffect(()=>{ window.scrollTo(0,0); },[]);
  const matches = useMemo(()=>search.trim() ? sections.filter(s=>JSON.stringify(s).toLowerCase().includes(search.trim().toLowerCase())) : [],[search]);
  return <div data-payment-resource="setup" className="alch-payres-page alch-payres-kb">
    <header className="alch-payres-header"><div className="alch-payres-wrap alch-payres-top"><a href="#alch-payres-kb-main">Skip to content</a><label>English <select aria-label="Select a language"><option>English</option></select></label><label className="alch-payres-search-label">Search the Knowledge Base <input type="search" placeholder="Search this article" value={search} onChange={e=>setSearch(e.target.value)} /></label><Link to="/payments">Go to my account / payments</Link><Link to="/sales">Get a demo</Link><Link className="alch-payres-btn" to="/revenue#pricing">Get started free</Link></div><nav className="alch-payres-wrap alch-payres-nav"><Link className="alch-payres-logo" to="/">Alchemize Technologies Knowledge Base</Link><Link to="/payments">Help Center</Link><a href="#alch-payres-kb-main">Documentation</a><Link to="/payments-hall-of-fame">Training</Link><Link to="/payment-processing-pricing">Community</Link><Link to="/billingmodel">Blogs</Link></nav></header>
    <div className="alch-payres-wrap alch-payres-crumb"><Link to="/payments">Knowledge Base</Link><span>›</span><Link to="/revenue">Revenue</Link><span>›</span><Link to="/payments">Payment Processing</Link><span>›</span><span>Set up Alchemize Technologies payments</span></div>
    <main className="alch-payres-wrap alch-payres-kb-layout" id="alch-payres-kb-main"><article className="alch-payres-kb-article"><h1>Set up Alchemize Technologies payments</h1><p className="alch-payres-muted">Last updated: December 7, 2026 (source reference)</p><div className="alch-payres-note">Adapted documentation from the supplied reference. Eligibility, fees, product capabilities and underwriting timelines are not verified for Alchemize Technologies. This frontend does not collect bank information or activate payments.</div>
    <section className="alch-payres-plan-box"><strong>Available with any of the following subscriptions, except where noted:</strong>{hubs.map(hub=><div key={hub}><b>{hub}</b><span>{hub === "Revenue Hub" ? "Professional, Enterprise" : "Starter, Professional, Enterprise"}</span></div>)}</section>
    {sections.map(s=><section key={s.id} id={`alch-payres-section-${s.id}`}>{s.id!=="overview"&&<h2>{s.title}</h2>}{s.blocks.map((b,i)=><Block key={i} block={b}/>)}{s.id==="fees"&&<Link to="/payment-processing-pricing">Learn more about fee types and rates →</Link>}{s.id==="next"&&<p><Link to="/payment-links">Payment links</Link> · <Link to="/invoices">Invoices</Link> · <Link to="/subscriptionbilling">Subscriptions</Link></p>}</section>)}
    <section className="alch-payres-feedback"><strong>Was this article helpful?</strong><div>{["Yes","No"].map(v=><button type="button" className="alch-payres-outline" key={v} aria-pressed={feedback===v} onClick={()=>setFeedback(v)}>{v}</button>)}</div>{feedback&&<p>Your selection: {feedback}. Feedback is local to this preview.</p>}<p>This form is used for documentation feedback only. <Link to="/payments">Learn how to get help with payments.</Link></p></section></article>
    <aside className="alch-payres-kb-side"><div className="alch-payres-kb-sticky"><label htmlFor="alch-payres-article-search">Search this article</label><input id="alch-payres-article-search" type="search" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search"/><small>{matches.length} matching sections</small>{search.trim()&&<div>{matches.map(s=><a key={s.id} href={`#alch-payres-section-${s.id}`}>{s.title}</a>)}</div>}<h3>Table of contents</h3>{sections.slice(1).map(s=><a key={s.id} href={`#alch-payres-section-${s.id}`}>{s.title}</a>)}<h3>Related content</h3><p>New to Alchemize Technologies? Use these guides to get started.</p><Link to="/payments-hall-of-fame">Payments Hall of Fame</Link><Link to="/payment-processing-pricing">Understanding payment processing pricing</Link><Link to="/setup-payment-links">Set up payment links</Link></div></aside></main>
    <footer className="alch-payres-kb-footer"><div className="alch-payres-wrap"><Link className="alch-payres-logo" to="/">Alchemize Technologies</Link><p>Copyright © 2026 Alchemize Technologies.</p><p>Legal Stuff · Privacy Policy · Manage Cookies</p></div></footer>
  </div>;
}
