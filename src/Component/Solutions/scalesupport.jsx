import ServiceUseCase from "./serviceusecase.jsx";

const data = {
  id: "scalesupport",
  title: "Streamline and Scale Support to Serve Customers Faster",
  visualTitle: "Streamline and Scale Customer Support",
  description: "Give your customer service team the tools to scale support operations efficiently, deliver personalized experiences, and provide value to customers using Service Hub.",
  heroVisual: { title: "Streamline and Scale Customer Support", rows: ["Unified help desk", "Knowledge base", "Customer portal", "AI customer agent"] },
  introTitle: "Close support tickets faster and provide more value to your customers.",
  intro: "Your customers expect efficient, easy, and personalized support. Using Service Hub, your team can consistently meet and exceed customer expectations to improve loyalty by:",
  steps: [
    {
      summary: "Streamlining operations with omnichannel customer service.",
      title: "Streamline support operations with omnichannel customer service.",
      description: "Give your customer service reps access to Alchemize Technologies’ omnichannel service tools that streamline support processes and provide a company-wide and unified view of the customer.",
      visual: { title: "Help Desk", rows: ["Incoming support tickets", "Email and live chat", "Assigned team members", "Automated handoffs"] },
      points: [
        ["Meet customers where they are and get a complete view of customer data with an omnichannel workspace.", "/omnichannel"],
        ["Automate workflows and handoffs across the team with full visibility.", "/workflowautomation"]
      ]
    },
    {
      summary: "Offering self-service and customer transparency.",
      title: "Promote self-service and customer transparency.",
      description: "Promote self-service capabilities, foster customer transparency, and create an efficient support environment that puts the customer at the center of every interaction.",
      visual: { title: "Knowledge Base", rows: ["Search for answers", "Getting started", "Frequently asked questions", "Customer portal"] },
      points: [
        ["Enable customers to find the answers they need through knowledge base software.", "/knowledgebasesoftware"],
        ["Give customers ownership of their support with a personalized customer portal.", "/customerportal"]
      ]
    },
    {
      summary: "Using AI-powered customer service tools to optimize efficiency.",
      title: "Use AI-powered customer service tools to optimize efficiency.",
      description: "Offer 24/7, personalized service through an AI-powered customer support solution. Tailor support by communication channel, prior interactions, and issue type.",
      visual: { title: "AI Customer Agent", rows: ["Customer question", "AI-generated response", "Ticket summary", "Handoff to a human agent"] },
      points: [
        ["Automate customer support with an on-brand AI customer service agent that can be trained in minutes.", "/customer-agent"],
        ["Use AI-powered help desk ticket summarization to free up your team and get ticket context faster.", "/helpdesk"]
      ]
    }
  ],
  statsTitle: "Customer service teams have experienced these results with Service Hub:",
  stats: [
    ["13x", "faster ticket resolution time", "Source: original reference; source URL not supplied."],
    ["32%", "increase in ticket close rate", "Source: original reference; source URL not supplied."],
    ["76%", "of AI users say it saves time", "Original Alchemize Technologies global AI survey of 3,103 business professionals in March 2024."]
  ],
  bannerTitle: "Service Hub — scale support and serve your customers faster.",
  bannerText: "Scale support and offer a delightful customer experience to drive customer retention with Alchemize Technologies’ AI-powered customer service software, Service Hub. Provide 24/7 availability with the tools customers need to self-serve, and empower reps with helpful insights so they can solve the deepest customer challenges.",
  storiesTitle: "Discover how companies are saving time and growing their business:",
  stories: [
    { name: "Unific", title: "Unific's Alchemize Technologies Help Desk", description: "With the Service Hub-powered help desk, Unific offered self-service options to their smaller customers while giving custom and high-touch service to larger customers.", action: "Read Unific story" },
    { name: "Boyd Corporation", title: "Boyd Switches from Pardot and Captures 82% More Quality Leads", description: "Boyd saw five-times faster service ticket time-to-close, improved lead quality, and increased productivity without adding headcount by using Service Hub.", action: "Read Boyd story" },
    { name: "eXp Realty", title: "eXp Realty Communicates With 90,000+ Agents through Alchemize Technologies", description: "With Alchemize Technologies, eXp Realty can communicate with over 90,000 reps in a single location while also tracking the customer lifecycle and their most important metrics.", action: "Read eXp Realty story" }
  ],
  resources: [
    { title: "9 Ways You Can Use AI to Improve Help Desk Management", description: "Read about nine ways AI can make help desk management easier, faster, and more effective for your team and customers.", action: "Read the blog", path: "/aihelpdesk" },
    { title: "Alchemize Technologies’ Guide to Customer Service Software", description: "Understand how customer service drives business growth, and learn how Service Hub software empowers teams to deliver delightful customer experiences.", action: "Check out the guide", path: "/customerserviceguide" },
    { title: "Get an Overview of the Help Desk Workspace", description: "Understand what Alchemize Technologies’ help desk feature is and how to get the most out of it.", action: "Read the article", path: "/setuphelpdesk" }
  ],
  finalTitle: "Scale Customer Support Today With Service Hub",
  finalText: "Get a demo or get started for free today with the AI-powered service solution that scales with your reps and customers.",
  useCases: [
    ["How to Improve Customer Retention and Satisfaction With Service Hub", "Discover how Alchemize Technologies can help CSMs improve customer satisfaction and drive retention through 360 insights, automation, and AI-powered customer service tools.", "Improve customer retention", "/driveretention"],
    ["Attract and Convert High-Quality Leads", "Find out how companies like yours connect their data to seamlessly attract qualified leads, convert them into customers, and drive revenue.", "Get better leads", "/generateleads"],
    ["Optimize Marketing Investments With Advanced Reporting", "Discover how you can leverage reporting to prove your business impact, optimize your campaigns, and make budget decisions with greater certainty than before.", "Measure your impact", "/advanced-marketing-reporting"]
  ]
};

export default function ScaleSupport() {
  return <ServiceUseCase data={data} />;
}
