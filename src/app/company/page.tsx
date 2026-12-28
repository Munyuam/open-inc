import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { PageBanner } from "@/components/PageBanner";
import { Reveal } from "@/components/Reveal";
import { CompanyIllustration } from "@/components/illustrations/SiteIllustrations";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Company",
  description: "About Open and the companies we operate.",
};

export default function CompanyPage() {
  return (
    <>
      <Header current="/company" />
      <main id="main" tabIndex={-1}>
        <PageBanner
          title="About Open"
          lead="Open builds and operates software products. We write decisions in plain words, show working steps early and stay responsible after launch."
          actions={
            <>
              <Link href="/products" className="primaryAction">
                See our products
              </Link>
              <Link href="/contact" className="buttonOutline">
                Get in touch
              </Link>
            </>
          }
        />

        <section id="about" className="band bandWhite" aria-labelledby="about-heading">
          <div className="container">
            <Reveal>
              <div className={styles.aboutGrid}>
                <div className={styles.aboutCopy}>
                  <span className="eyebrow">Who we are</span>
                  <h2 id="about-heading" className={styles.title}>
                    An organisation built on clarity
                  </h2>
                  <p>
                    Decisions are written in plain words so the people affected by
                    them can read and challenge them before code is committed.
                    Work is shown in small, tested steps, so direction can be
                    corrected while changes are still easy to make.
                  </p>
                  <p>
                    Accessibility, clear labels and keyboard access are part of
                    the specification from the start, and we stay available for
                    fault fixing and steady improvement after a product is in
                    use.
                  </p>
                  <p>
                    <span className="placeholder">[Founding year and leadership to be supplied]</span> Located in Blantyre, Malawi.
                  </p>
                </div>
                <div className={styles.aboutMedia}>
                  <CompanyIllustration
                    className={`visual ${styles.mediaImage}`}
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="subsidiaries" className="band bandSand" aria-labelledby="subsidiaries-heading">
          <div className="container">
            <Reveal>
              <span className="badge">Subsidiaries</span>
              <h2 id="subsidiaries-heading" className={styles.title}>
                One company, different subsidiaries
              </h2>
              <div className={styles.subsidiary}>
                <p>
                  Open is one company with different subsidiaries. Names,
                  leadership and operating details are marked as placeholders
                  until they are supplied.
                </p>
                <p>
                  <span className="placeholder">[Subsidiary details to be supplied]</span>
                </p>
                <Link href="/subsidiaries" className="secondaryLink">
                  See the company structure
                </Link>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
    </>
  );
}
