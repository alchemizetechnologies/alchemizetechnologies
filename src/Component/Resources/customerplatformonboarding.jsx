import OnboardingDetailLayout, {
  timTestimonial,
} from "./OnboardingDetailLayout.jsx";

const data = {
  title: "Customer Platform Onboarding",

  description:
    "Get technical and strategic guidance on setting up your Alchemize Technologies suite of software to grow. With an onboarding plan aligned to your company goals and tech stack, we’re here to help you — every step of the way.",

  overview:
    "Customer Platform Onboarding is designed for new customers using Alchemize Technologies’ full Customer Platform for the first time. We’ll guide you through best practices, give recommendations on how to utilize your data in Alchemize Technologies, and help you optimize the functionality that Alchemize Technologies offers – all with your business objectives in mind.",

  tableIntro:
    "When buying Enterprise Customer Platform, use the table below to evaluate whether the Enterprise or Premier onboarding option is best for your business.",

  plans: ["Professional", "Enterprise", "Premier"],

  showPrice: true,
  carousel: true,

  topics: [
    "How your data lives in Alchemize Technologies and segmenting your data",
    "Automated lead nurturing and internal lead assignment setup",
    "Consulting to migrate/import data from your legacy systems",
    "Data quality best practice",
    "Creating a customized ticket pipeline",
    "Live chat implementation",
    "Baseline reporting setup and review",
    "Includes custom reporting",
    "Business process mapping and standard CRM customization for your processes",
    "Optimizing your website and blog",
    "Custom reporting to track KPIs, site performance reporting, reporting by brand domain",
    "Content partitioning",
    "Best practice for managing multiple business units in Alchemize Technologies",
    "Creating custom dashboards",
    "Advice on implementation and use of native/3rd-party integrations",
    "Programmable automation with Operations Hub",
    "Advanced Alchemize Technologies tool tactics",
    "Consulting through the setup of multiple business units",
    "Maximum 2 business units",
    "Custom integrations",
    "Bringing business units together into a single portal",
  ],

  testimonial: timTestimonial,
};

export default function CustomerPlatformOnboarding() {
  return <OnboardingDetailLayout data={data} />;
}