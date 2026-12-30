
import React, { useState } from "react";
import { Link } from "react-router-dom";
import CustomerBlogLayout, {
  BlogImage,
} from "../shared/CustomerBlogLayout.jsx";

const rolePermissions = {
  "Sales Representative": {
    description:
      "Manage customer relationships, sales activities, contacts, and deals.",
    permissions: [
      ["View Contacts", true],
      ["Edit Contacts", true],
      ["Communicate with Contacts", true],
      ["View Deals", true],
      ["Edit Deals", true],
      ["Sales Access", true],
      ["Publish Website Pages", false],
      ["Edit Website Settings", false],
      ["Manage Reports", false],
    ],
  },

  "Website Designer": {
    description:
      "Create, edit, manage, and publish website content.",
    permissions: [
      ["View Contacts", false],
      ["Edit Contacts", false],
      ["View Deals", false],
      ["Sales Access", false],
      ["Marketing Access", true],
      ["Publish Website Pages", true],
      ["Edit Landing Pages", true],
      ["Edit Blogs", true],
      ["Edit Forms", true],
      ["Edit Code Templates", true],
      ["Content Staging", true],
      ["Edit Website Settings", true],
    ],
  },

  "Business Analyst": {
    description:
      "Analyze business performance and prepare reports.",
    permissions: [
      ["View Contacts", true],
      ["Edit Contacts", false],
      ["View Deals", true],
      ["Edit Deals", false],
      ["Marketing Access", true],
      ["Access Lists", true],
      ["Manage Reports", true],
      ["Publish Website Pages", false],
      ["Edit Website Settings", false],
    ],
  },
};

function RolePermissionPreview() {
  const [role, setRole] = useState("Sales Representative");
  const selected = rolePermissions[role];

  return (
    <section className="cbl-permission-preview">
      <span className="cbl-eyebrow">INTERACTIVE EXAMPLE</span>

      <h3>Explore User Permissions</h3>

      <p>
        Select a role to preview its example permission configuration.
        This preview does not modify any real account permissions.
      </p>

      <div className="cbl-role-tabs">
        {Object.keys(rolePermissions).map((name) => (
          <button
            key={name}
            className={role === name ? "active" : ""}
            onClick={() => setRole(name)}
          >
            {name}
          </button>
        ))}
      </div>

      <div className="cbl-role-description">
        <h3>{role}</h3>
        <p>{selected.description}</p>
      </div>

      <div className="cbl-permission-table">
        <div className="cbl-permission-row cbl-table-header">
          <strong>Permission</strong>
          <strong>Access</strong>
        </div>

        {selected.permissions.map(([name, allowed]) => (
          <div className="cbl-permission-row" key={name}>
            <span>{name}</span>

            <span
              className={
                allowed
                  ? "cbl-status-enabled"
                  : "cbl-status-disabled"
              }
            >
              {allowed ? "✓ Enabled" : "— Disabled"}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function UserPermissions() {
  return (
    <CustomerBlogLayout
      title="Granting User Permissions to Alchemize Technologies Using Roles"
      author="Amanda ElMassih"
      authorImage="amanda-elmassih.webp"
      date="April 04, 2025"
      currentPath="/user-permissions"
      topics={["Tool Overview", "users"]}
    >
      <p>
        Every Alchemize Technologies user requires appropriate permissions to access
        the tools needed for their job. As your organization grows,
        assigning the correct access becomes increasingly important.
      </p>

      <p>
        For example, a website designer may need permission to create
        and publish website pages without requiring access to customer
        records in the CRM.
      </p>

      <figure className="cbl-figure">
        <BlogImage
          file="user-permissions.webp"
          alt="Business professionals collaborating in an office"
        />
      </figure>

      <div className="cbl-inline-cta">
        <h3>Want to check it out in your Alchemize Technologies account?</h3>

        <a
          className="cbl-primary-btn"
          href="https://academy.hubspot.com/courses/inbound-marketing"
          target="_blank"
          rel="noopener noreferrer"
        >
          Access the Inbound Marketing Certification Course
        </a>
      </div>

      <p>
        Whenever a new user is added to an account, an administrator can
        configure permissions based on the responsibilities of that
        user. Configuring permissions individually can become
        time-consuming as the organization grows.
      </p>

      <p>
        Role-based permissions simplify this process by allowing
        administrators to define reusable permission configurations
        for different job functions.
      </p>

      <p>
        The original article describes role availability for Marketing
        Hub Enterprise, Sales Hub Enterprise, and Service Hub Enterprise
        customers.
      </p>

      <div className="cbl-note">
        <strong>Please note:</strong> In the role configuration described
        by the original article, individual permissions cannot be
        customized further while a user is assigned to a role. Changes
        to a role can affect all users assigned to that role.
      </div>

      <p>
        The following examples demonstrate how permissions can be
        configured for different types of users.
      </p>

      <h2>Sales Representative</h2>

      <p>
        Sales representatives interact with potential customers,
        maintain contact records, and manage deals throughout the sales
        process.
      </p>

      <p>
        Their role should provide appropriate access to sales tools,
        contacts, companies, and deals. Permissions can include viewing,
        editing, and communicating with contacts.
      </p>

      <figure className="cbl-figure">
        <BlogImage
          file="role-contact-access.webp"
          alt="Role Contact Access"
        />
        <figcaption>Role Contact Access</figcaption>
      </figure>

      <figure className="cbl-figure">
        <BlogImage
          file="role-sales-access.webp"
          alt="Role Sales Access"
        />
        <figcaption>Role Sales Access</figcaption>
      </figure>

      <p>
        Contact and deal permissions may be restricted to all records,
        team-owned records, or records owned by the individual user.
      </p>

      <div className="cbl-info-grid">
        <div>
          <h3>Everything</h3>
          <p>Access all permitted records in the account.</p>
        </div>

        <div>
          <h3>Team Only</h3>
          <p>Access records associated with members of your team.</p>
        </div>

        <div>
          <h3>Owned Only</h3>
          <p>Access records assigned to your individual account.</p>
        </div>
      </div>

      <h2>Website Designer</h2>

      <p>
        Website designers are responsible for creating, editing, and
        publishing website content. Their role should provide relevant
        marketing and website management permissions.
      </p>

      <p>
        Depending on their responsibilities, designers may require
        read, write, and publishing access to blogs, landing pages,
        website pages, and emails.
      </p>

      <figure className="cbl-figure">
        <BlogImage
          file="website-design-role-1.webp"
          alt="Website Design Role permissions"
        />
        <figcaption>Role Access Web Design 1</figcaption>
      </figure>

      <p>
        Additional permissions may include editing forms, code templates,
        modules, content staging, and website settings.
      </p>

      <figure className="cbl-figure">
        <BlogImage
          file="website-design-role-2.webp"
          alt="Advanced website designer access"
        />
        <figcaption>Role Design Website 2</figcaption>
      </figure>

      <h2>Business Analyst</h2>

      <p>
        Business analysts evaluate business performance, prepare
        reports, and help teams understand important metrics.
      </p>

      <p>
        Their role may only require read access to contact and deal
        records rather than permission to modify them.
      </p>

      <p>
        Access to marketing lists and reporting tools is particularly
        important for users responsible for analytics.
      </p>

      <figure className="cbl-figure">
        <BlogImage
          file="business-analyst-role.webp"
          alt="Business Analyst Role"
        />
        <figcaption>Business Analyst Role</figcaption>
      </figure>

      <RolePermissionPreview />

      <p>
        Once reusable roles have been configured, administrators can
        assign them to new users instead of manually configuring
        permissions every time.
      </p>

      <p>
        This reduces administrative work and helps ensure users receive
        the appropriate access for their responsibilities.
      </p>

      <p>
        Want to explore more tips, tricks, and product updates? Visit
        the{" "}
        <a
          href="https://community.hubspot.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Alchemize Technologies Community
        </a>{" "}
        to join a conversation.
      </p>

      <div className="cbl-inline-cta">
        <h3>Build your CRM knowledge</h3>

        <p>
          Discover online courses and learn more about customer
          relationship management, user permissions, and business
          automation.
        </p>

        <a
          className="cbl-primary-btn"
          href="https://academy.hubspot.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Sign up for your free Academy account →
        </a>
      </div>

      <p>
        Related reading:{" "}
        <Link to="/manual-lead-scoring">
          How to Use Manual Lead Scoring in Alchemize Technologies
        </Link>
      </p>
    </CustomerBlogLayout>
  );
}
