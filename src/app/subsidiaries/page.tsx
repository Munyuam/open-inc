import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Reveal } from "@/components/Reveal";
import { SubsidiariesIllustration } from "@/components/illustrations/SiteIllustrations";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Subsidiaries",
  description:
    "Open is one company with different subsidiaries. Structure and ownership, with unconfirmed details clearly marked.",
};

const subsidiaries = [
  {
    number: "01",
    label: "Parent company",
    name: "Open",
    text: "One organisation designing, building and operating digital products, specified in plain words and designed to stay dependable in daily use.",
  },
  {
    number: "02",
    label: "Subsidiary",
    name: "OpenServers",
    text: "Server and hosting infrastructure that supports reliable digital products and services.",
  },
  {
    number: "03",
    label: "Subsidiary",
    name: "[Subsidiary name to be supplied]",
    text: "[Focus, products and operating details to be supplied]",
  },
];

const standards = [
  "Plain specifications before code is committed",
  "Accessible structure, labels and keyboard access from the start",
  "Working steps shown early so direction can be corrected",
  "Responsible fault fixing and steady improvement after launch",
];

export default function SubsidiariesPage() {
  return (
    <>
      <Header current="/subsidiaries" />
      <main id="main" tabIndex={-1}>
        <section className="band bandWhite" aria-labelledby="subsidiaries-heading">
          <div className={`container ${styles.heroGrid}`}>
            <Reveal className={styles.copy}>
              <nav className={styles.breadcrumb} aria-label="Breadcrumb">
                <Link href="/">Home</Link>
                <span aria-hidden="true">/</span>
                <span aria-current="page">Subsidiaries</span>
              </nav>
              <span className="badge">Structure</span>
              <h1 id="subsidiaries-heading">One company, different subsidiaries</h1>
              <p className="lead">
                Open is one company with different subsidiaries. Each part keeps
                its own focus while sharing the same standards for clarity,
                accessibility and dependable delivery. Unconfirmed names and
                details are marked as placeholders.
              </p>
              <div className={styles.actions}>
                <Link href="/products" className="primaryAction">
                  See our products
                </Link>
                <Link href="/contact" className="buttonOutline">
                  Get in touch
                </Link>
              </div>
            </Reveal>
            <Reveal className={styles.media}>
              <SubsidiariesIllustration className={`visual ${styles.image}`} />
            </Reveal>
          </div>
        </section>

        <section className="band bandSand" aria-labelledby="structure-heading">
          <div className="container">
            <Reveal>
              <div className={styles.sectionHead}>
                <span className="badge">Groups</span>
                <h2 id="structure-heading">How the company is arranged</h2>
              </div>
            </Reveal>
            <Reveal>
              <ul className={styles.cards}>
                {subsidiaries.map((item) => (
                  <li key={item.number} className={styles.card}>
                    <span className={styles.number}>{item.number}</span>
                    <span className={styles.label}>{item.label}</span>
                    <h3 className={item.name.startsWith("[") ? styles.placeholderTitle : undefined}>
                      {item.name}
                    </h3>
                    <p>{item.text}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        <section className="band bandNavy" aria-labelledby="standards-heading">
          <div className={`container ${styles.standardsGrid}`}>
            <Reveal className={styles.standardsCopy}>
              <span className="badge">Shared standards</span>
              <h2 id="standards-heading">What stays the same across every part</h2>
              <p className="lead">
                Different subsidiaries, one way of working. These standards apply
                to every product and team under Open.
              </p>
              <Link href="/company" className="secondaryLink">
                About Open
              </Link>
            </Reveal>
            <Reveal>
              <ul className={styles.standardsList}>
                {standards.map((item) => (
                  <li key={item}>
                    <span className={styles.check} aria-hidden="true">
                      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M4 10.5l4 4 8-9" />
                      </svg>
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>
      </main>
    </>
  );
}
