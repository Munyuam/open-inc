import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { PageBanner } from "@/components/PageBanner";
import { ProductList } from "@/components/ProductList";
import { Reveal } from "@/components/Reveal";
import {
  ExpertiseIllustration,
  ProductsIllustration,
} from "@/components/illustrations/SiteIllustrations";
import { products } from "@/lib/products";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Digital products owned and operated by Open, with a clear description and link for each entry.",
};

export default function ProductsPage() {
  return (
    <>
      <Header current="/products" />
      <main id="main" tabIndex={-1}>
        <PageBanner
          title="Our products"
          lead="Every product Open owns and runs, with a short description and a link to its official site. Entries marked as placeholders will be published once their details are confirmed."
          visual={<ProductsIllustration className="visual" />}
          actions={
            <Link href="/contact" className="primaryAction">
              Ask about our work
            </Link>
          }
        />

        <section className="band bandWhite" aria-labelledby="catalogue-heading">
          <div className="container">
            <Reveal>
              <div className={styles.sectionTop}>
                <span className="badge">Catalogue</span>
                <h2 id="catalogue-heading" className={styles.sectionTitle}>
                  All products
                </h2>
              </div>
              <ProductList items={products} />
            </Reveal>
          </div>
        </section>

        <section className="band bandSand" aria-labelledby="expertise-heading">
          <div className="container">
            <Reveal>
              <div className={styles.expertiseGrid}>
                <div>
                  <span className="badge">What we do</span>
                  <h2 id="expertise-heading" className={styles.sectionTitle}>
                    Useful products, made to last
                  </h2>
                  <p className={styles.copy}>
                    We specify every product in plain language, design for
                    accessibility from the first conversation, and stay
                    responsible for fault fixing and steady improvement after
                    launch.
                  </p>
                  <Link href="/company" className="secondaryLink">
                    Our expertise
                  </Link>
                </div>
                <div className={styles.expertiseMedia}>
                  <ExpertiseIllustration
                    className={`visual ${styles.expertiseImage}`}
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
    </>
  );
}
