import { pageMetadata } from "@/lib/metadata";
import styles from "./about.module.css";
import Image from "next/image";
import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";
import MediaSplit from "@/components/MediaSplit";
import ContactCTA from "@/components/ContactCTA";

export const metadata = pageMetadata({
  title: "About Us",
  description:
    "Meet IBA Construction, a licensed and insured San Diego general contractor known for quality craftsmanship, integrity and client-focused service.",
  path: "/about",
});

const values = [
  {
    icon: "/assets/icons/integrity.png",
    title: "Integrity",
    text: "We maintain honesty and transparency in everything we do.",
  },
  {
    icon: "/assets/icons/quality.png",
    title: "Quality",
    text: "We take pride in delivering only the highest quality craftsmanship.",
  },
  {
    icon: "/assets/icons/satisfaction.png",
    title: "Customer Satisfaction",
    text: "Our goal is to exceed our client's expectations in every project.",
  },
];

export default function About() {
  return (
    <>
      <Hero
        image="/assets/pictures/new_construction.jpg"
        alt="Excavator clearing a lot at the start of a new construction project"
        title="About Us"
        text="We are a team of skilled professionals dedicated to providing top-quality construction services."
      />

      <section className="section section-shaded">
        <div className="container">
          <MediaSplit
            image={{
              src: "/assets/pictures/outdoor_painting.jpeg",
              alt: "IBA Construction painter spraying the exterior wall of a home",
            }}
          >
            <span className="eyebrow">Our story</span>
            <h2 className="section-title">Who We Are</h2>
            <p className={styles.storyText}>
              IBA Construction was founded with a commitment to delivering
              high-quality, dependable construction services that truly make a
              difference. As a licensed general contractor, we bring years of
              industry expertise to every project—earning a reputation for
              precision, reliability, and client-focused service.
            </p>
            <p>
              Our team is driven by a passion for turning visions into reality,
              building functional and beautiful spaces that our clients are
              proud to call their own.
            </p>
          </MediaSplit>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Our values" title="What We Stand For" />
          <div className={styles.values}>
            {values.map((value) => (
              <div className={styles.value} key={value.title}>
                <Image
                  src={value.icon}
                  alt=""
                  className={styles.icon}
                  width={64}
                  height={64}
                />
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
