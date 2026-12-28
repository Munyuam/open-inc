import Link from "next/link";
import { Logo } from "@/components/Logo";
import { navigation } from "@/lib/navigation";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={`siteFooter ${styles.footer}`}>
      <div className={`container ${styles.top}`}>
        <p className={styles.statement}>
          Practical products, <em>built to last</em>
        </p>
        <Link href="/contact" className={styles.contactCta}>
          Let&apos;s work together
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" focusable="false">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </Link>
      </div>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brand}>
          <div className={styles.brandRow}>
            <Logo size={38} />
            <span className={styles.brandName}>Open</span>
          </div>
          <p>
            Digital product design and delivery, applied to software people and
            teams rely on every day.
          </p>
        </div>

        <div className={styles.column}>
          <h2 className={styles.heading}>Explore</h2>
          <ul className={styles.links}>
            {navigation.map((item) => (
              <li key={item.label}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.column}>
          <h2 className={styles.heading}>Contact</h2>
          <p>
            Email: <a href="mailto:manyumasichinga66@gmail.com">manyumasichinga66@gmail.com</a>
          </p>
          <p>
            Phone: <a href="tel:+265982902705">+265 982902705</a>
          </p>
          <p>Location: Blantyre, Malawi</p>
        </div>
      </div>
      <div className={`container ${styles.bottom}`}>
        <p>© 2026 Open</p>
        <p>Design, build and long-term care</p>
      </div>
    </footer>
  );
}
