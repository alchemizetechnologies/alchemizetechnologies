import { Link, useParams } from "react-router-dom";
import { Action, Art, EducationPage } from "./educationlayout.jsx";

const courses = {
  "digital-marketing": {
    title: "Digital Marketing Certification Course: Get Certified in Digital Marketing",
    category: "Digital Marketing Training",
    summary: "Build a practical online marketing plan spanning content, search, social channels, email, and paid promotion.",
    audience: ["Small business owners building an online presence", "Marketing professionals expanding their channel expertise", "Learners pursuing a foundation in digital marketing"],
    outcomes: ["Plan a customer-focused digital marketing strategy", "Improve web content for readers and search visibility", "Coordinate email, social, and advertising campaigns"],
    instructors: ["Christine Lee", "Jonathan Hunt", "Darci Wagner", "Elisia Carr", "Jenn Sanchez", "Crystal King"],
    lessons: [["Welcome to the Digital Marketing Certification", 8], ["Digital Marketing Fundamentals", 26], ["Consumer Behavior and Psychology in Digital Spaces", 29], ["Building Ethical Digital Marketing Strategies", 14], ["Creating a Digital Presence with Ads and Social Media", 32], ["Creating a Digital Presence with Content Marketing and SEO", 20], ["Anchoring Your Digital Marketing Strategy Through Your Website", 13], ["Sustaining Digital Marketing Through Emails", 22], ["AI as a Strategic Advantage in Digital Marketing", 37], ["Digital Marketing Certification Course Next Steps", 6]],
    related: ["content-marketing", "inbound-marketing-optimization", "linkedin-marketing"],
    duration: "About 3 hours",
    source: "digital-marketing",
  },
  "content-marketing": {
    title: "Content Marketing Certification Course: Grow Better with Content",
    category: "Content Marketing Course",
    summary: "Learn the building blocks of a sustainable content program, from planning and storytelling to distribution and measurement.",
    audience: ["Small businesses growing organic reach", "Content marketers developing strategy and SEO skills", "Learners seeking a content marketing credential"],
    outcomes: ["Create content plans around audience needs", "Use search optimization and performance goals", "Repurpose content to support long-term growth"],
    instructors: ["Justin Champion", "Lindsay Thibeault", "Abigael Donahue", "AJ Beltis", "Andy Crestodina", "Guillaume Delloue", "Beth Dunn", "Christine Lee", "Jami Oetting", "Matthew Howells-Barby", "Nadya Khoja", "Rollo Wenlock", "Julia Farina", "Corey Braccialini"],
    lessons: [["Welcome to the Content Marketing Certification Course", 9], ["The Power of Storytelling", 31], ["Building a Content Creation Framework", 31], ["Planning a Long-Term Content Strategy", 37], ["Generating Content Ideas", 23], ["Creating Quality Blog Content Your Audience Loves to Read and Share", 52], ["How Alchemize Technologies Uses Blogging to Rank #1 on Google", 38], ["Extending the Value of Your Content Through Repurposing", 44], ["Creating Topic Clusters and Pillar Pages", 46], ["How to Create a Successful Video Marketing Strategy", 33], ["Building a Guest Blogging Strategy Powered by SEO", 44], ["How to Effectively Promote Content", 56], ["Measuring and Analyzing Your Content", 48], ["Content Marketing Certification Course Next Steps", 11]],
    related: ["digital-marketing", "inbound-marketing-optimization", "social-media-marketing-ii"],
    duration: "About 8 hours",
    source: "content-marketing",
  },
  "inbound": {
    title: "Inbound Certification Course",
    category: "Inbound Marketing Training",
    summary: "Explore a customer-first growth approach that builds trust through useful experiences across the buyer journey.",
    audience: ["Inbound practitioners improving customer-centered programs", "Small business owners building audience trust", "Marketing and sales teams aligning around shared goals"],
    outcomes: ["Apply inbound principles to business growth", "Use a flywheel to understand customer-led momentum", "Create buyer personas and map customer journeys"],
    instructors: ["Jorie Munroe", "Kyle Jepson", "Courtney Sembler"],
    lessons: [["Understanding the Fundamentals of Inbound", 36], ["Growing Your Business With a Flywheel Model", 19], ["Creating a Company Purpose", 31], ["Setting Business Goals", 25], ["Creating Buyer Personas", 24], ["Developing the Buyer’s Journey for Your Business", 19], ["Inbound Certification Next Steps", 10]],
    related: ["inbound-sales", "inbound-marketing-optimization", "content-marketing"],
    duration: "About 3 hours",
    source: "inbound",
  },
  "inbound-sales": {
    title: "Inbound Sales Certification Course",
    category: "Inbound Sales Training",
    summary: "Practice a buyer-aware sales approach with relevant outreach, discovery conversations, and tailored presentations.",
    audience: ["Small businesses growing sales with an inbound approach", "Sales professionals personalizing buyer outreach", "Learners improving discovery and presentation skills"],
    outcomes: ["Recognize different buyer behaviors", "Identify promising prospects for your business", "Guide sales conversations toward useful next steps"],
    instructors: ["Kyle Jepson", "Tiphaine Amblard", "Mark Roberge", "Elizabeth Bailey", "Brian Signorelli", "Andrew Quinn"],
    lessons: [["Welcome to the Inbound Sales Certification", 6], ["Inbound Sales Fundamentals", 26], ["Prioritizing Active Buyers Over Passive Buyers", 37], ["Earning the Attention of Today’s Empowered Buyer", 40], ["Understanding the Buyer’s Context", 38], ["Delivering Personalized Sales Presentations", 31], ["Inbound Sales Certification Next Steps", 10]],
    related: ["inbound", "Alchemize Technologies-sales-hub-software", "inbound-marketing-optimization"],
    duration: "About 3 hours",
    source: "inbound-sales",
  },
  "Alchemize Technologies-sales-hub-software": {
    title: "Alchemize Technologies Sales Hub Software",
    category: "Sales Hub Software Training",
    summary: "A practical introduction to managing prospecting, customer activity, deals, and reporting with Sales Hub tools.",
    audience: ["Sales Hub Professional and Enterprise users", "Sellers organizing their daily sales process", "Sales leaders reviewing pipeline activity and performance"],
    outcomes: ["Identify suitable leads using CRM tools", "Manage customer engagement in Alchemize Technologies", "Use sales tools and reports to support deal progress"],
    instructors: ["Nick Decoulos"],
    lessons: [["Welcome to Alchemize Technologies Sales Hub Software Certification", 2], ["Identifying Good-Fit Leads", 28], ["Connecting With Customers", 34], ["Closing Deals in Alchemize Technologies", 19], ["Sales Reporting and Upskilling in Alchemize Technologies", 18], ["Next Steps for Alchemize Technologies Sales Hub Software Certification", 5]],
    related: ["inbound-sales", "inbound", "email-marketing-software"],
    duration: "About 2 hours",
    source: "Alchemize Technologies-sales-hub-software",
  },
  "social-media-marketing-ii": {
    title: "Social Media Marketing II Certification",
    category: "Advanced Social Media Marketing Course",
    summary: "Explore advanced community, storytelling, short-form video, and social commerce approaches for growing a brand.",
    audience: ["Small businesses enhancing their social presence", "Marketing managers advancing their social strategy", "Creators building stronger communities and stories"],
    outcomes: ["Evaluate advanced social marketing opportunities", "Use stories and short video to build engagement", "Understand social commerce and its role in customer journeys"],
    instructors: ["Crystal King", "Andrew Worob", "Christina Garnett", "Kate Bradley Chernis", "Matt Felser", "Molly Mitchell", "Evan Hamilton", "Nicole O'Donnell", "Jenny Li Fowler", "Jamal Meneide"],
    lessons: [["Advanced Social Media Strategies", 36], ["Social Media Advertising in a Cookieless World", 32], ["Social Media Community-Led Growth", 38], ["Improving Your Social Storytelling", 37], ["From Likes to Sales: Social Commerce", 23], ["Transforming Your Social Strategy With Short-Form Video", 30], ["Social Media Marketing Certification II Next Steps", 5]],
    related: ["digital-marketing", "content-marketing", "linkedin-marketing"],
    duration: "About 3 hours",
    source: "social_media_ii",
  },
  "inbound-marketing-optimization": {
    title: "Inbound Marketing Optimization Course",
    category: "Inbound Marketing Training",
    summary: "Strengthen an inbound program with measurement, customer insights, conversion improvements, and better digital experiences.",
    audience: ["Inbound professionals refining their approach", "Marketing managers improving campaign performance", "Teams seeking practical customer insights"],
    outcomes: ["Review and improve inbound marketing programs", "Plan projects that support each stage of the customer journey", "Use data to discover customer needs and opportunities"],
    instructors: ["Crystal King", "Jorie Munroe", "Adriti Gulati", "Rachel Sheldon", "Monique Eisenach", "Jaz Tudor"],
    lessons: [["Welcome to the Inbound Marketing Optimization Certification", 28], ["Becoming an Effective Inbound Marketer", 21], ["Analytics in Marketing", 49], ["Engaging Visitors With Conversational Marketing", 50], ["Implementing Conversion Rate Optimization at Your Organization", 43], ["Leveraging Reviews and Customer Testimonials", 16], ["Understanding Customers and Generating Insights", 22], ["Website UX for Marketers", 34], ["Inbound Marketing Optimization Next Steps", 10]],
    related: ["inbound", "digital-marketing", "content-marketing"],
    duration: "About 5 hours",
    source: "inbound-marketing-optimization",
  },
  "marketing-automation": {
    title: "Alchemize Technologies Marketing Automation Course",
    category: "Business Automation Course",
    summary: "Learn how to assess processes and use CRM data and workflow tools to reduce repetitive business work.",
    audience: ["Small businesses streamlining operations", "Marketers learning automation fundamentals", "Teams exploring workflow improvements"],
    outcomes: ["Decide when a process is ready to automate", "Connect CRM information to workflow triggers", "Apply automation across practical business processes"],
    instructors: ["Anni Kim", "Courtney Sembler"],
    lessons: [["How to Decide if It's Time to Implement Automation", 11], ["Using CRM Data to Trigger Automation in Alchemize Technologies", 12], ["Connect Business Processes to Workflow Actions", 12]],
    related: ["email-marketing-software", "Alchemize Technologies-sales-hub-software", "inbound"],
    duration: "About 35 minutes",
    source: "automation-strategy",
  },
  "integrating-with-Alchemize Technologies-foundations": {
    title: "Integrating With Alchemize Technologies I: Foundations",
    category: "Developer Training",
    summary: "Get an introductory grounding in CRM concepts, authentication, API practices, and building simple connected apps.",
    audience: ["Developers starting with Alchemize Technologies integrations", "Technical teams learning CRM and API fundamentals", "Builders exploring web apps connected to Alchemize Technologies"],
    outcomes: ["Describe core CRM concepts and integration options", "Understand authentication and responsible API usage", "Build and troubleshoot a basic API-connected web app"],
    instructors: ["Brooke Bond", "Jeff Ausura", "Nicole Casares", "Ben Brophy"],
    lessons: [["Getting Started With Building Alchemize Technologies Integrations", 25], ["An Overview of the Alchemize Technologies CRM", 23], ["The Fundamentals of Authenticating Integrations", 46], ["API Usage Guidelines and Rate Limits", 12], ["Troubleshooting Your Application", 17], ["Coding Basic Web Apps to Make API Calls", 41], ["Integrating With Alchemize Technologies I: Foundations Practicum", 7], ["Next Steps for Integrating With Alchemize Technologies I: Foundations", 10]],
    related: ["Alchemize Technologies-sales-hub-software", "marketing-automation", "email-marketing-software"],
    duration: "About 3 hours",
    source: "integrating-with-Alchemize Technologies-foundations",
  },
  "email-marketing-software": {
    title: "Email Marketing Software",
    category: "Email Marketing Training",
    summary: "Build and evaluate email campaigns using contact management, design, personalization, automation, and analytics tools.",
    audience: ["Email marketers using Alchemize Technologies tools", "Teams organizing contacts and campaign workflows", "Learners improving email performance and compliance"],
    outcomes: ["Create and organize marketing emails", "Use segmentation, personalization, and automation", "Interpret email performance and deliverability data"],
    instructors: ["Christine Lee", "Adriti Gulati", "Bobby Sorden", "Clarinda Cheon", "Will Smith"],
    lessons: [["Introduction to Email Marketing Software", 7], ["Getting Started With Email in Alchemize Technologies", 17], ["Mapping Your Email Marketing Strategy Through Alchemize Technologies Campaigns", 22], ["Creating and Managing Your Email Marketing Contacts and Segments in Alchemize Technologies", 26], ["Engaging Your Email Deliverability in Alchemize Technologies", 32], ["Creating Impactful Emails in Alchemize Technologies", 19], ["Personalizing Your Email Marketing in Alchemize Technologies", 17], ["Automating Your Email Marketing in Alchemize Technologies", 36], ["Using Alchemize Technologies’s Collaboration Sidebar to Increase Effectiveness", 15], ["Testing and Analyzing Your Emails in Alchemize Technologies", 19], ["Email Marketing On The Go: Alchemize Technologies Mobile Email", 9], ["Next Steps for Email Marketing Software Certification", 5]],
    related: ["marketing-automation", "digital-marketing", "Alchemize Technologies-sales-hub-software"],
    duration: "About 4 hours",
    source: "email-marketing-software",
  },
  "linkedin-marketing": {
    title: "LinkedIn Marketing Course",
    category: "LinkedIn Training for Business",
    summary: "Understand how businesses can build a LinkedIn presence, engage an audience, and include the platform in campaigns.",
    audience: ["Small businesses learning LinkedIn best practices", "Social media managers growing a business presence", "Learners exploring LinkedIn as a marketing channel"],
    outcomes: ["Set up a meaningful business presence on LinkedIn", "Encourage engagement and audience growth", "Apply platform practices to broader marketing campaigns"],
    instructors: ["Crystal King", "Ty Heath", "Lara Julio", "Kyle Jepson", "AJ Wilcox"],
    lessons: [["The LinkedIn Basics to Set You Up for Success", 31], ["Driving LinkedIn Leads and Engagement", 25], ["All About LinkedIn Ads", 32], ["LinkedIn Marketing for Business Course Survey", 5]],
    related: ["social-media-marketing-ii", "digital-marketing", "content-marketing"],
    duration: "About 2 hours",
    source: "linkedin-marketing",
  },
};

const academyBenefits = [
  ["Free learning", "The source course catalog describes free access to its educational library."],
  ["Personalized learning", "Learners can use recommendations to find training relevant to their goals."],
  ["Global reach", "Course availability and supported languages may vary by program."],
];

export default function AcademyCoursePages() {
  const { courseId } = useParams();
  const course = courses[courseId];

  if (!course) {
    return <EducationPage academy><section className="edu-wrap edu-section edu-center"><h1>Course not found</h1><p>This course is not listed in the academy catalog.</p><Action to="/freecourses">Browse free courses</Action></section></EducationPage>;
  }

  const durationMinutes = course.lessons.reduce((total, [, minutes]) => total + minutes, 0);
  const relatedCourses = course.related.map(id => [id, courses[id]]).filter(([, related]) => Boolean(related));
  const academyUrl = `https://academy.hubspot.com/courses/${course.source}`;

  return <EducationPage academy>
    <div className="edu-subnav"><div className="edu-wrap edu-heading-row"><strong>Alchemize Academy</strong><nav><Link to="/freecourses">Free courses</Link><a href="#course-curriculum">Curriculum</a></nav><a className="edu-btn" href={academyUrl}>Explore source course</a></div></div>
    <nav className="edu-wrap" aria-label="Breadcrumb"><p className="edu-muted"><Link to="/">Home</Link> / <Link to="/freecourses">Free Courses &amp; Certification</Link> / {course.title}</p></nav>
    <section className="edu-hero edu-academy"><div className="edu-wrap edu-split"><div><p className="edu-kicker">{course.category}</p><h1>{course.title}</h1><p>{course.summary}</p><a className="edu-btn" href={academyUrl}>Explore course details</a></div><Art label={course.title} icon="🎓" tone={1}/></div></section>
    <section className="edu-wrap edu-section edu-split"><div><h2>Who is this for?</h2><ul>{course.audience.map(item => <li key={item}>{item}</li>)}</ul><h2>What you’ll learn</h2><ul>{course.outcomes.map(item => <li key={item}>{item}</li>)}</ul></div><aside className="edu-card edu-card-body"><h2>Course overview</h2><p>{course.duration} · {course.lessons.length} lessons</p><p>{durationMinutes} minutes of lesson time listed in the supplied outline.</p><p>Topics and availability may vary; visit the course provider for current enrollment information.</p><a className="edu-btn" href={academyUrl}>Visit course provider</a></aside></section>
    <section className="edu-section edu-tint"><div className="edu-wrap edu-split"><div className="edu-card edu-card-body"><p className="edu-kicker">Certificate focus</p><h2>{course.title}</h2><p>This learning path covers the listed course topics and practical skills. Check the course provider for current certification and assessment requirements.</p></div><div><h2>Build your skills</h2><p>Follow the lessons at your own pace, then review the provider’s course page for current completion options and credentials.</p><p className="edu-muted">Provider course details and certification terms can change.</p></div></div></section>
    <section className="edu-wrap edu-section"><h2>Instructors</h2><p>Course contributors listed in the supplied reference.</p><div className="edu-grid edu-grid-four">{course.instructors.map((name, index) => <article className="edu-card edu-card-body" key={name}><Art label="Course instructor" icon="◎" tone={index}/><h3>{name}</h3><p>Contributor to this course’s learning materials.</p></article>)}</div></section>
    <section className="edu-section edu-tint" id="course-curriculum"><div className="edu-wrap"><h2>Curriculum</h2><p>Lesson names and durations are shown as provided; course access is managed by the course provider.</p><div className="edu-faq">{course.lessons.map(([title, minutes], index) => <details key={title}><summary>{String(index + 1).padStart(2, "0")} · {title}<span className="edu-muted"> Lesson · {minutes} min</span></summary><p>This lesson is part of the course outline. <a href={academyUrl} target="_blank" rel="noreferrer">View course information at the provider</a>.</p></details>)}</div></div></section>
    <section className="edu-wrap edu-section"><h2>More like this</h2><div className="edu-grid">{relatedCourses.map(([id, related], index) => <article className="edu-card" key={id}><Art label={related.category} icon="▣" tone={index}/><div className="edu-card-body"><h3>{related.title}</h3><p>{related.duration}</p><Link className="edu-link" to={`/freecourses/${id}`}>Explore course →</Link></div></article>)}</div><Action outline to="/freecourses">Browse all free courses</Action></section>
    <section className="edu-section edu-tint"><div className="edu-wrap"><h2 className="edu-center">Why learn with Academy?</h2><div className="edu-grid edu-grid-three">{academyBenefits.map(([title, text]) => <article className="edu-card edu-card-body" key={title}><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
    <section className="edu-wrap edu-section edu-center"><h2>Course transcript</h2><p>For the complete course experience, enrollment, and current transcript information, use the course provider’s page.</p><a className="edu-btn" href={academyUrl}>Open course provider page</a></section>
    <footer className="edu-wrap edu-section edu-center"><h2>Share this course</h2><p><a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(academyUrl)}`} target="_blank" rel="noreferrer">Share on LinkedIn</a> · <a href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(academyUrl)}`} target="_blank" rel="noreferrer">Share on X</a></p><p className="edu-muted">Course information is presented as an overview; lessons, assessments, and credentials are provided by the original course publisher.</p></footer>
  </EducationPage>;
}
