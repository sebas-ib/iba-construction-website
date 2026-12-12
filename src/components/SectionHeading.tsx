import styles from "./SectionHeading.module.css";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  intro?: React.ReactNode;
  align?: "center" | "left";
  id?: string;
};

// Label + title (+ optional intro) used at the top of every section, so
// headings look and nest the same way on every page.
export default function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "center",
  id,
}: SectionHeadingProps) {
  return (
    <div className={`${styles.heading} ${align === "left" ? styles.left : ""}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className="section-title" id={id}>
        {title}
      </h2>
      {intro && <p className={`lead ${styles.intro}`}>{intro}</p>}
    </div>
  );
}
