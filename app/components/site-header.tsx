"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const navigation = [
  { label: "Home", href: "#home" },
  {
    label: "Company",
    items: [
      { label: "About Us", href: "#who-we-are" },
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

  return (
    <header className={`site-header${isHeaderHidden ? " site-header--hidden" : ""}`}>
      <a className="site-header__logo" href="#home" aria-label="3QNextGen home">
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
                  setOpenSubmenu(item.label);
                }
              }}
              onPointerLeave={(event) => {
                if (item.items && event.pointerType === "mouse") {
                  setOpenSubmenu((current) =>
                    current === item.label ? null : current,
                  );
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
                  onClick={closeMenu}
                >
                  {item.label}
                </a>
              )}
            </li>
          ))}
        </ul>
        <a
          className="site-nav__contact site-nav__contact--mobile"
          href="#contact"
          onClick={closeMenu}
        >
          Contact Us
        </a>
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
