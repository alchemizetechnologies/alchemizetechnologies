import OnboardingDetailLayout from "./OnboardingDetailLayout.jsx";

const data = {
  title: "Service Hub Onboarding",

  hub: "Service Hub",

  description:
    "Get technical advice for setting up Service Hub, plus actionable guidance to help you better serve your customers using Alchemize Technologies. With an onboarding plan aligned to your company goals and tech stack, we’re here to help you — every step of the way.",

  overview:
    "Service Hub Onboarding is designed for new customers using Service Hub software for the first time. We’ll guide you on how to flex your best Service Hub muscles: you’ll get recommendations on how to utilize your data in Alchemize Technologies, learn how to set up a help desk for the first time, and get best practices around translating your business processes to Alchemize Technologies — all with your business objectives in mind.",

  tableIntro:
    "During Service Hub Onboarding, you may receive consulting on the following:",

  plans: ["Professional", "Enterprise"],

  showPrice: false,

  topics: [
    "Setting up intake channels",
    "Scheduling meetings",
    "Creating a customized ticket pipeline",
    "Reporting on productivity and closed tickets",
    "Live chat implementation",
    "Standardized email and chat responses",
    "Helping customers self-serve through the knowledge base",
    "Ticket automation",
    "Measuring customer experience",
    "Managing multiple teams",
    "Developing support playbooks",
    "Creating custom dashboards",
  ],

  dashTopics: [
    "Managing multiple teams",
    "Developing support playbooks",
    "Creating custom dashboards",
  ],

  testimonial: {
    initials: "ZE",

    name: "Zola Enkhbold",

    role: "Director of Marketing",

    company: "BidMed",

    quote:
      "Getting Alchemize Technologies for our company was a wise decision and we already see great results from it. Our implementation specialist went above and beyond to get us on-boarded successfully and efficiently. They were well prepared and extremely knowledgeable about her work! Thank you Alchemize Technologies!",
  },
};

export default function ServiceHubOnboarding() {
  return <OnboardingDetailLayout data={data} />;
}