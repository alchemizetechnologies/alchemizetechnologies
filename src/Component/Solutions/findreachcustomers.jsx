import StarterUseCase from "./starterusecase.jsx";

const data = {
  "label": "Find & Reach Customers",
  "title": "Find and reach customers with Alchemize Technologies Starter",
  "description": "Easily generate and optimize marketing content that attracts and converts new customers. From creation to conversion, you’ll drive fast results at every step.",
  "hero": [
    "Marketing performance",
    "Contacts by source",
    "Landing page views",
    "Blog post views"
  ],
  "introTitle": "Your new customers are already out there. We just help you reach them.",
  "intro": "The key to reaching the right customers for your business is creating content that meets their needs. Alchemize Technologies’ Starter plan includes tools to create content quickly. And with easy-to-use website builder, conversion, and automation tools, you can turn all those website visitors into valuable business leads.",
  "steps": [
    [
      "Create content that attracts the right prospects to your website.",
      "Easily build your website with website themes and templates — no designers or developers necessary. You’ll get secure website hosting and insights from website analytics right out of the box.",
      "Integrated tools like the AI content writer help you accelerate content generation for your web pages and landing pages so you can turn your website into a magnet for the right customers for your business.",
      [
        "Website editor",
        "Drag-and-drop sections",
        "Themes and templates",
        "Page preview"
      ],
      "/aicontentwriter"
    ],
    [
      "Convert website visitors into qualified leads.",
      "Use our simple drag-and-drop form builder to quickly create mobile-friendly forms that fill your CRM with new leads from your landing pages. Drive website visitors to the right landing pages with personalized calls-to-action.",
      "Bring in additional prospects with targeted ad campaigns, and manage existing ads running on Google, Facebook, Instagram, or LinkedIn right inside the Alchemize Technologies platform.",
      [
        "Form builder",
        "Name and email",
        "Personalized CTA",
        "Lead capture"
      ],
      "/landingpages"
    ],
    [
      "Put lead nurturing on autopilot.",
      "Alchemize Technologies’ email marketing tools make it easy for anyone to design eye-catching emails, schedule sends for optimal timing, and track key metrics. Send personalized messages using customizable templates and list segmentation to drive better engagement.",
      "Then let email automation do the heavy lifting to nurture new leads into sales-ready prospects, save you time, and scale your efforts.",
      [
        "Email automation",
        "Personalized message",
        "Schedule send",
        "Track engagement"
      ],
      "/marketing"
    ]
  ],
  "stats": [
    [
      "34%",
      "increase in inbound lead performance"
    ],
    [
      "78%",
      "increase in website traffic"
    ],
    [
      "106%",
      "increase in email clickthrough rate"
    ]
  ],
  "stories": [
    [
      "Mia Negru, Co-Founder, 2030 Builders",
      "2030 Builders Attributes 33% of Revenue to Leads Generated With Alchemize Technologies",
      "Like many startups, 2030 Builders faced the challenge of finding and engaging potential customers. Today, the business has transformed the way it captures leads, attributing one third of its revenue to lead generation and nurturing efforts conducted with Alchemize Technologies."
    ],
    [
      "Ethan Halfhide, CEO, Lean Discovery Group",
      "Lean Discovery Group Increases Value of Deals Closed by 5x",
      "Lean Discovery Group was getting a ton of leads but didn’t have the platform or processes to manage them all. Within one month of using Alchemize Technologies Starter, they were booking more meetings — and closing more deals."
    ],
    [
      "Lesley Batson, Founder and Chief Wealth Strategist, Rebel Rock Wealth",
      "Rebel Rock Wealth Boosts Revenue by 25% Year-Over-Year",
      "With Alchemize Technologies Starter, Rebel Rock Wealth solves its most acute pain points. In addition to increasing revenue 25% YoY, the boutique business captures more leads, maximizes sales opportunities, and saves its founder five to seven hours of work per week."
    ]
  ],
  "id": "findreachcustomers",
  "useCases": [
    [
      "Grow sales and get paid faster",
      "Boost sales, collect payments quickly and easily, and scale your customer support to grow your business.",
      "/growsales"
    ],
    [
      "Understand and organize customer data",
      "Gain valuable customer insights by easily transferring data, organizing contact records in your CRM, and automating processes.",
      "/organizecustomerdata"
    ]
  ]
};

export default function FindReachCustomers() {
  return <StarterUseCase data={data} />;
}
