import Image from "next/image";
import styles from "./Hero.module.css";

type HeroProps = {
  image: string;
  alt: string;
  title: string;
  text: string;
  // Center the title card's text on small screens.
  centerOnMobile?: boolean;
  // Extra class for page-specific spacing.
  className?: string;
};

// Full-width photo with a frosted title card, used at the top of main pages.
export default function Hero({
  image,
  alt,
  title,
  text,
  centerOnMobile = false,
  className,
}: HeroProps) {
  return (
    <div className={[styles.hero, className].filter(Boolean).join(" ")}>
      <Image src={image} alt={alt} width={1920} height={1080} priority />
      <div
        className={[styles.card, centerOnMobile && styles.centerOnMobile]
          .filter(Boolean)
          .join(" ")}
      >
        <h1 className={styles.title}>{title}</h1>
        <p>{text}</p>
      </div>
    </div>
  );
}
