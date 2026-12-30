import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "../pages/dashboard/styles/dashboard.css";
import "./AlchemizeNav.css";

const MENU = [
  {
    label: "Products",
    items: [
      { sym: "Mk", name: "Marketing Hub", text: "Bring in leads and run your campaigns.", href: "/marketing" },
      { sym: "Sa", name: "Sales Hub", text: "Work your pipeline and win deals.", href: "/sales" },
      { sym: "Sv", name: "Service Hub", text: "Support customers and keep them happy.", href: "/service" },
      { sym: "Co", name: "Content Hub", text: "Create and manage your content.", href: "/content" },
      { sym: "Da", name: "Data Hub", text: "Connect and clean your customer data.", href: "/data" },
      { sym: "Re", name: "Revenue Hub", text: "Handle quotes, billing and payments.", href: "/revenue" },
      { sym: "Cr", name: "Smart CRM", text: "One customer record for every team.", href: "/smartcrm" },
      { sym: "Ag", name: "Agent Hub", text: "Put AI agents to work for your teams.", href: "/agent" },
      { sym: "Sb", name: "Small Business", text: "The essentials for a growing team.", href: "/smallbuisness" },
      { sym: "Ae", name: "AEO", text: "Get found in AI answers.", href: "/aeo" },
    ],
  },
  {
    label: "Solutions",
    items: [
      { sym: "Mt", name: "Marketing teams", text: "Plan, launch and measure in one place.", href: "/generateleads" },
      { sym: "St", name: "Sales teams", text: "Know who to call and what to say.", href: "/sales" },
      { sym: "Su", name: "Support teams", text: "Every conversation, with full context.", href: "/service" },
      { sym: "Op", name: "Operations", text: "Keep tools and data in step.", href: "/automation" },
      { sym: "Sp", name: "Startups", text: "Start small and add as you grow.", href: "/smallbuisness" },
      { sym: "En", name: "Enterprise", text: "Controls and scale for large teams.", href: "/customerplatform" },
    ],
  },
  { label: "Pricing", href: "/pricing" },
  {
    label: "Resources",
    items: [
      {
        sym: "Se",
        name: "Services",
        text: "Get setup help and expert support.",
        children: [
          { name: "Onboarding", href: "/onboarding" },
          { name: "Premium Support", href: "/premium-support" },
          { name: "Hire a Solution Partner", href: "/hire-a-solution-partner" },
        ],
      },
      {
        sym: "Ed",
        name: "Education",
        text: "Learn with guides, courses, and articles.",
        children: [
          { name: "The Loop Marketing Playbook", href: "/marketingplaybook" },
          { name: "What is Inbound Marketing?", href: "/inboundmarketing" },
          { name: "Alchemize Blogs", href: "/alchemizeblogs" },
          { name: "Free Courses & Certification", href: "/freecourses" },
          { name: "Ebooks, Guides & More", href: "/resourcelibrary" },
          { name: "Knowledge Base", href: "/knowledgebasearticles" },
        ],
      },
      {
        sym: "To",
        name: "Tools",
        text: "Explore templates and developer tools.",
        children: [
          { name: "Website Templates", href: "/websitetemplates" },
          { name: "Developer Tools", href: "/developertools" },
        ],
      },
      {
        sym: "Pa",
        name: "Partners",
        text: "Find the right Alchemize partner program.",
        children: [
          { name: "Solution Partner Program", href: "/solution-partner-program" },
          { name: "Technology Partner Program", href: "/technology-partner-program" },
          { name: "Affiliate Partner Program", href: "/affiliate-partner-program" },
          { name: "Education Partner Program", href: "/education-partner-program" },
          { name: "Startup Partner Program", href: "/startup-partner-program" },
        ],
      },
    ],
  },
];

const isPhone = () => window.matchMedia("(max-width: 900px)").matches;
const utilityRoutes = {
  "About Us": "/about-us",
  Careers: "/careers",
  "Contact Us": "/contact-us",
  "Investor Relations": "/investor-relations",
  "Management Team": "/management-team",
};

function UtilityIcon({ children, width = 16, height = 16 }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

function UtilityDropdown({ name, icon, items, open, setOpen, align, onNavigate }) {
  const isOpen = open === name;

  return (
    <div className="dd">
      <button
        type="button"
        className="dd-btn"
        aria-expanded={isOpen}
        aria-haspopup="true"
        onClick={() => setOpen(isOpen ? null : name)}
      >
        {icon}
        {name}
        <svg width="12" height="8" viewBox="0 0 12 8" aria-hidden="true">
          <path d="M1 1.5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {isOpen && (
        <ul className={`dd-menu${align === "right" ? " right" : ""}`}>
          {items.map((item) => (
            <li key={item}>
              <Link
                to={utilityRoutes[item] || `/${item.toLowerCase()}`}
                onClick={onNavigate}
              >
                {item}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Panel({ id, items, open, onPick }) {
  const ref = useRef(null);
  const [active, setActive] = useState(-1);
  const [turn, setTurn] = useState(-20);
  const [shift, setShift] = useState(0);
  const item = items[Math.max(active, 0)];

  const pick = (index) => {
    if (index === active) return;
    setActive(index);
    if (!isPhone()) setTurn((value) => value + 180);
  };

  useEffect(() => {
    if (open) setActive(isPhone() ? -1 : 0);
  }, [open]);

  useEffect(() => {
    const fit = () => {
      const left = ref.current.closest(".az").getBoundingClientRect().left;
      const room = document.documentElement.clientWidth - 16 - left - ref.current.offsetWidth;
      setShift(Math.max(16 - left, Math.min(0, room)));
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [open]);

  return (
    <div ref={ref} id={id} className={`az-panel${open ? " open" : ""}`} style={{ "--shift": `${shift}px` }}>
      <div className={`az-grid${items.length <= 6 ? " az-roomy" : ""}`}>
        {items.map((entry, index) => {
          const selected = index === active;
          const optionClass = `az-option${entry.children ? " has-children" : ""}${selected ? " on" : ""}`;
          const submenuId = `${id}-${index}-submenu`;

          return (
            <div key={entry.name} className={optionClass}>
              {entry.children ? (
                <button
                  type="button"
                  data-sym={entry.sym}
                  className={selected ? "on" : undefined}
                  aria-expanded={selected}
                  aria-controls={submenuId}
                  onPointerEnter={() => pick(index)}
                  onFocus={() => pick(index)}
                  onClick={() => pick(index)}
                >
                  {entry.name}
                  <small>{entry.text}</small>
                </button>
              ) : (
                <Link
                  to={entry.href}
                  data-sym={entry.sym}
                  className={selected ? "on" : undefined}
                  onPointerEnter={() => pick(index)}
                  onFocus={() => pick(index)}
                  onClick={onPick}
                >
                  {entry.name}
                  <small>{entry.text}</small>
                </Link>
              )}
              {entry.children && (
                <div id={submenuId} className="az-submenu">
                  {entry.children.map((child) => (
                    <Link key={child.name} to={child.href} onClick={onPick}>{child.name}</Link>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="az-card" style={{ "--turn": `${turn}deg` }}>
        <svg viewBox="0 0 220 190" fill="none" aria-hidden="true">
          <g className="az-spin">
            <g stroke="#7da2ff" strokeWidth="2">
              <ellipse cx="110" cy="95" rx="104" ry="38" />
              <ellipse cx="110" cy="95" rx="104" ry="38" transform="rotate(60 110 95)" opacity=".5" />
            </g>
            <circle cx="214" cy="95" r="8" fill="#fff" />
            <circle cx="6" cy="95" r="5" fill="#7da2ff" />
            <circle cx="162" cy="185" r="6" fill="#7da2ff" />
          </g>
        </svg>
        <span className="az-sym">{item.sym}</span>
        <b>{item.name}</b>
        <p>{item.text}</p>
        {item.children && (
          <div className="az-card-links">
            {item.children.map((child) => (
              <Link key={child.name} to={child.href} onClick={onPick}>{child.name}</Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function Navbar({ hideOnScroll = false, hideUtility = false, compact = false }) {
  const nav = useRef(null);
  const buttons = useRef({});
  const hoverAt = useRef(0);
  const [open, setOpen] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [highContrast, setHighContrast] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const closeMenus = () => {
    setOpen(null);
    setMenuOpen(false);
    setSearchOpen(false);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 110);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("hc", highContrast);
  }, [highContrast]);

  useEffect(() => {
    const close = (event) => {
      if (event.key === "Escape") {
        setOpen(null);
        setMenuOpen(false);
        setSearchOpen(false);
      }
      if (event.type === "click" && !event.target.closest(".dd, .az")) setOpen(null);
    };
    document.addEventListener("keydown", close);
    document.addEventListener("click", close);
    return () => {
      document.removeEventListener("keydown", close);
      document.removeEventListener("click", close);
    };
  }, []);

  const onClick = (label) => {
    if (open !== label) setOpen(label);
    else if (Date.now() - hoverAt.current > 500) setOpen(null);
  };

  const onEnter = (event, label) => {
    if (!open || open === label || event.pointerType !== "mouse" || isPhone()) return;
    hoverAt.current = Date.now();
    setOpen(label);
  };

  const onKeyDown = (event) => {
    if (event.key !== "Escape" || !open) return;
    buttons.current[open]?.focus();
    setOpen(null);
  };

  const onBlur = (event) => {
    if (event.relatedTarget && !nav.current.contains(event.relatedTarget)) setOpen(null);
  };

  return (
    <>
      {!hideUtility && (
        <div className="util">
          <div className="wrap">
            <div className="util-left">
              <UtilityDropdown
                name="English"
                icon={<UtilityIcon><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></UtilityIcon>}
                items={["English", "Deutsch", "Español", "Français", "日本語", "Português"]}
                open={open}
                setOpen={setOpen}
                onNavigate={closeMenus}
              />
              <label className="hc-toggle">
                <input
                  type="checkbox"
                  role="switch"
                  checked={highContrast}
                  onChange={(event) => setHighContrast(event.target.checked)}
                />
                <span className="switch" aria-hidden="true" />
                High Contrast
              </label>
              <Link className="util-link" to="/customer-support" onClick={closeMenus}>
                <UtilityIcon><path d="M4 5h16v11H11l-5 4v-4H4z" /></UtilityIcon>
                Customer Support
              </Link>
              <Link className="util-link" to="/contact" onClick={closeMenus}>
                <UtilityIcon><circle cx="12" cy="8" r="3.5" /><path d="M5 20c0-4 3-6 7-6s7 2 7 6" /></UtilityIcon>
                Contact Sales
              </Link>
            </div>
            <div className="util-right">
              <button
                type="button"
                className="icon-btn"
                aria-label="Search"
                aria-expanded={searchOpen}
                onClick={() => setSearchOpen((value) => !value)}
              >
                <UtilityIcon width={20} height={20}><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></UtilityIcon>
              </button>
              <Link to="/login" onClick={closeMenus}>Log in</Link>
              <UtilityDropdown
                name="About"
                items={["About Us", "Careers", "Contact Us", "Investor Relations", "Management Team"]}
                open={open}
                setOpen={setOpen}
                align="right"
                onNavigate={closeMenus}
              />
            </div>
          </div>
          {searchOpen && (
            <div className="wrap search-row">
              <input type="search" placeholder="Search Alchemize Technologies" aria-label="Search Alchemize Technologies" autoFocus />
            </div>
          )}
        </div>
      )}
      <header className={`nav${hideOnScroll && scrolled ? " nav-hidden" : ""}${compact ? " nav-compact" : ""}`}>
        <div className="wrap">
          <Link className={`logo${scrolled ? " mark" : ""}`} to="/dashboard" aria-label="Alchemize Technologies" onClick={closeMenus}>
            {scrolled ? <span style={{ color: "#ff5c35", fontWeight: 800 }}>A</span> : <>Alchemize<b> Technologies</b></>}
          </Link>
          <nav
            ref={nav}
            className={`az nav-links${menuOpen ? " open" : ""}`}
            aria-label="Main"
            onKeyDown={onKeyDown}
            onBlur={onBlur}
          >
            <ul className="az-nav">
              {MENU.map(({ label, href, items }) => {
                if (!items) {
                  return (
                    <li key={label}>
                      <Link className="az-top" to={href} onClick={closeMenus}>{label}</Link>
                    </li>
                  );
                }
                const id = `az-${label.toLowerCase()}`;
                return (
                  <li key={label}>
                    <button
                      ref={(element) => { buttons.current[label] = element; }}
                      className="az-top"
                      type="button"
                      aria-expanded={open === label}
                      aria-controls={id}
                      onClick={() => onClick(label)}
                      onPointerEnter={(event) => onEnter(event, label)}
                    >
                      {label}
                    </button>
                    <Panel id={id} items={items} open={open === label} onPick={closeMenus} />
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="nav-cta">
            {!compact && <Link className="btn" to="/demo" onClick={closeMenus}>Get a demo</Link>}
            <Link className="btn ghost" to="/signup" onClick={closeMenus}>{compact ? "Get started" : "Get started free"}</Link>
          </div>
          <button
            type="button"
            className="menu-btn"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((value) => !value)}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </header>
    </>
  );
}
