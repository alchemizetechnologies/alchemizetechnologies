import ServiceResource from "./serviceresource.jsx";

const data = {
  "kind": "docs",
  "title": "Set up help desk",
  "eyebrow": "Knowledge Base / Service / Help Desk",
  "meta": "Last updated: November 12, 2026",
  "intro": [
    "The help desk workspace is a central location where your team can manage tickets across channels. Connect chat, email, form, calling, custom, WhatsApp and Facebook Messenger channels to consolidate your support process in one place.",
    "From help desk, support agents can respond to tickets, prioritize issues, collaborate with teammates, and triage customer requests more efficiently.",
    "To build more efficient support processes with AI, learn how to scale 24/7 support."
  ],
  "sections": [
    {
      "title": "Set up help desk",
      "blocks": [
        [
          "p",
          "If this is your first time setting up help desk, you'll be guided through a setup flow to help you customize the workspace."
        ],
        [
          "ol",
          [
            "In your account, click More, then navigate to Service > Help Desk. If More does not appear, navigate to Service > Help Desk directly.",
            "Click Set up help desk."
          ]
        ],
        [
          "visual",
          "Help desk setup flow"
        ],
        [
          "p",
          "Follow the prompts to answer questions about your support team, preferred channels, existing tools, and default layout."
        ],
        [
          "notice",
          "Please note: for each selected channel, a test connection is created so you can preview how tickets will appear in help desk. No messages are sent to customers via these test channels. Test connections are not yet available for Calling, WhatsApp, or Facebook Messenger."
        ],
        [
          "p",
          "In the bottom right, click Create your help desk."
        ],
        [
          "p",
          "You will be redirected to the help desk workspace, which includes sample tickets that simulate real support interactions."
        ]
      ]
    },
    {
      "title": "Configure and manage help desk",
      "blocks": [
        [
          "p",
          "After your initial setup, use the resources below to connect your live channels, organize your workspace, set up automation, create and respond to tickets, and report on help desk activities."
        ]
      ]
    },
    {
      "title": "Configure ticket setup",
      "blocks": [
        [
          "p",
          "Before you start managing tickets in help desk, ensure your ticket pipeline and statuses reflect your support process. You can also configure default values for incoming help desk tickets, including the pipeline, status, priority, and other ticket properties."
        ],
        [
          "li",
          "Set up and manage ticket pipelines"
        ],
        [
          "li",
          "Customize default properties for new tickets in help desk"
        ]
      ]
    },
    {
      "title": "Connect channels to help desk",
      "blocks": [
        [
          "p",
          "Before you can start communicating with customers in help desk, connect channels to create tickets from incoming messages. When you connect a channel, new incoming messages will appear in your help desk. If you’ve chosen to migrate existing conversations over to help desk when connecting a channel, historical conversations will also appear."
        ],
        [
          "notice",
          "Please note: help desk is not yet available on the Alchemize Technologies mobile app (as stated in the supplied reference)."
        ],
        [
          "link",
          "Connect channels to help desk",
          "/connectchannels"
        ],
        [
          "li",
          "Migrate an existing inbox or chatflow to help desk"
        ],
        [
          "li",
          "Set up a calling channel in help desk"
        ],
        [
          "li",
          "Sync and manage help desk tickets in Slack"
        ],
        [
          "li",
          "Sync and manage help desk tickets in Microsoft Teams."
        ],
        [
          "li",
          "Sync and manage help desk tickets in Google Chat."
        ],
        [
          "li",
          "Connect WhatsApp to help desk"
        ],
        [
          "li",
          "Connect custom channels to help desk"
        ]
      ]
    },
    {
      "title": "Organize help desk",
      "blocks": [
        [
          "p",
          "Manage tickets efficiently by using the default views or create custom views. You can group members into teams to easily control what’s visible for each team. Customize the help desk sidebars so your team can efficiently manage tickets."
        ],
        [
          "li",
          "Organize teams and views in help desk"
        ],
        [
          "li",
          "Customize the right sidebar of help desk"
        ],
        [
          "li",
          "Customize views in the left sidebar of help desk"
        ],
        [
          "li",
          "Search for tickets in help desk"
        ],
        [
          "li",
          "Use help desk spaces"
        ]
      ]
    },
    {
      "title": "Configure your help desk settings",
      "blocks": [
        [
          "p",
          "Set up your help desk settings to improve your team's efficiency and responsiveness to handle tickets effectively. You can direct tickets to the right agents, configure your working hours and set clear SLA goals."
        ],
        [
          "li",
          "Manage user availability for help desk"
        ],
        [
          "li",
          "Manage user out of office hours for help desk"
        ],
        [
          "li",
          "Set ticket capacity limits for users in help desk"
        ],
        [
          "li",
          "Set a default email address for teams in help desk"
        ],
        [
          "li",
          "Set SLA goals in help desk"
        ],
        [
          "li",
          "Turn on automatic transcripts"
        ],
        [
          "link",
          "Explore SLA management",
          "/slamanagement"
        ]
      ]
    },
    {
      "title": "Route tickets in help desk",
      "blocks": [
        [
          "p",
          "Manually assign tickets, or set up automatic routing rules so that tickets are automatically routed to specific users and teams in your account."
        ],
        [
          "li",
          "Route tickets in help desk"
        ],
        [
          "li",
          "Route tickets in help desk based on agent skills"
        ]
      ]
    },
    {
      "title": "Create, respond and manage tickets in help desk",
      "blocks": [
        [
          "p",
          "Help desk allows you to navigate between existing tickets and create new ones without having to leave the workspace. You can respond and manage tickets directly in help desk, enable automatic transcripts and, move and merge tickets."
        ],
        [
          "li",
          "Create and respond to tickets in help desk"
        ],
        [
          "li",
          "Manage tickets in help desk"
        ],
        [
          "li",
          "Use reply recommendations in help desk"
        ]
      ]
    },
    {
      "title": "Report on help desk tickets",
      "blocks": [
        [
          "p",
          "Track and analyze your support team's performance over time."
        ],
        [
          "li",
          "Analyze help desk activities"
        ],
        [
          "li",
          "Use the help desk coaching page"
        ],
        [
          "link",
          "Create service reports in the service analytics suite",
          "/servicereports"
        ]
      ]
    }
  ],
  "related": [
    [
      "Scale 24/7 support",
      "/scalesupport"
    ],
    [
      "9 Ways You Can Use AI to Improve Help Desk Management",
      "/aihelpdesk"
    ]
  ],
  "note": "Adapted from the supplied Alchemize Technologies documentation. Subscription and interface instructions are reference content; actual Alchemize Technologies account functionality has not been verified. Unprovided documentation links are displayed as text."
};

export default function SetupHelpDesk() {
  return <ServiceResource data={data} />;
}
