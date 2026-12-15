import { Link } from "react-router-dom";
import MarketingFooter from "../shared/MarketingFooter";

const contents = [
  ["What is a document library?", "document-library-basics"],
  ["Choose where it lives", "library-types"],
  ["Features to look for", "library-features"],
  ["Build a library for your team", "build-library"],
  ["Manage sales documents in your CRM", "crm-documents"],
  ["Examples of content libraries", "library-examples"]
];

const capabilities = [
  {
    title: "Collaboration",
    description:
      "Look for sharing, version history, and editing controls that help teammates work from the same material."
  },
  {
    title: "Room to grow",
    description:
      "Choose storage and organization options that can support the size and file types your team expects to manage."
  },
  {
    title: "Permissions and protection",
    description:
      "Use access settings so internal information stays private and approved external content is shared appropriately."
  },
  {
    title: "Recovery and archiving",
    description:
      "A clear archive or recovery process can make it easier to retire older files without losing useful history."
  }
];

const setupSteps = [
  {
    title: "Create intuitive categories.",
    description:
      "Group material by topic, format, customer segment, industry, or sales stage. Use labels that make sense to the people who need the files."
  },
  {
    title: "Separate internal and buyer-facing content.",
    description:
      "Make it clear which documents are for team reference and which are approved to send to prospects or customers."
  },
  {
    title: "Set ownership and access.",
    description:
      "Define who can upload, edit, move, or retire files, and who should have read-only access."
  },
  {
    title: "Plan regular reviews.",
    description:
      "Assign content owners to check accuracy, refresh outdated information, and remove duplicates on a predictable schedule."
  }
];

function DocumentLibrary() {
  return (
    <>
      <main className="document-library-page">
        <div className="pa-breadcrumb">
          <div className="pa-container">
            <Link to="/">Home</Link>
            <span aria-hidden="true">›</span>
            <Link to="/sales">Sales Hub</Link>
            <span aria-hidden="true">›</span>
            <Link to="/playbooks">Playbooks</Link>
            <span aria-hidden="true">›</span>
            <span>Document Library</span>
          </div>
        </div>

        <header className="dl-article-header">
          <div className="pa-container">
            <p className="pa-eyebrow">SALES PROCESS · CONTENT MANAGEMENT</p>
            <h1>How a document library can support your sales process</h1>
            <p className="dl-article-deck">
              A practical guide to organizing, protecting, and sharing the
              materials your sales team relies on.
            </p>
            <div className="dl-article-meta">
              <span>Sales enablement guide</span>
              <span>Updated for modern sales teams</span>
            </div>
          </div>
        </header>

        <div className="pa-container dl-article-layout">
          <aside className="dl-toc">
            <strong>In this guide</strong>
            <nav aria-label="Guide contents">
              {contents.map(([label, id]) => (
                <a href={`#${id}`} key={id}>{label}</a>
              ))}
            </nav>
          </aside>

          <article className="dl-article">
            <p className="dl-article-lead">
              Sales teams use a wide range of materials: product information,
              customer stories, proposals, and internal guidance. When these
              files are scattered or outdated, finding the right one can take
              time and create inconsistent customer experiences.
            </p>
            <div className="dl-callout">
              <strong>Why organize sales documents?</strong>
              <p>
                A well-managed library gives people a dependable place to
                locate approved content, collaborate on updates, and share
                useful materials during the sales process.
              </p>
            </div>

            <section id="document-library-basics">
              <p className="pa-eyebrow">THE BASICS</p>
              <h2>What is a document library?</h2>
              <p>
                A document library is a shared digital space where a team
                stores and organizes files for future use. It can help sellers
                retrieve resources for internal planning or send appropriate
                content to prospects and customers.
              </p>
              <p>
                When the library connects with your customer platform, teams
                can often manage documents close to the records and
                conversations where they are needed. That can reduce
                context-switching and make it easier to keep track of shared
                material.
              </p>
            </section>

            <section id="library-types">
              <p className="pa-eyebrow">PICK THE RIGHT HOME</p>
              <h2>Choose where your library will live.</h2>
              <p>
                Teams commonly use a cloud file service or document features
                built into a CRM. The best fit depends on how your sales
                organization works and where customer data already lives.
              </p>
              <div className="dl-choice-grid">
                <article>
                  <span>OPTION 01</span>
                  <h3>Cloud storage</h3>
                  <p>
                    A standalone file service can be useful when several
                    departments share a broad range of company assets.
                  </p>
                </article>
                <article>
                  <span>OPTION 02</span>
                  <h3>CRM-based library</h3>
                  <p>
                    A library within your CRM keeps sales materials near
                    contacts, deals, email, and other customer workflows.
                  </p>
                </article>
              </div>
              <p>
                If sellers already spend most of their day in a CRM, reducing
                the number of places they need to search may make sharing and
                retrieval simpler.
              </p>
            </section>

            <section id="library-features">
              <p className="pa-eyebrow">BEFORE YOU CHOOSE</p>
              <h2>Capabilities that help a library work well.</h2>
              <p>
                Compare how each platform handles everyday teamwork, file
                access, and long-term maintenance.
              </p>
              <div className="dl-capability-list">
                {capabilities.map((capability, index) => (
                  <article key={capability.title}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <div>
                      <h3>{capability.title}</h3>
                      <p>{capability.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section id="build-library">
              <p className="pa-eyebrow">A PRACTICAL STARTING POINT</p>
              <h2>Build a library your team can maintain.</h2>
              <p>
                Start with a simple structure and clear ownership. A
                manageable system is more useful than a complex filing
                framework that quickly falls out of date.
              </p>
              <ol className="dl-steps">
                {setupSteps.map((step, index) => (
                  <li key={step.title}>
                    <span>{index + 1}</span>
                    <div><h3>{step.title}</h3><p>{step.description}</p></div>
                  </li>
                ))}
              </ol>
            </section>

            <section id="crm-documents">
              <p className="pa-eyebrow">IN THE SALES WORKFLOW</p>
              <h2>Manage documents close to your customer records.</h2>
              <p>
                If your CRM includes document tools, check how to upload
                supported files, create folders, and share material with
                colleagues or contacts. Use consistent file names and
                categories so reps can find what they need quickly.
              </p>
              <div className="dl-instruction-card">
                <strong>A simple document workflow</strong>
                <div><span>1</span> Add an approved file to the library.</div>
                <div><span>2</span> Place it in a clear folder or category.</div>
                <div><span>3</span> Choose the right version for the recipient.</div>
                <div><span>4</span> Review engagement and follow up thoughtfully.</div>
              </div>
            </section>

            <section id="library-examples">
              <p className="pa-eyebrow">EXAMPLES</p>
              <h2>Different libraries serve different needs.</h2>
              <div className="dl-example-grid">
                <article><h3>Photo collection</h3><p>Product, team, or event images that can be reused in customer and marketing materials.</p></article>
                <article><h3>Digital asset library</h3><p>Images, video, audio, and other media organized with useful tags and metadata.</p></article>
                <article><h3>Sales document library</h3><p>Presentations, proposals, product guides, and internal enablement documents organized by audience or sales stage.</p></article>
              </div>
              <p>
                Whatever the format, agree on ownership, access, and review
                habits. Those basics help keep a library reliable as the team
                and its content grow.
              </p>
            </section>

            <section className="dl-article-cta">
              <p className="pa-eyebrow">KEEP YOUR SALES CONTENT ORGANIZED</p>
              <h2>Explore Playbooks and document tracking.</h2>
              <p>
                See how a shared content library and engagement insights can
                support your team's selling process.
              </p>
              <Link className="pa-button pa-button-primary" to="/playbooks">Explore Playbooks</Link>
            </section>
          </article>
        </div>
      </main>
      <MarketingFooter />
    </>
  );
}

export default DocumentLibrary;