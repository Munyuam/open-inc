import Link from "next/link";
import styles from "./CompanyBoard.module.css";

const cards = [
  {
    title: "Open",
    label: "The company",
    text: "A digital product company in Blantyre, Malawi. We specify, build and support the software we put our name on.",
    href: "/company",
    action: "About Open",
    art: (
      <svg viewBox="0 0 240 180" fill="none" focusable="false">
        <path d="M24 42V74M8 58H40" stroke="var(--accent)" strokeWidth="6" strokeLinecap="round" />
        <circle cx="206" cy="48" r="7" fill="var(--primary)" />
        <circle cx="222" cy="48" r="7" fill="var(--accent-light)" />
        <g transform="translate(66 20) rotate(-5 54 72)">
          <rect x="-14" y="72" width="20" height="12" rx="6" fill="var(--accent)" />
          <rect x="102" y="72" width="20" height="12" rx="6" fill="var(--accent)" />
          <rect x="26" y="148" width="22" height="12" rx="6" fill="var(--primary)" />
          <rect x="60" y="148" width="22" height="12" rx="6" fill="var(--primary)" />
          <rect x="0" y="0" width="108" height="150" rx="22" fill="var(--accent)" />
          <path d="M22 22H86V122H68V42H40V122H22V22Z" fill="var(--white)" />
          <circle cx="47" cy="76" r="5" fill="var(--white)" />
          <circle cx="61" cy="76" r="5" fill="var(--white)" />
          <path d="M47 92Q54 100 61 92" stroke="var(--white)" strokeWidth="4" strokeLinecap="round" />
        </g>
      </svg>
    ),
  },
  {
    title: "Budgtr",
    label: "Published product",
    text: "A budgeting app for Android. Track income, plan monthly budgets and build savings goals.",
    href: "/products/budgtr",
    action: "See Budgtr",
    art: (
      <svg viewBox="0 0 240 180" fill="none" focusable="false">
        <circle cx="34" cy="136" r="7" fill="var(--accent-light)" />
        <path d="M204 34V62M190 48H218" stroke="var(--primary)" strokeWidth="6" strokeLinecap="round" />
        <g transform="translate(72 12) rotate(4 48 76)">
          <rect x="24" y="150" width="20" height="12" rx="6" fill="var(--primary)" />
          <rect x="56" y="150" width="20" height="12" rx="6" fill="var(--primary)" />
          <rect x="0" y="0" width="100" height="152" rx="22" fill="var(--accent-light)" />
          <rect x="12" y="14" width="76" height="118" rx="12" fill="var(--white)" />
          <circle cx="38" cy="42" r="5" fill="var(--primary)" />
          <circle cx="62" cy="42" r="5" fill="var(--primary)" />
          <path d="M40 56Q50 64 60 56" stroke="var(--primary)" strokeWidth="4" strokeLinecap="round" />
          <rect x="22" y="94" width="14" height="28" rx="4" fill="var(--accent-light)" />
          <rect x="43" y="80" width="14" height="42" rx="4" fill="var(--accent)" />
          <rect x="64" y="68" width="14" height="54" rx="4" fill="var(--primary)" />
        </g>
      </svg>
    ),
  },
  {
    title: "OpenServers",
    label: "Subsidiary",
    text: "The subsidiary responsible for server infrastructure, owned and operated under Open.",
    href: "/subsidiaries",
    action: "See subsidiaries",
    art: (
      <svg viewBox="0 0 240 180" fill="none" focusable="false">
        <path d="M32 44V70M19 57H45" stroke="var(--accent-light)" strokeWidth="6" strokeLinecap="round" />
        <circle cx="210" cy="140" r="7" fill="var(--accent)" />
        <g transform="translate(56 24) rotate(-3 64 66)">
          <rect x="-14" y="62" width="20" height="12" rx="6" fill="var(--primary)" />
          <rect x="122" y="62" width="20" height="12" rx="6" fill="var(--primary)" />
          <rect x="0" y="14" width="128" height="38" rx="12" fill="var(--primary)" />
          <rect x="0" y="58" width="128" height="38" rx="12" fill="var(--accent)" />
          <rect x="0" y="102" width="128" height="38" rx="12" fill="var(--primary)" />
          <circle cx="24" cy="33" r="5" fill="var(--accent-light)" />
          <circle cx="40" cy="33" r="5" fill="var(--white)" />
          <circle cx="104" cy="33" r="4" fill="var(--white)" />
          <circle cx="88" cy="77" r="5" fill="var(--white)" />
          <circle cx="104" cy="77" r="5" fill="var(--white)" />
          <path d="M88 90Q96 96 104 90" stroke="var(--white)" strokeWidth="3" strokeLinecap="round" />
          <circle cx="24" cy="121" r="5" fill="var(--accent-light)" />
          <circle cx="40" cy="121" r="5" fill="var(--white)" />
          <circle cx="104" cy="121" r="4" fill="var(--accent-light)" />
        </g>
      </svg>
    ),
  },
];

export function CompanyBoard() {
  return (
    <section className={styles.board} aria-labelledby="board-heading">
      <div className="container">
        <div className={styles.head}>
          <span className="badgeDark">Who we are</span>
          <h2 id="board-heading">One company, clear ownership</h2>
          <p className="lead">
            Open builds and runs its own products. Here is the short version, drawn
            out so it is easy to see who does what.
          </p>
        </div>

        <ul className={styles.cards}>
          {cards.map((card, index) => (
            <li key={card.title} className={styles.card} data-card={index}>
              <div className={styles.art}>{card.art}</div>
              <div className={styles.copy}>
                <span className={styles.label}>{card.label}</span>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
                <Link href={card.href} className={styles.link}>
                  {card.action}
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
