import styles from "./Footer.module.css";
import Link from "next/link";
import { navLinks } from "@/lib/nav";
import { site } from "@/lib/site";

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles["footer-container"]}>
        {/* Business Info */}
        <div className={styles["footer-section"]}>
          <p className={styles["footer-name"]}>IBA Construction</p>
          <p>
            Licensed general contractor serving {site.city} and surrounding
            communities.
          </p>
          <p>
            <a href="tel:+18585278989">(858) 527-8989</a>
          </p>
          <p>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
          <p>License #{site.license}</p>
        </div>

        {/* Quick Links */}
        <div className={styles["footer-section"]}>
          <span className={styles["footer-heading"]}>Pages</span>
          <nav className={styles["nav-links"]} aria-label="Footer">
            {navLinks.map(({ href, label }) => (
              <Link key={href} href={href}>
                {label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Social Media */}
        <div className={styles["footer-section"]}>
          <span className={styles["footer-heading"]}>Follow us</span>
          <a href={site.instagram} aria-label="Instagram">
            Instagram
          </a>
        </div>
      </div>

      {/* Legal Info */}
      <div className={styles["legal-info"]}>
        <p>
          © {new Date().getFullYear()} IBA Construction. All rights reserved.
        </p>
        <nav className={styles["legal-links"]} aria-label="Legal">
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/terms">Terms of Service</Link>
        </nav>
      </div>
    </footer>
  );
}

export default Footer;
