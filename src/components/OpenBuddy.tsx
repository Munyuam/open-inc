import styles from "./OpenBuddy.module.css";

type OpenBuddyProps = {
  className?: string;
};

export function OpenBuddy({ className }: OpenBuddyProps) {
  return (
    <div className={className ? `${styles.wrap} ${className}` : styles.wrap}>
      <svg viewBox="0 0 320 260" fill="none" focusable="false" aria-hidden="true" className={styles.svg}>
        <path d="M38 48V78M23 63H53" stroke="var(--accent-light)" strokeWidth="7" strokeLinecap="round" />
        <circle cx="272" cy="44" r="8" fill="var(--primary)" />
        <circle cx="292" cy="44" r="8" fill="var(--accent-light)" />
        <circle cx="282" cy="216" r="7" fill="var(--accent)" />
        <path d="M44 188V214M31 201H57" stroke="var(--primary)" strokeWidth="6" strokeLinecap="round" />
        <g transform="translate(86 34) rotate(-6 74 96)">
          <rect x="-20" y="92" width="28" height="16" rx="8" fill="var(--accent)" />
          <rect x="140" y="92" width="28" height="16" rx="8" fill="var(--accent)" />
          <rect x="38" y="196" width="30" height="16" rx="8" fill="var(--primary)" />
          <rect x="80" y="196" width="30" height="16" rx="8" fill="var(--primary)" />
          <rect x="0" y="0" width="148" height="198" rx="30" fill="var(--accent)" />
          <path d="M30 30H118V162H96V54H52V162H30V30Z" fill="var(--white)" />
          <circle cx="64" cy="96" r="7" fill="var(--white)" />
          <circle cx="84" cy="96" r="7" fill="var(--white)" />
          <path d="M64 118Q74 130 84 118" stroke="var(--white)" strokeWidth="5" strokeLinecap="round" />
        </g>
        <rect x="220" y="140" width="62" height="62" rx="14" fill="var(--white)" stroke="var(--primary)" strokeWidth="3" transform="rotate(8 251 171)" />
        <path d="M238 156H264V186H254V166H248V186H238V156Z" fill="var(--accent-light)" transform="rotate(8 251 171)" />
      </svg>
    </div>
  );
}
