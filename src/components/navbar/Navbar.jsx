
import React, {
  useState,
  useRef,
  useLayoutEffect,
} from "react";

import { Link, NavLink, useLocation } from "react-router-dom";

import {
  List,
  X,
  CaretDown,
  ArrowUpRight,
} from "@phosphor-icons/react";

import gsap from "gsap";

// Existing image assets from src/assets. Importing them lets Vite
// generate the correct production URLs instead of requesting missing /images/*.jpg files.
import chairmanImage from "../../assets/chairman.webp";
import directorImage from "../../assets/Director.jpg";
import commerce from "../../assets/commerce.mp4";
import scienceImage from "../../assets/lab.JPG";
import technologyImage from "../../assets/secatsimg2.jpg";
import nursingImage from "../../assets/collegeof_nursing.webp";
import history from "../../assets/history.mp4";
import literatureImage from "../../assets/herosectioncarl.webp";

import "./Navbar.css";

/* =========================================
   MANAGEMENT DATA
========================================= */

const managementLinks = [
  {
    name: "Chairman",
    path: "/management/chairman",
    image: chairmanImage,
    eyebrow: "OUR LEADERSHIP",
    description: "Leadership & Vision",
    subtitle: "Guiding the Institution",
    details: "Discover the vision and leadership shaping the institution.",
  },
  {
    name: "Director",
    path: "/management/director",
    image: directorImage,
    eyebrow: "OUR LEADERSHIP",
    description: "Institutional Direction",
    subtitle: "Institutional Direction",
    details: "Learn about the direction and development of the institution.",
  },
  // {
  //   name: "Secretary",
  //   path: "/management/secretary",
  //   image: chairmanImage,
  //   eyebrow: "OUR LEADERSHIP",
  //   description: "Administration & Governance",
  //   subtitle: "Administration & Governance",
  //   details: "Explore the administration and governance of the institution.",
  // },
  // {
  //   name: "Principal",
  //   path: "/management/principal",
  //   image: directorImage,
  //   eyebrow: "ACADEMIC LEADERSHIP",
  //   description: "Academic Leadership",
  //   subtitle: "Academic Leadership",
  //   details: "Meet the academic leadership supporting teaching and learning.",
  // },
];

/* =========================================
   DEPARTMENT DATA
========================================= */

const departmentLinks = [
  {
    name: "Commerce",
    subtitle: "Department of Commerce",
    path: "/departments/commerce",
    image: commerce,
    mediaType: "video",
    eyebrow: "ACADEMIC DEPARTMENTS",
    description: "Business & Finance",
  },
  {
    name: "History",
    subtitle: "Department of History",
    path: "/departments/history",
    image: history,
    mediaType: "video",
    eyebrow: "ACADEMIC DEPARTMENTS",
    description: "Past & Civilisation",
  },
  // {
  //   name: "English",
  //   subtitle: "Department of English",
  //   path: "/departments/english",
  //   image: literatureImage,
  //   eyebrow: "ACADEMIC DEPARTMENTS",
  //   description: "Language & Literature",
  // },
  // {
  //   name: "Physics",
  //   subtitle: "Department of Physics",
  //   path: "/departments/physics",
  //   image: scienceImage,
  //   eyebrow: "ACADEMIC DEPARTMENTS",
  //   description: "Science & Discovery",
  // },
  // {
  //   name: "Computer Science",
  //   subtitle: "Department of Computer Science",
  //   path: "/departments/cs",
  //   image: technologyImage,
  //   eyebrow: "ACADEMIC DEPARTMENTS",
  //   description: "Technology & Innovation",
  // },
  // {
  //   name: "Computer Applications",
  //   subtitle: "Department of Computer Applications",
  //   path: "/departments/ca",
  //   image: nursingImage,
  //   eyebrow: "ACADEMIC DEPARTMENTS",
  //   description: "Computing & Applications",
  // },
];

const renderMenuMedia = (item, className) => {
  if (item.mediaType === "video") {
    return (
      <video
        className={className}
        src={item.image}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={`${item.name} department preview`}
      />
    );
  }

  return (
    <img
      className={className}
      src={item.image}
      alt={item.name}
      loading="lazy"
      decoding="async"
    />
  );
};

const Navbar = () => {
  const navbarRef = useRef(null);
  const menuOpenRef = useRef(false);
  const dropdownTimerRef = useRef(null);

  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileSelectedItems, setMobileSelectedItems] = useState({});

  const location = useLocation();

  // Close every navigation surface after the route changes.
  useLayoutEffect(() => {
    menuOpenRef.current = false;
    setMenuOpen(false);
    setActiveDropdown(null);
    setMobileSelectedItems({});
  }, [location.pathname]);

  /* =========================================
     MENU HANDLERS
  ========================================= */

  const closeMenu = () => {
    menuOpenRef.current = false;

    setMenuOpen(false);
    setActiveDropdown(null);
    setMobileSelectedItems({});
  };

  const toggleMenu = () => {
    const nextState = !menuOpen;

    menuOpenRef.current = nextState;

    setMenuOpen(nextState);
    setActiveDropdown(null);
    setMobileSelectedItems({});
  };

  const openDropdown = (name) => {
    clearTimeout(dropdownTimerRef.current);
    setActiveDropdown(name);
  };

  const closeDropdownWithDelay = () => {
    clearTimeout(dropdownTimerRef.current);

    dropdownTimerRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 180);
  };

  const toggleDropdown = (name) => {
    clearTimeout(dropdownTimerRef.current);

    setActiveDropdown((current) =>
      current === name ? null : name
    );
  };

  /* =========================================
     MOBILE ITEM SELECTION
  ========================================= */

  const selectMobileItem = (type, item) => {
    setMobileSelectedItems((current) => ({
      ...current,
      [type]:
        current[type]?.path === item.path ? null : item,
    }));
  };

  /* =========================================
     NAVBAR THEME + SCROLL BEHAVIOUR
  ========================================= */

  useLayoutEffect(() => {
    const navbar = navbarRef.current;
    if (!navbar) return;

    let scrollStopTimer = null;
    let navbarHidden = false;

    const SCROLL_THRESHOLD = 40;
    const SCROLL_STOP_DELAY = 450;

    const updateNavbarTheme = () => {
      const isAtTop = window.scrollY <= SCROLL_THRESHOLD;
      const isHomePage = location.pathname === "/";

      // Home page: transparent at the top.
      const isTransparent = isHomePage && isAtTop;

      // Inner pages: white at the top.
      const isLight = !isHomePage && isAtTop;

      // Every page: teal after scrolling.
      const isSolid = !isAtTop;

      navbar.classList.toggle("is-transparent", isTransparent);
      navbar.classList.toggle("is-light", isLight);
      navbar.classList.toggle("is-solid", isSolid);
    };

    const hideNavbar = () => {
      if (navbarHidden) return;

      navbarHidden = true;

      gsap.to(navbar, {
        yPercent: -110,
        duration: 0.4,
        ease: "power3.inOut",
        overwrite: true,
      });
    };

    const showNavbar = () => {
      if (!navbarHidden) return;

      navbarHidden = false;

      gsap.to(navbar, {
        yPercent: 0,
        duration: 0.5,
        ease: "power3.out",
        overwrite: true,
      });
    };

    gsap.set(navbar, { yPercent: 0 });

    updateNavbarTheme();

    const handleScroll = () => {
      updateNavbarTheme();

      if (menuOpenRef.current) {
        clearTimeout(scrollStopTimer);
        showNavbar();
        return;
      }

      setActiveDropdown(null);

      hideNavbar();

      clearTimeout(scrollStopTimer);

      scrollStopTimer = setTimeout(() => {
        showNavbar();
        scrollStopTimer = null;
      }, SCROLL_STOP_DELAY);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);

      clearTimeout(scrollStopTimer);
      clearTimeout(dropdownTimerRef.current);

      gsap.killTweensOf(navbar);
    };
  }, [location.pathname]);

  /* =========================================
     DESKTOP MEGA MENU ANIMATION
  ========================================= */

  useLayoutEffect(() => {
    if (
      !activeDropdown ||
      activeDropdown.startsWith("mobile-")
    ) {
      return;
    }

    const cards = document.querySelectorAll(
      ".tcasw-mega-menu.is-open .tcasw-mega-card"
    );

    gsap.fromTo(
      cards,
      {
        y: 18,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: 0.45,
        stagger: 0.07,
        ease: "power3.out",
        clearProps: "transform",
      }
    );
  }, [activeDropdown]);

  /* =========================================
     DESKTOP MEGA MENU
  ========================================= */

  const renderMegaMenu = (
    type,
    title,
    subtitle,
    links
  ) => {
    const isOpen = activeDropdown === type;

    return (
      <div
        className={`tcasw-mega-menu ${type === "departments" ? "is-departments" : "is-management"} ${
          isOpen ? "is-open" : ""
        }`}
        onMouseEnter={() => openDropdown(type)}
        onMouseLeave={closeDropdownWithDelay}
        aria-hidden={!isOpen}
        inert={!isOpen}
      >
        <div className="tcasw-mega-heading">
          <div>
            <span className="tcasw-mega-eyebrow">
              EXPLORE TCASW
            </span>

            <h3>{title}</h3>
            <p>{subtitle}</p>
          </div>
        </div>

        <div className="tcasw-mega-card-grid">
          {links.map((item, index) => (
            <NavLink
              key={item.path}
              to={item.path}
              className="tcasw-mega-card"
              onClick={closeMenu}
              tabIndex={isOpen ? 0 : -1}
              style={{
                "--card-image": `url("${item.image}")`,
                "--card-index": index,
              }}
            >
              <div className="tcasw-mega-card-image">
                {renderMenuMedia(item, "tcasw-mega-card-photo")}
                <div className="tcasw-mega-card-shade" />

                {/* <span className="tcasw-mega-card-arrow">
                  <ArrowUpRight
                    size={18}
                    weight="regular"
                  />
                </span> */}

                <div className="tcasw-mega-card-content">
                  <span>
                    {item.description}
                  </span>

                  <h4>{item.name}</h4>
                </div>

                <div className="tcasw-mega-progress">
                  <span />
                </div>
              </div>
            </NavLink>
          ))}
        </div>
      </div>
    );
  };

  /* =========================================
     MOBILE PROFILE FEATURE CARD
  ========================================= */

  const renderMobileProfileCard = (item) => {
    if (!item) return null;

    return (
      <div className="tcasw-mobile-profile-card">
        <Link
          to={item.path}
          className="tcasw-mobile-profile-card-link"
          onClick={closeMenu}
        >
          <div className="tcasw-mobile-profile-image">
            {renderMenuMedia(item, "tcasw-mobile-profile-photo")}
            <div className="tcasw-mobile-profile-overlay" />

            <span className="tcasw-mobile-profile-eyebrow">
              {item.eyebrow}
            </span>

            <div className="tcasw-mobile-profile-image-heading">
              <h3>{item.name}</h3>
              <span>{item.description}</span>
            </div>

            {/* <span className="tcasw-mobile-profile-arrow">
              <ArrowUpRight size={20} />
            </span> */}
          </div>

          <div className="tcasw-mobile-profile-content">
            <h4>{item.subtitle || item.name}</h4>

            <p>{item.details}</p>

            <span className="tcasw-mobile-profile-cta">
              EXPLORE PROFILE
              <ArrowUpRight size={16} />
            </span>
          </div>
        </Link>
      </div>
    );
  };

  /* =========================================
     MOBILE ACCORDION
  ========================================= */

  const renderMobileAccordion = (
    type,
    title,
    links
  ) => {
    const isOpen = activeDropdown === type;
    const selectedItem = mobileSelectedItems[type];

    return (
      <div
        className={`tcasw-mobile-dropdown ${
          isOpen ? "is-open" : ""
        }`}
      >
        <button
          type="button"
          className="tcasw-mobile-link tcasw-mobile-dropdown-trigger"
          onClick={() => toggleDropdown(type)}
          aria-expanded={isOpen}
          aria-controls={`${type}-submenu`}
        >
          <span>{title}</span>

          <CaretDown
            className="tcasw-mobile-dropdown-icon"
            size={22}
            weight="regular"
          />
        </button>

        <div
          id={`${type}-submenu`}
          className="tcasw-mobile-submenu-wrap"
          aria-hidden={!isOpen}
          inert={!isOpen}
        >
          <div className="tcasw-mobile-submenu-inner">
            <div className="tcasw-mobile-submenu">
              {links.map((item, index) => {
                const isSelected =
                  selectedItem?.path === item.path;

                return (
                  <button
                    key={item.path}
                    type="button"
                    className={`tcasw-mobile-submenu-link ${
                      isSelected ? "is-selected" : ""
                    }`}
                    onClick={() =>
                      selectMobileItem(type, item)
                    }
                    aria-expanded={isSelected}
                    style={{
                      "--mobile-item-index": index,
                    }}
                  >
                    <span className="tcasw-mobile-submenu-index">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="tcasw-mobile-submenu-name">
                      {item.name}
                    </span>

                    <ArrowUpRight
                      size={18}
                      className="tcasw-mobile-submenu-arrow"
                    />
                  </button>
                );
              })}
            </div>

            <div
              className={`tcasw-mobile-profile-card-container ${
                selectedItem ? "has-selection" : ""
              }`}
            >
              {renderMobileProfileCard(selectedItem)}
            </div>
          </div>
        </div>
      </div>
    );
  };

  /* =========================================
     MAIN RENDER
  ========================================= */

  return (
    <>
      {/* DESKTOP BACKDROP */}

      <div
        className={`tcasw-nav-backdrop ${
          activeDropdown &&
          !activeDropdown.startsWith("mobile-")
            ? "is-visible"
            : ""
        }`}
        onClick={() => setActiveDropdown(null)}
        aria-hidden="true"
      />

      <nav
        ref={navbarRef}
        className={`tcasw-navbar is-transparent ${
          menuOpen ? "menu-open" : ""
        } ${activeDropdown ? "has-mega-open" : ""}`}
      >
        <div className="tcasw-navbar-container">
          {/* COLLEGE BRAND */}

          <Link
            to="/"
            className="tcasw-navbar-brand"
            onClick={closeMenu}
          >
            <span className="tcasw-navbar-brand-full">
              THIRAVIUM COLLEGE OF ARTS AND SCIENCE FOR WOMEN
            </span>

            <span className="tcasw-navbar-brand-short">
              TCASW
            </span>
          </Link>

          {/* DESKTOP NAVIGATION */}

          <div className="tcasw-navbar-navigation">
            <NavLink
              to="/"
              className="tcasw-nav-link"
              onClick={closeMenu}
            >
              Home
            </NavLink>

            <NavLink
              to="/about"
              className="tcasw-nav-link"
              onClick={closeMenu}
            >
              About
            </NavLink>

            <div
              className="tcasw-nav-dropdown"
              onMouseEnter={() =>
                openDropdown("management")
              }
              onMouseLeave={closeDropdownWithDelay}
            >
              <button
                type="button"
                className={`tcasw-nav-link tcasw-dropdown-trigger ${
                  activeDropdown === "management"
                    ? "active"
                    : ""
                }`}
                onClick={() =>
                  toggleDropdown("management")
                }
                aria-expanded={
                  activeDropdown === "management"
                }
              >
                Management
                <CaretDown size={15} />
              </button>
            </div>

            <div
              className="tcasw-nav-dropdown"
              onMouseEnter={() =>
                openDropdown("departments")
              }
              onMouseLeave={closeDropdownWithDelay}
            >
              <button
                type="button"
                className={`tcasw-nav-link tcasw-dropdown-trigger ${
                  activeDropdown === "departments"
                    ? "active"
                    : ""
                }`}
                onClick={() =>
                  toggleDropdown("departments")
                }
                aria-expanded={
                  activeDropdown === "departments"
                }
              >
                Departments
                <CaretDown size={15} />
              </button>
            </div>

            <NavLink
              to="/gallery"
              className="tcasw-nav-link"
              onClick={closeMenu}
            >
              Gallery
            </NavLink>

            <NavLink
              to="/login"
              className="tcasw-nav-login"
              onClick={closeMenu}
            >
              Login
            </NavLink>
          </div>

          {/* MOBILE TOGGLE */}

          <button
            type="button"
            className="tcasw-navbar-toggle"
            onClick={toggleMenu}
            aria-label={
              menuOpen
                ? "Close navigation"
                : "Open navigation"
            }
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <X size={27} weight="regular" />
            ) : (
              <List size={27} weight="regular" />
            )}
          </button>
        </div>

        {/* DESKTOP MEGA MENUS */}

        {renderMegaMenu(
          "management",
          "Our Management",
          "Meet the leadership guiding our institution.",
          managementLinks
        )}

        {renderMegaMenu(
          "departments",
          "Our Departments",
          "Explore our academic departments and learning spaces.",
          departmentLinks
        )}

        {/* MOBILE NAVIGATION */}

        <div
          className={`tcasw-mobile-navigation ${
            menuOpen ? "is-open" : ""
          }`}
          aria-hidden={!menuOpen}
          inert={!menuOpen}
        >
          <div className="tcasw-mobile-navigation-inner">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `tcasw-mobile-link ${
                  isActive ? "is-active" : ""
                }`
              }
              onClick={closeMenu}
              tabIndex={menuOpen ? 0 : -1}
            >
              <span>Home</span>
              <ArrowUpRight size={19} />
            </NavLink>

            <NavLink
              to="/about"
              className={({ isActive }) =>
                `tcasw-mobile-link ${
                  isActive ? "is-active" : ""
                }`
              }
              onClick={closeMenu}
              tabIndex={menuOpen ? 0 : -1}
            >
              <span>About</span>
              <ArrowUpRight size={19} />
            </NavLink>

            {renderMobileAccordion(
              "mobile-management",
              "Management",
              managementLinks
            )}

            {renderMobileAccordion(
              "mobile-departments",
              "Departments",
              departmentLinks
            )}

            <NavLink
              to="/gallery"
              className={({ isActive }) =>
                `tcasw-mobile-link ${
                  isActive ? "is-active" : ""
                }`
              }
              onClick={closeMenu}
              tabIndex={menuOpen ? 0 : -1}
            >
              <span>Gallery</span>
              <ArrowUpRight size={19} />
            </NavLink>

            <NavLink
              to="/login"
              className={({ isActive }) =>
                `tcasw-mobile-link ${
                  isActive ? "is-active" : ""
                }`
              }
              onClick={closeMenu}
              tabIndex={menuOpen ? 0 : -1}
            >
              <span>Login</span>
              <ArrowUpRight size={19} />
            </NavLink>

            {/* MOBILE FOOTER */}

            <div className="tcasw-mobile-footer">
              <a
                href="mailto:info@tcasw.edu.in"
                className="tcasw-mobile-footer-email"
              >
                EMAIL US
                <ArrowUpRight size={15} />
              </a>

              <div className="tcasw-mobile-footer-bottom">
                <span>
                  © {new Date().getFullYear()} TCASW
                </span>
                <span>THIRAVIUM COLLEGE</span>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
