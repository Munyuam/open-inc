"use client";

import { useState } from "react";
import type { Product } from "@/lib/products";
import { WorkRow } from "@/components/WorkRow";
import styles from "./ProductList.module.css";

type Filter = "All" | Product["status"];

const filters: Filter[] = ["All", "Published", "In preparation"];

export function ProductList({ items }: { items: Product[] }) {
  const [active, setActive] = useState<Filter>("All");
  const visible = active === "All" ? items : items.filter((item) => item.status === active);

  return (
    <div>
      <div className={styles.filters} role="group" aria-label="Filter products">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            className={styles.filter}
            aria-pressed={active === filter}
            onClick={() => setActive(filter)}
          >
            {filter}
          </button>
        ))}
      </div>
      <ul className={styles.list}>
        {visible.map((product) => (
          <WorkRow key={product.slug} product={product} />
        ))}
      </ul>
    </div>
  );
}
