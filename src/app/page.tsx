import styles from "./home.module.css";
import { pageMetadata } from "@/lib/metadata";
import Image from "next/image";
import Hero from "@/components/Hero";
import { services } from "@/lib/services";
import Link from "next/link";

export const metadata = pageMetadata({
  title: "IBA Construction | General Contractor in San Diego",
  description:
    "Licensed San Diego general contractor for new construction, home additions, kitchen and bathroom remodeling, and water damage repairs. Get a quote today.",
  path: "/",
  absoluteTitle: true,
});

export default function Home() {
  return (
    <div>
      <Hero
        image="/assets/pictures/living_room.jpg"
        alt="Living room"
        title="Excellence in Every Build"
        text="Innovative designs, meticulous craftsmanship, and unmatched quality."
      />

      <div className={styles.services}>
        <h4>What We Do?</h4>
        <h1>Our Services</h1>

        <div className={styles.serviceContainer}>
          {services.map((service) => (
            <div className={styles.serviceItem} key={service.id}>
              <Image
                src={service.homeImage.src}
                alt={service.homeImage.alt}
                className={styles.serviceImg}
                width={1200}
                height={800}
              />
              <div className={styles.serviceInfo}>
                <h4>{service.title}</h4>
                <p>{service.summary}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.areaSection}>
        <div className={styles.areaLeft}>
          <h1>Our Service Area</h1>
          <p>
            IBA Construction is a trusted, licensed, and insured general
            contractor dedicated to transforming homes with expert renovations
            and remodeling. Based in San Diego, we proudly serve the city and
            surrounding communities, delivering quality craftsmanship and
            personalized service tailored to each project.
          </p>
        </div>

        <div className={styles.areaRight}>
          <Image
            src="/assets/pictures/san-diego.jpg"
            alt="san diego skyline"
            className={styles.serviceImg}
            width={1200}
            height={800}
          />
        </div>
      </div>

      <div className={styles.buildSection}>
        <div className={styles.areaRight}>
          <h1>Ready to Build With Us?</h1>
          <p>
            Every great project starts with an idea. Whether you&apos;re
            building a new home, expanding your space, or creating something
            entirely unique, we&apos;re here to turn your vision into reality.
            Let&apos;s build something incredible together.
          </p>
          <div className={styles.contactButton}>
            <Link href="/contact">Contact</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
