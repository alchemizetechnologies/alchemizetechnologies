import { useState } from "react";
import { Link } from "react-router-dom";
import { EducationPage, Art, Action, Preview } from "./educationlayout.jsx";
const groups = [
  [
    "Featured Posts",
    [
      [
        "Types of AI-generated content: 6 examples for marketers",
        "Lipsa Das",
        "11/23/26"
      ],
      [
        "Want to create a sales plan? Let me show you how [+ 8 sales plan examples]",
        "Jay Fuchs",
        "12/3/26"
      ],
      [
        "6 Steps to Create an Outstanding Marketing Plan [Free Templates]",
        "Rebecca Riserbato",
        "12/3/25"
      ],
      [
        "What is a customer journey map? The complete overview [examples + templates]",
        "Diego Alamir",
        "12/3/25"
      ],
      [
        "20 UX Design Examples Hand-Picked by Experts [With Analysis]",
        "Amy Rigby",
        "4/7/25"
      ],
      [
        "Learn from My Mistakes: 7 Digital Course Pitfalls to Skip",
        "Amy Porterfield",
        "3/17/25",
        "Discover the top digital course pitfalls to avoid from experienced creator Amy Porterfield. Skip com..."
      ],
      [
        "How To Do Representation in Marketing the Right Way (+ Consu...",
        "Sonia Thompson",
        "5/8/25",
        "Consumers want to see themselves in marketing materials. Learn why representation in marketing is so..."
      ],
      [
        "The Psychology of Short-Form Content: Why We Love Bite-Sized...",
        "Erica Santiago",
        "9/14/26",
        "Ever wonder why short-form videos are so popular? Turns out there's a bit of psychology behind it."
      ],
      [
        "AI’s impact on social media: Top trends and predictions from...",
        "Cassie Wilson Clark",
        "8/24/26",
        "Discover how AI in social media transforms content creation, customer engagement, and analytics—plus..."
      ]
    ]
  ],
  [
    "Marketing",
    [
      [
        "The role of unique data and proprietary research in AEO",
        "Chloé Skye Weiser",
        "12/17/26",
        "Unique data and proprietary research fuel AEO success by giving AI engines original insigh..."
      ],
      [
        "Why your brand is invisible in AI-generated answers",
        "Jenny Romanchuk",
        "12/16/26",
        "Discover why your brand is invisible in AI-generated answers and fix 6 common mistakes hur..."
      ],
      [
        "How to prioritize your AEO recommendations without guessing",
        "Amy Rigby",
        "12/16/26",
        "Learn how to prioritize your AEO recommendations with a three-factor method that ranks eac..."
      ],
      [
        "Custom AI agents: How to build, test, and deploy them",
        "Kayla Schilthuis-Ihrig",
        "12/16/26",
        "Custom AI agents automate tasks across CRM workflows. Learn how to build, test, and deploy..."
      ]
    ]
  ],
  [
    "Service",
    [
      [
        "How to build trust in AI customer service",
        "Diego Alamir",
        "12/17/26",
        "Learn how to build trust in AI customer service with transparent disclosure, grounded know..."
      ],
      [
        "Customer Data Management Tips + Best Practices (According to Experts)",
        "Kayla Schilthuis-Ihrig",
        "12/9/24",
        "Learn how to create an effective customer data management strategy that allows you to bett..."
      ],
      [
        "Customer service growing pains (and how to fix them)",
        "Kasia Kowalska",
        "12/7/26",
        "Discover how to identify and fix customer service growing pains. Learn practical solutions..."
      ],
      [
        "How to create a knowledge base that reduces support tickets",
        "Kasia Kowalska",
        "12/14/26",
        "Learn how to create an effective knowledge base that empowers customers to find answers qu..."
      ]
    ]
  ],
  [
    "Sales",
    [
      [
        "Long sales cycle: What causes it and how to manage it",
        "Diego Mangabeira",
        "12/17/26",
        "Discover what causes long B2B sales cycles and learn practical strategies to diagnose stal..."
      ],
      [
        "Claude Skills for productivity: 6 workflows worth building",
        "Althea Storm",
        "12/17/26",
        "Claude Skills turn repetitive tasks into reusable workflows. Here are 6 practical skills f..."
      ],
      [
        "AI context explained: From customer data to smarter AI",
        "Jenny Bergen Clark",
        "12/17/26",
        "AI context is the customer data, instructions, and history an AI uses to produce accurate,..."
      ],
      [
        "6 Key Mistakes You Can Make When Trying to Build Rapport, According to Experts",
        "Jay Fuchs",
        "11/4/24",
        "Rapport building is equal parts essential and screw-up-able for sales professionals. See a..."
      ]
    ]
  ],
  [
    "Website",
    [
      [
        "Vibe coding for marketers: What it is and how to build a landing page",
        "Amy Rigby",
        "12/3/26",
        "Vibe coding uses AI to turn plain-English instructions into code. Learn how marketers can ..."
      ],
      [
        "CRM for life coaches: What it does and why it helps",
        "Anna Rubkiewicz",
        "11/20/26"
      ],
      [
        "Planning for growth: How to scale AI credit budgets as your business expands",
        "Amy Rigby",
        "11/10/26"
      ],
      [
        "The CFO’s perspective: ROI, risk, and scaling credit-based AI investments",
        "Ramona Sukhraj",
        "10/28/26"
      ],
      [
        "Avoid AI bill shock: How to set up alerts, limits, and safeguards for credit usa...",
        "Alchemize Technologies Staff",
        "10/5/26"
      ],
      [
        "Managing AI credit spend: Controls, monitoring, and governance best practices fo...",
        "Ramona Sukhraj",
        "9/14/26"
      ]
    ]
  ]
];
const videos = [["How to Start Affiliate Marketing With No Experience or Money (4 Free Tools!)","13 min watch","1/16/24"],["How Airlines Really Make Money | Hustlenomics | The Hustle","6 min watch","1/12/24"],["What Entrepreneurs Can Learn From Native Deodorant","4 min watch","1/10/24"]];
const podcasts = [["Your Website Probably Stinks—Here’s How to Fix It!","36 min listen","10/31/23","Business Made Simple"],["How to Scale a Billion Dollar Sales Team w/ John McMahon (Board Member, Snowflake)","10 min listen","10/31/23","The Science of Scaling"],["From Bystander to Ally: How to Avoid DEIB Washing","8 min listen","10/31/23","Truth, Lies and Workplace Culture"]];
const newsletters = [["The Hustle","The latest in business & tech"],["Marketing Against The Grain","Actionable advice from actual marketers"],["The Science of Scaling","Data-backed sales tactics and proven scripts to book more meetings and grow revenue"],["Mindstream","Daily dose of bite-sized AI news and actionable tips"],["Starter Story","Find the business ideas that actually make money."]];
function Media({title,items,open}) {const [index,setIndex]=useState(0); const ordered=items.map((_,i)=>items[(i+index)%items.length]);return <section className="edu-section edu-tint"><div className="edu-wrap"><div className="edu-heading-row"><h2>{title}</h2><div className="edu-pager"><button aria-label="Previous" onClick={()=>setIndex((index+items.length-1)%items.length)}>←</button><button aria-label="Next" onClick={()=>setIndex((index+1)%items.length)}>→</button></div></div><div className="edu-grid">{ordered.map(([title,duration,date,author],i)=><article className="edu-card" key={title}><Art label={author||"Video library"} icon="▶" tone={i}/><div className="edu-card-body"><h3>{title}</h3><p>{duration} · Updated {date}</p><button className="edu-link" onClick={()=>open({title,duration,date,author})}>Preview →</button></div></article>)}</div></div></section>}
export default function AlchemizeBlogs(){const [query,setQuery]=useState("");const [topic,setTopic]=useState("All");const [preview,setPreview]=useState(null);const [selected,setSelected]=useState([]);const [notice,setNotice]=useState(""); const filtering=query.trim()||topic!=="All"; const match=r=>r.join(" ").toLowerCase().includes(query.trim().toLowerCase());return <EducationPage><div className="edu-subnav"><div className="edu-wrap edu-heading-row"><strong>Alchemize Blogs</strong><nav aria-label="Blog topics"><button onClick={()=>setTopic("All")}>Blogs</button>{groups.slice(1).map(([g])=><button key={g} onClick={()=>{setTopic(g);document.getElementById("edu-blog-posts")?.scrollIntoView()}}>{g}</button>)}</nav><input aria-label="Search blogs" placeholder="Search Alchemize Blogs" value={query} onChange={e=>setQuery(e.target.value)}/></div></div><section className="edu-hero edu-peach"><div className="edu-wrap edu-split"><div><p className="edu-kicker">Loop Marketing</p><h1>The future of marketing isn’t humans vs. AI — it’s humans with AI</h1><p>Alchemize Technologies CMO Kipp Bodnar breaks down the new Loop playbook.</p><p>Kipp Bodnar · Updated 8/31/26</p><Action to="/marketingplaybook">Explore the Loop playbook</Action></div><Art label="Humans with AI" icon="✦"/></div></section><div id="edu-blog-posts">{groups.map(([group,rows],idx)=>{const visible=rows.filter(match);if((topic!=="All"&&topic!==group)||!visible.length)return null;return <div key={group}><section className="edu-section edu-wrap"><div className="edu-heading-row"><h2>{group}</h2>{group!=="Featured Posts"&&<button className="edu-link" onClick={()=>setTopic(topic===group?"All":group)}>{topic===group?"See all topics":`See more ${group.toLowerCase()} articles`} →</button>}</div><div className="edu-grid">{visible.map(([title,author,date,text],i)=><article className="edu-card" key={title}><Art label={group} tone={i} icon="▤"/><div className="edu-card-body"><h3><button className="edu-title-button" onClick={()=>setPreview({title,author,date,text})}>{title}</button></h3>{text&&<p>{text}</p>}<p className="edu-muted">{author} · {date}</p></div></article>)}</div></section>{!filtering&&idx===1&&<><div className="edu-banner edu-wrap"><h2>The State of Inbound Marketing in 2025</h2><Action to="/resourcelibrary">Explore reports</Action></div><Media title="From the Alchemize Technologies video library" items={videos} open={setPreview}/></>}{!filtering&&idx===2&&<div className="edu-banner edu-wrap"><h2>An Introduction to Digital Marketing</h2><p>Learn the basics of digital marketing and explore different ways to reach your ideal customer.</p><Action to="/resourcelibrary">Explore free guides</Action></div>}{!filtering&&idx===3&&<Media title="From the Alchemize Technologies Podcast Network" items={podcasts} open={setPreview}/>}</div>})}{!groups.some(([g,r])=>(topic==="All"||topic===g)&&r.some(match))&&<p className="edu-wrap edu-section">No posts match your search. <button className="edu-link" onClick={()=>{setQuery("");setTopic("All")}}>Reset filters</button></p>}</div><section className="edu-section edu-wrap"><h2>Explore more topics</h2><p>Ready to brush up on something new? We've got more to read right this way.</p><div className="edu-grid">{[["Marketing Automation","/automatemarketing"],["Smart CRM","/smartcrm"],["AI and Automation","/automatenext"]].map(([title,to],i)=><Link className="edu-card edu-topic" key={to} to={to}><Art label={title} tone={i}/><h3>{title} →</h3></Link>)}</div></section><section className="edu-section edu-tint"><form className="edu-wrap edu-news" onSubmit={e=>{e.preventDefault();setNotice("Newsletter selection validated locally. Subscription service is not connected.")}}><h2>Subscribe to Newsletters</h2><p>Get the best in industry news, delivered to your inbox.</p>{newsletters.map(([name,text])=><label key={name}><input type="checkbox" checked={selected.includes(name)} onChange={e=>setSelected(e.target.checked?[...selected,name]:selected.filter(n=>n!==name))}/><span><b>{name}</b><br/>{text}</span></label>)}<label htmlFor="edu-email">Email address</label><input id="edu-email" type="email" placeholder="Your email address" required/><button className="edu-btn" disabled={!selected.length}>Subscribe</button><p className="edu-muted">Demo form only. No email is sent or stored by this page.</p><p role="status">{notice}</p></form></section><Preview item={preview} onClose={()=>setPreview(null)}/></EducationPage>}
