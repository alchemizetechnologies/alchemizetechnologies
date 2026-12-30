import { useState } from "react";
import { EducationPage, Action, Art, Preview } from "./educationlayout.jsx";
const resources = [
  [
    "Space Makers: Real Talk on Rising in Marketing",
    "Guide",
    "Marketing",
    "",
    "Pivotal moments, strategies, and wins, including 25 AI prompts to apply their insights to your own career."
  ],
  [
    "The AI Business Playbook: 7 Startups Making Millions [MFM]",
    "Guide",
    "Marketing Automation",
    "PDF",
    "These 7 companies all grew into multimillion-dollar businesses. Get their playbooks today."
  ],
  [
    "One Brief, 100 Assets: The Smart Prompt AI Workflow System [MATG]",
    "Template",
    "Artificial Intelligence",
    "",
    "Three powerful generators that transform one brief into 100+ brand-consistent assets across images, videos, and product photography in minutes, not months."
  ],
  [
    "The AI Ad Factory: 5 Workflows to Build Any Campaign",
    "Template",
    "Artificial Intelligence",
    "",
    "From Photoshop-level image editing to video generation to LinkedIn posts with custom visuals, build any ad you can imagine."
  ],
  [
    "How to Spot $100M+ Product Ideas [MFM]",
    "Guide",
    "Other, Startups",
    "PDF",
    "Learn from Eric Ryan, the CPG genius who turned soap into a $1B brand and made vitamins sexy."
  ],
  [
    "How to Bet on the Next Super Material [The Hustle]",
    "Guide",
    "Other",
    "PDF",
    "This guide breaks down 9 super materials hitting commercial scale right now."
  ],
  [
    "Use These 5 AI Tools to Make Your First $1M [MFM]",
    "Guide",
    "Artificial Intelligence",
    "PDF",
    "Greg Isenberg drops 5 underrated gems from the tool stack he uses to run 5 cash-flowing businesses."
  ],
  [
    "AI Content for Marketers: From Idea to Publish with Jasper",
    "Guide",
    "Artificial Intelligence",
    "",
    "This guide shows you 12 proven plays and 36 prompts for turning Jasper into a fully functioning member of your marketing team."
  ],
  [
    "The Top 1% ChatGPT Marketing Stack [MATG]",
    "Template",
    "Artificial Intelligence",
    "",
    "These 11 prompts reveal the exact frameworks that separate the top 1% from everyone else."
  ],
  [
    "Build Your Ideal Customer Profile (ICP) GPT [Masters in Marketing]",
    "Template",
    "Marketing, Artificial Intelligence",
    "",
    "Stop guessing what your customers want – start getting insights that drive campaigns, messaging, and strategy that actually resonates."
  ],
  [
    "The Partnership Funnel That Built doola [TSOS x HSFS]",
    "Webinar",
    "Lead Generation, Sales, Agencies",
    "",
    "This video shows how to make partners genuinely invested in growing your business alongside theirs."
  ],
  [
    "50 AI Tools to 2x Your Productivity [TSOS x Mindstream]",
    "Template",
    "Artificial Intelligence",
    "",
    "With real-world applications and step-by-step workflows, you’ll learn exactly how to integrate AI into your routine for maximum efficiency and output."
  ]
];
const featured = [
  [
    "AEO Dashboard",
    "Template",
    "Marketing, Dashboards & Reports",
    "Google Sheets",
    "Track your brand's monthly presence in ChatGPT, Gemini, and Perplexity answers."
  ],
  [
    "The 2026 State of Marketing Report",
    "Guide",
    "Marketing",
    "",
    "Discover the strategies shaping 2026 and how data-driven decisions are redefining success."
  ],
  [
    "Marketing Dashboard Template",
    "Template",
    "Marketing, Dashboards & Reports",
    "",
    "Track the success of your latest marketing campaign with our marketing dashboard template."
  ]
];
const experts = [
  [
    "LinkedIn",
    "AEO Strategy",
    "LinkedIn is now the #1 cited professional source in AI-generated answers. This guide shows marketers exactly how to structure, publish, and distribute LinkedIn content so their brand shows up when buyers ask AI questions.",
    "The AEO Advantage: How LinkedIn Puts Your Brand Inside AI Answers"
  ],
  [
    "Gabrielle Judge",
    "Productivity & Automation",
    "Founder of Ms. Anti Work and TEDx speaker focused on helping people break burnout-inducing work habits. Published in The New York Times, BBC, The Wall Street Journal, 60 Minutes, and Alchemize Technologies.",
    "The Grind Is Broken: What Workers Really Think About Jobs in 2025"
  ],
  [
    "Valerie Chapman",
    "Marketing & Branding",
    "Founder & CEO of Ruth, a career platform focused on closing the gender wage gap with tools that help women build personal brands, negotiate salaries, and navigate careers with confidence.",
    "How Gen Z is Changing the Way Brands Use AI [Data + Guide]"
  ]
];
const options=(rows,index,split=false)=>[...new Set(rows.flatMap(r=>split?r[index].split(", "):[r[index]]).filter(Boolean))].sort();
function ResourceCard({item,index,open}){const [title,type,topic,format,text]=item;return <article className="edu-card"><Art label={title} icon={type==="Webinar"?"▶":type==="Template"?"▥":"▤"} tone={index}/><div className="edu-card-body"><div className="edu-tags"><span>{type}</span>{format&&<span>{format}</span>}</div><p className="edu-muted">{topic}</p><h3>{title}</h3><p>{text}</p><button className="edu-link" onClick={()=>open({title,type,text})}>Preview resource →</button></div></article>}
export default function ResourceLibrary(){const [topic,setTopic]=useState("");const [type,setType]=useState("");const [format,setFormat]=useState("");const [input,setInput]=useState("");const [query,setQuery]=useState("");const [page,setPage]=useState(1);const [feature,setFeature]=useState("Marketing");const [preview,setPreview]=useState(null);const filtered=resources.filter(r=>(!topic||r[2].split(", ").includes(topic))&&(!type||r[1]===type)&&(!format||r[3]===format)&&r.join(" ").toLowerCase().includes(query.toLowerCase().trim()));const size=12;const pages=Math.max(1,Math.ceil(filtered.length/size));const available=filtered.slice((page-1)*size,page*size);const featureRows=feature==="Marketing"?featured:resources.filter(r=>feature==="AI and Automation"?/Artificial Intelligence|Automation/.test(r[2]):r[2].includes(feature)).slice(0,3);const reset=()=>{setTopic("");setType("");setFormat("");setInput("");setQuery("");setPage(1)};return <EducationPage><section className="edu-hero edu-peach"><div className="edu-wrap edu-center"><h1>Resource Library</h1><p>Browse ebooks, tools, guides, templates, webinars and more - all designed to help you grow your business. Filter by topic or format to find exactly what you need.</p><div className="edu-actions"><a className="edu-btn" href="#edu-all-resources">Explore All Resources</a><button className="edu-btn edu-outline" onClick={()=>setPreview({title:featured[1][0],text:featured[1][4],type:"Guide"})}>Our Latest Report</button></div></div></section><section className="edu-wrap edu-section"><h2>Featured Resources</h2><div className="edu-tabs">{["Marketing","Sales","Customer Success","Leadership","AI and Automation"].map(t=><button key={t} aria-pressed={feature===t} onClick={()=>setFeature(t)}>{t}</button>)}</div><div className="edu-grid">{featureRows.map((r,i)=><ResourceCard key={r[0]} item={r} index={i} open={setPreview}/>)}</div>{!featureRows.length&&<p>No featured resources for this category were included in the reference.</p>}</section><section className="edu-section edu-tint"><div className="edu-wrap"><h2>Expert Playbooks</h2><div className="edu-grid">{experts.map(([name,topic,text,title],i)=><article className="edu-card" key={name}><Art label={name} icon="◎" tone={i}/><div className="edu-card-body"><h3>{name}</h3><p className="edu-kicker">{topic}</p><p>{text}</p><button className="edu-title-button" onClick={()=>setPreview({title,text,author:name})}>{title} →</button></div></article>)}</div><p className="edu-muted">Expert biographies and claims are from the supplied Alchemize Technologies reference.</p></div></section><section id="edu-all-resources" className="edu-wrap edu-section"><p className="edu-kicker">Browse all resources</p><h2>Free Resources | Templates, Ebooks, &amp; More</h2><p className="edu-muted">The reference catalog reports 958 resources; the 12 provided listings are available here.</p><form className="edu-filters" onSubmit={e=>{e.preventDefault();setQuery(input);setPage(1)}}>{[["All Topics",topic,setTopic,options(resources,2,true)],["All Content Types",type,setType,options(resources,1)],["All Formats",format,setFormat,options(resources,3)]].map(([label,value,set,opts])=><label key={label}>{label}<select value={value} onChange={e=>{set(e.target.value);setPage(1)}}><option value="">- {label} -</option>{opts.map(o=><option key={o}>{o}</option>)}</select></label>)}<label>Search all resources<input placeholder="Search all resources" value={input} onChange={e=>setInput(e.target.value)}/></label><button className="edu-btn">Search</button></form><div className="edu-heading-row"><p role="status">Showing {filtered.length?(page-1)*size+1:0} - {Math.min(page*size,filtered.length)} of {filtered.length}</p><button className="edu-link" onClick={reset}>Clear filters</button></div><div className="edu-grid">{available.map((r,i)=><ResourceCard key={r[0]} item={r} index={i} open={setPreview}/>)}</div>{!available.length&&<p>No resources match the selected filters.</p>}<div className="edu-pager edu-center"><button disabled={page===1} onClick={()=>setPage(p=>p-1)}>Previous</button>{Array.from({length:pages},(_,i)=><button key={i} aria-current={page===i+1?"page":undefined} onClick={()=>setPage(i+1)}>{i+1}</button>)}<button disabled={page===pages} onClick={()=>setPage(p=>p+1)}>Next</button></div></section><section className="edu-section edu-tint"><div className="edu-wrap edu-split"><Art label="Customer relationship management" icon="◎" tone={2}/><div><h2>Get your free CRM today</h2><p>Found the resources you need? Take the next step. Start unifying your customer data today with an easy-to-use, AI-powered free CRM that works as hard as you do.</p><p>With a CRM, your customer database is accessible to both sales and marketing teams to generate and nurture new prospects. Keep all your information up-to-date and at your fingertips to increase conversion rates and turn insights into results.</p><Action to="/smartcrm">Explore CRM</Action></div></div></section><Preview item={preview} onClose={()=>setPreview(null)}/></EducationPage>}
