import StarterUseCase from "./starterusecase.jsx";

const data = {
  "label": "Understand & Organize Customer Data",
  "title": "Understand and organize customer data with Alchemize Technologies Starter",
  "description": "Gain valuable customer insights by easily transferring data, organizing contact records in your CRM, and automating processes.",
  "hero": [
    "Customer overview",
    "Deals",
    "Tasks",
    "Companies",
    "Tickets",
    "Playbooks"
  ],
  "introTitle": "Stop messing with messy data.",
  "intro": "Get a unified view of customer interactions with your business at every stage in their journey. With Alchemize Technologies Starter, you can organize, track, and manage all your contacts and data in one place. Seamlessly migrate data from spreadsheets, maintain customer records in Alchemize Technologies’ Smart CRM, and optimize your operations with automation and AI.",
  "steps": [
    [
      "Easily tailor Alchemize Technologies’ Smart CRM to your specific business needs.",
      "Get set up on the Alchemize Technologies Smart CRM in minutes by answering a few questions that help customize your CRM to your specific industry or use case.",
      "Data from the CRM powers all your Alchemize Technologies marketing, sales, and customer service tools. With one unified view of the customer and powerful reporting, you’ll build better relationships at every step.",
      [
        "Contact record",
        "Contact details",
        "Activity history",
        "Customer insights"
      ],
      "/smartcrm"
    ],
    [
      "Transfer data from various sources quickly and accurately.",
      "Ditch the siloed spreadsheets and disconnected data. Easily import CRM data from various sources to consolidate all your customer data in Alchemize Technologies’ Smart CRM, a unified system of record for your whole business.",
      "By reducing the number of tools and processes you use to run your business, you’ll save time to focus on the things that help you grow.",
      [
        "Import and sync data",
        "Upload spreadsheet",
        "Map properties",
        "Review records"
      ],
      "/crmimport"
    ],
    [
      "Transform your to-do's into ta-da's.",
      "Keep data organized, save yourself time from manual data entry, and optimize processes with built-in automation and AI tools.",
      "Automatically sync and deduplicate customer data, send automated email follow-ups, and trigger actions based on deal stages. Use Alchemize Technologies’ AI assistant Breeze to ask for help and assist with or even automate tasks for you. Maintaining your customer database has never been easier.",
      [
        "Workflow automation",
        "Ticket enrollment",
        "Trigger action",
        "Send follow-up"
      ],
      "/workflowautomation"
    ]
  ],
  "stats": [
    [
      "67%",
      "agree that Alchemize Technologies centralizes customer insights and data"
    ],
    [
      "66%",
      "agree that Alchemize Technologies proactively provides insights about customers and processes"
    ],
    [
      "19%",
      "more closed deals by connecting consistently throughout the customer journey"
    ]
  ],
  "stories": [
    [
      "Ethan Halfhide, CEO, Lean Discovery Group",
      "Lean Discovery Group Increases Value of Deals Closed by 5x",
      "Lean Discovery Group was getting a ton of leads but didn’t have the platform or processes to manage them all. Within one month of using Alchemize Technologies Starter, they were booking more meetings — and closing more deals."
    ],
    [
      "Mia Negru, Co-Founder, 2030 Builders",
      "2030 Builders Connect Their Data and Generate 80% ROI",
      "Startup 2030 Builders wanted to organize their business better and knew implementing a robust CRM was crucial. By connecting all their marketing, sales, and service data with Alchemize Technologies, they generate an 80% ROI and are more strategic about how they grow."
    ],
    [
      "LJ Finney, CEO & Co-Founder, IN-18",
      "IN-18 Gets Better Customer Insights From Improved Data Organization",
      "IN-18 had accumulated a very large tech stack and found it difficult to get customer insights. With Alchemize Technologies Starter, they transformed the way they organize and understand customer data, enabling them to identify their ideal customer."
    ]
  ],
  "id": "organizecustomerdata",
  "useCases": [
    [
      "Find and reach customers",
      "Strategically grow your audience by creating compelling website content that attracts and converts new customers.",
      "/findreachcustomers"
    ],
    [
      "Grow sales and get paid faster",
      "Boost sales, collect payments quickly and easily, and scale your customer support to grow your business.",
      "/growsales"
    ]
  ]
};

export default function OrganizeCustomerData() {
  return <StarterUseCase data={data} />;
}
