import styles from "./home.module.css";
import { pageMetadata } from "@/lib/metadata";
import Image from "next/image";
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
      <div className={styles.heroSection}>
        <Image
          src="/assets/pictures/living_room.jpg"
          alt="Living room"
          width={1920}
          height={1080}
          priority
        />

        <div className={styles.titleCard}>
          <h1 className={styles.header}>Excellence in Every Build</h1>
          <p>
            Innovative designs, meticulous craftsmanship, and unmatched quality.
          </p>
        </div>
      </div>

      <div className={styles.services}>
        <h4>What We Do?</h4>
        <h1>Our Services</h1>

        <div className={styles.serviceContainer}>
          <div className={styles.serviceItem}>
            <Image
              src="/assets/pictures/night-picture.jpg"
              alt="New Construction"
              className={styles.serviceImg}
              width={1200}
              height={800}
            />
            <div className={styles.serviceInfo}>
              <h4>New Construction</h4>
              <p>Building your dream from the ground up.</p>
            </div>
          </div>

          <div className={styles.serviceItem}>
            <Image
              src="/assets/pictures/remodeling.jpg"
              alt="Additions"
              className={styles.serviceImg}
              width={1200}
              height={800}
            />
            <div className={styles.serviceInfo}>
              <h4>Additions</h4>
              <p>Expanding your space to meet your growing needs.</p>
            </div>
          </div>

          <div className={styles.serviceItem}>
            <Image
              src="/assets/pictures/outdoor_remodeling.jpeg"
              alt="Remodeling"
              className={styles.serviceImg}
              width={1200}
              height={800}
            />
            <div className={styles.serviceInfo}>
              <h4>Remodeling</h4>
              <p>Updating and refreshing your existing space.</p>
            </div>
          </div>

          <div className={styles.serviceItem}>
            <Image
              src="/assets/pictures/water-damage.jpg"
              alt="Water Damage Repairs"
              className={styles.serviceImg}
              width={1200}
              height={800}
            />
            <div className={styles.serviceInfo}>
              <h4>Water Damage Repairs</h4>
              <p>Restoring your property after water damage.</p>
            </div>
          </div>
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
