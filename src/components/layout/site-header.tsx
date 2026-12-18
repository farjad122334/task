"use client";

import Image from "next/image";

import { useEffect, useRef, useState, type MouseEvent } from "react";

const navigation = [
  { label: "Home", href: "/#home" },
  {
    label: "Company",
    items: [
      { label: "About Us", href: "/about" },
      { label: "Global Network", href: "#global-operations" },
    ],
  },
  { label: "Industries", href: "#who-we-serve" },
  {
    label: "Services",
    items: [
      { label: "Air & Sea Freight", href: "#shipping-methods" },
      { label: "Auto Spare Parts", href: "#who-we-serve" },
      { label: "Import & Export", href: "#trade-expertise" },
    ],
  },
  { label: "Blogs", href: "#faq" },
  { label: "RFQ", href: "#contact" },
];

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const [isHeaderHidden, setIsHeaderHidden] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);
  const hoverCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  function cancelSubmenuClose() {
    if (hoverCloseTimer.current) {
      clearTimeout(hoverCloseTimer.current);
      hoverCloseTimer.current = null;
    }
  }

  useEffect(
    () => () => {
      if (hoverCloseTimer.current) {
        clearTimeout(hoverCloseTimer.current);
      }
    },
    [],
  );

  useEffect(() => {
    let previousScrollY = window.scrollY;

    function handleScroll() {
      const currentScrollY = window.scrollY;
      const scrollDelta = currentScrollY - previousScrollY;

      if (isOpen) {
        setIsHeaderHidden(false);
      } else if (currentScrollY <= 60 || scrollDelta < -4) {
        setIsHeaderHidden(false);
      } else if (scrollDelta > 4) {
        setIsHeaderHidden(true);
      }

      previousScrollY = currentScrollY;
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isOpen]);

  function closeMenu() {
    setIsOpen(false);
    setOpenSubmenu(null);
  }

  function handleLogoClick(event: MouseEvent<HTMLAnchorElement>) {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    closeMenu();

    if (window.location.pathname !== "/") {
      return;
    }

    event.preventDefault();
    window.history.replaceState(
      null,
      "",
      window.location.pathname + window.location.search,
    );
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  }

  return (
    <header className={`site-header${isHeaderHidden ? " site-header--hidden" : ""}`}>
      <a className="site-header__logo" href="/" onClick={handleLogoClick} aria-label="3QNextGen home">
        <Image src="/images/logo.svg" alt="" width={100} height={100} priority />
      </a>
      <button
        className={`menu-toggle${isOpen ? " menu-toggle--open" : ""}`}
        type="button"
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        aria-controls="primary-navigation"
        onClick={() => {
          setIsOpen((open) => !open);
          setOpenSubmenu(null);
        }}
      >
        <span />
        <span />
        <span className="sr-only">Toggle menu</span>
      </button>
      <nav
        className={`site-nav${isOpen ? " site-nav--open" : ""}`}
        id="primary-navigation"
        aria-label="Main navigation"
      >
        <ul className="site-nav__list">
          {navigation.map((item) => (
            <li
              className="site-nav__item"
              key={item.label}
              onPointerEnter={(event) => {
                if (item.items && event.pointerType === "mouse") {
                  cancelSubmenuClose();
                  setOpenSubmenu(item.label);
                }
              }}
              onPointerLeave={(event) => {
                if (item.items && event.pointerType === "mouse") {
                  cancelSubmenuClose();
                  hoverCloseTimer.current = setTimeout(() => {
                    setOpenSubmenu((current) =>
                      current === item.label ? null : current,
                    );
                    hoverCloseTimer.current = null;
                  }, 150);
                }
              }}
            >
              {item.items ? (
                <>
                  <button
                    className="site-nav__trigger"
                    type="button"
                    aria-expanded={openSubmenu === item.label}
                    onClick={() => {
                      if (window.matchMedia("(hover: hover)").matches) {
                        setOpenSubmenu(item.label);
                      } else {
                        setOpenSubmenu((current) =>
                          current === item.label ? null : item.label,
                        );
                      }
                    }}
                  >
                    {item.label}
                    <span className="site-nav__chevron" aria-hidden="true" />
                  </button>
                  {openSubmenu === item.label && (
                    <ul className="site-nav__submenu">
                      {item.items.map((subitem) => (
                        <li key={subitem.href}>
                          <a href={subitem.href} onClick={closeMenu}>
                            {subitem.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </>
              ) : (
                <a
                  className={`site-nav__link${item.label === "Home" ? " is-current" : ""}`}
                  href={item.href}
                  onClick={() => {
                    closeMenu();
                    if (item.label === "Home" && window.location.pathname !== "/") {
                      return;
                    }
                    if (item.label === "Home" && window.location.pathname === "/") {
                      window.history.replaceState(null, "", "/");
                      window.scrollTo({
                        top: 0,
                        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                          ? "auto"
                          : "smooth",
                      });
                    }
                  }}
                >
                  {item.label}
                </a>
              )}
            </li>
          ))}
        </ul>
        <div className="site-nav__footer">
          <a
            className="site-nav__contact site-nav__contact--mobile"
            href="#contact"
            onClick={closeMenu}
          >
            Contact Us
          </a>
          <p className="site-nav__tagline">
            Global Logistics &amp; Auto Parts Supply Partner
          </p>
        </div>
      </nav>
      <a
        className="site-nav__contact site-nav__contact--desktop"
        href="#contact"
        onClick={closeMenu}
      >
        Contact Us
      </a>
    </header>
  );
}
