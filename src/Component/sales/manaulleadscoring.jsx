
import React, { useState } from "react";
import { Link } from "react-router-dom";
import CustomerBlogLayout, {
  BlogImage,
} from "../shared/CustomerBlogLayout.jsx";

const scoringCriteria = [
  [
    "Contact properties",
    "Assign scores using contact information such as job title, location, and other contact properties.",
  ],
  [
    "Company properties",
    "Set scoring criteria using information from the contact's associated company.",
  ],
  [
    "Deal properties",
    "Score contacts according to their associated deals.",
  ],
  [
    "Activity properties",
    "Use meetings, conversations, tasks, notes, emails, and phone calls as scoring criteria.",
  ],
  [
    "Line item properties",
    "Assign points based on products and line items associated with deals.",
  ],
  [
    "List memberships",
    "Add or subtract points according to membership in specific lists.",
  ],
  [
    "Form submission",
    "Score contacts based on form submissions, submission dates, and frequency.",
  ],
  [
    "Marketing emails",
    "Use marketing email engagement, clicks, bounces, and unsubscribe activity.",
  ],
  [
    "Email subscription",
    "Assign points according to email subscription preferences.",
  ],
  [
    "Imports",
    "Score contacts based on whether they were included in specific imports.",
  ],
  [
    "Page view",
    "Use website page views and browsing activity as scoring criteria.",
  ],
  [
    "Product properties",
    "Assign scores using properties of products associated with deals.",
  ],
  [
    "Events",
    "Score contacts according to completed events and event frequency.",
  ],
  [
    "Workflows",
    "Use workflow enrollment, completion, and goal achievement.",
  ],
  [
    "Calls-to-action",
    "Assign points according to CTA views and clicks.",
  ],
  [
    "Ads interactions",
    "Score interactions with Google, Facebook, and LinkedIn advertisements.",
  ],
];

function LeadScoreCalculator() {
  const [jobTitle, setJobTitle] = useState(false);
  const [industry, setIndustry] = useState(false);
  const [unsupported, setUnsupported] = useState(false);
  const [clicks, setClicks] = useState(0);
  const [rule, setRule] = useState("separate");

  const positiveScore =
    rule === "and"
      ? jobTitle && industry
        ? 5
        : 0
      : Number(jobTitle) * 5 + Number(industry) * 5;

  const clickScore =
    (clicks >= 1 ? 1 : 0) + (clicks >= 5 ? 5 : 0);

  const negativeScore = unsupported ? -10 : 0;

  const score = positiveScore + clickScore + negativeScore;

  return (
    <div className="cbl-score-calculator">
      <span className="cbl-eyebrow">INTERACTIVE EXAMPLE</span>

      <h3>Manual Lead Score Calculator</h3>

      <p>
        Select the example attributes below to see how lead scoring works.
      </p>

      <label className="cbl-score-option">
        <input
          type="checkbox"
          checked={jobTitle}
          onChange={(event) => setJobTitle(event.target.checked)}
        />
        <span>Contact has a VP-level job title</span>
        <strong>+5</strong>
      </label>

      <label className="cbl-score-option">
        <input
          type="checkbox"
          checked={industry}
          onChange={(event) => setIndustry(event.target.checked)}
        />
        <span>Contact belongs to a target industry</span>
        <strong>+5</strong>
      </label>

      <label className="cbl-score-option">
        <input
          type="checkbox"
          checked={unsupported}
          onChange={(event) => setUnsupported(event.target.checked)}
        />
        <span>Contact is in an unsupported country</span>
        <strong className="cbl-negative">−10</strong>
      </label>

      <label className="cbl-form-label">
        Scoring rule
        <select
          value={rule}
          onChange={(event) => setRule(event.target.value)}
        >
          <option value="separate">
            Separate attribute sets
          </option>
          <option value="and">
            AND — both positive attributes required for 5 points
          </option>
        </select>
      </label>

      <label className="cbl-form-label">
        Number of CTA clicks: {clicks}
        <input
          type="range"
          min="0"
          max="10"
          value={clicks}
          onChange={(event) => setClicks(Number(event.target.value))}
        />
      </label>

      <div className="cbl-score-result">
        <span>Total Lead Score</span>
        <strong>{score}</strong>
      </div>

      <button
        className="cbl-outline-btn"
        onClick={() => {
          setJobTitle(false);
          setIndustry(false);
          setUnsupported(false);
          setClicks(0);
          setRule("separate");
        }}
      >
        Reset calculator
      </button>
    </div>
  );
}

export default function ManualLeadScoring() {
  return (
    <CustomerBlogLayout
      title="How to Use Manual Lead Scoring in Alchemize Technologies"
      author="Kyle Jepson"
      authorImage="kyle-jepson.webp"
      date="April 04, 2025"
      currentPath="/manual-lead-scoring"
      topics={["Tool Overview", "Lead Scoring"]}
    >
      <p>Let me tell you a story about a man named Andrew.</p>

      <figure className="cbl-figure">
        <BlogImage
          file="lead-scoring.webp"
          alt="Business analytics and lead scoring"
        />
      </figure>

      <p>
        Andrew managed a sales team at a startup in Dublin. His sales
        and marketing teams worked together to define the characteristics
        of a qualified lead.
      </p>

      <p>
        The marketing team implemented those requirements in their
        marketing automation platform. However, the initial scoring
        model did not accurately identify all qualified prospects.
      </p>

      <p>
        Some leads were located in countries the company could not
        serve. Other contacts matched the ideal customer profile but
        had not demonstrated sufficient interest in the company's
        products.
      </p>

      <p>
        Although both teams agreed to improve the scoring model, the
        marketing team could not make the necessary changes because
        only the system administrator had permission to modify it.
      </p>

      <p>
        Over time, the sales team lost confidence in the leads being
        provided. This example illustrates why lead scoring should be
        easy to maintain and regularly reviewed.
      </p>

      <div className="cbl-note">
        <strong>NOTE:</strong> The original article describes lead
        scoring as a feature of Professional and Enterprise tiers.
        Product availability may change.
      </div>

      <h2>The Alchemize Technologies Score Property</h2>

      <p>
        The manual lead scoring model described in this article uses a
        contact property called Alchemize Technologies Score. You can configure the
        property through your account's property settings.
      </p>

      <figure className="cbl-figure">
        <BlogImage
          file="score-property.webp"
          alt="Alchemize Technologies Score property settings"
        />
      </figure>

      <p>
        The scoring interface contains positive and negative attributes.
        Positive attributes increase a contact's score, while negative
        attributes reduce it.
      </p>

      <figure className="cbl-figure">
        <BlogImage
          file="positive-negative-attributes.webp"
          alt="Positive and negative scoring attributes"
        />
      </figure>

      <h3>Available Lead Scoring Criteria</h3>

      <ul className="cbl-content-list">
        {scoringCriteria.map(([name, description]) => (
          <li key={name}>
            <strong>{name}: </strong>
            {description}
          </li>
        ))}
      </ul>

      <p>
        Additional integrations, such as Zoom and SurveyMonkey, can
        provide more criteria for evaluating your contacts.
      </p>

      <h2>Positive Attributes</h2>

      <p>
        If your business targets VP-level contacts, you can award five
        points when a contact's job title contains terms such as VP or
        Vice President.
      </p>

      <figure className="cbl-figure">
        <BlogImage
          file="positive-attributes.webp"
          alt="Positive attributes lead scoring example"
        />
      </figure>

      <h2>Negative Attributes</h2>

      <p>
        If your business cannot serve customers in certain countries,
        you can subtract points from contacts located in those
        regions.
      </p>

      <figure className="cbl-figure">
        <BlogImage
          file="negative-attributes.webp"
          alt="Negative attributes lead scoring example"
        />
      </figure>

      <h2>"AND" vs "OR"</h2>

      <p>
        Multiple attributes can contribute to a single score or award
        their points independently.
      </p>

      <h3>AND Conditions</h3>

      <p>
        If five points should only be awarded when a contact has a
        VP-level title and belongs to a specific industry, combine
        both conditions using an AND rule.
      </p>

      <figure className="cbl-figure">
        <BlogImage
          file="and-condition.webp"
          alt="AND condition in manual lead scoring"
        />
      </figure>

      <h3>Separate Attribute Sets</h3>

      <p>
        If you want job title and industry to award points separately,
        create an independent scoring set for each attribute.
      </p>

      <figure className="cbl-figure">
        <BlogImage
          file="or-condition.webp"
          alt="Separate lead scoring attribute sets"
        />
      </figure>

      <h2>Awarding Points Multiple Times</h2>

      <p>
        In the scoring model described here, an attribute set awards
        its points once per contact. To reward repeated interactions,
        create additional rules with different activity thresholds.
      </p>

      <p>
        For example, award one point for the first CTA click and five
        additional points after five clicks. A contact meeting both
        conditions receives six points in total.
      </p>

      <LeadScoreCalculator />

      <h2>Editing Lead Score</h2>

      <p>
        Your lead scoring model should evolve as your sales and marketing
        teams learn more about qualified customers.
      </p>

      <p>
        To change the points awarded by an attribute set, select the
        pencil icon next to the score.
      </p>

      <figure className="cbl-figure">
        <BlogImage
          file="edit-score.webp"
          alt="Editing points in lead score settings"
        />
      </figure>

      <p>
        To change the criteria, select the name of the relevant
        attribute.
      </p>

      <figure className="cbl-figure">
        <BlogImage
          file="edit-criteria.webp"
          alt="Editing lead scoring criteria"
        />
      </figure>

      <p>
        To remove an attribute set, open the Actions dropdown and
        select Delete.
      </p>

      <figure className="cbl-figure">
        <BlogImage
          file="delete-attribute.webp"
          alt="Removing a lead scoring attribute"
        />
      </figure>

      <p>
        By maintaining an effective lead scoring model, your marketing
        and sales teams can improve collaboration and focus on the
        most relevant prospects.
      </p>

      <div className="cbl-inline-cta">
        <h3>Improve your sales enablement strategy</h3>

        <p>
          Discover how to align marketing and sales teams and create
          a more effective customer experience.
        </p>

        <a
          className="cbl-primary-btn"
          href="https://academy.hubspot.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Explore Sales Enablement Certification →
        </a>
      </div>

      <p>
        Join the{" "}
        <a
          href="https://community.hubspot.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Alchemize Technologies Community
        </a>{" "}
        to explore tips, discussions, and product updates.
      </p>

      <p>
        Recommended article:{" "}
        <Link to="/user-permissions">
          Granting User Permissions to Alchemize Technologies Using Roles
        </Link>
      </p>
    </CustomerBlogLayout>
  );
}
