import Link from "next/link";
import { ProductVisual } from "@/components/illustrations/SiteIllustrations";
import type { Product } from "@/lib/products";
import styles from "./WorkRow.module.css";

type WorkRowProps = {
  product: Product;
};

export function WorkRow({ product }: WorkRowProps) {
  return (
    <li className={styles.row}>
      <Link href={`/products/${product.slug}`} className={styles.link}>
        <div className={styles.meta}>
          <span className={styles.sequence}>{product.sequence}</span>
          <span className={styles.tag}>{product.discipline}</span>
          <span className={styles.tag}>{product.sector}</span>
        </div>
        <div className={styles.body}>
          <h3 className={styles.name}>{product.name}</h3>
          <p className={styles.summary}>{product.summary}</p>
          <span className={styles.action}>
            View product
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" focusable="false">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </div>
        <div className={styles.media}>
          <ProductVisual
            slug={product.slug}
            className={`visual ${styles.image}`}
          />
        </div>
      </Link>
    </li>
  );
}
