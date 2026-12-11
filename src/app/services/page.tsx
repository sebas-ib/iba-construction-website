import { pageMetadata } from "@/lib/metadata";
import styles from "./services.module.css";
import Image from "next/image";
import Hero from "@/components/Hero";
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
    <div className={styles.servicesPage}>
      {/* Hero Section */}
      <Hero
        image="/assets/pictures/pp-home.jpg"
        alt="Modern home build"
        title="Our Services"
        text="We offer a full range of professional construction services tailored to meet your unique vision and needs."
        className={styles.heroSpacing}
        centerOnMobile
      />

      {/* Service Sections */}
      <div className={styles.servicesWrapper}>
        {services.map((service, i) => {
          // Sections alternate: image side flips, and every other one is shaded.
          const classes = [
            styles.serviceBlock,
            i % 2 === 1 && styles.reverse,
            i % 2 === 0 && styles.shaded,
          ]
            .filter(Boolean)
            .join(" ");
          return (
            <div className={classes} id={service.id} key={service.id}>
              <div className={styles.serviceText}>
                <h2>{service.title}</h2>
                <p>
                  <i>{service.tagline}</i>
                </p>
                <p>{service.description}</p>
                <p>
                  <i>{service.closing}</i>
                </p>
              </div>
              <div className={styles.serviceImage}>
                <Image
                  src={service.image.src}
                  alt={service.image.alt}
                  width={1400}
                  height={900}
                />
              </div>
            </div>
          );
        })}
      </div>
      {/* Contact CTA */}
      <ContactCTA />
    </div>
  );
}
