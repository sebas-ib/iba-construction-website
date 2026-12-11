"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "./Navbar.module.css";
import { navLinks } from "@/lib/nav";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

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
          <Link href="/contact">CONTACT</Link>
        </div>

        {/* Hamburger Menu */}
        <div className={styles.hamburgerMenu}>
          <div
            className={`${styles.hamburgerIcon} ${
              isMenuOpen ? styles.open : ""
            }`}
            onClick={toggleMenu}
          >
            <span></span>
            <span></span>
            <span></span>
            <span></span>
          </div>
          <ul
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
    </nav>
  );
}

export default Navbar;
