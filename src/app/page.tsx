import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Logo } from "@/components/Logo";
import {
  ApproachIllustration,
  CompanyIllustration,
  ContactIllustration,
  ExpertiseIllustration,
  ProductVisual,
} from "@/components/illustrations/SiteIllustrations";
import { Reveal } from "@/components/Reveal";
import { WorkRow } from "@/components/WorkRow";
import { products } from "@/lib/products";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Open — building digital products for people and teams",
  description:
    "Digital product design and delivery, applied to software that stays useful after launch.",
};

const capabilities = [
  {
    title: "Clear specifications",
    text: "The pattern is consistent: write down what matters before anyone builds it.",
  },
  {
    title: "Working software early",
    text: "Small, testable releases keep direction correctable while changes are still cheap to make.",
  },
  {
    title: "Support after launch",
    text: "We stay responsible for fixes, questions and steady improvement in daily use.",
  },
];

const sidebarItems = ["Pages", "Products", "Subsidiaries", "Activity", "Insights", "Tags"];

const javaLines = [
  'public final class OpenStructure {',
  '    public static final String COMPANY = "Open";',
  '    public static final String FOCUS = "Digital products";',
  '',
  '    public enum Stage { PUBLISHED, IN_PREPARATION, PLANNED }',
  '',
  '    public record Product(',
  '        String name,',
  '        String platform,',
  '        String url,',
  '        Stage stage',
  '    ) {}',
  '',
  '    public record Subsidiary(String name, String focus) {}',
  '',
  '    public static final Product BUDGTR = new Product(',
  '        "Budgtr",',
  '        "Android",',
  '        "https://budgtr.openinc.site/",',
  '        Stage.PUBLISHED',
  '    );',
  '',
  '    public static final Subsidiary[] SUBSIDIARIES = {',
  '        new Subsidiary("OpenServers", "Server infrastructure"),',
  '        new Subsidiary("[Name to be supplied]", "[Focus to be supplied]")',
  '    };',
  '}',
];

const javaKeywords = new Set([
  "public",
  "static",
  "final",
  "class",
  "enum",
  "record",
  "new",
  "void",
]);

const javaTypes = new Set(["String", "int", "Product", "Subsidiary", "Stage", "OpenStructure"]);

const toneClass = {
  string: styles.string,
  keyword: styles.keyword,
  type: styles.type,
  muted: styles.codeMuted,
} as const;

function tokenizeJava(line: string) {
  return line
    .split(/("[^"]*"|\b[A-Za-z_]\w*\b)/g)
    .filter(Boolean)
    .map((token, index) => {
      let tone: keyof typeof toneClass | undefined;
      if (token.startsWith('"')) tone = "string";
      else if (javaKeywords.has(token)) tone = "keyword";
      else if (javaTypes.has(token)) tone = "type";
      else if (token.includes("[") && token.includes("]")) tone = "muted";
      return (
        <span key={index} className={tone ? toneClass[tone] : undefined}>
          {token}
        </span>
      );
    });
}

const sdkFeatures = [
  {
    title: "Plain language, versioned",
    text: "One current record of products, platforms and subsidiary slots, written so a new team can pick it up without a meeting.",
  },
  {
    title: "Nothing invented",
    text: "Unconfirmed names, dates and focuses stay visibly marked until someone with authority supplies them.",
  },
  {
    title: "Built to be maintained",
    text: "Changes go into the record first, then onto the pages, so the site never drifts from what is actually shipped.",
  },
];

const faqs = [
  {
    question: "What does Open build?",
    answer:
      "Open designs, builds and supports digital products with a practical approach: clear specifications, working software early and responsibility after launch.",
  },
  {
    question: "Which product is live right now?",
    answer:
      "Budgtr is a budgeting app for Android. Visit budgtr.openinc.site for more details and to download the app.",
  },
  {
    question: "Can we work with Open on a new product?",
    answer:
      "Yes. Use the contact form to describe the problem, who will use it and any deadline or constraint. A person on the team reads what you send and replies with a clear next step.",
  },
];

export default function HomePage() {
  return (
    <>
      <Header current="/" />
      <main id="main" tabIndex={-1}>
        <section className={styles.hero} aria-labelledby="home-heading">
          <div className={`container ${styles.heroStage}`}>
            <div className={styles.tileCol} aria-hidden="true">
              <figure className={styles.tile}>
                <div className={styles.brandArt}>
                  <Logo size={64} />
                </div>
                <figcaption>Open</figcaption>
              </figure>
              <figure className={styles.tile}>
                <div className={styles.tileArt}>
                  <CompanyIllustration className="visual" />
                </div>
                <figcaption>Company</figcaption>
              </figure>
              <figure className={styles.tile}>
                <div className={styles.tileArt}>
                  <ContactIllustration className="visual" />
                </div>
                <figcaption>Contact</figcaption>
              </figure>
            </div>

            <div className={styles.heroInner}>
              <h1 id="home-heading" className={styles.heroTitle}>
                Building digital products for
                <br />
                people and teams
              </h1>
              <Link href="/products" className={styles.heroCta}>
                Explore products
              </Link>
            </div>

            <div className={`${styles.tileCol} ${styles.tileColRight}`} aria-hidden="true">
              <figure className={styles.tile}>
                <div className={styles.tileArt}>
                  <ProductVisual slug="budgtr" className="visual" />
                </div>
                <figcaption>Budgtr</figcaption>
              </figure>
              <figure className={styles.tile}>
                <div className={styles.tileArt}>
                  <ProductVisual slug="openservers" className="visual" />
                </div>
                <figcaption>OpenServers</figcaption>
              </figure>
              <figure className={styles.tile}>
                <div className={styles.tileArt}>
                  <ExpertiseIllustration className="visual" />
                </div>
                <figcaption>Products</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section className={styles.workspace} aria-labelledby="workspace-heading">
          <div className={styles.laptop}>
            <div className={styles.laptopLid}>
              <div className={styles.laptopScreen}>
                <div className={styles.workspaceFrame}>
                  <div className={styles.appShell}>
                <aside className={styles.appSidebar} aria-hidden="true">
                  <div className={styles.sidebarTop}>
                    <span className={styles.backIcon}>
                      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 4l-6 6 6 6" />
                      </svg>
                    </span>
                    <span>Manage</span>
                    <svg className={styles.panelIcon} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6">
                      <rect x="2" y="3" width="16" height="14" rx="2" />
                      <path d="M7 3v14" />
                    </svg>
                  </div>
                  <ul className={styles.sidebarList}>
                    {sidebarItems.map((item) => (
                      <li key={item}>
                        <span className={item === "Products" ? styles.sidebarActive : undefined}>
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </aside>
                <div className={styles.appMain}>
                  <div className={styles.appTopbar}>
                    <div className={styles.search}>
                      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                        <circle cx="9" cy="9" r="5.5" />
                        <path d="M13 13l4 4" />
                      </svg>
                      <span>Search</span>
                    </div>
                    <span className={styles.appBadge}>Open Content</span>
                  </div>
                  <div className={styles.appBody}>
                    <div className={styles.appInsights}>
                      <div>
                        <span className={styles.muted}>Workspace</span>
                        <h2 id="workspace-heading">Insights</h2>
                      </div>
                      <span className={styles.filter}>Current record</span>
                    </div>
                    <div className={styles.statStrip}>
                      <div className={styles.statCard}>
                        <span>Products</span>
                        <strong>01</strong>
                        <small>Budgtr · Published</small>
                      </div>
                      <div className={styles.statCard}>
                        <span>Focus</span>
                        <strong>Software</strong>
                        <small>Design, build and care</small>
                      </div>
                      <div className={styles.statCard}>
                        <span>Subsidiaries</span>
                        <strong>01</strong>
                        <small>OpenServers</small>
                      </div>
                    </div>
                    <div className={styles.activityHead}>
                      <h3>Company Activity</h3>
                      <span>Current record</span>
                    </div>
                    <div className={styles.tableScroll}>
                      <table className={styles.table}>
                        <thead>
                          <tr>
                            <th scope="col">Name</th>
                            <th scope="col">Type</th>
                            <th scope="col">Status</th>
                            <th scope="col">Details</th>
                            <th scope="col">Link</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>Budgtr</td>
                            <td>Product</td>
                            <td>
                              <span className={styles.statusPublished}>Published</span>
                            </td>
                            <td>Android</td>
                            <td>budgtr.openinc.site</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="band bandWhite" aria-labelledby="platform-heading">
          <div className={`container ${styles.platformLayout}`}>
            <Reveal className={styles.platformCopy}>
              <span className="badge">Approach</span>
              <h2 id="platform-heading">Built like something you have to live with</h2>
              <p className="lead">
                Good products are decided long before they are shipped, and judged
                long after. Our practice covers the whole span.
              </p>
              <ul className={styles.capabilityGrid}>
                {capabilities.map((item) => (
                  <li key={item.title} className={styles.capability}>
                    <span className={styles.check} aria-hidden="true">
                      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M4 10.5l4 4 8-9" />
                      </svg>
                    </span>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal className={styles.platformMedia}>
              <ApproachIllustration className="visual" />
            </Reveal>
          </div>
        </section>

        <section className="band bandWhite" aria-labelledby="selected-heading">
          <div className="container">
            <Reveal>
              <div className={styles.sectionTop}>
                <div>
                  <span className="badge">Products</span>
                  <h2 id="selected-heading">Selected products</h2>
                </div>
                <Link href="/products" className="secondaryLink">
                  View all products
                </Link>
              </div>
            </Reveal>
            <Reveal>
              <ul className={styles.rows}>
                {products.map((product) => (
                  <WorkRow key={product.slug} product={product} />
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        <section className={styles.sdk} aria-labelledby="sdk-heading">
          <div className={`container ${styles.sdkInner}`}>
            <Reveal className={styles.sdkHead}>
              <div className={styles.sdkBadges}>
                <span className="badge">Specification</span>
                <span className="badgeDark">Live record</span>
              </div>
              <h2 id="sdk-heading">One record, written to be maintained</h2>
              <p className={styles.sdkLead}>
                A plain, versioned account of what the company builds and supports,
                written the way an experienced team would hand it over.
              </p>
            </Reveal>
            <Reveal className={styles.codeWindow}>
              <div className={styles.codeBar}>
                <span className={styles.codeTab}>open.structure</span>
                <span className={styles.codeMeta}>Java</span>
              </div>
              <ol className={styles.codeLines}>
                {javaLines.map((line, index) => (
                  <li key={index}>
                    <span className={styles.lineNo} aria-hidden="true">
                      {index + 1}
                    </span>
                    <code>{tokenizeJava(line)}</code>
                  </li>
                ))}
              </ol>
            </Reveal>
            <Reveal>
              <ul className={styles.sdkFeatures}>
                {sdkFeatures.map((item) => (
                  <li key={item.title}>
                    <span className={styles.sdkIcon} aria-hidden="true">
                      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <circle cx="10" cy="10" r="7" />
                        <path d="M7 10l2 2 4-4" />
                      </svg>
                    </span>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        <section className="band bandWhite" aria-labelledby="faq-heading">
          <div className="container">
            <Reveal>
              <div className={styles.faqHead}>
                <h2 id="faq-heading">Frequently Asked Questions</h2>
              </div>
              <div className={styles.faqList}>
                {faqs.map((item) => (
                  <details key={item.question} className={styles.faqItem}>
                    <summary>
                      <span>{item.question}</span>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" focusable="false">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </summary>
                    <p>{item.answer}</p>
                  </details>
                ))}
              </div>
            </Reveal>
          </div>
        </section>
      </main>
    </>
  );
}
