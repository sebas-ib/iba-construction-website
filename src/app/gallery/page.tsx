import { pageMetadata } from "@/lib/metadata";
import { galleryCategories } from "@/lib/gallery";
import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";
import ContactCTA from "@/components/ContactCTA";
import { LightboxPhoto, LightboxProvider } from "./Lightbox";
import styles from "./gallery.module.css";

export const metadata = pageMetadata({
  title: "Project Gallery: Kitchens, Bathrooms & Living Rooms",
  description:
    "Photos of kitchen, bathroom and living room remodels completed by IBA Construction in San Diego.",
  path: "/gallery",
});

// Image widths the browser should pick from, matching the grid in
// gallery.module.css: the featured photo spans two of three columns on wide
// screens and the full width on phones; the rest span one column.
const FEATURED_SIZES =
  "(max-width: 700px) 100vw, (max-width: 1200px) 62vw, 740px";
const TILE_SIZES = "(max-width: 700px) 50vw, (max-width: 1200px) 31vw, 370px";

export default function Gallery() {
  return (
    <>
      <Hero
        image="/assets/pictures/kitchen.jpg"
        alt="Remodeled kitchen with white shaker cabinets and wood-look flooring"
        title="Our Work"
        text="A look at recent kitchen, bathroom and living room projects across San Diego."
      />

      <section className={styles.galleryIntro}>
        <div className="container">
          <SectionHeading
            eyebrow="Project gallery"
            title="Browse by Room"
            intro="Select any photo to see it full size, then use the arrows or swipe to step through."
          />
          <nav className={styles.categoryLinks} aria-label="Gallery categories">
            {galleryCategories.map(({ id, name, photos }) => (
              <a key={id} href={`#${id}`} className="btn btn-outline btn-small">
                {name}
                <span className={styles.count}>{photos.length}</span>
              </a>
            ))}
          </nav>
        </div>
      </section>

      <LightboxProvider categories={galleryCategories}>
        {galleryCategories.map(({ id, name, photos }, categoryIndex) => (
          <section
            key={id}
            id={id}
            className={`container ${styles.category}`}
            aria-labelledby={`${id}-heading`}
          >
            <div className={styles.categoryHead}>
              <h2 className="section-title" id={`${id}-heading`}>
                {name}
              </h2>
              <span className={styles.photoCount}>{photos.length} photos</span>
            </div>
            <div className={styles.grid}>
              {photos.map((photo, photoIndex) => (
                <LightboxPhoto
                  key={photo.src}
                  photo={photo}
                  categoryIndex={categoryIndex}
                  photoIndex={photoIndex}
                  className={
                    photoIndex === 0
                      ? `${styles.tile} ${styles.featured}`
                      : styles.tile
                  }
                  sizes={photoIndex === 0 ? FEATURED_SIZES : TILE_SIZES}
                />
              ))}
            </div>
          </section>
        ))}
      </LightboxProvider>

      <ContactCTA
        title="Have a project in mind?"
        text="Tell us what you're planning and we'll get back to you to talk it through."
      />
    </>
  );
}
