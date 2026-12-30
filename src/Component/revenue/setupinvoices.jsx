import { Link } from "react-router-dom";
import MarketingFooter from "../shared/MarketingFooter";

const contents = [
  ["Before you get started", "before-you-start"],
  ["Configure general invoice settings", "general-settings"],
  ["Customize invoice prefix and starting number", "invoice-prefix"],
  ["Allow editing of open invoices", "open-invoice-editing"],
  ["Allow editing of paid invoices", "paid-invoice-editing"],
  ["Allow invoice deletion", "invoice-deletion"],
  ["Set billing contact association", "billing-contact"],
  ["Set a default email address", "default-email"],
  ["Automatically create invoices", "automated-invoices"],
  ["Send reminders for open invoices", "invoice-reminders"],
  ["Next steps", "next-steps"]
];

const limitations = [
  "Users created before February 9, 2023 have View and Edit permissions for invoices by default.",
  "Users created after that date do not have invoice permissions by default.",
  "Invoice numbers continue incrementally even after an invoice is deleted.",
  "Deleting invoices can create permanent gaps in invoice numbering.",
  "Invoice numbering can only be reset after all invoices are deleted, and paid invoices cannot be deleted."
];

const generalSettings = [
  ["Set up invoice permissions", "Control who can view, create, and edit invoices. A core or hub seat is required to create or edit invoices."],
  ["Add a logo and brand colors", "The invoice can use the logo and colors from the Alchemize Technologies brand default settings."],
  ["Set default payment options", "Choose the payment methods invoices accept by default in payments settings."],
  ["Connect a domain", "Invoices use the primary connected domain by default, or a connected domain selected when creating an invoice."]
];

function SetupInvoices() {
  return (
    <>
      <main className="setup-invoices-page">
        <div className="pa-breadcrumb">
          <div className="pa-container">
            <Link to="/">Home</Link>
            <span aria-hidden="true">›</span>
            <Link to="/revenue">Revenue</Link>
            <span aria-hidden="true">›</span>
            <span>Invoices</span>
          </div>
        </div>

        <header className="dl-article-header">
          <div className="pa-container">
            <p className="pa-eyebrow">KNOWLEDGE BASE · REVENUE · INVOICES</p>
            <h1>Set up invoices for your buyers</h1>
            <p className="dl-article-deck">
              Send invoices, track receivables, and collect payments through
              Alchemize Technologies Payments, Stripe, or a manual paid status.
            </p>
            <div className="dl-article-meta">
              <span>Last updated: October 28, 2026</span>
              <span>All products and plans</span>
              <span>Super Admin permission required</span>
            </div>
          </div>
        </header>

        <div className="pa-container dl-article-layout setup-invoices-layout">
          <article className="dl-article">
            <div className="setup-invoices-availability">
              <strong>Available with all products and plans</strong>
              <span>Super Admin permissions are required to set up invoices.</span>
            </div>

            <p className="dl-article-lead">
              Alchemize Technologies invoices let you send invoices, track receivables, and
              collect payments from buyers using Alchemize Technologies Payments, Stripe
              payment processing, or a manually recorded paid status.
            </p>

            <div className="dl-callout">
              <strong>Invoices differ from payment links and quotes.</strong>
              <p>
                Invoices track due dates and balances and can be marked as paid
                outside a payment processor. They also include invoice numbers
                that some buyers require when requesting payment.
              </p>
            </div>

            <section id="invoice-sources">
              <p className="pa-eyebrow">WHERE INVOICES CAN BE CREATED</p>
              <h2>Create invoices from CRM and billing records</h2>
              <div className="dl-choice-grid">
                <article><h3>CRM and invoice index</h3><p>Create an invoice from a contact, company, deal, or quote record, or from the invoices index page.</p></article>
                <article><h3>Published quotes</h3><p>Create an invoice from a published quote to copy its details into a new invoice.</p></article>
                <article><h3>Subscriptions</h3><p>Automatically create invoices when subscription billing is configured.</p></article>
                <article><h3>Payments</h3><p>Automatically create invoices for supported payments made through payment links or quotes.</p></article>
                <article><h3>Direct contracts</h3><p>When billing is enabled, a directly created contract can generate invoices automatically.</p></article>
                <article><h3>Accepted quotes</h3><p>When contract automation is enabled, accepting a quote can create a contract and related invoices.</p></article>
              </div>
              <p>
                Buyer payments are made at the invoice level. Net payment terms
                are set by contracts or quotes, while ongoing billing is managed
                through contracts depending on the configured billing workflow.
              </p>
            </section>

            <section id="before-you-start">
              <p className="pa-eyebrow">BEFORE YOU GET STARTED</p>
              <h2>Understand limitations and considerations</h2>
              <ul>
                {limitations.map((limitation) => <li key={limitation}>{limitation}</li>)}
              </ul>
              <p>
                Consult your accounting team before changing invoice numbering
                or invoice management settings. Make sure the setup complies with
                current accounting systems and reporting requirements.
              </p>
            </section>

            <section id="general-settings">
              <p className="pa-eyebrow">CONFIGURE GENERAL INVOICE SETTINGS</p>
              <h2>Prepare account settings</h2>
              <div className="dl-capability-list">
                {generalSettings.map(([title, description], index) => (
                  <article key={title}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <div><h3>{title}</h3><p>{description}</p></div>
                  </article>
                ))}
              </div>
            </section>

            <section id="invoice-prefix">
              <p className="pa-eyebrow">SETUP · INVOICE NUMBERS</p>
              <h2>Customize the invoice prefix and starting number</h2>
              <p>
                Alchemize Technologies invoices use the prefix INV and start at 1001 by default.
                Customize these values to prevent invoice numbers from overlapping
                with your existing accounting system.
              </p>
              <ol className="dl-steps">
                <li><span>1</span><div><h3>Open invoice settings</h3><p>Open the settings icon, select Data Management, and open Objects.</p></div></li>
                <li><span>2</span><div><h3>Select Invoices</h3><p>Open the object dropdown and select Invoices.</p></div></li>
                <li><span>3</span><div><h3>Edit the prefix</h3><p>On the Setup tab, choose Edit prefix and enter a prefix of up to eight characters.</p></div></li>
                <li><span>4</span><div><h3>Update the starting number</h3><p>Choose Update starting point for invoice numbers and enter the required starting value.</p></div></li>
              </ol>
            </section>

            <section id="open-invoice-editing">
              <p className="pa-eyebrow">MANAGE OPEN INVOICES</p>
              <h2>Allow editing of open invoices</h2>
              <p>
                Super Admins or users with Edit permissions can edit open invoice
                fields when this setting is enabled. Draft invoices do not require
                this setting to be edited.
              </p>
              <ol className="dl-steps">
                <li><span>1</span><div><h3>Open Invoices object settings</h3><p>Go to Settings, Data Management, Objects, and select Invoices.</p></div></li>
                <li><span>2</span><div><h3>Enable open invoice edits</h3><p>Under Invoice management, select Allow edits on open invoices.</p></div></li>
                <li><span>3</span><div><h3>Save the setting</h3><p>Review permissions and save the configuration.</p></div></li>
              </ol>
            </section>

            <section id="paid-invoice-editing">
              <p className="pa-eyebrow">MANAGE PAID INVOICES</p>
              <h2>Allow editing of paid invoices</h2>
              <p>
                Choose whether paid invoice edits should be limited to
                non-financial fields or should also allow changes that affect
                totals, taxes, and line items.
              </p>
              <div className="dl-choice-grid">
                <article><span>NON-FINANCIAL EDITS</span><h3>Preserve reporting totals</h3><p>Allow contact and company details, PO numbers, comments, and other fields that do not change totals.</p></article>
                <article><span>FINANCIAL EDITS</span><h3>Update paid invoice values</h3><p>Allow edits to totals, taxes, or line items. The invoice total, balance due, and status update after confirmation.</p></article>
              </div>
            </section>

            <section id="invoice-deletion">
              <p className="pa-eyebrow">DELETE INVOICE SETTINGS</p>
              <h2>Allow invoice deletion</h2>
              <p>
                Enable deletion for invoices not associated with a credit memo,
                payment, or subscription. Invoice deletion is permanent and cannot
                be undone. Draft invoices can be deleted even when this setting is off.
              </p>
            </section>

            <section id="billing-contact">
              <p className="pa-eyebrow">BILLING CONTACT ASSOCIATION</p>
              <h2>Set the billing contact automatically</h2>
              <p>
                Automatically associate the company's billing contact when deals
                and quotes are converted into invoices. Under Billing contact
                association, select Use company's billing contact association for
                all invoices and save.
              </p>
            </section>

            <section id="default-email">
              <p className="pa-eyebrow">EMAIL SETTINGS</p>
              <h2>Set a default email address for invoices</h2>
              <p>
                Choose a team or personal email address that invoice emails use by
                default. If no default is set, the sending user chooses a personal
                or team address when sending.
              </p>
              <ol className="dl-steps">
                <li><span>1</span><div><h3>Open Email settings</h3><p>In invoice settings, select the Default from address dropdown.</p></div></li>
                <li><span>2</span><div><h3>Select a sender</h3><p>Choose the team or personal email address to use as the default.</p></div></li>
                <li><span>3</span><div><h3>Control sender access</h3><p>Optionally allow users to send from other available personal or team addresses.</p></div></li>
              </ol>
            </section>

            <section id="automated-invoices">
              <p className="pa-eyebrow">AUTOMATION</p>
              <h2>Automatically create invoices for payments</h2>
              <p>
                Choose whether a one-time payment made with a payment link or
                legacy quote automatically creates an invoice. This setting is on
                by default, but does not apply to normal quote or subscription
                creation rules.
              </p>
              <ol className="dl-steps">
                <li><span>1</span><div><h3>Open the Automation tab</h3><p>Go to Settings, Data Management, Objects, Invoices, and open Automation.</p></div></li>
                <li><span>2</span><div><h3>Control one-time payment invoices</h3><p>Clear One-time payments to stop automatic invoice creation for payments from payment links or quotes.</p></div></li>
                <li><span>3</span><div><h3>Control subscription payments</h3><p>Clear Automatic subscription payments if recurring payments should not generate additional invoices.</p></div></li>
              </ol>
            </section>

            <section id="invoice-reminders">
              <p className="pa-eyebrow">CUSTOMER REMINDERS</p>
              <h2>Send reminders for open invoices</h2>
              <p>
                Configure invoice email reminders for buyers before, on, or after
                the due date. A reminder can include at most ten contacts: one in
                the To field and nine in CC.
              </p>
              <ol className="dl-steps">
                <li><span>1</span><div><h3>Open reminder automation</h3><p>Go to invoice settings and open the Automation tab.</p></div></li>
                <li><span>2</span><div><h3>Turn on reminders</h3><p>Enable Send reminders to customers to pay their open invoices.</p></div></li>
                <li><span>3</span><div><h3>Choose reminder timing</h3><p>Send reminders on the due date or by a configured number of days before or after it.</p></div></li>
                <li><span>4</span><div><h3>Set send time and preview</h3><p>Add or remove reminder dates, select the send time, and preview the email.</p></div></li>
              </ol>
              <p>
                The default schedule sends reminders on the due date, seven days
                after, and fourteen days after. Emails use the default from address
                or noreply@hubspot.com when no address is configured.
              </p>
              <div className="dl-callout">
                <strong>An invoice must be open for reminders to send.</strong>
                <p>
                  Future-dated subscription invoices will not trigger a reminder
                  until that invoice is created and its status is Open.
                </p>
              </div>
            </section>

            <section id="next-steps">
              <p className="pa-eyebrow">NEXT STEPS</p>
              <h2>After setup</h2>
              <div className="dl-example-grid">
                <article><h3>Customize presets</h3><p>Create reusable invoice configurations.</p></article>
                <article><h3>Create invoices</h3><p>Build invoices from scratch or from quotes and billing records.</p></article>
                <article><h3>Manage invoices</h3><p>Send, edit, track, and export invoice activity.</p></article>
                <article><h3>Automate processes</h3><p>Use workflows or sequences to manage billing follow-up.</p></article>
                <article><h3>Measure revenue</h3><p>Use revenue analytics to measure invoice data and performance.</p></article>
              </div>
            </section>

            <section className="dl-article-cta">
              <p className="pa-eyebrow">RELATED AREA</p>
              <h2>Explore Revenue Hub invoices.</h2>
              <p>Return to billing, collections, revenue reporting, and payment features.</p>
              <Link className="pa-button pa-button-primary" to="/invoices">Explore invoices</Link>
            </section>
          </article>

          <aside className="setup-invoices-toc">
            <strong>Table of contents</strong>
            <nav aria-label="Article contents">
              {contents.map(([label, id]) => (
                <a href={`#${id}`} key={id}>{label}</a>
              ))}
            </nav>
          </aside>
        </div>
      </main>
      <MarketingFooter />
    </>
  );
}

export default SetupInvoices;
