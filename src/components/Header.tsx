import Link from "next/link";
import { navigation, routes } from "@/lib/navigation";
import styles from "./Header.module.css";

type HeaderProps = {
  current: string;
};

export function Header({ current }: HeaderProps) {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <details className={styles.mobileNav}>
          <summary className={styles.menuButton} aria-label="Menu">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
              focusable="false"
            >
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <span className={styles.menuLabel}>Menu</span>
            <span className={styles.closeLabel}>Close</span>
          </summary>
          <nav aria-label="Site menu" className={styles.mobilePanel}>
            <ul className={styles.mobileList}>
              {navigation.map((item, index) => {
                const isCurrent = current === item.href;
                const summary = routes.find((r) => r.href === item.href)?.summary;
                return (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className={styles.mobileLink}
                      aria-current={isCurrent ? "page" : undefined}
                      data-current={isCurrent ? "true" : undefined}
                    >
                      <span className={styles.index}>
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className={styles.itemBody}>
                        <span className={styles.itemLabel}>{item.label}</span>
                        {summary ? (
                          <span className={styles.itemSummary}>{summary}</span>
                        ) : null}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </details>
      </div>
    </header>
  );
}
