import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

/* ================= ARTICLE CONTENT ================= */

const sections = [
  {
    id: "how-data-sync-works",
    title: "How data sync works",
    content: [
      "When you turn on a sync, data sync creates an internal index of all records in an object. It then uses that index to compare and monitor record changes to see how their state (syncing, failing, or excluded) should change as the record properties are updated.",
      "The internal data sync index continually compares its database (either HubSpot or the connected app) and can recover any dropped or errored API call or endpoint.",
      "When a record is updated, the sync engine examines the entire record against the copy it has and updates its copy to match the real record. This allows it to recover any missed or failed updates.",
      "Data sync might take some time to index all records when initiated, but will ensure a smoother and healthier sync experience.",
      "Data sync uses normalization for matching in supported data sync apps when records are matched on non-unique name fields (for example, company or product names). Capitalization, special characters, and punctuation are ignored when those name values are compared."
    ],
    children: [
      {
        title: "Sync principles",
        content: [
          "A data sync will always be between two apps, one being HubSpot. Every sync has two main phases, independent of the object syncing:"
        ],
        bullets: [
          "The initial sync: starts when a sync is activated or saved. All existing records in both apps are passed through the sync engine to index and, if applicable, sync them.",
          "The incremental sync: when all records are indexed, they are scanned for updates and new records. Indexed records that have changed since the last time they were checked are passed through the sync engine."
        ]
      },
      {
        title: "Initial sync",
        content: [
          "For a two-way sync, the initial sync consists of:"
        ],
        steps: [
          "Index HubSpot: the HubSpot records are scanned, and the ID of the record and its matching identifiers are stored. By default, this is the email for contacts, and name or domain for companies.",
          "Index the other app, and sync: the records from the other app are scanned and synced. Matching identifiers are compared against the HubSpot index. Matching records are passed through the sync engine together.",
          "Sync HubSpot: the HubSpot records are scanned again to check if they need to be synced. This results in the syncing of existing records in HubSpot that are not in the other app."
        ],
        note: [
          "The first record returned by the app's API will be syncable; the next matching record will be considered a duplicate.",
          "Initial syncs for large databases may take some time. Syncs with millions of records may take several days to complete.",
          "Saving the sync will restart the initial sync.",
          "HubSpot will send an email when the initial sync completes."
        ]
      },
      {
        title: "Incremental sync",
        content: [
          "The incremental sync constantly scans for updates in HubSpot and the other app based on the sync direction.",
          "HubSpot checks if there are changes every five minutes. The other app, or its API, uses webhooks to alert of any changes."
        ]
      }
    ]
  },
  {
    id: "connect-an-app",
    title: "Connect an app",
    note: [
      "Permissions required: You must be a Super Admin or have App Marketplace permissions to connect an app in HubSpot. Depending on the app, additional permissions may be required."
    ],
    content: [
      "You can search for and connect to an app in two ways: from the App Marketplace or the imports page."
    ],
    children: [
      {
        title: "Connect an app from the App Marketplace",
        steps: [
          "In your HubSpot account, click the Marketplace icon in the top navigation bar, then select HubSpot Marketplace.",
          "In the search bar, search for and click the app name.",
          "Click Install.",
          "In the dialog box, click Next, then log in to your app account.",
          "Review the requested access permissions, then click Allow. You'll be redirected back to the app page in your HubSpot settings."
        ]
      },
      {
        title: "Connect an app from the imports page",
        steps: [
          "Click Import in the top right of any object home page, or access your import settings.",
          "In your HubSpot account, click the settings icon in the top navigation bar.",
          "In the left sidebar menu, navigate to Import & Export.",
          "Click Go to import.",
          "Click Connect an app.",
          "In the dialog box, search for and select the app name.",
          "Click Install.",
          "You'll be redirected to the app's listing page to continue with the connection steps."
        ],
        image: "Data integration options — Connect an app"
      },
      {
        title: "Connect another account",
        content: [
          "It's possible to connect more than one instance of the same third-party app to HubSpot. For example, if you're managing two Microsoft Dynamics accounts, you can connect and sync data from both accounts with one HubSpot account."
        ],
        steps: [
          "Navigate to Settings > Integrations > Connected Apps.",
          "Click the name of the app.",
          "In the top right, click Account actions > Manage accounts.",
          "In the right panel, click Connect another account.",
          "Proceed with the steps to connect the app to HubSpot."
        ]
      },
      {
        title: "Turn on data sync",
        content: [
          "After connecting the app, you need to configure your app settings and turn the sync on to begin syncing data between the two systems."
        ],
        steps: [
          "Navigate to Settings > Integrations > Connected Apps.",
          "Click the app.",
          "Click Set up your sync.",
          "On the Select the data you want to sync page, select the object to sync in the app and the corresponding HubSpot object.",
          "If you're connecting a spreadsheet app such as Airtable, Smartsheet, Kintone, Monday.com, or Notion, review the recommended HubSpot object mapping.",
          "Review and confirm any recommended object changes, or manually select a different HubSpot object.",
          "Click the arrows dropdown menu and select whether the sync is bi-directional or one-way."
        ],
        image: "Data sync setup — Recommended objects"
      },
      {
        title: "Configure your sync direction",
        content: [
          "On the Configure page, choose the sync direction and map the third-party app’s fields to HubSpot properties.",
          "In the Sync direction section, there are three options:"
        ],
        bullets: [
          "Data syncs between apps: all new and updated object information will be synced between the two apps. Properties will be merged for records that already exist in both systems.",
          "Data syncs only to HubSpot: data will sync only from your third-party app to HubSpot.",
          "Data syncs only to your third-party app: data will sync only from HubSpot to your third-party app."
        ],
        image: "Select data sync direction"
      },
      {
        title: "Configure event sync",
        content: [
          "If the third-party app you're connecting supports event sync, you'll have the ability to sync supported events, like email opens and clicks, from the third-party app to HubSpot."
        ],
        bullets: [
          "Event sync is one-way, from the third-party app to HubSpot.",
          "Event sync only syncs events associated with contact records.",
          "If a contact record fails to sync, any associated event can still sync to HubSpot.",
          "Events will only sync if they are associated with contacts that are already in HubSpot."
        ],
        after: [
          "To turn on event sync, select the checkbox One way sync [your third-party app] event to HubSpot.",
          "In the Data conflict resolution section, select the default app that'll overwrite the other when there are data discrepancies.",
          "If there’s no field value in the default app, no data will be changed in the third-party app. This setting doesn't overrule the selected sync direction."
        ],
        image: "Data conflict resolution settings"
      },
      {
        title: "Review your field mappings",
        content: [
          "Review and update how fields are mapped between HubSpot and your other app. Required fields will show in the field mappings table with an asterisk (*)."
        ],
        steps: [
          "In the Mapped fields section, review how fields are currently mapped.",
          "To generate suggested mappings for your fields, click Generate mappings.",
          "HubSpot analyzes the names and field types in both systems to suggest matches, including custom properties.",
          "Review the suggested mappings, then accept all or clear any mappings you don’t want to use.",
          "To turn off a mapping, click to turn the toggle off."
        ],
        image: "Data sync — Generate field mappings",
        note: [
          "Subscription required: If you have a Data Hub subscription, you can set up custom mappings for properties.",
          "If you don't have a paid Data Hub subscription, click Try out custom mappings to test the feature."
        ]
      },
      {
        title: "Set up a custom field mapping",
        steps: [
          "Click Add a mapping.",
          "Use the dropdown menus to select the third-party app and the HubSpot property you want to map.",
          "Click Update.",
          "To turn off custom mappings, click to toggle the switch off."
        ],
        image: "Custom field mapping configuration"
      },
      {
        title: "Set up your sync rules",
        content: [
          "On the Limit page, configure how you want to sync records from HubSpot to your third-party app, and vice versa.",
          "If you're configuring a deal sync, you'll be prompted to map your deal pipelines and stages between HubSpot and your third-party app. Only deals in the mapped deal stages will sync."
        ],
        steps: [
          "In the Map your deal pipelines and stages section, choose the HubSpot deal pipeline you want to sync.",
          "Click Auto-map to automatically map HubSpot deal stages with your third-party app’s deal stages.",
          "To map an additional pipeline, click Map another pipeline."
        ],
        image: "Deal pipeline and stage mappings",
        note: [
          "If you’re unable to view deal stages from your other app in HubSpot, the connected user account may not have the correct permissions.",
          "If your sales process doesn't rely on deal or opportunity stages, you may not be able to sync deal data using HubSpot data sync."
        ]
      },
      {
        title: "Configure product sync",
        content: [
          "If you're configuring a product sync and your third-party app has multiple product libraries, you must specify which product type items will be assigned to when they sync to HubSpot, and vice versa."
        ],
        steps: [
          "On the Limit page, click the Product type dropdown menu and select which product types will sync from HubSpot to your third-party app.",
          "Click Next.",
          "On the Organize page, select the product type the third-party app's products will be assigned to when they first sync to HubSpot."
        ]
      },
      {
        title: "Configure contact and lead sync",
        content: [
          "If you're syncing data between HubSpot and a third-party app that has both contact and lead syncing available, you can specify which leads and contacts should sync based on their lifecycle stage."
        ],
        steps: [
          "If syncing leads, on the Limit page, click Edit in the Contacts syncing from HubSpot section.",
          "Select which lifecycle stages contacts must be in to sync to the third-party app as leads.",
          "If syncing contacts, select which lifecycle stages should sync as contacts.",
          "To sync contacts without an email address, clear the Only sync contacts with an email address checkbox in the Duplicate reduction section."
        ],
        note: [
          "If you're setting up both a contact and lead sync for the same app, lifecycle stages selected for one sync will not be available for the other.",
          "When an app has both a company name and company domain field, HubSpot can match records with the same company name but a different domain, and vice versa."
        ]
      },
      {
        title: "Configure record filters",
        content: [
          "In the Filters section, choose criteria to limit which records will sync from HubSpot to your third-party app, and vice versa."
        ],
        steps: [
          "Click Edit.",
          "In the right panel, in the Describe your filter box, describe your filter in plain language.",
          "For example, enter exclude contacts who have unsubscribed.",
          "Click Generate filters.",
          "Review the generated filters, then click Add these filters. Alternatively, manually select properties for your filter."
        ],
        image: "Describe your filter",
        note: [
          "The Filters section only limits which records initially sync between HubSpot and the third-party app. Once records sync, they will continue to sync based on the property mapping set up."
        ]
      },
      {
        title: "Associate records",
        content: [
          "HubSpot attempts to maintain the same associations between records, such as companies associated with contacts or deals associated with companies, when syncing with the original app you connected, whenever possible."
        ],
        note: [
          "In most cases, data sync can only automatically associate invoices to contacts. Invoices must be manually associated to company records in HubSpot."
        ]
      },
      {
        title: "Review rules and start the sync",
        content: [
          "On the Review page, review the rules you’ve configured, then click Save and sync. The initial sync will then begin to process.",
          "After the initial sync is complete, records will sync within 10 minutes of a change."
        ]
      }
    ]
  },
  {
    id: "resync-deleted-records",
    title: "Resync deleted records",
    content: [
      "If you've deleted records in either HubSpot or your third-party app, you can resync deleted records to recreate them in either app."
    ],
    steps: [
      "Navigate to Settings > Integrations > Connected Apps.",
      "Click the app.",
      "Navigate to the CRM syncs tab.",
      "On the Object view tab, in the Failing column, click the number of records that are failing to sync.",
      "In the right panel, click Actions.",
      "Select either Resync deleted records in HubSpot or Resync deleted records in the third-party app.",
      "Click Resync all."
    ],
    children: [
      {
        title: "Restore deleted records",
        steps: [
          "On the Record view tab, click More > Restore all deleted records.",
          "In the side panel, select the Record type and Destination app.",
          "Click Review before restore.",
          "Review all the records that'll be restored, and click Restore all."
        ],
        image: "Restore all deleted records"
      }
    ]
  },
  {
    id: "turn-off-data-sync",
    title: "Turn off data sync",
    content: [
      "You can turn off data sync to prevent records from the app from syncing from HubSpot, and vice versa."
    ],
    steps: [
      "Navigate to Settings > Integrations > Connected Apps.",
      "Click the app.",
      "Navigate to the CRM syncs tab.",
      "Hover over the object sync, click the More dropdown menu, and select Turn off sync.",
      "In the pop-up box, click Turn off sync."
    ],
    after: [
      "Once the sync has been turned off, you can turn it on again by clicking Edit sync settings, or delete the sync."
    ]
  },
  {
    id: "review-sync-health",
    title: "Review your sync health",
    content: [
      "After connecting an app, view an overview of the records syncing between HubSpot and your third-party app."
    ],
    steps: [
      "Navigate to Settings > Integrations > Connected Apps.",
      "Click the app.",
      "Navigate to the CRM syncs tab.",
      "Click Object view to view the sync status by objects.",
      "Records being processed as part of an initial sync will have spinning circles next to them.",
      "A record will have a status of In queue if another sync is in process.",
      "Hover your mouse over each object's sync status to find out more details about its sync progress.",
      "In the In sync column, click the number of records to review all records syncing between HubSpot and the app.",
      "In the Failing column, click the number of records to view all records failing to sync.",
      "In the Sync Activity column, click the right arrow next to an error to view more information.",
      "Click Troubleshoot to open Breeze Assistant and receive troubleshooting guidance.",
      "In the Excluded column, click the number of records to view all records excluded from sync."
    ],
    image: "Data sync status tracker",
    children: [
      {
        title: "Rerun sync for failing records",
        content: [
          "If the sync is failing for some records, you can trigger a resync only for those records."
        ],
        steps: [
          "Navigate to Settings > Integrations > Connected Apps.",
          "Click the app.",
          "Navigate to the CRM syncs tab, then click Record view.",
          "Click the checkbox next to the records you want to resync.",
          "Click Rerun sync on the selected records."
        ],
        image: "Rerun sync on selected records"
      }
    ]
  },
  {
    id: "export-records",
    title: "Export records from a data sync app",
    content: [
      "To export records from a data sync app:"
    ],
    steps: [
      "Navigate to Settings > Integrations > Connected Apps.",
      "Click the app.",
      "Navigate to the CRM syncs tab.",
      "In the In Sync, Failing, or Excluded columns, click the number next to the object you'd like to export records for.",
      "In the top right, click More, then select Export.",
      "Click the File format dropdown menu and select a format.",
      "Click Export. Once the export is processed, you'll receive a download link through email and in the notification center."
    ]
  }
];

/* ================= ARTICLE CONTENT COMPONENT ================= */

function ArticleContent({ section }) {
  return (
    <>
      {section.content?.map((text, index) => (
        <p key={`content-${index}`}>{text}</p>
      ))}

      {section.steps && (
        <ol>
          {section.steps.map((step, index) => (
            <li key={index}>{step}</li>
          ))}
        </ol>
      )}

      {section.bullets && (
        <ul>
          {section.bullets.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      )}

      {section.image && (
        <figure className="wds-figure">
          <div
            className="wds-image"
            role="img"
            aria-label={section.image}
          >
            {/* Add screenshot here */}
          </div>
          <figcaption>{section.image}</figcaption>
        </figure>
      )}

      {section.note && (
        <aside className="wds-note">
          <strong>Please note:</strong>

          {section.note.map((text, index) => (
            <p key={index}>{text}</p>
          ))}
        </aside>
      )}

      {section.after?.map((text, index) => (
        <p key={`after-${index}`}>{text}</p>
      ))}

      {section.children?.map(child => (
        <div className="wds-subsection" key={child.title}>
          <h3>{child.title}</h3>
          <ArticleContent section={child} />
        </div>
      ))}
    </>
  );
}

/* ================= MAIN COMPONENT ================= */

export default function WhatDataSync() {
  const [language, setLanguage] = useState("English");
  const [knowledgeSearch, setKnowledgeSearch] = useState("");
  const [articleSearch, setArticleSearch] = useState("");
  const [matchIndex, setMatchIndex] = useState(0);
  const [activeSection, setActiveSection] = useState(
    "how-data-sync-works"
  );
  const [feedback, setFeedback] = useState(null);
  const [modal, setModal] = useState("");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (!modal) return;

    const close = event => {
      if (event.key === "Escape") setModal("");
    };

    window.addEventListener("keydown", close);

    return () =>
      window.removeEventListener("keydown", close);
  }, [modal]);

  const matchingSections = useMemo(() => {
    const query = articleSearch.trim().toLowerCase();

    if (!query) return [];

    return sections.filter(section =>
      JSON.stringify(section)
        .toLowerCase()
        .includes(query)
    );
  }, [articleSearch]);

  const jumpTo = id => {
    setActiveSection(id);

    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  };

  const navigateSearch = direction => {
    if (!matchingSections.length) return;

    const next =
      (matchIndex + direction + matchingSections.length) %
      matchingSections.length;

    setMatchIndex(next);
    jumpTo(matchingSections[next].id);
  };

  const searchKnowledgeBase = event => {
    event.preventDefault();

    setArticleSearch(knowledgeSearch);
    setMatchIndex(0);

    const query = knowledgeSearch.trim().toLowerCase();

    const match = sections.find(section =>
      JSON.stringify(section).toLowerCase().includes(query)
    );

    if (match && query) {
      jumpTo(match.id);
    }
  };

  const unavailable = title =>
    setModal(`${title}: this destination has not been connected yet.`);

  return (
    <div className="wds-page">

      <a className="wds-skip" href="#wds-main">
        Skip to content
      </a>

      {/* ================= HEADER ================= */}

      <header className="wds-header">

        <div className="wds-wrap wds-topbar">

          <select
            value={language}
            aria-label="Select a language"
            onChange={event => {
              setLanguage(event.target.value);

              if (event.target.value !== "English") {
                setModal("Translation is not available yet.");
              }
            }}
          >
            <option>English</option>
            <option>Deutsch</option>
            <option>Español</option>
            <option>Français</option>
            <option>Português</option>
            <option>日本語</option>
          </select>

          <form
            className="wds-header-search"
            onSubmit={searchKnowledgeBase}
          >
            <input
              type="search"
              placeholder="Search the Knowledge Base"
              aria-label="Search the Knowledge Base"
              value={knowledgeSearch}
              onChange={event =>
                setKnowledgeSearch(event.target.value)
              }
              required
            />

            <button type="submit">Search</button>
          </form>

          <Link to="/datatraining">
            Go to my account
          </Link>

          <button
            type="button"
            className="wds-btn wds-outline"
            onClick={() => window.location.assign("/demo")}
          >
            Get a demo
          </button>

          <button
            type="button"
            className="wds-btn wds-primary"
            onClick={() => window.location.assign("/signup")}
          >
            Get started free
          </button>

        </div>

        <nav className="wds-wrap wds-nav">

          <Link to="/" className="wds-logo">
            Alchemize
          </Link>

          <strong>Knowledge Base</strong>

          <div className="wds-nav-links">

            <button
              type="button"
              onClick={() => unavailable("Help Center")}
            >
              Help Center
            </button>

            <a href="#wds-main">Documentation</a>

            <Link to="/datatraining">Training</Link>

            <button
              type="button"
              onClick={() => unavailable("Community")}
            >
              Community
            </button>

            <Link to="/increaseproductivity">Blogs</Link>

          </div>

        </nav>

      </header>

      {/* ================= SUPPORT NOTICE ================= */}

      <section className="wds-support-notice">
        <div className="wds-wrap">

          <strong>Upcoming support closure (ET): </strong>

          On Tuesday, December 8th, our phone support will
          be closed from 7:00 AM to 7:00 PM in observance
          of a regional holiday. However, our Chat and Email
          will remain available. Premium Support subscribers
          will continue to have 24/7 access to all support channels.

        </div>
      </section>

      {/* ================= BREADCRUMB ================= */}

      <nav
        className="wds-wrap wds-breadcrumb"
        aria-label="Breadcrumb"
      >
        <Link to="/datasync">Knowledge Base</Link>
        <span>›</span>
        <span>Account &amp; Setup</span>
        <span>›</span>
        <span>Integrations</span>
        <span>›</span>
        <span>Connect and use HubSpot data sync</span>
      </nav>

      {/* ================= MAIN ARTICLE ================= */}

      <main
        id="wds-main"
        className="wds-wrap wds-layout"
      >

        <article className="wds-article">

          <h1>Connect and use HubSpot data sync</h1>

          <p className="wds-updated">
            Last updated: October 2, 2026
          </p>

          {/* ================= SUBSCRIPTION INFORMATION ================= */}

          <div className="wds-subscription">

            <p>
              Available with any of the following
              subscriptions, except where noted:
            </p>

            <strong>✓ All products and plans</strong>

            <small>
              Additional subscriptions required for certain features
            </small>

          </div>

          {/* ================= INTRODUCTION ================= */}

          <p>
            Use HubSpot data sync to keep data consistent
            between HubSpot and your other apps. After
            connecting a supported app, you can configure
            a one-way or two-way sync to automatically
            update records across both systems, reducing
            manual data entry and helping teams work with
            the same information.
          </p>

          <Link className="wds-text-link" to="/app-marketplace">
            Review which apps use data sync.
          </Link>

          <p>
            For example, you can sync contacts, companies,
            deals, and other supported objects between
            HubSpot and your connected app so updates made
            in one system are reflected in the other based
            on your sync settings.
          </p>

          <p>
            This article explains how data sync works,
            how to connect an app, configure your sync,
            and manage your synced records.
          </p>

          {/* ================= ARTICLE SECTIONS ================= */}

          {sections.map(section => (
            <section
              id={section.id}
              key={section.id}
              className={`wds-content-section ${
                articleSearch.trim() &&
                matchingSections.some(
                  item => item.id === section.id
                )
                  ? "wds-search-match"
                  : ""
              }`}
            >
              <h2>{section.title}</h2>

              <ArticleContent section={section} />

            </section>
          ))}

          {/* ================= ARTICLE FEEDBACK ================= */}

          <section className="wds-feedback">

            <h3>Was this article helpful?</h3>

            <div className="wds-feedback-buttons">

              <button
                type="button"
                aria-pressed={feedback === "yes"}
                className={feedback === "yes" ? "wds-selected" : ""}
                onClick={() => setFeedback("yes")}
              >
                Yes
              </button>

              <button
                type="button"
                aria-pressed={feedback === "no"}
                className={feedback === "no" ? "wds-selected" : ""}
                onClick={() => setFeedback("no")}
              >
                No
              </button>

            </div>

            {feedback && (
              <p role="status">
                Your feedback has been selected.
                Feedback submission requires a backend connection.
              </p>
            )}

            <small>
              This form is used for documentation feedback only.
              Learn how to get help with HubSpot.
            </small>

          </section>

        </article>

        {/* ================= RIGHT SIDEBAR ================= */}

        <aside className="wds-sidebar">

          <div className="wds-sidebar-inner">

            <h3>Search this article</h3>

            <input
              type="search"
              placeholder="Search this article"
              aria-label="Search this article"
              value={articleSearch}
              onChange={event => {
                setArticleSearch(event.target.value);
                setMatchIndex(0);
              }}
            />

            <div className="wds-search-controls">

              <span>
                {matchingSections.length ? matchIndex + 1 : 0}
                {" / "}
                {matchingSections.length}
              </span>

              <div>
                <button
                  type="button"
                  aria-label="Previous matching section"
                  disabled={!matchingSections.length}
                  onClick={() => navigateSearch(-1)}
                >
                  ↑
                </button>

                <button
                  type="button"
                  aria-label="Next matching section"
                  disabled={!matchingSections.length}
                  onClick={() => navigateSearch(1)}
                >
                  ↓
                </button>
              </div>

            </div>

            {articleSearch.trim() &&
              matchingSections.length === 0 && (
                <p>No matching sections found.</p>
              )}

            <h3 className="wds-toc-title">
              Table of contents
            </h3>

            <nav aria-label="Table of contents">

              {sections.map(section => (
                <button
                  key={section.id}
                  type="button"
                  className={
                    activeSection === section.id
                      ? "wds-toc-active"
                      : ""
                  }
                  onClick={() => jumpTo(section.id)}
                >
                  {section.title}
                </button>
              ))}

            </nav>

          </div>

        </aside>

      </main>

      {/* ================= RELATED CONTENT ================= */}

      <section className="wds-related">

        <div className="wds-wrap">

          <h2>Related content</h2>

          <p>
            New to HubSpot? Use these guides to get started.
          </p>

          <div className="wds-related-grid">

            <Link to="/datasync">
              <h3>Data Sync</h3>
              <p>Connect your favorite business tools.</p>
              <strong>Learn more →</strong>
            </Link>

            <Link to="/app-marketplace">
              <h3>Integration Library</h3>
              <p>Explore connected business applications.</p>
              <strong>View integrations →</strong>
            </Link>

            <Link to="/datatraining">
              <h3>Data Hub Training</h3>
              <p>Learn more about Data Hub.</p>
              <strong>Start training →</strong>
            </Link>

          </div>

        </div>

      </section>

      <div className="wds-back">
        <Link
          className="wds-btn wds-outline"
          to="/datasync"
        >
          ← Back to Data Sync
        </Link>
      </div>

      {/* ================= FOOTER ================= */}

      <footer className="wds-footer">

        <div className="wds-wrap wds-footer-inner">

          <Link to="/" className="wds-logo">
            Alchemize
          </Link>

          <p>
            Copyright © {new Date().getFullYear()}
            {" "}Alchemize Technologies.
          </p>

          <div>
            <button
              type="button"
              onClick={() => unavailable("Legal Stuff")}
            >
              Legal Stuff
            </button>

            <button
              type="button"
              onClick={() => unavailable("Privacy Policy")}
            >
              Privacy Policy
            </button>

            <button
              type="button"
              onClick={() => unavailable("Manage Cookies")}
            >
              Manage Cookies
            </button>
          </div>

        </div>

      </footer>

      {/* ================= MODAL ================= */}

      {modal && (
        <div
          className="wds-overlay"
          onClick={() => setModal("")}
        >
          <section
            className="wds-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Information"
            onClick={event => event.stopPropagation()}
          >
            <h2>Information</h2>
            <p>{modal}</p>

            <button
              type="button"
              autoFocus
              className="wds-btn wds-primary"
              onClick={() => setModal("")}
            >
              Close
            </button>

          </section>
        </div>
      )}

    </div>
  );
}