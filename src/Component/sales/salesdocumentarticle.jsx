import { Link } from "react-router-dom";
import MarketingFooter from "../shared/MarketingFooter";

const contents = [
  ["Before you begin", "before-sharing"],
  ["Upload a document", "upload-document"],
  ["Create a document description", "document-description"],
  ["Share documents with contacts", "share-documents"],
  ["Add a document to an email template", "email-template"],
  ["Organize documents and access", "organize-documents"],
  ["Review and update a document", "review-documents"]
];

const requirements = [
  "An assigned Core, Sales, or Service seat is needed to upload and share documents.",
  "Sales Access permission is required to view sales documents and create share links.",
  "Documents permission is required to upload or edit files."
];

function SalesDocumentArticle() {
  return (
    <>
      <main className="sales-document-article-page">
        <div className="pa-breadcrumb">
          <div className="pa-container">
            <Link to="/">Home</Link>
            <span aria-hidden="true">›</span>
            <Link to="/sales">Sales Hub</Link>
            <span aria-hidden="true">›</span>
            <Link to="/playbooks">Playbooks</Link>
            <span aria-hidden="true">›</span>
            <span>Upload and share documents</span>
          </div>
        </div>

        <header className="sda-article-header">
          <div className="pa-container">
            <p className="pa-eyebrow">KNOWLEDGE BASE · SALES DOCUMENTS</p>
            <h1>Upload and share documents</h1>
            <p className="sda-article-deck">
              Build a useful sales content library, share files with contacts,
              and use engagement signals to plan relevant follow-up.
            </p>
            <div className="sda-article-meta">
              <span>Updated October 30, 2026</span>
              <span>Sales Hub Starter, Professional, and Enterprise</span>
              <span>Service Hub and Smart CRM availability varies</span>
            </div>
          </div>
        </header>

        <div className="pa-container sda-article-layout">
          <aside className="sda-toc">
            <strong>On this page</strong>
            <nav aria-label="Article contents">
              {contents.map(([label, id]) => (
                <a href={`#${id}`} key={id}>{label}</a>
              ))}
            </nav>
          </aside>

          <article className="sda-article">
            <p className="sda-article-lead">
              The documents workspace can help your team store approved
              materials and share them with prospects or customers. You can
              organize uploads, create share links, and review activity to
              decide when a follow-up is timely.
            </p>

            <div className="sda-warning">
              <strong>Protect confidential information.</strong>
              <p>
                Shared document links may be accessible on the public
                internet. Do not use this workflow for sensitive or
                confidential files. Review your privacy settings and sharing
                permissions before sending a link.
              </p>
            </div>

            <section id="before-sharing">
              <p className="pa-eyebrow">CHECK ACCESS FIRST</p>
              <h2>Before you begin</h2>
              <p>
                Confirm that your account has access to document tools and
                that your user has the seat and permissions needed for the
                action.
              </p>
              <ul className="sda-requirement-list">
                {requirements.map((requirement) => (
                  <li key={requirement}>{requirement}</li>
                ))}
              </ul>
              <p>
                If you want AI assistance to draft a document description,
                make sure AI settings are enabled. Review any generated text
                for accuracy before saving it.
              </p>
            </section>

            <section id="upload-document">
              <p className="pa-eyebrow">ADD CONTENT TO YOUR LIBRARY</p>
              <h2>Upload a document</h2>
              <ol className="sda-steps">
                <li><span>1</span><p>Open the Sales documents area in your account.</p></li>
                <li><span>2</span><p>Choose the option to upload a new file.</p></li>
                <li><span>3</span><p>Select an import source and choose a supported document.</p></li>
                <li><span>4</span><p>After upload, confirm the file appears in your document list.</p></li>
              </ol>
              <div className="sda-info-note">
                <strong>File storage</strong>
                <p>
                  Uploaded files are stored by the service provider and may
                  be available to other authorized users in your account.
                  Check your organization's data handling requirements before
                  uploading.
                </p>
              </div>
            </section>

            <section id="document-description">
              <p className="pa-eyebrow">MAKE FILES EASIER TO IDENTIFY</p>
              <h2>Add or improve a document description</h2>
              <p>
                Open a document from your library and use its description
                controls to add context. If your account offers AI-generated
                descriptions, treat them as a first draft: verify product
                details, intended audience, and any claims before saving.
              </p>
            </section>

            <section id="share-documents">
              <p className="pa-eyebrow">SHARE WITH A CONTACT</p>
              <h2>Create a shareable document link</h2>
              <p>
                You can share a document through a link or include it in a
                supported email workflow. Set the recipient and access
                options before creating or sending the link.
              </p>
              <ol className="sda-steps">
                <li><span>1</span><p>From the document list, open the sharing action for the file.</p></li>
                <li><span>2</span><p>Enter the recipient's email address when the workflow requests it.</p></li>
                <li><span>3</span><p>Choose whether a viewer must provide an email address and consent before opening.</p></li>
                <li><span>4</span><p>Allow downloads only when that is appropriate for the material.</p></li>
                <li><span>5</span><p>Create the link, then copy it or compose an email to the contact.</p></li>
              </ol>
              <div className="sda-info-note">
                <strong>How view tracking works</strong>
                <p>
                  Tracking behavior depends on how the document is shared.
                  For links inserted into email templates, enable the option
                  that requires an email address if you need view activity
                  associated with a recipient. A shared recipient may also
                  need to identify themselves when opening a link.
                </p>
              </div>
              <p>
                If a link is shared through a third-party messaging service,
                activity may be counted as a view. Keep this in mind when
                interpreting engagement.
              </p>
            </section>

            <section id="email-template">
              <p className="pa-eyebrow">INCLUDE A FILE IN A TEMPLATE</p>
              <h2>Add a document to an email template</h2>
              <ol className="sda-steps">
                <li><span>1</span><p>Open an existing message template or start a new one.</p></li>
                <li><span>2</span><p>Use the insert menu in the editor and select a document.</p></li>
                <li><span>3</span><p>Choose a file and set the display text for its link.</p></li>
                <li><span>4</span><p>Set email verification and download options as needed, then insert the link.</p></li>
              </ol>
              <p>
                Template-based sharing may handle view tracking differently
                from creating a share link directly. Check the email
                verification option in the template before sending.
              </p>
            </section>

            <section id="organize-documents">
              <p className="pa-eyebrow">KEEP THE LIBRARY EASY TO USE</p>
              <h2>Organize documents and manage access</h2>
              <p>
                Use clear folder names and a consistent structure so teammates
                can quickly locate approved material. Depending on your
                account, you may be able to create nested folders, move files,
                and control who can use particular content.
              </p>
              <div className="sda-action-grid">
                <article><span>01</span><h3>Search and filter</h3><p>Find files by name or narrow the list using available ownership and brand filters.</p></article>
                <article><span>02</span><h3>Create folders</h3><p>Group related documents and add subfolders where a simple hierarchy is useful.</p></article>
                <article><span>03</span><h3>Manage access</h3><p>Review folder access and sharing settings so people see the materials they need.</p></article>
              </div>
            </section>

            <section id="review-documents">
              <p className="pa-eyebrow">MAINTAIN ACCURATE CONTENT</p>
              <h2>Review and update a document</h2>
              <p>
                Open a file to edit its title or description, inspect available
                privacy settings, or review link and visitor activity. You may
                also be able to preview, download, replace, or remove a
                document from its actions menu.
              </p>
              <p>
                Before replacing a file that has already been shared, consider
                how the new version could affect existing links and viewing
                history. For privacy, consent, or regulatory questions,
                consult your organization's legal or compliance team.
              </p>
            </section>

            <section className="sda-article-cta">
              <p className="pa-eyebrow">BUILD A MORE USEFUL SALES LIBRARY</p>
              <h2>Explore Playbooks and document tracking.</h2>
              <p>
                Bring approved content and buyer engagement into the sales
                workflow your team already uses.
              </p>
              <Link className="pa-button pa-button-primary" to="/playbooks">Back to Playbooks</Link>
            </section>
          </article>
        </div>
      </main>
      <MarketingFooter />
    </>
  );
}

export default SalesDocumentArticle;