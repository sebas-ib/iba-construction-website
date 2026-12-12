"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "./Navbar.module.css";
import { navLinks } from "@/lib/nav";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // Escape closes the mobile menu.
  useEffect(() => {
    if (!isMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isMenuOpen]);

  return (
    <nav className={styles.nav}>
      <div className={styles.logo}>
        <Link href="/">
          <Image
            src="/assets/icons/iba-logo-cropped.png"
            alt="IBA Construction home"
            className={`${styles.logoImage}`}
            width={200}
            height={60}
            priority
          />
        </Link>
      </div>

      {/* Desktop Navigation Links */}
      <ul className={`${styles.navLinks} ${styles.desktopNavLinks}`}>
        {navLinks.map(({ href, label }) => (
          <li key={href}>
            <Link href={href}>{label.toUpperCase()}</Link>
          </li>
        ))}
      </ul>

      <div className={styles.navRight}>
        <div className={styles.contactButton}>
          <Link href="/contact" className="btn btn-small">
            Contact
          </Link>
        </div>

        {/* Hamburger Menu */}
        <div className={styles.hamburgerMenu}>
          <button
            type="button"
            className={`${styles.hamburgerIcon} ${
              isMenuOpen ? styles.open : ""
            }`}
            onClick={toggleMenu}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          >
            <span aria-hidden="true"></span>
            <span aria-hidden="true"></span>
            <span aria-hidden="true"></span>
            <span aria-hidden="true"></span>
          </button>
          {/* The panel clips the menu while it waits off screen, so it
              doesn't make the page wider than the phone's screen. */}
          <div className={styles.menuPanel}>
            <ul
              id="mobile-menu"
              className={`${styles.hamburgerLinks} ${
                isMenuOpen ? styles.open : ""
              }`}
            >
              {navLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} onClick={toggleMenu}>
                    {label.toUpperCase()}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
