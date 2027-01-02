import Link from "next/link";
import { Logo } from "@/components/Logo";
import { FooterScene } from "@/components/FooterScene";
import { navigation } from "@/lib/navigation";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={`siteFooter ${styles.footer}`}>
      <FooterScene />
      <div className={`container ${styles.content}`}>
        <Link href="/" className={styles.mark} aria-label="Open — back to top">
          <Logo size={48} title="Open" />
        </Link>

        <nav aria-label="Footer navigation" className={styles.nav}>
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} className={styles.link}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className={styles.details}>
          <small>© 2026 Open</small>
          <p>
            <span className={styles.wordmark}>
              <Logo size={13} /> Open
            </span>{" "}
            is where digital products are designed, built and cared for.
            Practical software, dependable in everyday use.
          </p>
          <p className={styles.contact}>
            <a href="mailto:manyumasichinga66@gmail.com">
              manyumasichinga66@gmail.com
            </a>
            <span aria-hidden="true">·</span>
            <a href="tel:+265982902705">+265 982902705</a>
            <span aria-hidden="true">·</span>
            Blantyre, Malawi
          </p>
        </div>
      </div>
    </footer>
  );
}
