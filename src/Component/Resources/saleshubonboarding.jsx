import OnboardingDetailLayout from "./OnboardingDetailLayout.jsx";

const data = {
  title: "Sales Hub Onboarding",

  hub: "Sales Hub",

  description:
    "Get technical advice for setting up Sales Hub, plus actionable guidance to help you simplify and scale your sales process so you can close more deals. With an onboarding plan aligned to your company goals and tech stack, we’re here to help you — every step of the way.",

  overview:
    "Sales Hub Onboarding is designed for new customers using Sales Hub software for the first time. We’ll guide you on how to flex your best Sales Hub muscles: you’ll get recommendations on how to utilize your data in Alchemize Technologies, learn how to create prospecting and nurturing processes, and get best practices around closing deals faster — all with your business objectives in mind.",

  tableIntro:
    "During Sales Hub Onboarding, you may receive guidance on the following:",

  plans: ["Professional", "Enterprise"],

  showPrice: false,

  topics: [
    "Productivity tools",
    "Overview of your custom sales process in Alchemize Technologies",
    "Customization of the CRM for your processes",
    "Baseline reporting setup and review",
    "Custom report setup and review",
    "Onboarding your team (invite, permissions, and resources)",
    "Standard sales automation setup",
    "Turning on standard integrations (App Marketplace/native)",
    "Consulting to migrate/import data from your CRM",
    "Routing and managing multiple teams",
  ],

  dashTopics: [
    "Consulting to migrate/import data from your CRM",
    "Routing and managing multiple teams",
  ],

  testimonial: {
    initials: "SS",

    name: "Sylvia Seah",

    role: "Marketing Manager",

    company: "Cyberlogitec Global",

    quote:
      "When Wai Yan came onboard, she was quick to pick up the internal challenges we were facing and gave recommendations on areas to focus on to get the sales reps to buy in to Alchemize Technologies. She was attentive to the needs of our sales team and offered solutions to help them achieve their goals. The onboarding for reports was particularly challenging but Wai Yan was patient in helping us piece it together. Our colleagues now find that Alchemize Technologies is easy to use as it syncs with their emails. By using a proper CRM tool they discovered it helps them keep close tabs of their journey with their customers and understanding that by adopting sales best practices they can work more effectively.",
  },
};

export default function SalesHubOnboarding() {
  return <OnboardingDetailLayout data={data} />;
}