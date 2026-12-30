import StarterUseCase from "./starterusecase.jsx";

const data = {
  "label": "Grow Sales & Get Paid Faster",
  "title": "Grow sales and get paid faster with Alchemize Technologies Starter",
  "description": "Close more deals, collect payments quickly and easily, and manage your customer relationships — all in one place.",
  "hero": [
    "Sales workspace",
    "Deal pipeline",
    "Payment status",
    "Tasks",
    "Customer tickets"
  ],
  "introTitle": "Your bottom line is our top-of-mind.",
  "intro": "You don’t need a big team to increase sales or drive better customer retention. Just like you, Alchemize Technologies Starter wears many hats, helping to simplify your sales process and manage existing customer relationships. Easily grow pipeline, process payments, and provide a better customer experience, all in one place.",
  "steps": [
    [
      "Don't leave your sales pipeline up to chance.",
      "Prospecting agent handles the research so you don't have to.",
      "Find the right accounts, source contacts, and draft personalized outreach based on real buying signals, all in one place. Spend less time on manual prospecting and more time on conversations that close.",
      [
        "Sales analytics",
        "Prospecting agent",
        "Buying signals",
        "Deal funnel"
      ],
      "/prospecting-agent"
    ],
    [
      "Spend less time managing and chasing payments.",
      "Billing your customers shouldn't get in the way of building your business.",
      "Generate professional-looking invoices and quotes quickly. Then easily accept digital payments with Alchemize Technologies’ built-in payment processing tool, or integrate with a pre-existing Stripe or QuickBooks Online account. And with subscriptions, you can automate payments and customer communications to make sure you’re always getting paid on time.",
      [
        "Create invoice",
        "Add payment link",
        "Payment processing",
        "Subscriptions"
      ],
      "/payments"
    ],
    [
      "Scale customer support without scaling headcount.",
      "Deliver a world-class service experience that delights and retains your customers.",
      "Automatically assign, organize, and prioritize support tickets. Quickly respond to customer issues with live chat, or use AI-powered chatbots to create tickets and send customers to the right support resources so they don’t have to wait for a response, especially when you’re offline.",
      [
        "Customer support",
        "Create ticket",
        "Assign and prioritize",
        "AI-powered chatbot"
      ],
      "/scalesupport"
    ]
  ],
  "stats": [
    [
      "97%",
      "increase in deal close rate"
    ],
    [
      "57%",
      "higher deal close rate with Alchemize Technologies payments compared to other payment solutions"
    ],
    [
      "33%",
      "increase in tickets closed"
    ]
  ],
  "stories": [
    [
      "Mia Negru, Co-Founder, 2030 Builders",
      "2030 Builders Generates 80% ROI and Revolutionizes Sales Outreach",
      "Startup 2030 Builders wanted to drive sales growth and knew implementing a robust CRM was crucial. With Alchemize Technologies’s platform, they’re now closing more deals faster, and for every $100 they invest in the platform, they generate $800 in revenue."
    ],
    [
      "LJ Finney, CEO & Co-Founder, IN-18",
      "IN-18 Consolidates Payment Tools & Gets Paid Faster",
      "IN-18 had accumulated a very large tech stack and found it difficult to understand customer data. With Alchemize Technologies Starter, they consolidated their 5 payment platforms into one, got paid faster, and clarified who their ideal customer is."
    ],
    [
      "Ethan Halfhide, CEO, Lean Discovery Group",
      "Lean Discovery Group Increases Value of Deals Closed by 5x",
      "Lean Discovery Group was getting a ton of leads but didn’t have the platform or processes to manage them all. Within one month of using Alchemize Technologies Starter, they were booking more meetings — and closing more deals."
    ]
  ],
  "id": "growsales",
  "useCases": [
    [
      "Find and reach customers",
      "Strategically grow your audience by creating compelling website content that attracts and converts new customers.",
      "/findreachcustomers"
    ],
    [
      "Understand and organize customer data",
      "Gain valuable customer insights by easily transferring data, organizing contact records in your CRM, and automating processes.",
      "/organizecustomerdata"
    ]
  ]
};

export default function GrowSales() {
  return <StarterUseCase data={data} />;
}
