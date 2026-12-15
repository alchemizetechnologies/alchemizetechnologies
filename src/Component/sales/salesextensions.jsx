import { useState } from "react";
import { Link } from "react-router-dom";
import MarketingFooter from "../shared/MarketingFooter";

const contents = [
  ["Choose the right extension", "extension-options"],
  ["Before you install", "extension-requirements"],
  ["Gmail in Chrome", "gmail-install"],
  ["Outlook for Microsoft 365", "outlook-install"],
  ["Legacy Outlook desktop add-in", "legacy-outlook"],
  ["Notifications and troubleshooting", "extension-notifications"],
  ["Common questions", "extension-questions"]
];

const gmailSteps = [
  "Open the Chrome Web Store and find the Alchemize Technologies Sales extension.",
  "Confirm Chrome is signed in to the Gmail account you intend to use.",
  "Choose the browser option to add the extension and approve the installation prompt.",
  "Sign in to your Alchemize Technologies account when the extension asks."
];

const outlookSteps = [
  "Confirm your work email is hosted on Microsoft 365 and connected as an individual inbox.",
  "Open Microsoft AppSource or ask your Microsoft 365 administrator about central deployment.",
  "Review the requested access and approve the add-in for the intended mailbox.",
  "Restart or refresh Outlook if the add-in does not appear right away.",
  "Open the add-in from the Outlook toolbar or Apps menu, depending on your Outlook version."
];

const classicOutlookSteps = [
  "Check that you are using classic Outlook for Windows and a supported Click-to-run installation.",
  "Get the approved desktop installer from your organization.",
  "Run the installer and restart Outlook when it finishes.",
  "Sign in to your Alchemize Technologies account from the Outlook ribbon."
];

const questions = [
  [
    "Which option should Gmail users choose?",
    "Use the Chrome extension when accessing Gmail in Chrome. Some features may also require an inbox connection in your account."
  ],
  [
    "Which Outlook integration should I install?",
    "For an individual Microsoft 365-hosted work mailbox, use the Office add-in if your Outlook client is supported. The older desktop add-in is intended only for classic Outlook on Windows and is in maintenance mode."
  ],
  [
    "Can I install both Outlook add-ins?",
    "Do not install the Microsoft 365 add-in and the legacy desktop add-in together on the same device; they can interfere with each other."
  ],
  [
    "Does the add-in work with Apple Mail?",
    "Apple Mail add-ons are not supported. Use a supported Gmail or Outlook workflow instead."
  ],
  [
    "Why don't I see the Outlook add-in yet?",
    "Allow time for deployment to complete, then restart or refresh Outlook. If it is still missing, confirm the account, client version, and organization policy with your administrator."
  ],
  [
    "Can an administrator deploy the add-in to a team?",
    "Microsoft 365 administrators may be able to deploy the Office add-in centrally. Availability and timing depend on the tenant's configuration and Microsoft deployment process."
  ]
];

function SalesExtensions() {
  const [feedback, setFeedback] = useState("");

  return (
    <>
      <main className="sales-extensions-page">
        <div className="pa-breadcrumb">
          <div className="pa-container">
            <Link to="/">Home</Link>
            <span aria-hidden="true">›</span>
            <Link to="/sales">Sales</Link>
            <span aria-hidden="true">›</span>
            <span>Sales Extensions</span>
          </div>
        </div>

        <section className="sx-article-hero">
          <div className="pa-container">
            <p className="pa-eyebrow">KNOWLEDGE BASE · CONNECTED EMAIL</p>
            <span className="sx-category-label">SALES EXTENSIONS</span>
            <h1>Install sales tools for Gmail or Outlook.</h1>
            <div className="sx-meta">
              <span>Updated October 2026</span>
              <span aria-hidden="true">·</span>
              <span>Email extension setup guide</span>
            </div>
            <p>
              Choose the extension or add-in that matches your email provider
              and app. Then access sales tools from your inbox with fewer
              context switches.
            </p>
            <a className="pa-button pa-button-primary" href="#extension-options">
              Compare install options
            </a>
          </div>
        </section>

        <section className="sx-summary-band">
          <div className="pa-container sx-summary-layout">
            <div>
              <p className="pa-eyebrow">START WITH YOUR EMAIL SETUP</p>
              <h2>The right install depends on both your mailbox and email app.</h2>
            </div>
            <p>
              Gmail users typically add the Chrome extension. Outlook users
              with a Microsoft 365-hosted inbox can use the Office add-in.
              A separate legacy desktop add-in is available only in limited
              classic Windows configurations.
            </p>
          </div>
        </section>

        <section className="sx-article-section">
          <div className="pa-container sx-article-layout">
            <aside className="sx-toc" aria-label="Table of contents">
              <strong>On this page</strong>
              <nav>
                {contents.map(([label, id]) => (
                  <a key={id} href={`#${id}`}>{label}</a>
                ))}
              </nav>
            </aside>

            <article className="sx-article">
              <div className="sx-intro">
                <p>
                  Email extensions make it easier to reach CRM tools while
                  reading or composing messages. Before installing, verify
                  which account is signed in and whether your organization
                  allows the requested access.
                </p>
                <p>
                  A browser extension can be installed without connecting an
                  inbox, but features that track or associate email activity
                  may need an individual work inbox connected first.
                </p>
              </div>

              <section id="extension-options">
                <p className="pa-eyebrow">COMPARE THE OPTIONS</p>
                <h2>Choose an extension for your email app</h2>
                <div className="sx-table-wrap">
                  <table className="sx-compat-table">
                    <thead>
                      <tr>
                        <th scope="col">Email setup</th>
                        <th scope="col">Recommended option</th>
                        <th scope="col">Notes</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Gmail or Google Workspace in Chrome</td>
                        <td>Chrome extension</td>
                        <td>Some inbox features need a connected email account.</td>
                      </tr>
                      <tr>
                        <td>Microsoft 365 mailbox with supported Outlook</td>
                        <td>Office add-in</td>
                        <td>Works with supported Outlook desktop and web clients.</td>
                      </tr>
                      <tr>
                        <td>Non-Microsoft 365 mailbox in classic Outlook for Windows</td>
                        <td>Legacy desktop add-in</td>
                        <td>Limited support; the add-in is in maintenance mode.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p>
                  Outlook.com accounts may have different pinning options.
                  If the add-in is unavailable, check your mailbox host and
                  the version of Outlook you use.
                </p>
              </section>

              <section id="extension-requirements">
                <p className="pa-eyebrow">BEFORE INSTALLING</p>
                <h2>Review requirements and compatibility</h2>
                <ul className="sx-check-list">
                  <li>Use an individual work mailbox for connected email features.</li>
                  <li>Confirm your browser or Outlook version is supported.</li>
                  <li>Check with your administrator if add-ins are centrally managed.</li>
                  <li>Install only one Outlook integration at a time.</li>
                  <li>Review requested account permissions before approving access.</li>
                </ul>
                <div className="sx-warning-callout">
                  <strong>Known limitations</strong>
                  <p>
                    Apple Mail and some specialized environments may not be
                    supported. Outlook installed through certain app-store
                    packages can also be incompatible with add-ins. Ask your
                    IT team if you are unsure which client is deployed.
                  </p>
                </div>
              </section>

              <section id="gmail-install">
                <p className="pa-eyebrow">GMAIL IN CHROME</p>
                <h2>Install the Chrome extension</h2>
                <ol className="sx-step-list">
                  {gmailSteps.map((step, index) => (
                    <li key={step}><span>{index + 1}</span><p>{step}</p></li>
                  ))}
                </ol>
                <p>
                  Organizations can also manage browser extensions centrally.
                  If your account is managed, follow your administrator's
                  installation instructions.
                </p>
                <h3>Turn on browser notifications</h3>
                <p>
                  Enable browser notifications in your account and review
                  Gmail's notification preferences. Choose the alerts that
                  are useful for your workflow and confirm the browser is
                  allowed to display them.
                </p>
              </section>

              <section id="outlook-install">
                <p className="pa-eyebrow">MICROSOFT 365 OUTLOOK</p>
                <h2>Install the Office add-in</h2>
                <p>
                  The Office add-in is intended for Microsoft 365-hosted
                  mailboxes. If your email is hosted elsewhere, using Outlook
                  as the mail app does not necessarily make that mailbox
                  eligible.
                </p>
                <div className="sx-install-options">
                  <div>
                    <strong>Administrator deployment</strong>
                    <p>
                      A Microsoft 365 administrator can publish the add-in
                      for users in the organization. After deployment,
                      Outlook may need to be restarted and the change can
                      take time to appear.
                    </p>
                  </div>
                  <div>
                    <strong>Individual installation</strong>
                    <p>
                      Install through the approved Microsoft add-in catalog,
                      sign in to the intended account, and grant the requested
                      permissions. Repeat for each mailbox that needs access.
                    </p>
                  </div>
                </div>
                <h3>Find the add-in in Outlook</h3>
                <p>
                  The toolbar location depends on the Outlook client. Look
                  under Apps or the main toolbar menu, then pin or customize
                  the command if your version supports it.
                </p>
                <ol className="sx-step-list">
                  {outlookSteps.map((step, index) => (
                    <li key={step}><span>{index + 1}</span><p>{step}</p></li>
                  ))}
                </ol>
              </section>

              <section id="legacy-outlook">
                <p className="pa-eyebrow">CLASSIC OUTLOOK FOR WINDOWS</p>
                <h2>About the legacy desktop add-in</h2>
                <p>
                  The desktop add-in is kept available for certain classic
                  Outlook for Windows setups, but it is no longer the actively
                  developed option. For Microsoft 365 mailboxes, prefer the
                  current Office add-in when supported.
                </p>
                <ol className="sx-step-list">
                  {classicOutlookSteps.map((step, index) => (
                    <li key={step}><span>{index + 1}</span><p>{step}</p></li>
                  ))}
                </ol>
                <div className="sx-warning-callout">
                  <strong>Avoid installing both Outlook add-ins.</strong>
                  <p>
                    The legacy desktop add-in and Office add-in can conflict
                    when installed together. Confirm which one your
                    organization supports before starting setup.
                  </p>
                </div>
              </section>

              <section id="extension-notifications">
                <p className="pa-eyebrow">SETUP AND TROUBLESHOOTING</p>
                <h2>Notifications and common setup checks</h2>
                <ul className="sx-check-list">
                  <li>Verify that the browser or Outlook is signed in to the intended account.</li>
                  <li>Allow notifications in both account and browser settings if you need alerts.</li>
                  <li>Restart Outlook after an administrator deploys an add-in.</li>
                  <li>Check whether your organization blocks add-ins or browser extensions.</li>
                  <li>Confirm that your email provider and client combination is supported.</li>
                </ul>
              </section>

              <section id="extension-questions">
                <p className="pa-eyebrow">HELP AND TROUBLESHOOTING</p>
                <h2>Common questions</h2>
                <div className="sx-faq-list">
                  {questions.map(([question, answer]) => (
                    <details key={question}>
                      <summary>{question}</summary>
                      <p>{answer}</p>
                    </details>
                  ))}
                </div>
              </section>

              <section className="sx-feedback" aria-label="Article feedback">
                <h2>Was this guide helpful?</h2>
                {feedback ? (
                  <p role="status">Thanks for your feedback.</p>
                ) : (
                  <div>
                    <button type="button" onClick={() => setFeedback("yes")}>Yes</button>
                    <button type="button" onClick={() => setFeedback("no")}>No</button>
                  </div>
                )}
                <small>Feedback is for this guide only.</small>
              </section>
            </article>
          </div>
        </section>

        <section className="sx-related-section">
          <div className="pa-container">
            <p className="pa-eyebrow">RELATED SALES TOOLS</p>
            <h2>Continue with connected sales workflows</h2>
            <div className="sx-related-grid">
              <Link to="/lead-management">
                <span>LEAD MANAGEMENT</span>
                <strong>Keep prospect context close to your inbox</strong>
                <small>Explore lead and follow-up workflows →</small>
              </Link>
              <Link to="/sales">
                <span>SALES HUB</span>
                <strong>Explore more sales tools</strong>
                <small>View the Sales Hub overview →</small>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <MarketingFooter />
    </>
  );
}

export default SalesExtensions;