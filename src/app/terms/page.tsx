import { pageMetadata } from "@/lib/metadata";
import Hero from "@/components/Hero";

import styles from "../legal.module.css";

export const metadata = pageMetadata({
  title: "Terms of Service",
  description:
    "The terms that apply when you use the IBA Construction website.",
  path: "/terms",
});

export default function TermsOfService() {
  return (
    <>
      <Hero
        image="/assets/pictures/night-picture.jpg"
        alt="Elegant modern home at dusk"
        title="Terms of Service"
        text="Know your rights and responsibilities when using our site. Clear expectations that keep your experience smooth and secure."
      />

      <section className="section section-shaded">
        <div className="container">
          <div className={styles.legalContent}>
            <h2>Effective Date: March 28, 2025</h2>

            <h3>1. Use of the Website</h3>
            <p>
              This website provides general information about IBA Construction
              and our services. You agree not to misuse this website or submit
              false or misleading information through our contact form.
            </p>

            <h3>2. Intellectual Property</h3>
            <p>
              All content on this website, including text, images, logos, and
              layout, is the property of IBA Construction and may not be copied,
              used, or reproduced without written permission.
            </p>

            <h3>3. Contact Form Submissions</h3>
            <p>
              By submitting your information via our contact form, you authorize
              us to contact you via phone or email. Submission does not
              constitute a service agreement or contract.
            </p>

            <h3>4. No Guarantees or Warranties</h3>
            <p>
              We strive to keep all information accurate and up to date, but we
              make no guarantees regarding the completeness or accuracy of
              content on this website. All information is provided &quot;as
              is.&quot;
            </p>

            <h3>5. Limitation of Liability</h3>
            <p>
              IBA Construction shall not be held liable for any direct,
              indirect, incidental, or consequential damages arising from your
              use of this website.
            </p>

            <h3>6. Changes to Terms</h3>
            <p>
              We reserve the right to update these Terms of Service at any time.
              Continued use of the website after updates constitutes your
              acceptance of the revised terms.
            </p>

            <h3>7. Contact Us</h3>
            <p>
              If you have questions regarding these terms, please contact us:
            </p>
            <p>
              IBA Construction
              <br />
              (858) 527-8989
              <br />
              ibaconstruction23@gmail.com
              <br />
              License #1092544
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
