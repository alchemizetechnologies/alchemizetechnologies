import React, { useState } from "react";
import { Link } from "react-router-dom";

const CreateContacts = () => {
  const [search, setSearch] = useState("");
  const [feedback, setFeedback] = useState("");
  const [highContrast, setHighContrast] = useState(false);

  const sections = [
    {
      id: "table-view",
      title: "Create records on the table view",
      content: `Navigate to CRM contacts and select Table view.
      Click Add Contact and select Create new.
      Enter the contact details and click Create.`,
    },
    {
      id: "board-view",
      title: "Create records on the board view",
      content: `Navigate to CRM deals and select Board view.
      Select a stage and create a record.
      Enter properties and associate existing records.`,
    },
    {
      id: "next-steps",
      title: "Next steps",
      content: `Import records, form submissions, Chrome
      extension and integration apps.`,
    },
  ];

  const matches = search.trim()
    ? sections.filter((section) =>
        `${section.title} ${section.content}`
          .toLowerCase()
          .includes(search.toLowerCase())
      )
    : [];

  return (
    <div className={`cc-page ${highContrast ? "cm-contrast" : ""}`}>
      <div className="cm-topbar">
        <select aria-label="Language">
          <option>English</option>
          <option>Deutsch</option>
          <option>Español</option>
          <option>Français</option>
        </select>

        <label>
          <input
            type="checkbox"
            checked={highContrast}
            onChange={(e) => setHighContrast(e.target.checked)}
          />
          High Contrast
        </label>

        <a href="https://app.hubspot.com/login">
          Go to my account
        </a>
      </div>

      <header className="cc-header">
        <Link to="/contactmanagement" className="cm-logo">
          Hub<span>Spot</span>
        </Link>

        <strong>Knowledge Base</strong>

        <div className="cm-header-actions">
          <a
            className="cm-btn cm-btn-outline"
            href="https://www.hubspot.com/demo"
          >
            Get a demo
          </a>
          <a
            className="cm-btn"
            href="https://app.hubspot.com/signup-hubspot/crm"
          >
            Get started free
          </a>
        </div>
      </header>

      <nav className="cc-nav">
        <a href="https://help.hubspot.com/">Help Center</a>
        <a href="https://knowledge.hubspot.com/">Documentation</a>
        <Link to="/contactdatabase">Training</Link>
        <a href="https://community.hubspot.com/">Community</a>
        <Link to="/guidecontactmanagement">Blogs</Link>
      </nav>

      <div className="cc-search-banner">
        <h2>How can we help you?</h2>
        <input
          type="search"
          placeholder="Search the Knowledge Base"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="cc-announcement">
        <strong>Upcoming support closure (ET):</strong> On Tuesday,
        December 8th, phone support will be closed from 7:00 AM
        to 7:00 PM. Chat and Email will remain available.
        Premium Support subscribers will continue to have
        24/7 access.
      </div>

      <div className="cc-breadcrumb">
        <Link to="/contactmanagement">Knowledge Base</Link>
        <span>›</span>
        <span>CRM</span>
        <span>›</span>
        <span>Records</span>
        <span>›</span>
        <span>Create records on the index page</span>
      </div>

      <div className="cc-layout">
        <article className="cc-article">
          <h1>Create records on the index page</h1>

          <p className="cm-muted">
            Last updated: September 2, 2026
          </p>

          <div className="cc-subscription">
            <strong>
              Available with any of the following subscriptions,
              except where noted:
            </strong>
            <p>✓ All products and plans</p>
            <small>
              Additional subscriptions required for certain features
            </small>
          </div>

          <p>
            In the index page view, create records from both table
            and board views. Enter property values, add associations,
            and transfer existing activities during record creation.
          </p>

          <section id="table-view">
            <h2>Create records on the table view</h2>

            <div className="cc-note">
              <strong>Subscription required:</strong> A Marketing Hub
              Starter subscription with marketing contacts is required
              to set contacts as marketing.
            </div>

            <ol>
              <li>
                In your HubSpot account, navigate to
                <strong> CRM &gt; Contacts.</strong>
              </li>
              <li>
                In the upper right, click the view type dropdown
                menu and select <strong>Table view.</strong>
              </li>
            </ol>

            <div className="cc-demo-window">
              <div className="cc-demo-toolbar">
                <strong>Contacts</strong>
                <span>Table view ▾</span>
                <span>⚙</span>
              </div>

              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Contact owner</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Alex Morgan</td>
                    <td>alex@example.com</td>
                    <td>Sales Team</td>
                  </tr>
                  <tr>
                    <td>Sarah Smith</td>
                    <td>sarah@example.com</td>
                    <td>Marketing Team</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <ol start="3">
              <li>
                Click the <strong>Add Contact</strong> dropdown
                menu, then select <strong>Create new.</strong>
              </li>
              <li>In the panel, enter the property values.</li>
            </ol>

            <div className="cc-note">
              <strong>Please note:</strong> It is recommended to add
              contacts with an email address to help deduplicate
              contacts and associate them with companies.
            </div>

            <ol start="5">
              <li>Configure the data privacy settings if required.</li>
              <li>Select marketing contact status if applicable.</li>
              <li>Click <strong>Create.</strong></li>
            </ol>

            <div className="cc-example-form">
              <h3>Create Contact</h3>

              <label>Email</label>
              <input
                placeholder="name@example.com"
                type="email"
                readOnly
              />

              <label>First name</label>
              <input placeholder="First name" readOnly />

              <label>Last name</label>
              <input placeholder="Last name" readOnly />

              <label>Contact owner</label>
              <input placeholder="Select an owner" readOnly />

              <label className="cc-check">
                <input type="checkbox" />
                Set this contact as a marketing contact
              </label>

              <span className="cm-btn">Create</span>

              <small>Illustrative contact creation form</small>
            </div>
          </section>

          <section id="board-view">
            <h2>Create records on the board view</h2>

            <ol>
              <li>Navigate to CRM &gt; Deals.</li>
              <li>Select <strong>Board view</strong> from the view menu.</li>
              <li>Hover over a stage and select Create record.</li>
              <li>Enter the property values for the new record.</li>
            </ol>

            <div className="cc-board">
              {["Appointment Scheduled", "Qualified To Buy", "Closed Won"]
                .map((stage) => (
                  <div className="cc-board-column" key={stage}>
                    <strong>{stage}</strong>
                    <div className="cc-deal-card">
                      Sample deal
                      <p>$2,500</p>
                    </div>
                    <span className="cc-add-deal">+ Deal</span>
                  </div>
                ))}
            </div>

            <p>If desired, configure additional settings:</p>

            <ul>
              <li>Associate existing contacts or companies.</li>
              <li>Add line items to your deal.</li>
              <li>Add existing timeline activities.</li>
              <li>Click Create to save the record.</li>
            </ul>

            <div className="cc-example-form">
              <h3>Create Deal</h3>

              <label>Pipeline</label>
              <input value="Sales Pipeline" readOnly />

              <label>Deal stage</label>
              <input value="Qualified To Buy" readOnly />

              <label>Amount</label>
              <input placeholder="$0.00" readOnly />

              <label>Close date</label>
              <input type="date" readOnly />

              <span className="cm-btn">Create</span>
              <small>Illustrative deal creation form</small>
            </div>
          </section>

          <section id="next-steps">
            <h2>Next steps</h2>

            <p>There are other ways to create records in HubSpot:</p>

            <ul>
              <li>
                <strong>Import:</strong> Bulk create records from a spreadsheet.
              </li>
              <li>
                <strong>Form submission:</strong> Automatically create
                contacts when visitors submit a form.
              </li>
              <li>
                <strong>Chrome extension:</strong> Create contacts through
                tracked and logged emails.
              </li>
              <li>
                <strong>Integration app:</strong> Create records from
                connected business applications.
              </li>
            </ul>
          </section>

          <div className="cc-feedback">
            <h3>Was this article helpful?</h3>

            {feedback ? (
              <p>Thank you for your feedback!</p>
            ) : (
              <div className="cm-header-actions">
                <button
                  className="cm-btn cm-btn-outline"
                  onClick={() => setFeedback("Yes")}
                >
                  Yes
                </button>
                <button
                  className="cm-btn cm-btn-outline"
                  onClick={() => setFeedback("No")}
                >
                  No
                </button>
              </div>
            )}

            <p className="cm-muted">
              This form is used for documentation feedback only.
            </p>
          </div>
        </article>

        <aside className="cc-sidebar">
          <h3>Search this article</h3>

          <input
            type="search"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <p className="cm-muted">
            {search ? `${matches.length} matching sections` : "0 / 0"}
          </p>

          {search && matches.map((section) => (
            <a key={section.id} href={`#${section.id}`}>
              {section.title}
            </a>
          ))}

          <h3>Table of contents</h3>

          {sections.map((section) => (
            <a key={section.id} href={`#${section.id}`}>
              {section.title}
            </a>
          ))}

          <h3>Related content</h3>

          <Link to="/contactdatabase">
            Exploring the Contacts Database
          </Link>

          <Link to="/guidecontactmanagement">
            Everything You Need to Know About Contact Management
          </Link>
        </aside>
      </div>

      <footer className="cm-footer">
        <h2>HubSpot</h2>
        <p>Copyright © 2026 HubSpot, Inc.</p>
        <a href="https://legal.hubspot.com/legal-stuff">Legal Stuff</a>
        <a href="https://legal.hubspot.com/privacy-policy">Privacy Policy</a>
      </footer>
    </div>
  );
};

export default CreateContacts;