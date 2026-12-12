import styles from "./home.module.css";
import { pageMetadata } from "@/lib/metadata";
import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";
import MediaSplit from "@/components/MediaSplit";
import ContactCTA from "@/components/ContactCTA";
import { services } from "@/lib/services";

export const metadata = pageMetadata({
  title: "IBA Construction | General Contractor in San Diego",
  description:
    "Licensed San Diego general contractor for new construction, home additions, kitchen and bathroom remodeling, and water damage repairs. Get a quote today.",
  path: "/",
  absoluteTitle: true,
});

export default function Home() {
  return (
    <>
      <Hero
        size="large"
        image="/assets/pictures/living_room.jpg"
        alt="Living room with exposed wood ceiling beams and a brick fireplace"
        title="Excellence in Every Build"
        text="Innovative designs, meticulous craftsmanship, and unmatched quality."
      />

      <section className="section section-shaded">
        <div className="container">
          <SectionHeading eyebrow="What we do" title="Our Services" />
          <div className={styles.cards}>
            {services.map((service) => (
              <Link
                href={`/services#${service.id}`}
                className={styles.card}
                key={service.id}
              >
                <div className={styles.cardImage}>
                  <Image
                    src={service.homeImage.src}
                    alt={service.homeImage.alt}
                    fill
                    sizes="(max-width: 600px) 100vw, (max-width: 1100px) 50vw, 300px"
                  />
                </div>
                <div className={styles.cardBody}>
                  <h3>{service.title}</h3>
                  <p>{service.summary}</p>
                  <span className={styles.more}>Learn more →</span>
                </div>
              </Link>
            ))}
          </div>
          <div className={styles.actions}>
            <Link href="/services" className="btn btn-outline">
              View all services
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <MediaSplit
            image={{
              src: "/assets/pictures/san-diego.jpg",
              alt: "San Diego skyline across the bay at sunset",
            }}
          >
            <span className="eyebrow">Where we work</span>
            <h2 className="section-title">Our Service Area</h2>
            <p className={styles.splitText}>
              IBA Construction is a trusted, licensed, and insured general
              contractor dedicated to transforming homes with expert renovations
              and remodeling. Based in San Diego, we proudly serve the city and
              surrounding communities, delivering quality craftsmanship and
              personalized service tailored to each project.
            </p>
          </MediaSplit>
        </div>
      </section>

      <ContactCTA
        title="Ready to Build With Us?"
        text="Every great project starts with an idea. Whether you're building a new home, expanding your space, or creating something entirely unique, we're here to turn your vision into reality. Let's build something incredible together."
        buttonLabel="Contact Us"
      />
    </>
  );
}
