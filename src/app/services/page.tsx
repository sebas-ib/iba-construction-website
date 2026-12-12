import { pageMetadata } from "@/lib/metadata";
import styles from "./services.module.css";
import Hero from "@/components/Hero";
import MediaSplit from "@/components/MediaSplit";
import ContactCTA from "@/components/ContactCTA";
import { services } from "@/lib/services";

export const metadata = pageMetadata({
  title: "Construction & Remodeling Services in San Diego",
  description:
    "New home construction, room additions, kitchen and bathroom remodeling, and water damage repairs across San Diego, from design and permits to final finishes.",
  path: "/services",
});

export default function Services() {
  return (
    <>
      <Hero
        image="/assets/pictures/pp-home.jpg"
        alt="Modern two-story home with a landscaped patio"
        title="Our Services"
        text="We offer a full range of professional construction services tailored to meet your unique vision and needs."
      />

      {services.map((service, i) => (
        // Sections alternate: shaded background and photo side flip.
        <section
          key={service.id}
          id={service.id}
          className={`section ${i % 2 === 0 ? "section-shaded" : ""}`}
        >
          <div className="container">
            <MediaSplit image={service.image} reverse={i % 2 === 1}>
              <span className="eyebrow">
                Service {String(i + 1).padStart(2, "0")}
              </span>
              <h2 className="section-title">{service.title}</h2>
              <p className={styles.tagline}>{service.tagline}</p>
              <p>{service.description}</p>
              <p className={styles.closing}>{service.closing}</p>
            </MediaSplit>
          </div>
        </section>
      ))}

      <ContactCTA />
    </>
  );
}
