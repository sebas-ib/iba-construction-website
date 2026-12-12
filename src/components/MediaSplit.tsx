import Image from "next/image";
import styles from "./MediaSplit.module.css";

type MediaSplitProps = {
  image: { src: string; alt: string };
  // Put the photo on the left instead of the right (on wide screens).
  reverse?: boolean;
  children: React.ReactNode;
};

// Text beside a photo. On phones the photo stacks above the text.
export default function MediaSplit({
  image,
  reverse = false,
  children,
}: MediaSplitProps) {
  return (
    <div className={`${styles.split} ${reverse ? styles.reverse : ""}`}>
      <div className={styles.text}>{children}</div>
      <div className={styles.media}>
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(max-width: 900px) 100vw, 600px"
        />
      </div>
    </div>
  );
}
