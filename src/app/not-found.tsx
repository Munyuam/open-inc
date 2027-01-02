import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { OpenBuddy } from "@/components/OpenBuddy";
import { NotFoundDiagnostic } from "./NotFoundDiagnostic";
import styles from "./not-found.module.css";

export const metadata: Metadata = {
  title: "404 — Resource not found",
  description: "The requested resource could not be found on Open.",
};

export default function NotFound() {
  return (
    <>
      <Header current="" />
      <main id="main" tabIndex={-1}>
        <section className={`band bandSand ${styles.wrap}`} aria-labelledby="not-found-heading">
          <div className={`container grid ${styles.inner}`}>
            <div className={styles.intro}>
              <span className={styles.statusLine}>Connection status · 404</span>
              <p className={styles.code}>404</p>
              <OpenBuddy className={styles.buddy} />
              <h1 id="not-found-heading" className={styles.title}>
                Requested resource not found
              </h1>
              <p className={styles.message}>
                The server responded with HTTP 404. The address may be mistyped,
                moved, or no longer published.
              </p>
              <div className={styles.actions}>
                <Link href="/" className="primaryAction buttonAmber">
                  Return home
                </Link>
                <Link href="/contact" className={styles.report}>
                  Report broken link
                </Link>
              </div>
            </div>
            <NotFoundDiagnostic />
          </div>
        </section>
      </main>
    </>
  );
}
