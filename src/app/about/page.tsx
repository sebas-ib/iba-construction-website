import { pageMetadata } from "@/lib/metadata";
import styles from "./about.module.css";
import Image from "next/image";
import Hero from "@/components/Hero";
import ContactCTA from "@/components/ContactCTA";

export const metadata = pageMetadata({
  title: "About Us",
  description:
    "Meet IBA Construction, a licensed and insured San Diego general contractor known for quality craftsmanship, integrity and client-focused service.",
  path: "/about",
});

export default function About() {
  return (
    <div>
      {/* Hero Section */}
      <Hero
        image="/assets/pictures/new_construction.jpg"
        alt="New construction framing"
        title="About Us"
        text="We are a team of skilled professionals dedicated to providing top-quality construction services."
      />

      {/* Our Story */}
      <div className={styles.ourStory}>
        <h4>Our Story</h4>
        <h1>Who We Are</h1>
        <div className={styles.storyContainer}>
          <div className={styles.leftSide}>
            <p>
              IBA Construction was founded with a commitment to delivering
              high-quality, dependable construction services that truly make a
              difference. As a licensed general contractor, we bring years of
              industry expertise to every project—earning a reputation for
              precision, reliability, and client-focused service. Our team is
              driven by a passion for turning visions into reality, building
              functional and beautiful spaces that our clients are proud to call
              their own.
            </p>
          </div>
          <div className={styles.rightSide}>
            <Image
              src="/assets/pictures/outdoor_painting.jpeg"
              alt="Exterior painting in progress"
              className={styles.sectionImage}
              width={1200}
              height={800}
            />
          </div>
        </div>
      </div>

      {/* Our Values */}
      <div className={styles.ourValues}>
        <h4>Our Values</h4>
        <h1>What We Stand For</h1>
        <div className={styles.ourValuesBox}>
          <div className={styles.valuesContainer}>
            <div className={styles.valueItem}>
              <Image
                src="/assets/icons/integrity.png"
                alt="Integrity"
                className={styles.iconImage}
                width={80}
                height={80}
              />
              <h4>Integrity</h4>
              <p>We maintain honesty and transparency in everything we do.</p>
            </div>
            <div className={styles.valueItem}>
              <Image
                src="/assets/icons/quality.png"
                alt="Quality"
                className={styles.iconImage}
                width={80}
                height={80}
              />
              <h4>Quality</h4>
              <p>
                We take pride in delivering only the highest quality
                craftsmanship.
              </p>
            </div>
            <div className={styles.valueItem}>
              <Image
                src="/assets/icons/satisfaction.png"
                alt="Customer Satisfaction"
                className={styles.iconImage}
                width={80}
                height={80}
              />
              <h4>Customer Satisfaction</h4>
              <p>
                Our goal is to exceed our client&apos;s expectations in every
                project.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Contact CTA */}
      <ContactCTA />
    </div>
  );
}
