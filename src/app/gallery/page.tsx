import { pageMetadata } from "@/lib/metadata";
import { galleryCategories, type GalleryPhoto } from "@/lib/gallery";
import { LightboxPhoto, LightboxProvider } from "./Lightbox";
import styles from "./gallery.module.css";

export const metadata = pageMetadata({
  title: "Project Gallery: Kitchens, Bathrooms & Living Rooms",
  description:
    "Photos of kitchen, bathroom and living room remodels completed by IBA Construction in San Diego.",
  path: "/gallery",
});

// Group photos into sets of [big, small, small].
function chunk(photos: GalleryPhoto[]) {
  const sets: GalleryPhoto[][] = [];
  for (let i = 0; i < photos.length; i += 3) sets.push(photos.slice(i, i + 3));
  return sets;
}

export default function Gallery() {
  return (
    <LightboxProvider>
      <div className={styles.mainContainer}>
        <h1 className={styles.heading}>Our Work</h1>

        {galleryCategories.map(({ name, photos }) => (
          <div className={styles.categoryBlock} key={name}>
            <h1 className={styles.categoryBlockTitle}>{name}</h1>
            <div className={styles.scrollRow}>
              {chunk(photos).map(([big, small1, small2]) => (
                <div className={styles.imageSection} key={big.src}>
                  <LightboxPhoto
                    photo={big}
                    className={styles.bigImage}
                    width={1200}
                    height={900}
                  />
                  <div className={styles.rightColumn}>
                    {small1 && (
                      <LightboxPhoto photo={small1} width={600} height={450} />
                    )}
                    {small2 && (
                      <LightboxPhoto photo={small2} width={600} height={450} />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </LightboxProvider>
  );
}
