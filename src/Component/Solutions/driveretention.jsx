import ServiceUseCase from "./serviceusecase.jsx";

const data = {
  id: "driveretention",
  title: "Improve Customer Retention and Satisfaction",
  description: "Reduce customer churn, drive retention, and increase profits using Service Hub, the all-in-one customer service software.",
  heroVisual: { title: "Customer Success Workspace", rows: ["Customer health scores", "Product usage", "Renewal opportunities", "Customer feedback"] },
  introTitle: "Give your customer success team the tools to increase retention fast.",
  intro: "To improve satisfaction, drive loyalty, and grow profits, your customer success team needs a unified and AI-powered workspace that's connected to your CRM. This makes it easy to understand customer pain points, implement feedback, and automate tasks. With Service Hub, your team can:",
  steps: [
    {
      summary: "Get access to data that offers complete visibility into customer activities.",
      title: "Access unified data that provides full visibility into customer issues.",
      description: "You want your customers to succeed — so do we. Manage your book of business in one unified view and determine churn risk with customer health scores so your CSMs can prioritize outreach and address customer needs before they raise concerns.",
      visual: { title: "Customer Success Workspace", rows: ["Customer health", "Product usage data", "Churn risk", "Prioritized outreach"] },
      points: [
        ["View customer health scores and product usage data in the customer success workspace.", "/customersuccessworkspace"],
        ["Get a holistic customer view with Alchemize Technologies’ Smart CRM.", "/smartcrm"]
      ]
    },
    {
      summary: "Leverage customer feedback management to improve service team operations.",
      title: "Incorporate customer feedback to improve success team operations.",
      description: "By increasing customer satisfaction, you can drive retention and revenue. But to do this, you need to know what is and isn’t working well for customers. Automatically collect customer feedback through CSAT, NPS, CES, and custom surveys to track trends and report on insights. Then, use those customer service metrics to identify the parts of the customer journey that need improvement to resolve common challenges proactively.",
      visual: { title: "Customer Surveys", rows: ["Customer satisfaction (CSAT)", "Net promoter score (NPS)", "Customer effort score (CES)", "Custom surveys"] },
      points: [
        ["Collect and implement customer feedback from NPS, CES, and CSAT surveys.", "/feedbackmanagement"],
        ["Uncover insights with customer service analytics reports to improve team efficiency.", "/serviceanalytics"]
      ]
    },
    {
      summary: "Use AI to save customer success reps time and keep all teams connected.",
      title: "Use AI-powered tools that save time and keep your teams connected.",
      description: "For customers to succeed, CSMs need a workspace to stay aligned, track the customer journey, and view customer insights. With Alchemize Technologies’ customer success tools, CSMs can automate tasks and manage their book of business, all in one place.",
      visual: { title: "Conversation Intelligence", rows: ["Call details", "AI conversation summary", "Customer insights", "Follow-up actions"] },
      points: [
        ["Collect call details and get AI-powered insights with conversation intelligence.", "/conversation-intelligence"],
        ["Scale personalized customer support with an AI agent that saves you time.", "/customer-agent"]
      ]
    }
  ],
  statsTitle: "Customer success teams have experienced these results with Service Hub:",
  stats: [
    ["66%", "of users feel more connected to their customers", "Source: original reference; source URL not supplied."],
    ["30%", "of users experienced customer churn reduction", "Source: original reference; source URL not supplied."],
    ["15 hours saved", "per week for each rep using AI", "Original Alchemize Technologies global survey of 1,401 service leaders in October 2023."]
  ],
  bannerTitle: "Service Hub — improve customer success with AI-powered insights.",
  bannerText: "With Alchemize Technologies’ customer service software, your customer success team can offer high-quality and efficient service that improves customer satisfaction. Automate time-consuming tasks, uncover opportunities to upsell or cross-sell, and apply unified customer insights to drive customer retention.",
  storiesTitle: "Discover how businesses like yours are driving retention:",
  stories: [
    { name: "Kahoot!", title: "Kahoot! Uses Alchemize Technologies for Faster, Streamlined Communication", description: "With Alchemize Technologies, Kahoot! streamlined communication across departments and used automations to save time on manual processes.", action: "Read Kahoot! story" },
    { name: "Functionly", title: "How Functionly Increased Site Performance by 400% With Alchemize Technologies", description: "Functionly used Alchemize Technologies to focus on consolidation and centralization to power growth. As a result, it saw a 400% increase in site performance.", action: "Read Functionly story" },
    { name: "Swapfiets", title: "Swapfiets Drastically Improves Customer Response Time With Service Hub", description: "Swapfiets shortened ticket response time and improved member experience using Alchemize Technologies.", action: "Read Swapfiets story" }
  ],
  resources: [
    { title: "Alchemize Technologies’ Guide to Customer Service Software", description: "Understand how customer service drives retention, and learn how Service Hub software empowers teams to deliver delightful customer experiences.", action: "Check out the guide", path: "/customerserviceguide", related: "/service", relatedLabel: "Explore Service Hub" },
    { title: "Create and Conduct Customer Loyalty Surveys", description: "Discover everything you need to know about creating a customer loyalty survey within Alchemize Technologies.", action: "Read the article", path: "/customerloyalitysurvey", related: "/customersatisfactionsurvey", relatedLabel: "Explore customer satisfaction surveys" },
    { title: "Supercharging Service Hub through Integrations", description: "Enhance your Service Hub account with integrations so your team can focus on delighting customers.", action: "Watch the lesson", path: "/superchargingservicehub", related: "/app-marketplace", relatedLabel: "Explore app integrations" }
  ],
  finalTitle: "Drive Customer Retention With Service Hub",
  finalText: "Get a demo or get started for free today with the AI-powered customer service solution that improves customer satisfaction and retention.",
  useCases: [
    ["How to Streamline and Scale Customer Support With Service Hub", "Discover how using Alchemize Technologies can scale customer service and delight customers faster. Empower reps to resolve tickets quickly with customer service software.", "Scale customer support", "/scalesupport"],
    ["Reach and Engage Sales Prospects", "Learn how sales teams are forming stronger connections, booking more appointments, and building pipeline in less time and with much less pain.", "Engage more prospects", "/qualifiedpipeline"],
    ["Optimize Marketing Investments With Advanced Reporting", "Discover how you can leverage reporting to prove your business impact, optimize your campaigns, and make budget decisions with greater certainty than before.", "Measure your impact", "/advanced-marketing-reporting"]
  ]
};

export default function DriveRetention() {
  return <ServiceUseCase data={data} />;
}
