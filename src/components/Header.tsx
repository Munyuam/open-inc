import Link from "next/link";
import { Logo } from "@/components/Logo";
import { navigation } from "@/lib/navigation";
import styles from "./Header.module.css";

type HeaderProps = {
  current: string;
};

export function Header({ current }: HeaderProps) {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.brand}>
          <Logo size={40} />
          <span className={styles.wordmark}>
            <span className={styles.brandName}>Open</span>
            <span className={styles.brandSub}>Digital products</span>
          </span>
        </Link>

        <nav aria-label="Main" className={styles.desktopNav}>
          <ul className={styles.list}>
            {navigation.map((item) => {
              const isCurrent = current === item.href;
              return (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className={styles.link}
                    aria-current={isCurrent ? "page" : undefined}
                    data-current={isCurrent ? "true" : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <details className={styles.mobileNav}>
          <summary className={styles.menuButton}>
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
          <nav aria-label="Mobile" className={styles.mobilePanel}>
            <ul className={styles.mobileList}>
              {navigation.map((item) => {
                const isCurrent = current === item.href;
                return (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className={styles.link}
                      aria-current={isCurrent ? "page" : undefined}
                      data-current={isCurrent ? "true" : undefined}
                    >
                      {item.label}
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
