import type { Metadata } from "next";
import Link from "next/link";
import { CompanyBoard } from "@/components/CompanyBoard";
import { Header } from "@/components/Header";
import { Logo } from "@/components/Logo";
import { OpenBuddy } from "@/components/OpenBuddy";
import {
  ApproachIllustration,
  CompanyIllustration,
  ContactIllustration,
  ExpertiseIllustration,
  ProductVisual,
} from "@/components/illustrations/SiteIllustrations";
import { Reveal } from "@/components/Reveal";
import { WorkRow } from "@/components/WorkRow";
import { products } from "@/lib/products";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Open — building digital products for people and teams",
  description:
    "Digital product design and delivery, applied to software that stays useful after launch.",
};

const capabilities = [
  {
    title: "Clear specifications",
    text: "The pattern is consistent: write down what matters before anyone builds it.",
  },
  {
    title: "Working software early",
    text: "Small, testable releases keep direction correctable while changes are still cheap to make.",
  },
  {
    title: "Support after launch",
    text: "We stay responsible for fixes, questions and steady improvement in daily use.",
  },
];

const recordRows = [
  {
    tag: "Company",
    name: "Open",
    detail: "Digital product design and delivery · Blantyre, Malawi",
  },
  {
    tag: "Live product",
    name: "Budgtr",
    detail: "Android · budgtr.openinc.site",
  },
  {
    tag: "Subsidiary",
    name: "OpenServers",
    detail: "Server infrastructure",
  },
  {
    tag: "Next slot",
    name: "Open for a teammate",
    detail: "Shared once confirmed",
  },
];

const recordFeatures = [
  {
    title: "Plain language, versioned",
    text: "One current record of products, platforms and subsidiary slots, written so a new team can pick it up without a meeting.",
  },
  {
    title: "Nothing invented",
    text: "Unconfirmed names, dates and focuses stay visibly marked until someone with authority supplies them.",
  },
  {
    title: "Built to be maintained",
    text: "Changes go into the record first, then onto the pages, so the site never drifts from what is actually shipped.",
  },
];

const faqs = [
  {
    question: "What does Open build?",
    answer:
      "Open designs, builds and supports digital products with a practical approach: clear specifications, working software early and responsibility after launch.",
  },
  {
    question: "Which product is live right now?",
    answer:
      "Budgtr is a budgeting app for Android. Visit budgtr.openinc.site for more details and to download the app.",
  },
  {
    question: "Can we work with Open on a new product?",
    answer:
      "Yes. Use the contact form to describe the problem, who will use it and any deadline or constraint. A person on the team reads what you send and replies with a clear next step.",
  },
];

export default function HomePage() {
  return (
    <>
      <Header current="/" />
      <main id="main" tabIndex={-1}>
        <section className={styles.hero} aria-labelledby="home-heading">
          <div className={`container ${styles.heroStage}`}>
            <div className={styles.tileCol} aria-hidden="true">
              <figure className={styles.tile}>
                <div className={styles.brandArt}>
                  <Logo size={64} />
                </div>
                <figcaption>Open</figcaption>
              </figure>
              <figure className={styles.tile}>
                <div className={styles.tileArt}>
                  <CompanyIllustration className="visual" />
                </div>
                <figcaption>Company</figcaption>
              </figure>
              <figure className={styles.tile}>
                <div className={styles.tileArt}>
                  <ContactIllustration className="visual" />
                </div>
                <figcaption>Contact</figcaption>
              </figure>
            </div>

            <div className={styles.heroInner}>
              <h1 id="home-heading" className={styles.heroTitle}>
                Building digital products for
                <br />
                people and teams
              </h1>
              <Link href="/products" className={styles.heroCta}>
                Explore products
              </Link>
            </div>

            <div className={`${styles.tileCol} ${styles.tileColRight}`} aria-hidden="true">
              <figure className={styles.tile}>
                <div className={styles.tileArt}>
                  <ProductVisual slug="budgtr" className="visual" />
                </div>
                <figcaption>Budgtr</figcaption>
              </figure>
              <figure className={styles.tile}>
                <div className={styles.tileArt}>
                  <ProductVisual slug="openservers" className="visual" />
                </div>
                <figcaption>OpenServers</figcaption>
              </figure>
              <figure className={styles.tile}>
                <div className={styles.tileArt}>
                  <ExpertiseIllustration className="visual" />
                </div>
                <figcaption>Products</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <CompanyBoard />

        <section className="band bandWhite" aria-labelledby="platform-heading">
          <div className={`container ${styles.platformLayout}`}>
            <Reveal className={styles.platformCopy}>
              <span className="badge">Approach</span>
              <h2 id="platform-heading">Built like something you have to live with</h2>
              <p className="lead">
                Good products are decided long before they are shipped, and judged
                long after. Our practice covers the whole span.
              </p>
              <ul className={styles.capabilityGrid}>
                {capabilities.map((item) => (
                  <li key={item.title} className={styles.capability}>
                    <span className={styles.check} aria-hidden="true">
                      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M4 10.5l4 4 8-9" />
                      </svg>
                    </span>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal className={styles.platformMedia}>
              <ApproachIllustration className="visual" />
            </Reveal>
          </div>
        </section>

        <section className="band bandWhite" aria-labelledby="selected-heading">
          <div className="container">
            <Reveal>
              <div className={styles.sectionTop}>
                <div>
                  <span className="badge">Products</span>
                  <h2 id="selected-heading">Selected products</h2>
                </div>
                <Link href="/products" className="secondaryLink">
                  View all products
                </Link>
              </div>
            </Reveal>
            <Reveal>
              <ul className={styles.rows}>
                {products.map((product) => (
                  <WorkRow key={product.slug} product={product} />
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        <section className={styles.recordBand} aria-labelledby="record-heading">
          <div className={`container ${styles.recordInner}`}>
            <Reveal className={styles.recordHead}>
              <div className={styles.recordBadges}>
                <span className="badge">Specification</span>
                <span className="badgeDark">Live record</span>
              </div>
              <h2 id="record-heading">One record, written to be maintained</h2>
              <p className={styles.recordLead}>
                A plain, versioned account of what the company builds and supports,
                written the way an experienced team would hand it over.
              </p>
            </Reveal>
            <Reveal className={styles.recordBoard}>
              <div className={styles.recordBar}>
                <span className={styles.recordTab}>Open · company record</span>
                <span className={styles.recordMeta}>Blantyre, Malawi</span>
              </div>
              <div className={styles.recordBody}>
                <div className={styles.recordMascot}>
                  <OpenBuddy />
                </div>
                <ul className={styles.recordRows}>
                  {recordRows.map((item) => (
                    <li key={item.tag} className={styles.recordRow}>
                      <span className={styles.recordTag}>{item.tag}</span>
                      <div>
                        <strong>{item.name}</strong>
                        <span>{item.detail}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal>
              <ul className={styles.recordFeatures}>
                {recordFeatures.map((item) => (
                  <li key={item.title}>
                    <span className={styles.recordIcon} aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none">
                        <circle cx="12" cy="12" r="10" fill="var(--white)" stroke="var(--primary)" strokeWidth="2" />
                        <circle cx="9" cy="10.5" r="1.5" fill="var(--primary)" />
                        <circle cx="15" cy="10.5" r="1.5" fill="var(--primary)" />
                        <path d="M8.5 14.5Q12 18 15.5 14.5" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" />
                      </svg>
                    </span>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        <section className="band bandNavy" aria-labelledby="faq-heading">
          <div className="container">
            <Reveal>
              <div className={styles.faqHead}>
                <div>
                  <span className="badge">Questions</span>
                  <h2 id="faq-heading">Frequently Asked Questions</h2>
                </div>
                <svg className={styles.faqDoodle} viewBox="0 0 96 96" fill="none" aria-hidden="true" focusable="false">
                  <path d="M12 20V32M6 26H18" stroke="var(--accent-light)" strokeWidth="4" strokeLinecap="round" />
                  <path d="M78 70V82M72 76H84" stroke="var(--accent-light)" strokeWidth="4" strokeLinecap="round" />
                  <circle cx="48" cy="48" r="30" fill="var(--accent)" stroke="var(--white)" strokeWidth="3" />
                  <circle cx="38" cy="44" r="4" fill="var(--white)" />
                  <circle cx="58" cy="44" r="4" fill="var(--white)" />
                  <path d="M38 58Q48 68 58 58" stroke="var(--white)" strokeWidth="3.5" strokeLinecap="round" />
                </svg>
              </div>
              <div className={styles.faqList}>
                {faqs.map((item) => (
                  <details key={item.question} className={styles.faqItem}>
                    <summary>
                      <span>{item.question}</span>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" focusable="false">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </summary>
                    <p>{item.answer}</p>
                  </details>
                ))}
              </div>
            </Reveal>
          </div>
        </section>
      </main>
    </>
  );
}
