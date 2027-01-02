import type { ReactNode } from "react";
import Link from "next/link";
import { OpenBuddy } from "@/components/OpenBuddy";
import styles from "./PageBanner.module.css";

type PageBannerProps = {
  title: string;
  lead: string;
  actions?: ReactNode;
  visual?: ReactNode;
};

export function PageBanner({ title, lead, actions, visual }: PageBannerProps) {
  return (
    <section className={`band ${styles.banner}`} aria-labelledby="page-heading">
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{title}</span>
          </nav>
          <h1 id="page-heading" className={styles.title}>
            {title}
          </h1>
          <p className="lead">{lead}</p>
          {actions ? <div className={styles.actions}>{actions}</div> : null}
        </div>
        <div className={styles.media}>{visual ?? <OpenBuddy className="visual" />}</div>
      </div>
    </section>
  );
}
