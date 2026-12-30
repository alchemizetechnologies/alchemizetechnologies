import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const brand = "Alchemize Technologies";

const docs = "https://developers.hubspot.com/docs/";
const app = "https://app.hubspot.com/l/";

const overview =
  docs + "cms/start-building/introduction/overview.md";

const toc = [
  ["before", "Before you begin"],
  ["install", `1. Install the ${brand} CLI`],
  ["configure", "2. Configure the local development tools"],
  ["theme", "3. Create a theme"],
  ["upload", `4. Upload your theme to ${brand}`],
  ["page", "5. Create a website page"],
  ["css", "6. Edit a CSS file"],
  ["next", "What's next?"],
  ["community", `Join the ${brand} CMS developer community`],
  ["slack", "Developer Slack community"],
  ["forums", "Developer forums"]
];

function External({ href, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  );
}

function Code({ children }) {
  const [status, setStatus] = useState("Copy");

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(children);
      setStatus("Copied!");
    } catch {
      setStatus("Select code to copy");
    }
  };

  return (
    <div className="dq-code">
      <div>
        <span>bash</span>

        <button onClick={copyCode}>
          {status}
        </button>
      </div>

      <pre>
        <code>{children}</code>
      </pre>
    </div>
  );
}

function Video({ id }) {
  return (
    <div className="dq-video">
      <div aria-hidden="true">▷</div>

      <External
        href={`https://play.hubspotvideo.com/v/53/id/${id}`}
      >
        Watch tutorial video ↗
      </External>
    </div>
  );
}

export default function DeveloperQuickStartGuide() {
  const [dark, setDark] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [search, setSearch] = useState("");
  const [active, setActive] = useState("before");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (!window.IntersectionObserver) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-100px 0px -65% 0px"
      }
    );

    toc.forEach(([id]) => {
      const element = document.getElementById(id);

      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, []);

  const menu = toc.filter(([, label]) =>
    label.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div
      className={`dq-page ${dark ? "dq-dark" : ""}`}
    >
      {/* HEADER */}

      <header className="dq-header">
        <Link className="dq-brand" to="/">
          {brand}
          <small>Developers</small>
        </Link>

        <nav>
          <Link to="/scalablecms">
            Documentation
          </Link>

          <External href="https://community.hubspot.com/t5/CMS-Development/bd-p/designers_support">
            Community
          </External>

          <External href="https://developers.hubspot.com/community/slack">
            Developer Slack
          </External>
        </nav>

        <button
          className="dq-mobile"
          aria-expanded={mobile}
          onClick={() => setMobile(!mobile)}
        >
          ☰ Menu
        </button>

        <button
          className="dq-theme"
          aria-label="Toggle dark mode"
          onClick={() => setDark(!dark)}
        >
          {dark ? "☀" : "☾"}
        </button>
      </header>

      <div className="dq-layout">

        {/* LEFT SIDEBAR */}

        <aside
          className={`dq-sidebar ${
            mobile ? "dq-sidebar-open" : ""
          }`}
        >
          <label htmlFor="dq-search">
            Search this guide
          </label>

          <input
            id="dq-search"
            placeholder="Search documentation..."
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
          />

          <h3>CMS Development</h3>

          <Link to="/scalablecms">
            ← Free CMS Tools
          </Link>

          <h4>Start building</h4>

          <a
            className="dq-current"
            href="#dq-title"
          >
            Build a classic HubL theme
          </a>

          {menu.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => setMobile(false)}
            >
              {label}
            </a>
          ))}

          {menu.length === 0 && (
            <p>No matching sections.</p>
          )}

          <Link to="/cmstraining">
            CMS Training for Marketers
          </Link>
        </aside>

        {/* MAIN DOCUMENTATION */}

        <main className="dq-main">
          <div className="dq-breadcrumb">
            <Link to="/scalablecms">CMS</Link>
            {" / Start building / Quick start"}
          </div>

          <h1 id="dq-title">
            Build a classic HubL theme
          </h1>

          <p className="dq-lead">
            Get started with {brand} CMS by building
            a classic HubL theme.
          </p>

          <p>
            {brand}'s CMS is a powerful, flexible
            platform for creating {brand} websites,
            including website pages, blogs, and
            lightweight apps. It features built-in
            security and reliability features, along
            with a globally distributed Content
            Delivery Network (CDN) that ensures
            fast page load times.
          </p>

          <p>
            When developing on the {brand} CMS,
            you can use your preferred tools,
            technologies, and workflows, such as{" "}

            <External
              href={
                docs +
                "cms/start-building/introduction/developer-environment/github-integration.md"
              }
            >
              GitHub
            </External>

            , while developing websites. Content
            creators can then create pages and
            publish content using drag and drop
            editors. And because the CMS is integrated
            with the CRM, you can{" "}

            <External
              href={
                docs +
                "cms/start-building/features/data-driven-content/crm-objects.md"
              }
            >
              create dynamic website experiences
            </External>

            {" "}for your visitors based on the data
            you already have.
          </p>

          <aside className="dq-note">
            <strong>Source tooling</strong>

            <p>
              This is a rebranded documentation
              preview. The CLI package, commands,
              account links, and tutorial videos
              below use the original external CMS
              provider's infrastructure. They are not
              an independent Alchemize Technologies
              CLI or backend.
            </p>
          </aside>

          {/* DOCUMENTATION INDEX */}

          <details className="dq-doc-index">
            <summary>
              Documentation Index
            </summary>

            <p>
              Fetch the complete documentation
              index at:{" "}

              <External href={docs + "llms.txt"}>
                Documentation index (llms.txt)
              </External>

              . Use this file to discover all
              available pages before exploring further.
            </p>
          </details>

          {/* BEFORE YOU BEGIN */}

          <section id="before">
            <h2>Before you begin</h2>

            <p>
              Before you start, ensure you've done
              the following:
            </p>

            <ul>
              <li>
                Create a free test account to build
                without impacting a production
                environment. You can use either of
                the following types of accounts:

                <ul>
                  <li>
                    Create a{" "}

                    <External
                      href={
                        docs +
                        "getting-started/account-types.md#app-developer-accounts"
                      }
                    >
                      developer account
                    </External>

                    , then create a{" "}

                    <External
                      href={
                        docs +
                        "getting-started/account-types.md#developer-test-accounts"
                      }
                    >
                      test account
                    </External>

                    {" "}within it. Because you can also
                    build private apps in developer
                    test accounts, along with building
                    public apps in developer accounts,
                    you'll have one home for both
                    CMS and app development.
                  </li>

                  <li>
                    Create a{" "}

                    <External
                      href={
                        docs +
                        "getting-started/account-types.md#cms-sandbox-accounts"
                      }
                    >
                      CMS developer sandbox account
                    </External>

                    .
                  </li>
                </ul>
              </li>

              <li>
                Install{" "}

                <External href="https://nodejs.org/en/">
                  Node.js
                </External>

                , which enables the local development
                tools. Versions 18 or higher are
                supported in the supplied tutorial.
              </li>
            </ul>
          </section>

          {/* STEP 1 */}

          <section id="install">
            <h2>1. Install the {brand} CLI</h2>

            <p>
              Once you're ready to begin, open a
              terminal window and create or navigate
              to the directory where you want your
              local {brand} files to live. This working
              directory is where the theme and its
              associated files will be placed.
            </p>

            <p>
              Next, run the following command to
              install the CLI, which introduces an{" "}
              <code>hs</code> command that allows
              you to easily interact with your account.
            </p>

            <Code>
              npm install -g @hubspot/cli@latest
            </Code>
          </section>

          {/* STEP 2 */}

          <section id="configure">
            <h2>
              2. Configure the local development tools
            </h2>

            <p>
              Run <code>hs account auth</code> to
              connect the tools to your account.
              This command will walk you through
              the following steps:
            </p>

            <Code>hs account auth</Code>

            <ol>
              <li>
                First you’ll be guided to create a
                personal access key to enable
                authenticated access to your account
                via the local development tools.
                You’ll be prompted to press "Enter"
                when you’re ready to open the{" "}

                <External
                  href={app + "personal-access-key"}
                >
                  Personal Access Key page
                </External>

                {" "}in your default browser. This page
                will allow you to view or generate
                your personal access key, if necessary.
                You’ll need to select at least the
                "Design Manager" permission in order
                to complete this tutorial. Copy your
                access key and paste it in the terminal.
              </li>

              <li>
                Next, you’ll enter a name for the
                account. This name is only seen and
                used by you. For example, you might
                use "sandbox" if you're using a
                developer sandbox or "company.com"
                if you’re using a full customer
                account. This name will be used
                when running commands.
              </li>
            </ol>

            <p>
              Once you've completed the config file
              setup flow, you'll see a success message
              confirming that a configuration file,{" "}

              <External
                href={
                  docs +
                  "developer-tooling/local-development/Alchemize Technologies-cli/reference.md#authentication"
                }
              >
                ~/.hscli/config.yml
              </External>

              , has been created in your home directory.
            </p>
          </section>

          {/* STEP 3 */}

          <section id="theme">
            <h2>3. Create a theme</h2>

            <p>
              Run the following command to create a{" "}
              <code>my-website-theme</code> directory
              populated with files from the{" "}

              <External href="https://github.com/HubSpot/cms-theme-boilerplate">
                CMS theme boilerplate
              </External>

              .
            </p>

            <Code>
              hs create website-theme my-website-theme
            </Code>

            <Video id="172845081773" />
          </section>

          {/* STEP 4 */}

          <section id="upload">
            <h2>4. Upload your theme to {brand}</h2>

            <p>
              Run the following command to upload
              your new theme to a{" "}
              <code>my-website-theme</code> folder
              in your account.
            </p>

            <Code>
              hs upload my-website-theme my-website-theme
            </Code>

            <p>
              Once this task has completed, you can
              view these files in the design manager
              of your account. The design manager
              is an in-app code editor that displays
              the developer file system, and can be
              found by navigating to{" "}

              <External href={app + "design-manager/"}>
                Content &gt; Design Manager
              </External>

              {" "}in the left sidebar of your account.
            </p>

            <Video id="172854537757" />
          </section>

          {/* STEP 5 */}

          <section id="page">
            <h2>5. Create a website page</h2>

            <p>
              To experience how content creators
              will use your templates and modules,
              create a website page using the theme
              you just uploaded.
            </p>

            <ul>
              <li>
                In your account, navigate to{" "}

                <External href={app + "website"}>
                  Content &gt; Website Pages
                </External>

                .
              </li>

              <li>
                In the upper right, click{" "}
                <strong>Create</strong>, then select{" "}
                <strong>Website page</strong>.
              </li>

              <li>
                In the dialog box, enter a{" "}
                <strong>name</strong> for your page,
                then click <strong>Create page</strong>.
              </li>

              <li>
                On the next page, select the{" "}
                <strong>my-website-theme</strong>{" "}
                theme if it's not already selected.
                Then, hover over the{" "}
                <strong>Homepage</strong> template
                and click{" "}
                <strong>Select template</strong>.
              </li>

              <li>
                You'll then be brought to the website
                page editor where you can explore all
                of the options that content creators
                will have when working with the
                template. Learn more about using the
                editor to build and customize pages
                on the{" "}

                <External href="https://knowledge.hubspot.com/website-and-landing-pages/create-and-customize-pages">
                  Knowledge Base
                </External>

                .
              </li>

              <li>
                Click the <strong>Settings</strong>{" "}
                tab in the editor, then select{" "}
                <strong>General</strong>. Enter a{" "}
                <strong>Page title</strong>, then
                set a <strong>Content slug</strong>{" "}
                to finalize the page's URL. Then,
                close out the dialog box by clicking{" "}
                <strong>X</strong> or pressing the{" "}
                <strong>Escape key</strong>.
              </li>

              <li>
                In the upper right, click{" "}
                <strong>Publish</strong> to take
                your page live.
              </li>
            </ul>

            <Video id="172854544538" />
          </section>

          {/* STEP 6 */}

          <section id="css">
            <h2>6. Edit a CSS file</h2>

            <p>
              Run the following command. While{" "}
              <code>watch</code> is running,
              every time you save a file, it’ll
              be automatically uploaded.
            </p>

            <Code>
              hs watch my-website-theme my-website-theme
            </Code>

            <p>
              Open your theme's{" "}
              <code>/css/components/_footer.css</code>{" "}
              file in your editor, make a change
              (such as updating the{" "}
              <code>.footer__copyright</code>{" "}
              selector to have{" "}
              <code>color: red;</code>), and save
              your changes. Your terminal will show
              that the saved file has been uploaded.
            </p>

            <p>
              Reload your published page to see the
              CSS change reflected on your website.
            </p>
          </section>

          {/* WHAT'S NEXT */}

          <section id="next">
            <h2>What's next?</h2>

            <p>
              You're encouraged to continue to explore
              and experiment with the boilerplate theme
              and the page-building experience.
              The sandbox account you created is yours
              to play around in and experiment with.
            </p>

            <p>
              You can checkout the{" "}

              <External href="https://inspire.hubspot.com/">
                Inspire gallery
              </External>

              {" "}to see websites, landing pages,
              and web apps built on the CMS.
            </p>

            <p>
              You might also want to check out the
              following documentation:
            </p>

            <ul>
              <li>
                <External href={overview}>
                  CMS developer tutorials
                </External>
              </li>

              <li>
                <External href={overview}>
                  {brand} CMS overview
                </External>
              </li>
            </ul>
          </section>

          {/* DEVELOPER COMMUNITY */}

          <section id="community">
            <h2>
              Join the {brand} CMS developer community
            </h2>

            <p>
              Learning is easier when you can learn
              from those who came before you.
            </p>

            <p>
              The original CMS community is driven
              by its{" "}

              <External href="https://blog.hubspot.com/blog/tabid/6307/bid/34234/the-hubspot-culture-code-creating-a-company-we-love.aspx">
                Culture Code
              </External>

              , embodied by the attributes in HEART:{" "}
              <strong>H</strong>umble,{" "}
              <strong>E</strong>mpathetic,{" "}
              <strong>A</strong>daptable,{" "}
              <strong>R</strong>emarkable, and{" "}
              <strong>T</strong>ransparent.
              This culture extends to its ever-growing
              developer community, with thousands of
              brilliant and helpful developers around
              the world.
            </p>

            <h3 id="slack">
              Developer Slack community
            </h3>

            <p>
              Join the{" "}

              <External href="https://developers.hubspot.com/community/slack">
                Developer Slack
              </External>

              {" "}to collaborate with 9,000+ developers
              and members of the product team.
            </p>

            <h3 id="forums">
              Developer forums
            </h3>

            <p>
              Ask questions, learn from fellow
              developers, and submit ideas in the{" "}

              <External href="https://community.hubspot.com/t5/CMS-Development/bd-p/designers_support">
                CMS developer forums
              </External>

              .
            </p>
          </section>

          {/* BOTTOM NAVIGATION */}

          <div className="dq-bottom">
            <Link to="/scalablecms">
              ← Free CMS Tools
            </Link>

            <Link to="/cmstraining">
              CMS Training for Marketers →
            </Link>
          </div>

          <footer>
            Copyright © 2026 {brand}.
          </footer>
        </main>

        {/* RIGHT SIDEBAR */}

        <aside className="dq-toc">
          <h3>On this page</h3>

          {toc.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              className={
                active === id ? "dq-active" : ""
              }
            >
              {label}
            </a>
          ))}
        </aside>
      </div>
    </div>
  );
}