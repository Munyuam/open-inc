import styles from "./FooterScene.module.css";

export function FooterScene() {
  return (
    <div className={styles.scene} aria-hidden="true">
      <svg viewBox="0 0 900 640" fill="none" focusable="false" className={styles.svg}>
        <g transform="translate(110 100) rotate(-6 85 95)">
          <rect x="-16" y="86" width="24" height="14" rx="7" fill="var(--accent)" />
          <rect x="162" y="86" width="24" height="14" rx="7" fill="var(--accent)" />
          <rect x="34" y="184" width="26" height="14" rx="7" fill="var(--primary)" />
          <rect x="110" y="184" width="26" height="14" rx="7" fill="var(--primary)" />
          <rect x="0" y="0" width="170" height="186" rx="30" fill="var(--accent)" />
          <path d="M34 34H136V152H112V60H58V152H34V34Z" fill="var(--white)" />
          <circle cx="72" cy="96" r="6" fill="var(--white)" />
          <circle cx="98" cy="96" r="6" fill="var(--white)" />
          <path d="M72 116Q85 128 98 116" stroke="var(--white)" strokeWidth="5" strokeLinecap="round" />
        </g>

        <g transform="translate(620 50) rotate(8 65 70)">
          <rect x="0" y="0" width="130" height="140" rx="26" fill="var(--primary)" />
          <path d="M32 28H98V112H80V46H50V112H32V28Z" fill="var(--accent-light)" />
          <circle cx="50" cy="126" r="4" fill="var(--white)" />
          <circle cx="65" cy="126" r="4" fill="var(--white)" />
          <circle cx="80" cy="126" r="4" fill="var(--white)" />
          <rect x="124" y="48" width="24" height="14" rx="7" fill="var(--accent-light)" transform="rotate(-25 124 48)" />
        </g>

        <g transform="translate(400 270) rotate(5 55 85)">
          <rect x="0" y="0" width="110" height="170" rx="55" fill="var(--accent-light)" />
          <circle cx="38" cy="72" r="7" fill="var(--white)" />
          <circle cx="72" cy="72" r="7" fill="var(--white)" />
          <path d="M40 98Q55 112 70 98" stroke="var(--white)" strokeWidth="5" strokeLinecap="round" />
          <rect x="20" y="164" width="28" height="14" rx="7" fill="var(--primary)" />
          <rect x="62" y="164" width="28" height="14" rx="7" fill="var(--primary)" />
        </g>

        <g transform="translate(640 290) rotate(-9 65 65)">
          <rect x="2" y="2" width="126" height="126" rx="24" fill="var(--white)" stroke="var(--accent)" strokeWidth="4" />
          <path d="M36 26H94V104H78V44H52V104H36V26Z" fill="var(--accent)" />
          <path d="M54 114Q65 122 76 114" stroke="var(--primary)" strokeWidth="4" strokeLinecap="round" />
        </g>

        <g transform="translate(180 430) rotate(4 50 50)">
          <circle cx="50" cy="50" r="46" fill="var(--pale)" />
          <circle cx="50" cy="50" r="30" stroke="var(--accent)" strokeWidth="8" />
          <circle cx="40" cy="46" r="4" fill="var(--primary)" />
          <circle cx="60" cy="46" r="4" fill="var(--primary)" />
          <path d="M40 59Q50 67 60 59" stroke="var(--primary)" strokeWidth="3" strokeLinecap="round" />
        </g>

        <path d="M70 300V336M52 318H88" stroke="var(--accent)" strokeWidth="7" strokeLinecap="round" />
        <path d="M830 204V236M814 220H846" stroke="var(--primary)" strokeWidth="6" strokeLinecap="round" />
        <path d="M540 506V534M526 520H554" stroke="var(--accent-light)" strokeWidth="6" strokeLinecap="round" />

        <circle cx="360" cy="90" r="8" fill="var(--accent-light)" />
        <circle cx="385" cy="90" r="8" fill="var(--accent)" />
        <circle cx="410" cy="90" r="8" fill="var(--primary)" />
        <circle cx="760" cy="530" r="7" fill="var(--accent-light)" />
        <circle cx="782" cy="530" r="7" fill="var(--accent)" />
        <circle cx="804" cy="530" r="7" fill="var(--primary)" />
      </svg>
    </div>
  );
}
