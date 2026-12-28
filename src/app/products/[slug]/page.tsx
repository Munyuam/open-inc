import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Reveal } from "@/components/Reveal";
import { ProductVisual } from "@/components/illustrations/SiteIllustrations";
import { getProduct, products } from "@/lib/products";
import styles from "./page.module.css";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Product not found" };
  return {
    title: product.name,
    description: product.summary,
  };
}

export default async function ProductPage({ params }: Params) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const index = products.findIndex((item) => item.slug === slug);
  const next = products[index + 1];

  return (
    <>
      <Header current="/products" />
      <main id="main" tabIndex={-1}>
        <section className={styles.header} aria-labelledby="product-heading">
          <div className={`container ${styles.headerGrid}`}>
            <div className={styles.headerCopy}>
              <nav className={styles.breadcrumb} aria-label="Breadcrumb">
                <Link href="/">Home</Link>
                <span aria-hidden="true">/</span>
                <Link href="/products">Products</Link>
                <span aria-hidden="true">/</span>
                <span aria-current="page">{product.name}</span>
              </nav>
              <div className={styles.tags}>
                <span className="badge">{product.status}</span>
                <span>{product.sequence}</span>
                <span>{product.discipline}</span>
                <span>{product.sector}</span>
              </div>
              <h1 id="product-heading" className={styles.title}>
                {product.name}
              </h1>
              <p className="lead">{product.summary}</p>
            </div>
            <div className={styles.headerMedia}>
              <ProductVisual
                slug={product.slug}
                className={`visual ${styles.headerImage}`}
              />
            </div>
          </div>
        </section>

        <section className="band bandWhite" aria-labelledby="overview-heading">
          <div className="container grid">
            <Reveal className={styles.overview}>
              <span className="eyebrow">Overview</span>
              <h2 id="overview-heading" className={styles.sectionTitle}>
                What this product does
              </h2>
              {product.highlights.length > 0 ? (
                <ul className={styles.highlights}>
                  {product.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : (
                <p className={styles.placeholderText}>
                  <span className="placeholder">[Product overview to be supplied]</span>
                </p>
              )}
              {product.links.length > 0 ? (
                <div className={styles.links}>
                  {product.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      className={link.label === "Visit Budgtr" ? "primaryAction" : "secondaryLink"}
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              ) : null}
            </Reveal>
            <Reveal className={styles.side}>
              <div className={styles.sideVisual}>
                <ProductVisual slug={product.slug} className="visual" />
              </div>
              <dl className={styles.facts}>
                <div>
                  <dt>Platform</dt>
                  <dd>{product.platform}</dd>
                </div>
                <div>
                  <dt>Status</dt>
                  <dd>{product.status}</dd>
                </div>
              </dl>
            </Reveal>
          </div>
        </section>

        <section className="band bandSand" aria-labelledby="next-heading">
          <div className="container">
            <Reveal>
              <span className="eyebrow">Keep exploring</span>
              {next ? (
                <>
                  <h2 id="next-heading" className={styles.sectionTitle}>
                    Next product
                  </h2>
                  <Link href={`/products/${next.slug}`} className={styles.nextLink}>
                    <span>{next.name}</span>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" focusable="false">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </Link>
                  <Link href="/products" className="secondaryLink">
                    All products
                  </Link>
                </>
              ) : (
                <Link href="/products" id="next-heading" className={styles.nextLink}>
                  <span>All products</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" focusable="false">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </Link>
              )}
            </Reveal>
          </div>
        </section>
      </main>
    </>
  );
}
