import Link from "next/link";
import styles from "./ContactCTA.module.css";

type ContactCTAProps = {
  title?: string;
  text?: string;
  buttonLabel?: string;
};

// "Contact Us" band shown near the bottom of content pages.
export default function ContactCTA({
  title = "Contact Us",
  text = "Interested in working with us? We'd love to hear from you. Get in touch with us today, and let's build something great together!",
  buttonLabel = "Get in Touch",
}: ContactCTAProps) {
  return (
    <div className={styles.section}>
      <h1>{title}</h1>
      <p>{text}</p>
      <div className={styles.button}>
        <Link href="/contact">{buttonLabel}</Link>
      </div>
    </div>
  );
}
