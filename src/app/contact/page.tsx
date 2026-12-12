import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import Hero from "@/components/Hero";
import ContactForm from "./ContactForm";
import styles from "./contact.module.css";

export const metadata = pageMetadata({
  title: "Contact Us for a Quote",
  description:
    "Contact IBA Construction for a quote on new construction, additions, remodeling or water damage repairs in San Diego. Call (858) 527-8989 or send a message.",
  path: "/contact",
});

// Phone number as people read it, e.g. (858) 527-8989
const phoneDisplay = site.phone.replace(
  /^\+1-(\d{3})-(\d{3})-(\d{4})$/,
  "($1) $2-$3",
);

export default function Contact() {
  return (
    <>
      <Hero
        image="/assets/pictures/kitchen2.jpeg"
        alt="Renovated kitchen with white cabinets and a gas range"
        title="Contact Us"
        text="Have a question or a project in mind? We'd love to hear from you."
      />

      <section className="section section-shaded">
        <div className={`container ${styles.layout}`}>
          <div className={styles.info}>
            <span className="eyebrow">Get in touch</span>
            <h2 className="section-title">Let&apos;s Get in Touch</h2>
            <p className="lead">
              Whether you have a question or a project idea, feel free to drop a
              message. We will get back to you as soon as possible!
            </p>

            <dl className={styles.details}>
              <div>
                <dt>Phone</dt>
                <dd>
                  <a href={`tel:${site.phone.replace(/-/g, "")}`}>
                    {phoneDisplay}
                  </a>
                </dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </dd>
              </div>
              <div>
                <dt>Service area</dt>
                <dd>
                  {site.city}, {site.region} and surrounding communities
                </dd>
              </div>
              <div>
                <dt>License</dt>
                <dd>#{site.license}</dd>
              </div>
            </dl>
          </div>

          <div className={styles.formCard}>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
