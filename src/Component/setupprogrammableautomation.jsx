import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { PaHeader, PaFooter } from "./programmableautomation.jsx";

/* ================= DOCUMENTATION SIDEBAR ================= */

const sidebarLinks = [
  ["Overview", "setup-overview"],
  ["Custom Code Action Examples", "setup-examples"],
  ["Supported Libraries", "setup-libraries"],
  ["Node.js Supported Libraries", "setup-node-libraries"],
  ["Python Supported Libraries", "setup-python-libraries"],
  ["Add a Custom Code Action", "setup-add-action"],
  ["Set Up Your Custom Code Action", "setup-configure"],
  ["Secrets", "setup-secrets"],
  ["Add Properties", "setup-properties"],
  ["Data Outputs", "setup-outputs"],
  ["Set a Rate Limit", "setup-rate-limit"],
  ["Test the Action", "setup-test"],
  ["Logging", "setup-logging"],
  ["Custom Code Action Execution Details", "setup-execution"],
  ["Limitations", "setup-limitations"],
  ["Retries", "setup-retries"],
  ["Caveats", "setup-caveats"],
  ["Code Samples", "setup-code-samples"],
];

/* ================= SUPPORTED LIBRARIES ================= */

const nodeLibraries = [
  ["@hubspot/api-client", "^10"],
  ["async", "^3.2.0"],
  ["aws-sdk", "^2.744.0"],
  ["axios", "^1.2.0"],
  ["lodash", "^4.17.20"],
  ["mongoose", "^6.8.0"],
  ["mysql", "^2.18.1"],
  ["redis", "^4.5.1"],
  ["request", "^2.88.2"],
  ["bluebird", "^3.7.2"],
  ["random-number-csprng", "^1.0.2"],
  ["googleapis", "^67.0.0"],
];

const pythonLibraries = [
  ["requests", "2.28.2"],
  ["hubspot-api-client", "^8"],
  ["google-api-python-client", "2.74.0"],
  ["mysql-connector-python", "8.0.32"],
  ["redis", "4.4.2"],
  ["nltk", "3.8.1"],
];

/* ================= JAVASCRIPT CODE ================= */

const javascriptCode = `exports.main = async (event, callback) => {
  const email = event.inputFields["email"] || "";
  const phone = event.inputFields["phone"] || "";

  const cleanEmail = email.trim().toLowerCase();

  callback({
    outputFields: {
      email: cleanEmail,
      phone: phone
    }
  });
};`;

const javascriptSecrets = `const axios = require("axios");

exports.main = async (event, callback) => {
  const token = process.env.SECRET_NAME;

  const response = await axios.get(
    process.env.CRM_API_URL,
    {
      headers: {
        Authorization: "Bearer " + token
      }
    }
  );

  callback({
    outputFields: {
      email: response.data.email || ""
    }
  });
};`;

const javascriptProperties = `const email = event.inputFields["email"];
const phone = event.inputFields["phone"];`;

const javascriptOutputs = `callback({
  outputFields: {
    email: email,
    phone: phone
  }
});`;

/* ================= PYTHON CODE ================= */

const pythonCode = `def main(event):
    inputs = event.get("inputFields", {})

    email = inputs.get("email") or ""
    phone = inputs.get("phone") or ""

    return {
        "outputFields": {
            "email": email.strip().lower(),
            "phone": phone
        }
    }`;

const pythonSecrets = `import os
import requests

def main(event):
    token = os.getenv("SECRET_NAME")
    api_url = os.getenv("CRM_API_URL")

    response = requests.get(
        api_url,
        headers={
            "Authorization": "Bearer " + token
        },
        timeout=10
    )

    response.raise_for_status()

    return {
        "outputFields": {
            "email": response.json().get("email", "")
        }
    }`;

const pythonProperties = `email = event.get("inputFields", {}).get("email")
phone = event.get("inputFields", {}).get("phone")`;

const pythonOutputs = `return {
    "outputFields": {
        "email": email,
        "phone": phone
    }
}`;

/* ================= SAMPLE EVENT ================= */

const eventExample = `{
  "origin": {
    "portalId": 1,
    "actionDefinitionId": 2
  },
  "object": {
    "objectType": "CONTACT",
    "objectId": 4
  },
  "inputFields": {
    "email": "customer@example.com",
    "phone": "+1 555 0100"
  },
  "callbackId": "example-execution-id"
}`;

/* ================= REUSABLE CODE BLOCK ================= */

function SetupCodeBlock({ code, language }) {
  const [message, setMessage] = useState("Copy");

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(code);
      setMessage("Copied!");
    } catch {
      setMessage("Select code to copy");
    }
  }

  useEffect(() => {
    setMessage("Copy");
  }, [code]);

  return (
    <div className="spa-code-block">
      <div className="spa-code-header">
        <span>{language}</span>

        <button
          type="button"
          onClick={copyCode}
        >
          {message}
        </button>
      </div>

      <pre>
        <code>{code}</code>
      </pre>
    </div>
  );
}

/* ================= LIBRARY TABLE ================= */

function LibraryTable({ libraries }) {
  return (
    <div className="spa-table-wrapper">
      <table className="spa-library-table">
        <thead>
          <tr>
            <th>Library</th>
            <th>Version</th>
          </tr>
        </thead>

        <tbody>
          {libraries.map(([name, version]) => (
            <tr key={name}>
              <td>
                <code>{name}</code>
              </td>

              <td>{version}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ================= DOCUMENTATION ILLUSTRATION ================= */

function SetupPreview({ title, fields, action }) {
  return (
    <div className="spa-preview">
      <div className="spa-preview-bar">
        <i />
        <i />
        <i />

        <span>Workflow Editor</span>
      </div>

      <div className="spa-preview-body">
        <h3>{title}</h3>

        <small className="spa-preview-label">
          Illustrative interface
        </small>

        {fields.map(([label, value]) => (
          <div
            className="spa-preview-field"
            key={label}
          >
            <strong>{label}</strong>
            <div>{value}</div>
          </div>
        ))}

        {action && (
          <span className="spa-preview-button">
            {action}
          </span>
        )}
      </div>
    </div>
  );
}

/* ================= MAIN COMPONENT ================= */

function SetupProgrammableAutomation() {
  const [language, setLanguage] = useState("javascript");
  const [contrast, setContrast] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarSearch, setSidebarSearch] = useState("");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const isJavaScript = language === "javascript";

  const filteredSidebar = sidebarLinks.filter(([name]) =>
    name.toLowerCase().includes(sidebarSearch.toLowerCase())
  );

  return (
    <div
      className={`pa-page spa-page ${
        contrast ? "pa-high-contrast" : ""
      }`}
    >
      <PaHeader
        contrast={contrast}
        setContrast={setContrast}
      />

      {/* ================= DOCUMENTATION NAVIGATION ================= */}

      <div className="spa-doc-navbar">
        <div className="pa-container spa-doc-nav-inner">
          <Link to="/setupprogrammableautomation">
            Developer Documentation
          </Link>

          <nav>
            <Link to="/data">Data Hub</Link>

            <Link to="/automation">
              Automation
            </Link>

            <Link to="/programmableautomation">
              Use Cases
            </Link>

            <Link to="/apiendpoints">
              API Reference
            </Link>
          </nav>
        </div>
      </div>

      <main id="pa-main">
        <div className="spa-layout">

          {/* ================= LEFT SIDEBAR ================= */}

          <aside
            className={`spa-sidebar ${
              sidebarOpen ? "spa-sidebar-open" : ""
            }`}
          >
            <h3>Developer Documentation</h3>

            <input
              type="search"
              placeholder="Search documentation..."
              aria-label="Search documentation sections"
              value={sidebarSearch}
              onChange={(e) => setSidebarSearch(e.target.value)}
            />

            <div className="spa-sidebar-group">
              <span>Automation</span>

              <strong>Workflows</strong>

              <Link
                to="/setupprogrammableautomation"
                className="spa-sidebar-active"
              >
                Custom Code Actions
              </Link>
            </div>

            {filteredSidebar.map(([name, id]) => (
              <a
                href={`#${id}`}
                key={id}
                onClick={() => setSidebarOpen(false)}
              >
                {name}
              </a>
            ))}

            {filteredSidebar.length === 0 && (
              <p>No matching sections.</p>
            )}

            <Link
              className="spa-back-link"
              to="/programmableautomation"
            >
              ← All automation use cases
            </Link>
          </aside>

          {/* ================= MAIN DOCUMENTATION ================= */}

          <article className="spa-document">
            <button
              type="button"
              className="spa-mobile-menu"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              aria-expanded={sidebarOpen}
            >
              ☰ Documentation menu
            </button>

            <div className="spa-breadcrumb">
              <Link to="/automation">Automation</Link>
              <span>›</span>
              <span>Workflows</span>
              <span>›</span>
              <span>Custom Code Actions</span>
            </div>

            <section id="setup-overview">
              <span className="spa-eyebrow">
                WORKFLOWS
              </span>

              <h1>Workflows | Custom Code Actions</h1>

              <p className="spa-lead">
                Instructions for using custom code actions
                in workflows.
              </p>

              <div className="spa-notice">
                <strong>Reference implementation</strong>

                <p>
                  This guide is adapted from the supplied
                  workflow documentation. Runtime versions,
                  package availability, subscription
                  requirements and execution limits shown
                  here must be verified against your actual
                  Alchemize Technologies backend.
                </p>
              </div>

              <p>
                With a Data Hub Professional or Enterprise
                account, the reference platform provides a
                Custom code action for writing and executing
                JavaScript or Python (beta) in workflows.
              </p>

              <p>
                Custom code actions extend workflow
                functionality within and outside your CRM.
              </p>

              <div className="spa-warning">
                <strong>⚠ Runtime security notice</strong>

                <p>
                  The supplied documentation states that
                  Node.js 16 and Node.js 20 should be
                  upgraded to Node.js 24 before November 17,
                  2026. New Node.js 20 custom code actions
                  were disabled from November 3, 2026.
                </p>
              </div>

              <ul>
                <li>
                  JavaScript actions use a Node.js runtime.
                </li>

                <li>
                  Python actions use a Python runtime.
                </li>

                <li>
                  The reference platform manages execution
                  using serverless functions and AWS Lambda.
                </li>
              </ul>

              <p>
                Contact your support or development team
                for help with custom code implementation,
                integrations and troubleshooting.
              </p>
            </section>

            {/* ================= USE CASE EXAMPLES ================= */}

            <section id="setup-examples">
              <h2>Custom Code Action Examples</h2>

              <p>
                Explore examples in the{" "}
                <Link to="/programmableautomation">
                  Programmable Automation Use Cases Library
                </Link>.
              </p>

              <ul>
                <li>Weighted lead rotation with custom weights</li>
                <li>Formatting international phone numbers</li>
                <li>Archiving or deleting contacts</li>
                <li>Deduplicating contacts</li>
                <li>Completing all tasks for a closed deal</li>
              </ul>
            </section>

            {/* ================= SUPPORTED LIBRARIES ================= */}

            <section id="setup-libraries">
              <h2>Supported Libraries</h2>

              <p>
                The following library versions are listed
                in the supplied reference documentation.
              </p>

              <h3 id="setup-node-libraries">
                Node.js supported libraries
              </h3>

              <p>
                Load available Node.js libraries using the{" "}
                <code>require()</code> function at the
                beginning of your code.
              </p>

              <LibraryTable libraries={nodeLibraries} />

              <div className="spa-notice">
                <strong>Note</strong>

                <p>
                  The reference documentation states that
                  its v4 Associations API is supported in
                  version 9.0.0 or later of its Node.js
                  API client, and also in version 8.
                </p>
              </div>

              <h3 id="setup-python-libraries">
                Python supported libraries
              </h3>

              <p>
                Load Python libraries using an import
                statement at the beginning of your code.
                Standard library modules can also be
                imported using normal Python syntax.
              </p>

              <LibraryTable libraries={pythonLibraries} />

              <SetupCodeBlock
                language="Python"
                code={'import os\nimport requests\nfrom redis.client import Redis'}
              />
            </section>

            {/* ================= ADD CUSTOM CODE ACTION ================= */}

            <section id="setup-add-action">
              <h2>Add a Custom Code Action</h2>

              <p>
                To add a custom code action to a workflow:
              </p>

              <ol>
                <li>
                  Navigate to <strong>Automation</strong> →{" "}
                  <strong>Workflows</strong>.
                </li>

                <li>
                  Click the name of an existing workflow
                  or create a new workflow.
                </li>

                <li>
                  Click the <strong>+</strong> icon to
                  add a workflow action.
                </li>

                <li>
                  In the left panel, search for and select{" "}
                  <strong>Custom code</strong>.
                </li>
              </ol>

              <SetupPreview
                title="Choose an action"
                fields={[
                  ["Search actions", "Custom code"],
                  ["Available action", "Custom code"],
                  ["Category", "Data operations"],
                ]}
                action="Add action"
              />
            </section>

            {/* ================= CONFIGURE CUSTOM CODE ================= */}

            <section id="setup-configure">
              <h2>Set Up Your Custom Code Action</h2>

              <p>
                After adding your custom code action,
                configure the following settings:
              </p>

              <ul>
                <li>
                  <strong>Language:</strong> Choose Node.js
                  or Python where the runtime is available.
                </li>

                <li>
                  <strong>Description:</strong> Enter a
                  description that will appear in the
                  workflow action card.
                </li>

                <li>
                  <strong>Secret:</strong> Add an existing
                  secret or create a new secret for API
                  authentication.
                </li>

                <li>
                  <strong>Properties to include in code:</strong>{" "}
                  Select properties and assign unique
                  variable IDs. The reference limit is
                  50 properties per action.
                </li>

                <li>
                  <strong>Code:</strong> Enter the
                  JavaScript or Python code.
                </li>

                <li>
                  <strong>Data outputs:</strong> Define
                  output names and data types for later
                  workflow actions.
                </li>
              </ul>

              <SetupPreview
                title="Custom Code Setup"
                fields={[
                  ["Language", "Node.js"],
                  ["Description", "Format customer data"],
                  ["Secrets", "SECRET_NAME"],
                  ["Properties", "email, phone"],
                  ["Data outputs", "email, phone"],
                ]}
                action="Save"
              />

              <div className="spa-warning">
                <strong>Please note</strong>

                <p>
                  The supplied documentation states that
                  Python custom code does not display
                  lint errors in its editor.
                </p>
              </div>

              <h3>Example event object</h3>

              <p>
                The event object contains workflow
                execution information. Treat the
                callback ID as an opaque identifier.
              </p>

              <SetupCodeBlock
                language="JSON"
                code={eventExample}
              />
            </section>

            {/* ================= SECRETS ================= */}

            <section id="setup-secrets">
              <h2>Secrets</h2>

              <p>
                Use secrets to reference sensitive
                information, such as authentication
                credentials, private app access tokens
                and API keys.
              </p>

              <ul>
                <li>Click Add secret to select an existing secret.</li>
                <li>Enter a secret name and value to create a new one.</li>
                <li>Use Manage secrets to update or remove secrets.</li>
                <li>
                  Give credentials only the permissions
                  required by the action.
                </li>
                <li>
                  The reference platform limits the combined
                  secret values to 1,000 characters.
                </li>
              </ul>

              <SetupPreview
                title="Manage secrets"
                fields={[
                  ["Secret name", "SECRET_NAME"],
                  ["Secret value", "••••••••••••••••"],
                ]}
                action="Save secret"
              />

              <p>
                Secrets should be accessed from server-side
                environment variables, never stored in
                frontend React code.
              </p>

              <SetupCodeBlock
                language="JavaScript"
                code={javascriptSecrets}
              />

              <SetupCodeBlock
                language="Python"
                code={pythonSecrets}
              />
            </section>

            {/* ================= ADD PROPERTIES ================= */}

            <section id="setup-properties">
              <h2>Add Properties</h2>

              <p>
                Add object properties directly to a
                workflow action definition instead of
                making unnecessary API calls.
              </p>

              <ol>
                <li>Click Select a property.</li>
                <li>Choose a property from the data panel.</li>
                <li>Enter a unique variable name.</li>
                <li>
                  Click Add property to include
                  additional properties.
                </li>
              </ol>

              <SetupPreview
                title="Properties to include in code"
                fields={[
                  ["Property", "Email"],
                  ["Variable ID", "email"],
                  ["Property", "Phone number"],
                  ["Variable name", "phone"],
                ].map(([label, value], index) => [
                  index === 2 ? "Additional property" : label,
                  value,
                ])}
                action="+ Add property"
              />

              <SetupCodeBlock
                language="JavaScript"
                code={javascriptProperties}
              />

              <SetupCodeBlock
                language="Python"
                code={pythonProperties}
              />
            </section>

            {/* ================= DATA OUTPUTS ================= */}

            <section id="setup-outputs">
              <h2>Data Outputs</h2>

              <p>
                Define output fields that can be used
                as inputs in subsequent workflow actions.
              </p>

              <ul>
                <li>String</li>
                <li>Number</li>
                <li>Boolean</li>
                <li>Datetime</li>
                <li>Date</li>
                <li>Enumeration</li>
                <li>Phone number</li>
              </ul>

              <SetupCodeBlock
                language="JavaScript"
                code={javascriptOutputs}
              />

              <SetupCodeBlock
                language="Python"
                code={pythonOutputs}
              />

              <SetupPreview
                title="Manage data outputs"
                fields={[
                  ["Data type", "String"],
                  ["Name", "email"],
                  ["Additional output", "phone"],
                ]}
                action="+ Add output"
              />

              <p>
                Output values can be passed into an
                Edit records workflow action.
              </p>

              <div className="spa-notice">
                <strong>Output limitations</strong>

                <ul>
                  <li>
                    The reference string output limit
                    is 65,000 characters.
                  </li>

                  <li>
                    Date and datetime outputs use UNIX
                    timestamps in milliseconds.
                  </li>

                  <li>
                    For date-only values, set the
                    time to midnight UTC.
                  </li>
                </ul>
              </div>

              <SetupCodeBlock
                language="JavaScript"
                code={'const currentDate = new Date();\ncurrentDate.setUTCHours(0, 0, 0, 0);'}
              />
            </section>

            {/* ================= RATE LIMIT ================= */}

            <section id="setup-rate-limit">
              <h2>Set a Rate Limit for Your Action</h2>

              <p>
                Rate limiting controls how frequently
                a custom code action can execute. It
                may also delay subsequent actions.
              </p>

              <ol>
                <li>Open the custom code action.</li>
                <li>Expand Configure rate limit.</li>
                <li>Turn on rate limiting.</li>
                <li>
                  Enter the maximum number of
                  action executions.
                </li>
                <li>
                  Select Seconds, Minutes or Hours.
                </li>
              </ol>

              <SetupPreview
                title="Configure rate limit"
                fields={[
                  ["Rate limiting", "Enabled"],
                  ["Action executions", "100"],
                  ["Time frame", "Minutes"],
                ]}
                action="Save configuration"
              />

              <p>
                When an execution is paused, the workflow
                action logs can show that processing will
                resume after the configured limit allows it.
              </p>
            </section>

            {/* ================= TEST ACTION ================= */}

            <section id="setup-test">
              <h2>Test the Action</h2>

              <p>
                Test custom code before enabling a workflow.
                Testing runs the selected custom action
                without running other workflow actions.
              </p>

              <div className="spa-warning">
                <strong>Warning</strong>

                <p>
                  Testing custom code may update the
                  selected CRM record. Use a dedicated
                  test record instead of live customer data.
                </p>
              </div>

              <ol>
                <li>Open the workflow custom code action.</li>
                <li>Expand Test action.</li>
                <li>Select a test object or record.</li>
                <li>Provide test values if necessary.</li>
                <li>Click Test and confirm.</li>
                <li>Review outputs and logs.</li>
                <li>Click Save.</li>
              </ol>

              <SetupPreview
                title="Test custom code action"
                fields={[
                  ["Object", "Test contact"],
                  ["Email", "customer@example.com"],
                  ["Phone", "+1 555 0100"],
                ]}
                action="Test"
              />

              <h3>Test results</h3>

              <ul>
                <li>
                  <strong>Status:</strong> Success or failure.
                </li>

                <li>
                  <strong>Data outputs:</strong> Values returned
                  by the defined output fields.
                </li>

                <li>
                  <strong>Logs:</strong> Runtime information,
                  memory usage and errors.
                </li>
              </ul>

              <SetupPreview
                title="Example test output"
                fields={[
                  ["Status", "Success"],
                  ["Email output", "customer@example.com"],
                  ["Logs", "Example execution completed"],
                ]}
                action="Save"
              />
            </section>

            {/* ================= LOGGING ================= */}

            <section id="setup-logging">
              <h2>Logging</h2>

              <p>
                After enabling your workflow, review its
                action logs to monitor custom code execution,
                outputs, errors and troubleshooting details.
              </p>

              <SetupCodeBlock
                language="JavaScript"
                code={'console.log("Custom action started");\nconsole.log("Custom action completed");'}
              />
            </section>

            {/* ================= EXECUTION DETAILS ================= */}

            <section id="setup-execution">
              <h2>Custom Code Action Execution Details</h2>

              <h3 id="setup-limitations">Limitations</h3>

              <p>
                According to the supplied reference,
                custom code actions must:
              </p>

              <ul>
                <li>Finish execution within 20 seconds.</li>
                <li>Use no more than 128 MB of memory.</li>
                <li>
                  Use OAuth or a private app access token
                  for test account authentication.
                </li>
              </ul>

              <div className="spa-warning">
                <strong>Execution limits</strong>

                <p>
                  Exceeding the configured runtime or
                  memory limits can result in an error.
                </p>
              </div>

              <h3 id="setup-retries">Retries</h3>

              <p>
                Custom code must comply with the rate
                limits of APIs it calls.
              </p>

              <p>
                The supplied reference describes retries
                for eligible HTTP 429 and 5XX errors
                for up to three days, beginning after
                one minute, with increasing intervals
                and a maximum gap of eight hours.
              </p>

              <SetupCodeBlock
                language="JavaScript"
                code={'try {\n  await performAction();\n} catch (error) {\n  console.error(error.message);\n  throw error;\n}'}
              />

              <SetupCodeBlock
                language="Python"
                code={'try:\n    perform_action()\nexcept Exception:\n    raise'}
              />

              <h3 id="setup-caveats">Caveats</h3>

              <ul>
                <li>
                  Use an appropriate secure random-number
                  generator when strong randomness is required.
                </li>

                <li>
                  Variables outside the main function
                  may be reused between executions.
                </li>

                <li>
                  Place execution-specific data inside
                  the main function.
                </li>

                <li>
                  Avoid modifying shared global state
                  unless necessary.
                </li>
              </ul>
            </section>

            {/* ================= CODE SAMPLES ================= */}

            <section id="setup-code-samples">
              <h2>Code Samples</h2>

              <p>
                Use these adapted examples to understand
                inputs, custom code and workflow outputs.
              </p>

              <div
                className="spa-code-tabs"
                role="group"
                aria-label="Programming language"
              >
                <button
                  type="button"
                  className={isJavaScript ? "active" : ""}
                  aria-pressed={isJavaScript}
                  onClick={() => setLanguage("javascript")}
                >
                  JavaScript
                </button>

                <button
                  type="button"
                  className={!isJavaScript ? "active" : ""}
                  aria-pressed={!isJavaScript}
                  onClick={() => setLanguage("python")}
                >
                  Python
                </button>
              </div>

              <SetupCodeBlock
                language={isJavaScript ? "JavaScript" : "Python"}
                code={isJavaScript ? javascriptCode : pythonCode}
              />

              <h3>Using secrets</h3>

              <SetupCodeBlock
                language={isJavaScript ? "JavaScript" : "Python"}
                code={
                  isJavaScript
                    ? javascriptSecrets
                    : pythonSecrets
                }
              />

              <h3>Sample input event</h3>

              <SetupCodeBlock
                language="JSON"
                code={eventExample}
              />
            </section>

            {/* ================= DOCUMENTATION NAVIGATION ================= */}

            <div className="spa-next-prev">
              <Link to="/automation">
                <small>Previous</small>
                ← Programmable Automation
              </Link>

              <Link to="/programmableautomation">
                <small>Next</small>
                Data Hub Use Cases →
              </Link>
            </div>
          </article>

          {/* ================= RIGHT TABLE OF CONTENTS ================= */}

          <aside className="spa-toc">
            <h3>On this page</h3>

            {sidebarLinks.map(([name, id]) => (
              <a href={`#${id}`} key={id}>
                {name}
              </a>
            ))}

            <a href="#setup-overview">↑ Back to top</a>
          </aside>
        </div>
      </main>

      <PaFooter />
    </div>
  );
}

export default SetupProgrammableAutomation;