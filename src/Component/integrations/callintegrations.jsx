import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import MarketingFooter from "../shared/MarketingFooter";

const integrations = [
  {
    name: "Aircall: AI-powered calling and SMS",
    provider: "Aircall",
    installs: "16K",
    category: "Calling",
    description: "Connect business calling and messaging activity with customer records."
  },
  {
    name: "Fireflies.ai Call Transcripts",
    provider: "Fireflies.ai",
    installs: "12K",
    category: "Conversation intelligence",
    description: "Bring meeting transcripts, recordings, and notes into your CRM."
  },
  {
    name: "RingEX by RingCentral",
    provider: "RingCentral",
    installs: "8K",
    category: "Calling",
    description: "Connect business communications with your sales and service workflows."
  },
  {
    name: "Quo",
    provider: "Quo",
    installs: "6K",
    category: "Calling",
    description: "Manage customer calls and build more personal business conversations."
  },
  {
    name: "Zoom Phone for Alchemize Technologies",
    provider: "Zoom Video Communications",
    installs: "5K",
    category: "Calling",
    description: "Connect phone activity and CRM workflows with Zoom Phone."
  },
  {
    name: "CallRail",
    provider: "CallRail",
    installs: "5K",
    category: "Analytics",
    description: "Connect call and lead analytics to understand incoming conversations."
  },
  {
    name: "Dialpad",
    provider: "Dialpad, Inc.",
    installs: "5K",
    category: "Calling",
    description: "Bring business phone conversations and CRM activity together."
  },
  {
    name: "JustCall",
    provider: "SaaS Labs",
    installs: "3K",
    category: "Calling",
    description: "Coordinate calling and customer communication from your sales workspace."
  },
  {
    name: "CloudTalk",
    provider: "CloudTalk.io",
    installs: "3K",
    category: "AI & automation",
    description: "Connect calling, messaging, and automated communication workflows."
  },
  {
    name: "Salesmsg SMS Texting & Calling",
    provider: "SalesMessage, Inc.",
    installs: "3K",
    category: "SMS & messaging",
    description: "Manage two-way texting and calling alongside contact activity."
  },
  {
    name: "Kixie PowerCall & SMS",
    provider: "Kixie",
    installs: "3K",
    category: "SMS & messaging",
    description: "Coordinate sales calls and text conversations with CRM records."
  },
  {
    name: "Nooks",
    provider: "Nooks",
    installs: "2K",
    category: "AI & automation",
    description: "Support outbound sales teams with an integrated calling workspace."
  },
  {
    name: "Orum",
    provider: "Orum",
    installs: "2K",
    category: "AI & automation",
    description: "Connect sales dialing and conversation workflows."
  },
  {
    name: "Ringover",
    provider: "Ringover",
    installs: "2K",
    category: "Calling",
    description: "Connect calling and messaging activity with customer records."
  },
  {
    name: "sipgate App",
    provider: "sipgate GmbH",
    installs: "1K",
    category: "Calling",
    description: "Connect your business phone service with your CRM workflow."
  },
  {
    name: "Tactiq",
    provider: "Tactiq",
    installs: "1K",
    category: "Conversation intelligence",
    description: "Bring notes and meeting transcripts into customer records."
  },
  {
    name: "Allo",
    provider: "The Mobile-First Company",
    installs: "900+",
    category: "Calling",
    description: "Place calls from your CRM and keep conversation details organized."
  },
  {
    name: "Zadarma Calling, SMS, AI",
    provider: "Zadarma",
    installs: "900+",
    category: "SMS & messaging",
    description: "Connect phone, messaging, and call insight features."
  },
  {
    name: "Aloware Cloud Contact Center",
    provider: "Aloware, Inc.",
    installs: "800+",
    category: "AI & automation",
    description: "Coordinate calls, messages, and contact center workflows."
  },
  {
    name: "Vonage Integration Suite",
    provider: "Vonage",
    installs: "800+",
    category: "Calling",
    description: "Connect Vonage communications with your CRM processes."
  },
  {
    name: "8x8 for Alchemize Technologies",
    provider: "8x8",
    installs: "700+",
    category: "Calling",
    description: "Bring 8x8 communications into your customer workflow."
  },
  {
    name: "CTM",
    provider: "CTM",
    installs: "600+",
    category: "Analytics",
    description: "Use conversation analytics to understand call and campaign activity."
  },
  {
    name: "Aircall - AI Voice & Messaging Agents",
    provider: "Aircall",
    installs: "600+",
    category: "AI & automation",
    description: "Automate parts of inbound and outbound calling workflows."
  },
  {
    name: "PhoneBurner",
    provider: "PhoneBurner",
    installs: "600+",
    category: "Calling",
    description: "Organize sales calling and related activity in a focused workflow."
  },
  {
    name: "Krisp",
    provider: "Krisp",
    installs: "600+",
    category: "Conversation intelligence",
    description: "Connect meeting insights and notes with your customer records."
  },
  {
    name: "Synthflow AI Phone Calling",
    provider: "Synthflow AI",
    installs: "500+",
    category: "AI & automation",
    description: "Explore AI-assisted phone workflows for inbound and outbound calls."
  },
  {
    name: "PhoneBurner Data Sync",
    provider: "Alchemize Technologies",
    installs: "500+",
    category: "CRM sync",
    description: "Synchronize supported PhoneBurner data with your CRM."
  },
  {
    name: "Noota",
    provider: "Noota",
    installs: "500+",
    category: "Conversation intelligence",
    description: "Keep customer notes and conversation details connected."
  },
  {
    name: "CallHippo for Calling and SMS",
    provider: "CallHippo",
    installs: "500+",
    category: "SMS & messaging",
    description: "Connect business calling and text messaging with your CRM."
  },
  {
    name: "Meetgeek",
    provider: "AIVISION PRODUCTS",
    installs: "400+",
    category: "Conversation intelligence",
    description: "Bring meeting notes and highlights into deal records."
  },
  {
    name: "Salesfinity",
    provider: "Salesfinity, Inc.",
    installs: "400+",
    category: "AI & automation",
    description: "Support sales teams with an AI-assisted dialing workflow."
  },
  {
    name: "Placetel",
    provider: "Broadsoft Germany GmbH",
    installs: "400+",
    category: "Calling",
    description: "Connect your Placetel business telephony to CRM activity."
  },
  {
    name: "Bubble",
    provider: "Red Cactus B.V.",
    installs: "400+",
    category: "Calling",
    description: "Connect a range of phone systems with your sales workspace."
  },
  {
    name: "Koncert",
    provider: "Koncert LLC",
    installs: "400+",
    category: "AI & automation",
    description: "Support remote sales teams with assisted dialing tools."
  },
  {
    name: "RingCentral RingCX",
    provider: "RingCentral",
    installs: "400+",
    category: "AI & automation",
    description: "Connect customer experience workflows and communications."
  },
  {
    name: "Onoff Business",
    provider: "Onoff Telecom",
    installs: "300+",
    category: "Calling",
    description: "Keep mobile calls and messages connected with customer activity."
  },
  {
    name: "ConnectAndSell",
    provider: "ConnectAndSell",
    installs: "300+",
    category: "Calling",
    description: "Coordinate outbound calling with your prospecting workflow."
  },
  {
    name: "Zoom Contact Center",
    provider: "Zoom",
    installs: "300+",
    category: "AI & automation",
    description: "Connect contact center workflows with customer records."
  },
  {
    name: "Ring.io Sales Engagement",
    provider: "Ring.io",
    installs: "300+",
    category: "AI & automation",
    description: "Coordinate sales engagement and calling from one workflow."
  },
  {
    name: "Minari",
    provider: "Minari",
    installs: "300+",
    category: "AI & automation",
    description: "Support B2B sales teams with assisted outbound dialing."
  },
  {
    name: "Telavox",
    provider: "Telavox",
    installs: "300+",
    category: "Calling",
    description: "Connect team calling and customer communications."
  },
  {
    name: "PhoneMondo",
    provider: "Scavix Software GmbH",
    installs: "300+",
    category: "Calling",
    description: "Connect phone activity with your customer relationship workflow."
  },
  {
    name: "How to Make Phone Calls More Effectively",
    provider: "Alchemize Technologies",
    installs: "300+",
    category: "Calling",
    description: "Learn approaches for preparing and managing sales calls."
  },
  {
    name: "KrispCall",
    provider: "KrispCall",
    installs: "200+",
    category: "SMS & messaging",
    description: "Manage calls and messages alongside contact records."
  },
  {
    name: "Salestrail",
    provider: "Liid Oy",
    installs: "200+",
    category: "Analytics",
    description: "Connect mobile and messaging call activity with CRM records."
  },
  {
    name: "Bluedot AI note taker",
    provider: "Twiso Inc.",
    installs: "200+",
    category: "Conversation intelligence",
    description: "Sync AI-generated meeting notes with customer records."
  },
  {
    name: "AnswerConnect",
    provider: "AnswerConnect",
    installs: "200+",
    category: "Calling",
    description: "Connect live answering workflows with customer information."
  },
  {
    name: "Maqsam",
    provider: "Maqsam",
    installs: "200+",
    category: "AI & automation",
    description: "Connect contact center calling and AI-assisted workflows."
  },
  {
    name: "MiiTel Phone for Alchemize Technologies",
    provider: "RevComm",
    installs: "200+",
    category: "Conversation intelligence",
    description: "Review phone conversations with connected voice analytics."
  },
  {
    name: "Ooma Office",
    provider: "Ooma",
    installs: "200+",
    category: "Calling",
    description: "Connect your business phone service with customer records."
  },
  {
    name: "Wildix Calling Assistant",
    provider: "Wildix",
    installs: "200+",
    category: "Calling",
    description: "Make calls through a connected business phone workflow."
  },
  {
    name: "API4COM - Voice API",
    provider: "API4COM",
    installs: "100+",
    category: "Calling",
    description: "Connect voice calling tools with CRM workflows."
  },
  {
    name: "Call Loop SMS, Voice, Ringless",
    provider: "Call Loop, Inc.",
    installs: "100+",
    category: "SMS & messaging",
    description: "Coordinate SMS, voice, and voicemail outreach."
  },
  {
    name: "Toky",
    provider: "Toky Inc.",
    installs: "100+",
    category: "Calling",
    description: "Bring your virtual phone system and CRM workflow together."
  },
  {
    name: "Sendblue",
    provider: "Sendblue",
    installs: "100+",
    category: "SMS & messaging",
    description: "Send and sync supported messages with contact records."
  },
  {
    name: "FreJun",
    provider: "FreJun",
    installs: "100+",
    category: "AI & automation",
    description: "Connect call automation with your sales process."
  },
  {
    name: "Drop Cowboy",
    provider: "Drop Cowboy",
    installs: "100+",
    category: "SMS & messaging",
    description: "Coordinate voicemail and text outreach for your contacts."
  },
  {
    name: "Beside",
    provider: "Interface, Inc.",
    installs: "100+",
    category: "Conversation intelligence",
    description: "Keep customer conversations organized across your workflow."
  },
  {
    name: "SMS, Voice & IVR with 360nrs",
    provider: "Link Mobility",
    installs: "100+",
    category: "SMS & messaging",
    description: "Connect SMS, voice, and IVR workflows with CRM activity."
  },
  {
    name: "VoiceDrop - Ringless Voicemail",
    provider: "AI Group",
    installs: "100+",
    category: "SMS & messaging",
    description: "Coordinate ringless voicemail outreach with contact workflows."
  }
];

const categories = [
  "All categories",
  "Calling",
  "AI & automation",
  "Conversation intelligence",
  "SMS & messaging",
  "Analytics",
  "CRM sync"
];

function getInstallCount(installs) {
  const numericCount = Number.parseFloat(installs);
  return installs.includes("K") ? numericCount * 1000 : numericCount;
}

function getAppInitials(name) {
  return name
    .split(/[\s:-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

function CallIntegrations() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All categories");
  const [sortBy, setSortBy] = useState("Relevance");

  const visibleIntegrations = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const matchingIntegrations = integrations.filter((integration) => {
      const matchesQuery = !normalizedQuery ||
        `${integration.name} ${integration.provider} ${integration.description} ${integration.category}`
          .toLowerCase()
          .includes(normalizedQuery);
      const matchesCategory =
        category === "All categories" || integration.category === category;
      return matchesQuery && matchesCategory;
    });

    if (sortBy === "Most installs") {
      return matchingIntegrations.sort(
        (a, b) => getInstallCount(b.installs) - getInstallCount(a.installs)
      );
    }

    if (sortBy === "Name A-Z") {
      return matchingIntegrations.sort((a, b) => a.name.localeCompare(b.name));
    }

    return matchingIntegrations;
  }, [category, query, sortBy]);

  const clearFilters = () => {
    setQuery("");
    setCategory("All categories");
    setSortBy("Relevance");
  };

  return (
    <>
      <main className="call-integrations-page">
        <div className="pa-breadcrumb">
          <div className="pa-container">
            <Link to="/">Home</Link>
            <span aria-hidden="true">›</span>
            <Link to="/call-tracking">Call Tracking</Link>
            <span aria-hidden="true">›</span>
            <span>Calling Apps</span>
          </div>
        </div>

        <section className="ci-hero">
          <div className="pa-container">
            <p className="pa-eyebrow">CALL TRACKING · APP DIRECTORY</p>
            <h1>Find calling apps for your team's workflow.</h1>
            <p>
              Explore phone, messaging, and conversation tools that can connect
              with your CRM. Compare options and narrow the list by the way
              your team works.
            </p>
            <Link className="pa-button pa-button-primary" to="/call-tracking">
              Back to Call Tracking
            </Link>
          </div>
        </section>

        <section className="ci-directory-section">
          <div className="pa-container">
            <div className="ci-directory-heading">
              <div>
                <p className="pa-eyebrow">CALLING APPS</p>
                <h2>Browse available integrations</h2>
                <p>Search apps, review provider details, and filter by category.</p>
              </div>
              <span className="ci-build-label">Built for connected workflows</span>
            </div>

            <div className="ci-toolbar">
              <label className="ci-search">
                <span aria-hidden="true">⌕</span>
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search calling apps"
                  aria-label="Search calling apps"
                />
              </label>
              <label className="ci-select-label">
                <span>Category</span>
                <select value={category} onChange={(event) => setCategory(event.target.value)}>
                  {categories.map((option) => <option key={option}>{option}</option>)}
                </select>
              </label>
              <label className="ci-select-label">
                <span>Sort by</span>
                <select value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
                  <option>Relevance</option>
                  <option>Most installs</option>
                  <option>Name A-Z</option>
                </select>
              </label>
              <button className="ci-clear-button" type="button" onClick={clearFilters}>
                Clear filters
              </button>
            </div>

            <div className="ci-result-count" aria-live="polite">
              <strong>{visibleIntegrations.length} results</strong>
              <span>{query ? ` matching “${query}”` : " in calling apps"}</span>
            </div>

            {visibleIntegrations.length > 0 ? (
              <div className="ci-app-grid">
                {visibleIntegrations.map((integration) => (
                  <article className="ci-app-card" key={integration.name}>
                    <div className="ci-app-card-top">
                      <span className="ci-app-icon" aria-hidden="true">
                        {getAppInitials(integration.name)}
                      </span>
                      <span className="ci-app-type">App</span>
                    </div>
                    <h3>{integration.name}</h3>
                    <p className="ci-app-provider">By {integration.provider}</p>
                    <p className="ci-app-description">{integration.description}</p>
                    <div className="ci-app-card-bottom">
                      <span>{integration.category}</span>
                      <strong>{integration.installs} installs</strong>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="ci-empty-state">
                <h3>No matching apps found</h3>
                <p>Try a different search or clear the selected filters.</p>
                <button className="pa-button pa-button-primary" type="button" onClick={clearFilters}>
                  Clear filters
                </button>
              </div>
            )}
          </div>
        </section>

        <section className="pa-final-cta ci-final-cta">
          <div className="pa-container">
            <p className="pa-eyebrow">CALL TRACKING</p>
            <h2>Choose the calling workflow that fits your team.</h2>
            <p>
              Return to Call Tracking to explore connected calling,
              conversation management, and follow-up workflows.
            </p>
            <Link className="pa-button pa-button-primary" to="/call-tracking">
              Explore Call Tracking
            </Link>
          </div>
        </section>
      </main>
      <MarketingFooter />
    </>
  );
}

export default CallIntegrations;