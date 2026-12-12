import Link from "next/link";
import styles from "./ContactCTA.module.css";

type ContactCTAProps = {
  title?: string;
  text?: string;
  buttonLabel?: string;
};

// "Contact Us" band at the bottom of content pages.
export default function ContactCTA({
  title = "Contact Us",
  text = "Interested in working with us? We'd love to hear from you. Get in touch with us today, and let's build something great together!",
  buttonLabel = "Get in Touch",
}: ContactCTAProps) {
  return (
    <section className={`section section-shaded ${styles.cta}`}>
      <div className="container">
        <span className="eyebrow">Let&apos;s talk</span>
        <h2 className="section-title">{title}</h2>
        <p className={`lead ${styles.text}`}>{text}</p>
        <Link href="/contact" className="btn">
          {buttonLabel}
        </Link>
      </div>
    </section>
  );
}
