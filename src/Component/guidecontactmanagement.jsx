import React, { useState } from "react";
import { Link } from "react-router-dom";

const GuideContactManagement = () => {
  const [highContrast, setHighContrast] = useState(false);
  const [search, setSearch] = useState("");
  const [relatedIndex, setRelatedIndex] = useState(0);

  const sections = [
    {
      id: "organizing",
      title: "Organizing Your Contact Database",
    },
    {
      id: "software",
      title: "Choosing the Best Contact Management Software",
    },
    {
      id: "data-entry",
      title: "Processes for Data Entry and Contact Management",
    },
    {
      id: "gathering-data",
      title: "Gathering Valuable Contact Data",
    },
    {
      id: "integrating",
      title: "Integrating Your Contact Data",
    },
    {
      id: "syncing",
      title: "The Best Way to Keep Your Contact Databases in Sync",
    },
  ];

  const organizingSteps = [
    {
      title: "1. Back up your data.",
      text: "Before editing or removing contacts, create a backup of your customer information. Export your database as a CSV file if your CRM does not provide a backup option.",
    },
    {
      title: "2. Pause any active integrations or syncs.",
      text: "Temporarily pause integrations before cleaning your contact database so incoming information does not interfere with the process.",
    },
    {
      title: "3. Remove duplicates.",
      text: "Use the duplicate detection and merging functionality in your CRM to eliminate repeated contact records.",
    },
    {
      title: "4. Delete outdated or incorrect data.",
      text: "Review invalid phone numbers, bouncing emails, incomplete addresses and contact information that is no longer required.",
    },
    {
      title: "5. Manually scan your contacts.",
      text: "Review the remaining records to ensure your information is accurate, consistent and up to date.",
    },
  ];

  const crmProviders = [
    {
      name: "HubSpot CRM",
      text: "A CRM that offers centralized contact management and tools for sales, marketing and customer service.",
    },
    {
      name: "Pipedrive",
      text: "A user-friendly CRM focused on sales teams and small businesses.",
    },
    {
      name: "Salesforce",
      text: "A CRM platform with extensive functionality for growing and large organizations.",
    },
    {
      name: "Nimble",
      text: "A contact management solution focused on ease of use and simple setup.",
    },
  ];

  const relatedArticles = [
    {
      title: "Create records on the index page",
      category: "CRM Documentation",
      link: "/createcontacts",
      icon: "＋",
    },
    {
      title: "Exploring the Contacts Database in HubSpot",
      category: "HubSpot Academy",
      link: "/contactdatabase",
      icon: "▤",
    },
    {
      title: "Contact Management Software",
      category: "Smart CRM",
      link: "/contactmanagement",
      icon: "◎",
    },
  ];

  const downloadTemplate = () => {
    const csv = [
      "First Name,Last Name,Email,Phone,Company,Job Title,Status,Notes",
      ",,,,,,,",
      ",,,,,,,",
      ",,,,,,,",
    ].join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");

    anchor.href = url;
    anchor.download = "contact-list-template.csv";

    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();

    URL.revokeObjectURL(url);
  };

  const articleUrl =
    "https://blog.hubspot.com/marketing/contact-management";

  const displayedArticles = relatedArticles.map(
    (_, index) =>
      relatedArticles[(index + relatedIndex) % relatedArticles.length]
  );

  return (
    <div className={`gcm-page ${highContrast ? "cm-contrast" : ""}`}>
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

        <a href="https://app.hubspot.com/login">Log in</a>
      </div>

      <header className="gcm-header">
        <Link to="/contactmanagement" className="cm-logo">
          Hub<span>Spot</span>
        </Link>

        <nav>
          <a href="https://blog.hubspot.com/">Blogs</a>
          <a href="#organizing">Topics</a>
          <a href="#gathering-data">Insights</a>
          <Link to="/contactmanagement">Products</Link>
        </nav>

        <a
          className="cm-btn"
          href="https://app.hubspot.com/signup-hubspot/crm"
        >
          Get started free
        </a>
      </header>

      <div className="gcm-search">
        <input
          type="search"
          placeholder="Search HubSpot's blog"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {search.trim() && (
          <div className="gcm-search-results">
            {sections
              .filter((section) =>
                section.title.toLowerCase().includes(search.toLowerCase())
              )
              .map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  onClick={() => setSearch("")}
                >
                  {section.title}
                </a>
              ))}

            {!sections.some((section) =>
              section.title.toLowerCase().includes(search.toLowerCase())
            ) && <p>No matching sections found.</p>}
          </div>
        )}
      </div>

      <div className="gcm-breadcrumb">
        <Link to="/contactmanagement">Home</Link>
        <span>›</span>
        <span>Marketing</span>
        <span>›</span>
        <span>Everything You Need to Know About Contact Management</span>
      </div>

      <main className="gcm-main">
        <section className="gcm-title">
          <h1>Everything You Need to Know About Contact Management</h1>

          <p>
            Written by: <strong>Luna Campos</strong>
          </p>
        </section>

        <section className="gcm-template-banner">
          <div className="gcm-template-preview">
            <h3>CONTACT LIST</h3>

            <div className="gcm-template-line"></div>

            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                </tr>
              </thead>

              <tbody>
                {[1, 2, 3, 4, 5].map((item) => (
                  <tr key={item}>
                    <td>________</td>
                    <td>________</td>
                    <td>________</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div>
            <h2>FREE CONTACT LIST TEMPLATE</h2>

            <p>
              This contact list template will help you keep your
              business running smoothly.
            </p>

            <button className="cm-btn" onClick={downloadTemplate}>
              Download for Free
            </button>
          </div>
        </section>

        <div className="gcm-hero-visual">
          <div className="gcm-crm-window">
            <div className="gcm-crm-header">
              <strong>Contact Management</strong>
              <span>CRM Dashboard</span>
            </div>

            <div className="gcm-crm-stats">
              <div>
                <small>Total Contacts</small>
                <h2>2,540</h2>
              </div>
              <div>
                <small>New Leads</small>
                <h2>386</h2>
              </div>
              <div>
                <small>Customers</small>
                <h2>1,280</h2>
              </div>
            </div>

            <table>
              <thead>
                <tr>
                  <th>Contact Name</th>
                  <th>Company</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td>Alex Morgan</td>
                  <td>Example Inc.</td>
                  <td>Customer</td>
                </tr>
                <tr>
                  <td>Sarah Smith</td>
                  <td>Sample Ltd.</td>
                  <td>Lead</td>
                </tr>
                <tr>
                  <td>James Wilson</td>
                  <td>Demo Company</td>
                  <td>Prospect</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <p className="cm-muted">Updated: 05/02/25</p>

        <div className="gcm-content-layout">
          <article className="gcm-article">
            <p>
              Managing thousands of contacts can be challenging
              without a system that helps you organize customer
              information and track your business relationships.
            </p>

            <h2>What is contact management?</h2>

            <p>
              Contact management is the process of recording contact
              data for individuals and businesses in your
              organization's network and managing interactions
              with them.
            </p>

            <button
              className="gcm-text-button"
              onClick={downloadTemplate}
            >
              Download Now: Free Contact List Template
            </button>

            <p>
              Contact information may include names, email addresses,
              phone numbers, companies, job titles, subscription
              status and customer journey information.
            </p>

            <p>Important contact management practices include:</p>

            <ul>
              <li>Introduce consistent data entry standards.</li>
              <li>Perform regular database cleanups.</li>
              <li>Choose suitable contact management applications.</li>
              <li>Centralize your data in a CRM.</li>
              <li>Segment contacts for relevant communication.</li>
              <li>Collect only necessary information.</li>
              <li>Create reporting workflows.</li>
              <li>Synchronize contact data between applications.</li>
            </ul>

            <section id="organizing">
              <h2>Organizing Your Contact Database</h2>

              <p>
                Start by reviewing your existing database and
                identifying duplicate, outdated or unnecessary data.
              </p>

              {organizingSteps.map((step) => (
                <div key={step.title}>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              ))}

              <p>
                A clean contact database provides a strong foundation
                for an effective contact management strategy.
              </p>
            </section>

            <section id="software">
              <h2>Choosing the Best Contact Management Software</h2>

              <p>
                Choose a central application to act as the source
                of truth for customer information. A CRM allows teams
                to store information, monitor interactions and track
                customer journeys in one place.
              </p>

              <h3>How to Choose the Right CRM</h3>

              <ul>
                <li>Consider the size of your business.</li>
                <li>Evaluate your future growth requirements.</li>
                <li>Define your CRM budget.</li>
                <li>Check available integrations.</li>
                <li>Identify the features your teams need.</li>
              </ul>

              <h3>Best CRM Providers</h3>

              {crmProviders.map((crm) => (
                <p key={crm.name}>
                  <strong>{crm.name}:</strong> {crm.text}
                </p>
              ))}

              <p>A centralized contact database helps you:</p>

              <ul>
                <li>Find key contacts and insights in one application.</li>
                <li>Provide easy access to information across teams.</li>
                <li>Eliminate information silos between departments.</li>
              </ul>
            </section>

            <section id="data-entry">
              <h2>Processes for Data Entry and Contact Management</h2>

              <p>
                Introduce company-wide data management standards and
                define responsibilities for maintaining contact quality.
              </p>

              <p>Train your team on the following processes:</p>

              <ul>
                <li>Which application to use for new information.</li>
                <li>When and how to update contact records.</li>
                <li>Which information fields are required.</li>
                <li>How to check for existing contacts.</li>
                <li>How data flows between business tools.</li>
              </ul>

              <p>
                Document these processes to make onboarding and
                maintaining data quality easier.
              </p>
            </section>

            <section id="gathering-data">
              <h2>Gathering Valuable Contact Data</h2>

              <p>
                Build a contact database that contains useful,
                consistent and relevant customer information.
              </p>

              <h3>
                1. Analyze and optimize the channels through which
                you collect data.
              </h3>

              <p>
                Review social media, customer surveys, landing pages,
                website forms, signup forms and mobile applications.
                Remove unnecessary fields and validate information
                before storing it.
              </p>

              <p>
                Ensure your data collection and consent practices
                comply with applicable privacy requirements.
              </p>

              <h3>2. Offer value in exchange for data.</h3>

              <p>
                Offer useful resources such as ebooks, white papers,
                templates, guides, checklists and discounts to
                encourage customers to share relevant information.
              </p>

              <h3>3. Make sure this information goes to the right tools.</h3>

              <p>
                Connect your marketing applications and CRM so
                new contact information reaches the appropriate teams.
              </p>
            </section>

            <section id="integrating">
              <h2>Integrating Your Contact Data</h2>

              <p>
                Connect your business applications instead of
                maintaining separate databases. Automated contact
                synchronization can help teams access accurate
                information and reduce repetitive manual work.
              </p>

              <p>
                Keep your CRM as the centralized contact database
                and connect the applications your business uses.
              </p>
            </section>

            <section id="syncing">
              <h2>The Best Way to Keep Your Contact Databases in Sync</h2>

              <p>
                Repeatedly importing and exporting CSV files can
                create duplicate records and outdated information.
              </p>

              <p>
                Automated two-way synchronization allows changes
                made in one application to be reflected in other
                connected applications.
              </p>

              <p>
                By integrating your tools and maintaining consistent
                data standards, your contact management strategy can
                become more efficient and reliable.
              </p>
            </section>

            <div className="gcm-bottom-cta">
              <h2>Organize your contacts today</h2>

              <p>Download your free contact list template.</p>

              <button className="cm-btn" onClick={downloadTemplate}>
                Download for Free
              </button>
            </div>

            <div className="gcm-topic">
              Topics: <Link to="/contactmanagement">Smart CRM</Link>
            </div>

            <h3>Don't forget to share this post!</h3>

            <div className="cm-social-links">
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(articleUrl)}`}
                target="_blank"
                rel="noreferrer"
              >
                f
              </a>

              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(articleUrl)}`}
                target="_blank"
                rel="noreferrer"
              >
                in
              </a>

              <a
                href={`https://twitter.com/share?url=${encodeURIComponent(articleUrl)}`}
                target="_blank"
                rel="noreferrer"
              >
                X
              </a>
            </div>
          </article>

          <aside className="gcm-sidebar">
            <h3>Table of contents</h3>

            {sections.map((section) => (
              <a key={section.id} href={`#${section.id}`}>
                {section.title}
              </a>
            ))}

            <div className="gcm-sidebar-cta">
              <h3>Free Contact List Template</h3>
              <p>Manage your contacts in one place.</p>

              <button className="cm-btn" onClick={downloadTemplate}>
                Download for Free
              </button>
            </div>
          </aside>
        </div>
      </main>

      <section className="gcm-related">
        <div className="gcm-related-heading">
          <h2>Related Articles</h2>

          <div>
            <button
              aria-label="Previous articles"
              onClick={() =>
                setRelatedIndex(
                  (relatedIndex - 1 + relatedArticles.length) %
                    relatedArticles.length
                )
              }
            >
              ←
            </button>

            <button
              aria-label="Next articles"
              onClick={() =>
                setRelatedIndex(
                  (relatedIndex + 1) % relatedArticles.length
                )
              }
            >
              →
            </button>
          </div>
        </div>

        <div className="gcm-related-grid">
          {displayedArticles.map((article) => (
            <Link
              to={article.link}
              className="gcm-related-card"
              key={article.link}
            >
              <div className="gcm-related-image">{article.icon}</div>

              <div className="gcm-related-info">
                <small>{article.category}</small>
                <h3>{article.title}</h3>
                <span>Read more →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <footer className="cm-footer">
        <div className="gcm-footer-grid">
          <div>
            <h3>Popular Features</h3>
            <Link to="/contactmanagement">Contact Management</Link>
            <Link to="/contactdatabase">Contact Database</Link>
            <Link to="/createcontacts">Create Contacts</Link>
          </div>

          <div>
            <h3>Free Tools</h3>
            <button onClick={downloadTemplate}>
              Contact List Template
            </button>
            <a href="https://www.hubspot.com/products/crm">Free CRM</a>
          </div>

          <div>
            <h3>Company</h3>
            <a href="https://www.hubspot.com/our-story">About Us</a>
            <a href="https://www.hubspot.com/careers">Careers</a>
            <a href="https://blog.hubspot.com/">Blog</a>
          </div>

          <div>
            <h3>Customers</h3>
            <a href="https://help.hubspot.com/">Customer Support</a>
            <a href="https://community.hubspot.com/">Community</a>
          </div>
        </div>

        <h2>HubSpot</h2>

        <p>Copyright © 2026 HubSpot, Inc.</p>

        <a href="https://legal.hubspot.com/legal-stuff">Legal Center</a>
        <a href="https://legal.hubspot.com/privacy-policy">Privacy Policy</a>
      </footer>
    </div>
  );
};

export default GuideContactManagement;