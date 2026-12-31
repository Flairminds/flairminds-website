import logo from "../../assets/flairminds-short-logo.png";
import navbarStyles from "./Navbar.module.css";
import React, { useEffect, useState, useCallback } from "react";
import { RxHamburgerMenu, RxCross2 } from "react-icons/rx";
import { useNavigate, useLocation } from "react-router-dom";

const Navbar = React.memo(({ scrolled }) => {
  const location = useLocation();
  const [activeNavbar, setActiveNavbar] = useState(false);
  const [user, setUser] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const navigate = useNavigate();

  // Use the same floating light-glass navbar on every page for consistency
  const isLightBg = true;

  useEffect(() => {
    setActiveNavbar(false);
    setOpenDropdown(null);
  }, [location.pathname]);

  useEffect(() => {
    setUser(document.cookie.includes("auth=true"));
  }, []);

  const navLinks = [
    { name: "About", activePath: "/about" },
    {
      name: "Services",
      activePath: "/services",
      hasDropdown: true,
      dropdownItems: [
        { name: "Web & Mobile Development", path: "/services/web-mobile-development" },
        { name: "Cloud & DevOps", path: "/services/cloud-devops" },
        { name: "AI & Data Science", path: "/services/ai-data-science" },
        { name: "Quality Engineering", path: "/services/quality-engineering" },
        { name: "Digital Transformation", path: "/services/digital-transformation" },
        { name: "IT Management", path: "/services/it-management" },
        { name: "AI-Powered Tech Stack", path: "/services/ai-tech-stack" },
      ]
    },
    { name: "GCC Offering", activePath: "/gcc-offering" },
    {
      name: "Industries",
      activePath: "/industries",
      hasDropdown: true,
      dropdownItems: [
        { name: "Supply Chain", path: "/supply-chain-orchestration" },
        { name: "BFSI", path: "/bfsi-technology-solutions" },
        { name: "Health Tech", path: "/health-tech" },
        { name: "Industrial Automation", path: "/industrial-building-automation" },
      ]
    },
    {
      name: "Resources",
      hasDropdown: true,
      dropdownItems: [
        { name: "Blogs", path: "/blogs" },
        { name: "Case Studies", path: "/case-study" },
        { name: "Solutions", path: "/store" },
      ]
    },
    { name: "Contact Us", activePath: "/contact" },
    { name: "Careers", activePath: "/careers" },
  ];

  const handleNavLinkClick = useCallback((path) => {
    setActiveNavbar(false);
    navigate(path);
  }, [navigate]);

  const openBooking = useCallback(() => {
    setActiveNavbar(false);
    setOpenDropdown(null);
    window.dispatchEvent(new Event("fm:open-booking"));
  }, []);

  const isLinkActive = useCallback((link) => {
    if (location.pathname === link.activePath) return true;
    if (link.hasDropdown) {
      if (link.dropdownItems.some((item) => location.pathname === item.path || (item.path !== "/" && location.pathname.startsWith(item.path + "/")))) return true;
      if (link.activePath &&location.pathname.startsWith(link.activePath)) return true;
    }
    return false;
  }, [location.pathname]);

  return (
    <nav className={`${navbarStyles.navbarWrapper} ${scrolled ? navbarStyles.scrolled : ""} ${isLightBg || scrolled ? navbarStyles.lightBg : ""} ${activeNavbar ? navbarStyles.navOpened : ""}`}>
      <div className={navbarStyles.navbarContainer}>
        {/* Logo Section */}
        <div className={navbarStyles.logoWrapper}>
          <a href="/" onClick={(e) => { e.preventDefault(); handleNavLinkClick('/'); }} style={{ textDecoration: "none" }}>
            <div className={navbarStyles.crystalLogo}>
              <img src={logo} alt="FlairMinds Logo" className={navbarStyles.navLogo} />
              <div className={navbarStyles.logoName}>Flair<b>Minds</b></div>
            </div>
          </a>
        </div>

        {/* Desktop Navigation */}
        <ul className={navbarStyles.navLinks}>
          {navLinks.map((link, index) => (
            <li
              key={index}
              className={`${navbarStyles.navItem} ${link.hasDropdown ? navbarStyles.dropdownContainer : ""} ${isLinkActive(link) ? navbarStyles.activeItem : ""}`}
              onClick={() => {
                if (link.hasDropdown) {
                  setOpenDropdown(openDropdown === link.name ? null : link.name);
                } else {
                  handleNavLinkClick(link.activePath);
                }
              }}
              tabIndex={0}
              role={link.hasDropdown ? "button" : "link"}
              aria-haspopup={link.hasDropdown ? "true" : undefined}
              aria-expanded={link.hasDropdown ? openDropdown === link.name : undefined}
              onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.currentTarget.click(); } else if (e.key === "Escape") setOpenDropdown(null); }}
              onMouseEnter={() => link.hasDropdown && setOpenDropdown(link.name)}
              onMouseLeave={() => link.hasDropdown && setOpenDropdown(null)}
            >
              {link.name}
              {link.hasDropdown && (
                <ul className={`${navbarStyles.dropdownMenu} ${openDropdown === link.name ? navbarStyles.showDropdown : ""}`}>
                  {link.dropdownItems.map((item, i) => (
                    <li
                      key={i}
                      className={navbarStyles.dropdownItem}
                      tabIndex={0}
                      role="link"
                      onKeyDown={(e) => { if (e.key === "Enter") { e.stopPropagation(); e.currentTarget.click(); } }}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleNavLinkClick(item.path);
                        setOpenDropdown(null);
                      }}
                    >
                      {item.name}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
          {user && (
            <li
              className={`${navbarStyles.navItem} ${navbarStyles.dashboardBtn} ${location.pathname.startsWith("/dashboard") ? navbarStyles.activeItem : ""}`}
              onClick={() => handleNavLinkClick("/dashboard")}
            >
              Dashboard
            </li>
          )}
        </ul>

        <button type="button" className={navbarStyles.ctaBtn} onClick={openBooking}>
          Book a free consultation
        </button>

        {/* Action Button (Optional/Modern) */}
        {/* <div className={navbarStyles.navActions}>
          <button
            className={navbarStyles.contactBtn}
            onClick={() => handleNavLinkClick('/contact')}
          >
            Get Started
          </button>
        </div> */}

        {/* Hamburger Menu */}
        <div className={navbarStyles.mobileToggle}>
          <button
            type="button"
            aria-label={activeNavbar ? "Close menu" : "Open menu"}
            aria-expanded={activeNavbar}
            onClick={() => setActiveNavbar((v) => !v)}
            style={{ background: "none", border: 0, padding: 0, color: "inherit", cursor: "pointer", display: "flex" }}
          >
            {activeNavbar ? <RxCross2 className={navbarStyles.menuIcon} /> : <RxHamburgerMenu className={navbarStyles.menuIcon} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`${navbarStyles.mobileOverlay} ${activeNavbar ? navbarStyles.showOverlay : ""}`}>
        <ul className={navbarStyles.mobileLinks}>
          {navLinks.map((link, index) => (
            <React.Fragment key={index}>
              <li
                style={{ transitionDelay: `${index * 0.1}s` }}
                onClick={() => {
                  if (link.hasDropdown) {
                    setOpenDropdown(openDropdown === link.name ? null : link.name);
                  } else {
                    handleNavLinkClick(link.activePath);
                  }
                }}
                className={link.hasDropdown && openDropdown === link.name ? navbarStyles.mobileActive : ""}
              >
                {link.name}
                {link.hasDropdown && <span className={`${navbarStyles.arrow} ${openDropdown === link.name ? navbarStyles.arrowRotate : ""}`}>▾</span>}
              </li>
              {link.hasDropdown && (
                <ul className={`${navbarStyles.mobileSubLinks} ${openDropdown === link.name ? navbarStyles.showMobileSubLinks : ""}`}>
                  {link.dropdownItems.map((item, i) => (
                    <li
                      key={i}
                      onClick={() => {
                        handleNavLinkClick(item.path);
                        setOpenDropdown(null);
                      }}
                    >
                      {item.name}
                    </li>
                  ))}
                </ul>
              )}
            </React.Fragment>
          ))}
          {user && (
            <li onClick={() => handleNavLinkClick("/dashboard")}>Dashboard</li>
          )}
          <li onClick={openBooking} style={{ color: "#b9ed5e" }}>Book a free consultation</li>
        </ul>
      </div>
    </nav>
  );
});

export default Navbar;