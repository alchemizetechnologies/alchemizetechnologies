import OnboardingDetailLayout, {
  timTestimonial,
} from "./OnboardingDetailLayout.jsx";

const data = {
  title: "Marketing Hub Onboarding",

  hub: "Marketing Hub",

  description:
    "Get technical and strategic guidance on setting up and using Marketing Hub to grow traffic, convert leads, and achieve your marketing goals. With an onboarding plan aligned to your company goals and tech stack, we’re here to help you — every step of the way.",

  overview:
    "Marketing Hub Onboarding is designed for new customers using Marketing Hub software for the first time. We’ll guide you on how to flex your best Marketing Hub muscles: you’ll get recommendations on how to utilize your data in Alchemize Technologies, learn how to create automation and nurturing processes, and get best practices around lead generation and qualification — all with your business objectives in mind.",

  tableIntro:
    "During Marketing Hub Onboarding, you may receive guidance on the following:",

  plans: ["Professional", "Enterprise"],

  showPrice: true,
  carousel: true,

  topics: [
    "How your data lives in Alchemize Technologies",
    "Lead capture and conversion paths",
    "Segmenting your data",
    "Email marketing",
    "Traffic and website analytics",
    "Content strategy",
    "Automated lead nurturing and internal lead assignment setup",
    "Consulting to migrate/import data from your CRM",
    "Campaign setup and analysis",
    "Calculated properties and custom reporting",
    "Permissioning, team setup and managing multiple brands in Alchemize Technologies",
  ],

  dashTopics: [
    "Calculated properties and custom reporting",
    "Permissioning, team setup and managing multiple brands in Alchemize Technologies",
  ],

  testimonial: timTestimonial,
};

export default function MarketingHubOnboarding() {
  return <OnboardingDetailLayout data={data} />;
}