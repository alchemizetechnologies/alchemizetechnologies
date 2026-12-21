import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../pages/dashboard/styles/dashboard.css";

const menus = {
  Products: ["Marketing Hub", "Sales Hub", "Service Hub", "Content Hub", "Data Hub", "Revenue Hub", "Smart CRM", "Agent Hub", "Small Business", "AEO"],
  Solutions: ["Marketing teams", "Sales teams", "Service teams", "Small Business & Startups"],
  Resources: ["Services", "Education", "Tools", "Partners"],
  About: ["About Us", "Careers", "Contact Us", "Investor Relations", "Management Team"],
  English: ["English", "Deutsch", "Español", "Français", "日本語", "Português"],
};
const I = (props) => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props} />;
const GlobeIcon = () => <I><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></I>;
const SupportIcon = () => <I><path d="M4 5h16v11H11l-5 4v-4H4z" /></I>;
const PersonIcon = () => <I><circle cx="12" cy="8" r="3.5" /><path d="M5 20c0-4 3-6 7-6s7 2 7 6" /></I>;
const SearchIcon = () => <I width="20" height="20"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></I>;

function Dropdown({ name, icon, open, setOpen, align, onNavigate }) {
  const isOpen = open === name;
  const [marketingSubmenuOpen, setMarketingSubmenuOpen] = useState(false);
  const [salesSubmenuOpen, setSalesSubmenuOpen] = useState(false);
  const [serviceSubmenuOpen, setServiceSubmenuOpen] = useState(false);
  const [smallBusinessSubmenuOpen, setSmallBusinessSubmenuOpen] = useState(false);
  const [toolsSubmenuOpen, setToolsSubmenuOpen] = useState(false);
  const [educationSubmenuOpen, setEducationSubmenuOpen] = useState(false);
  const [partnersSubmenuOpen, setPartnersSubmenuOpen] = useState(false);
  const routes = {
    "Marketing Hub": "/marketing",
    "Sales Hub": "/sales",
    "Service Hub": "/service",
    "Content Hub": "/content",
    "Data Hub": "/data",
    "Revenue Hub": "/revenue",
    "Smart CRM": "/smartcrm",
    "Agent Hub": "/agent",
    "Small Business": "/smallbuisness",
    AEO: "/aeo",
    "Marketing teams": "/generateleads",
    "Sales teams": "/sales",
    "Service teams": "/service",
    "Small Business & Startups": "/smallbuisness",
    "About Us": "/about-us",
    Careers: "/careers",
    "Contact Us": "/contact-us",
    "Investor Relations": "/investor-relations",
    "Management Team": "/management-team",
    "Customer Support": "/customer-support",
    Pricing: "/pricing-product",
  };
  const linkFor = (item) => routes[item] || `/${item.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;
  return <div className="dd">
    <button type="button" className="dd-btn" aria-expanded={isOpen} aria-haspopup="true" onClick={() => {setMarketingSubmenuOpen(false); setSalesSubmenuOpen(false); setServiceSubmenuOpen(false); setSmallBusinessSubmenuOpen(false); setToolsSubmenuOpen(false); setEducationSubmenuOpen(false); setPartnersSubmenuOpen(false); setOpen(isOpen ? null : name);}}>{icon}{name}<svg width="12" height="8" viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1.5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
    {isOpen && <ul className={"dd-menu" + (align === "right" ? " right" : "")}>{menus[name].map(item => item === "Services" ? <li key={item} style={{ position: "relative" }} onMouseEnter={() => setServiceSubmenuOpen(true)} onMouseLeave={() => setServiceSubmenuOpen(false)}>
      <button type="button" aria-haspopup="true" aria-expanded={serviceSubmenuOpen} onClick={() => setServiceSubmenuOpen(value => !value)} onFocus={() => setServiceSubmenuOpen(true)} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", padding: "10px 12px", border: 0, borderRadius: 6, background: "transparent", color: "inherit", font: "inherit", textAlign: "left", cursor: "pointer" }}>
        Services<span aria-hidden="true">›</span>
      </button>
      {serviceSubmenuOpen && <ul className="dd-menu" style={{ position: "absolute", top: 0, left: "100%", minWidth: 220, margin: 0 }}>
        <li><Link to="/onboarding" onClick={() => {setOpen(null); onNavigate?.();}}>Onboarding</Link></li>
        <li><Link to="/premium-support" onClick={() => {setOpen(null); onNavigate?.();}}>Premium Support</Link></li>
        <li><Link to="/hire-a-solution-partner" onClick={() => {setOpen(null); onNavigate?.();}}>Hire a Solution Partner</Link></li>
      </ul>}
    </li> : item === "Tools" ? <li key={item} style={{ position: "relative" }} onMouseEnter={() => setToolsSubmenuOpen(true)} onMouseLeave={() => setToolsSubmenuOpen(false)}>
      <button type="button" aria-haspopup="true" aria-expanded={toolsSubmenuOpen} onClick={() => setToolsSubmenuOpen(value => !value)} onFocus={() => setToolsSubmenuOpen(true)} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", padding: "10px 12px", border: 0, borderRadius: 6, background: "transparent", color: "inherit", font: "inherit", textAlign: "left", cursor: "pointer" }}>
        Tools<span aria-hidden="true">›</span>
      </button>
      {toolsSubmenuOpen && <ul className="dd-menu" style={{ position: "absolute", top: 0, left: "100%", minWidth: 220, margin: 0 }}>
        <li><Link to="/websitetemplates" onClick={() => {setOpen(null); onNavigate?.();}}>Website Templates</Link></li>
        <li><Link to="/developertools" onClick={() => {setOpen(null); onNavigate?.();}}>Developer Tools</Link></li>
      </ul>}
    </li> : item === "Education" ? <li key={item} style={{ position: "relative" }} onMouseEnter={() => setEducationSubmenuOpen(true)} onMouseLeave={() => setEducationSubmenuOpen(false)}>
      <button type="button" aria-haspopup="true" aria-expanded={educationSubmenuOpen} onClick={() => setEducationSubmenuOpen(value => !value)} onFocus={() => setEducationSubmenuOpen(true)} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", padding: "10px 12px", border: 0, borderRadius: 6, background: "transparent", color: "inherit", font: "inherit", textAlign: "left", cursor: "pointer" }}>
        Education<span aria-hidden="true">›</span>
      </button>
      {educationSubmenuOpen && <ul className="dd-menu" style={{ position: "absolute", top: 0, left: "100%", minWidth: 260, margin: 0 }}>
        <li><Link to="/marketingplaybook" onClick={() => {setOpen(null); onNavigate?.();}}>The Loop Marketing Playbook</Link></li>
        <li><Link to="/inboundmarketing" onClick={() => {setOpen(null); onNavigate?.();}}>What is Inbound Marketing?</Link></li>
        <li><Link to="/alchemizeblogs" onClick={() => {setOpen(null); onNavigate?.();}}>Alchemize Blogs</Link></li>
        <li><Link to="/freecourses" onClick={() => {setOpen(null); onNavigate?.();}}>Free Courses &amp; Certification</Link></li>
        <li><Link to="/resourcelibrary" onClick={() => {setOpen(null); onNavigate?.();}}>Ebooks, Guides &amp; More</Link></li>
        <li><Link to="/knowledgebasearticles" onClick={() => {setOpen(null); onNavigate?.();}}>Knowledge Base</Link></li>
      </ul>}
    </li> : item === "Partners" ? <li key={item} style={{ position: "relative" }} onMouseEnter={() => setPartnersSubmenuOpen(true)} onMouseLeave={() => setPartnersSubmenuOpen(false)}>
      <button type="button" aria-haspopup="true" aria-expanded={partnersSubmenuOpen} onClick={() => setPartnersSubmenuOpen(value => !value)} onFocus={() => setPartnersSubmenuOpen(true)} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", padding: "10px 12px", border: 0, borderRadius: 6, background: "transparent", color: "inherit", font: "inherit", textAlign: "left", cursor: "pointer" }}>
        Partners<span aria-hidden="true">›</span>
      </button>
      {partnersSubmenuOpen && <ul className="dd-menu" style={{ position: "absolute", top: 0, left: "100%", minWidth: 250, margin: 0 }}>
        <li><Link to="/solution-partner-program" onClick={() => {setOpen(null); onNavigate?.();}}>Solution Partner Program</Link></li>
        <li><Link to="/technology-partner-program" onClick={() => {setOpen(null); onNavigate?.();}}>Technology Partner Program</Link></li>
        <li><Link to="/affiliate-partner-program" onClick={() => {setOpen(null); onNavigate?.();}}>Affiliate Partner Program</Link></li>
        <li><Link to="/education-partner-program" onClick={() => {setOpen(null); onNavigate?.();}}>Education Partner Program</Link></li>
        <li><Link to="/startup-partner-program" onClick={() => {setOpen(null); onNavigate?.();}}>Startup Partner Program</Link></li>
      </ul>}
    </li> : item === "Marketing teams" ? <li key={item} style={{ position: "relative" }} onMouseEnter={() => setMarketingSubmenuOpen(true)} onMouseLeave={() => setMarketingSubmenuOpen(false)}>
      <button type="button" aria-haspopup="true" aria-expanded={marketingSubmenuOpen} onClick={() => setMarketingSubmenuOpen(value => !value)} onFocus={() => setMarketingSubmenuOpen(true)} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", padding: "10px 12px", border: 0, borderRadius: 6, background: "transparent", color: "inherit", font: "inherit", textAlign: "left", cursor: "pointer" }}>
        Marketing teams<span aria-hidden="true">›</span>
      </button>
      {marketingSubmenuOpen && <ul className="dd-menu" style={{ position: "absolute", top: 0, left: "100%", minWidth: 220, margin: 0 }}>
        <li><Link to="/generateleads" onClick={() => {setOpen(null); onNavigate?.();}}>Generate leads</Link></li>
        <li><Link to="/automatemarketing" onClick={() => {setOpen(null); onNavigate?.();}}>Automate marketing</Link></li>
      </ul>}
    </li> : item === "Service teams" ? <li key={item} style={{ position: "relative" }} onMouseEnter={() => setServiceSubmenuOpen(true)} onMouseLeave={() => setServiceSubmenuOpen(false)}>
      <button type="button" aria-haspopup="true" aria-expanded={serviceSubmenuOpen} onClick={() => setServiceSubmenuOpen(value => !value)} onFocus={() => setServiceSubmenuOpen(true)} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", padding: "10px 12px", border: 0, borderRadius: 6, background: "transparent", color: "inherit", font: "inherit", textAlign: "left", cursor: "pointer" }}>
        Service teams<span aria-hidden="true">›</span>
      </button>
      {serviceSubmenuOpen && <ul className="dd-menu" style={{ position: "absolute", top: 0, left: "100%", minWidth: 220, margin: 0 }}>
        <li><Link to="/scalesupport" onClick={() => {setOpen(null); onNavigate?.();}}>Scale Support</Link></li>
        <li><Link to="/driveretention" onClick={() => {setOpen(null); onNavigate?.();}}>Drive Retention</Link></li>
      </ul>}
    </li> : item === "Small Business & Startups" ? <li key={item} style={{ position: "relative" }} onMouseEnter={() => setSmallBusinessSubmenuOpen(true)} onMouseLeave={() => setSmallBusinessSubmenuOpen(false)}>
      <button type="button" aria-haspopup="true" aria-expanded={smallBusinessSubmenuOpen} onClick={() => setSmallBusinessSubmenuOpen(value => !value)} onFocus={() => setSmallBusinessSubmenuOpen(true)} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", padding: "10px 12px", border: 0, borderRadius: 6, background: "transparent", color: "inherit", font: "inherit", textAlign: "left", cursor: "pointer" }}>
        Small Business &amp; Startups<span aria-hidden="true">›</span>
      </button>
      {smallBusinessSubmenuOpen && <ul className="dd-menu" style={{ position: "absolute", top: 0, left: "100%", minWidth: 240, margin: 0 }}>
        <li><Link to="/findreachcustomers" onClick={() => {setOpen(null); onNavigate?.();}}>Find and reach customers</Link></li>
        <li><Link to="/growsales" onClick={() => {setOpen(null); onNavigate?.();}}>Grow sales and get paid</Link></li>
        <li><Link to="/organizecustomerdata" onClick={() => {setOpen(null); onNavigate?.();}}>Organize customer data</Link></li>
      </ul>}
    </li> : item === "Sales teams" ? <li key={item} style={{ position: "relative" }} onMouseEnter={() => setSalesSubmenuOpen(true)} onMouseLeave={() => setSalesSubmenuOpen(false)}>
      <button type="button" aria-haspopup="true" aria-expanded={salesSubmenuOpen} onClick={() => setSalesSubmenuOpen(value => !value)} onFocus={() => setSalesSubmenuOpen(true)} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", padding: "10px 12px", border: 0, borderRadius: 6, background: "transparent", color: "inherit", font: "inherit", textAlign: "left", cursor: "pointer" }}>
        Sales teams<span aria-hidden="true">›</span>
      </button>
      {salesSubmenuOpen && <ul className="dd-menu" style={{ position: "absolute", top: 0, left: "100%", minWidth: 220, margin: 0 }}>
        <li><Link to="/qualifiedpipeline" onClick={() => {setOpen(null); onNavigate?.();}}>Build pipelines</Link></li>
        <li><Link to="/closemoredeals" onClick={() => {setOpen(null); onNavigate?.();}}>Close deals</Link></li>
      </ul>}
    </li> : <li key={item}><Link to={linkFor(item)} onClick={() => {setOpen(null); onNavigate?.();}}>{item}</Link></li>)}</ul>}
  </div>;
}

export default function Navbar({ hideOnScroll = false, hideUtility = false, compact = false }) {
  const [open, setOpen] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [highContrast, setHighContrast] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeMenus = () => { setOpen(null); setMenuOpen(false); setSearchOpen(false); };
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 110);
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => { document.documentElement.classList.toggle("hc", highContrast); }, [highContrast]);
  useEffect(() => {
    const close = event => {
      if (event.key === "Escape") { setOpen(null); setMenuOpen(false); setSearchOpen(false); }
      if (event.type === "click" && !event.target.closest(".dd")) setOpen(null);
    };
    document.addEventListener("keydown", close); document.addEventListener("click", close);
    return () => { document.removeEventListener("keydown", close); document.removeEventListener("click", close); };
  }, []);
  return <>
    {!hideUtility && <div className="util">
      <div className="wrap">
        <div className="util-left">
          <Dropdown name="English" icon={<GlobeIcon />} open={open} setOpen={setOpen} />
          <label className="hc-toggle"><input type="checkbox" role="switch" checked={highContrast} onChange={event => setHighContrast(event.target.checked)} /><span className="switch" aria-hidden="true" />High Contrast</label>
          <Link className="util-link" to="/customer-support" onClick={closeMenus}><SupportIcon />Customer Support</Link>
          <Link className="util-link" to="/contact" onClick={closeMenus}><PersonIcon />Contact Sales</Link>
        </div>
        <div className="util-right">
          <button type="button" className="icon-btn" aria-label="Search" aria-expanded={searchOpen} onClick={() => setSearchOpen(value => !value)}><SearchIcon /></button>
          <Link to="/login" onClick={closeMenus}>Log in</Link>
          <Dropdown name="About" open={open} setOpen={setOpen} align="right" />
        </div>
      </div>
      {searchOpen && <div className="wrap search-row"><input type="search" placeholder="Search Alchemize Technologies" aria-label="Search Alchemize Technologies" autoFocus /></div>}
    </div>}
    <header className={`nav${hideOnScroll && scrolled ? " nav-hidden" : ""}${compact ? " nav-compact" : ""}`}>
      <div className="wrap">
        <Link className={"logo" + (scrolled ? " mark" : "")} to="/dashboard" aria-label="Alchemize Technologies" onClick={closeMenus}>
          {scrolled ? <span style={{color:"#ff5c35",fontWeight:800}}>A</span> : <>Alchemize<b> Technologies</b></>}
        </Link>
        <nav className={"nav-links" + (menuOpen ? " open" : "")} aria-label="Main">
          <Dropdown name="Products" open={open} setOpen={setOpen} onNavigate={closeMenus} />
          <Dropdown name="Solutions" open={open} setOpen={setOpen} onNavigate={closeMenus} />
          <Link className="plain" to="/pricing" onClick={closeMenus}>Pricing</Link>
          <Dropdown name="Resources" open={open} setOpen={setOpen} onNavigate={closeMenus} />
        </nav>
        <div className="nav-cta">{!compact && <Link className="btn" to="/contact" onClick={closeMenus}>Get a demo</Link>}<Link className="btn ghost" to="/signup" onClick={closeMenus}>{compact ? "Get started" : "Get started free"}</Link></div>
        <button type="button" className="menu-btn" aria-label="Toggle menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(value => !value)}>{menuOpen ? "✕" : "☰"}</button>
      </div>
    </header>
  </>;
}
