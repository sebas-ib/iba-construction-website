import Image from "next/image";
import styles from "./Hero.module.css";

type HeroProps = {
  image: string;
  alt: string;
  title: string;
  text: string;
  // "large" for the home page, "compact" for every other page.
  size?: "large" | "compact";
};

// Photo banner with a frosted title card, at the top of every page.
export default function Hero({
  image,
  alt,
  title,
  text,
  size = "compact",
}: HeroProps) {
  return (
    <div className={`${styles.hero} ${styles[size]}`}>
      <Image src={image} alt={alt} fill priority sizes="90vw" />
      <div className={styles.card}>
        <h1 className={styles.title}>{title}</h1>
        <p>{text}</p>
      </div>
    </div>
  );
}
