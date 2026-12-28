import styles from "./TechMotion.module.css";

type TechMotionProps = {
  variant?: "background" | "panel";
};

export function TechMotion({ variant = "panel" }: TechMotionProps) {
  return (
    <div
      className={variant === "background" ? styles.background : styles.panel}
      aria-hidden="true"
    >
      <svg
        className={styles.svg}
        viewBox="0 0 640 440"
        fill="none"
        focusable="false"
      >
        <g className={styles.scan}>
          <rect x="0" y="0" width="640" height="3" fill="#D99748" />
        </g>

        <g className={styles.flow}>
          <path
            d="M36 120H168V220H302"
            stroke="#D99748"
            strokeWidth="3"
            strokeDasharray="14 10"
          />
          <path
            d="M36 340H168V220"
            stroke="#F0C98D"
            strokeWidth="2"
            strokeDasharray="10 12"
          />
          <path
            d="M538 220H604V340H452"
            stroke="#D99748"
            strokeWidth="3"
            strokeDasharray="14 10"
          />
          <path
            d="M302 220H420V102H538"
            stroke="#ffffff"
            strokeOpacity="0.55"
            strokeWidth="2"
            strokeDasharray="8 12"
          />
        </g>

        <g className={styles.orbit}>
          <circle
            cx="420"
            cy="220"
            r="122"
            stroke="#F0C98D"
            strokeOpacity="0.5"
            strokeWidth="2"
            strokeDasharray="18 14"
          />
          <circle
            cx="420"
            cy="220"
            r="88"
            stroke="#ffffff"
            strokeOpacity="0.22"
            strokeWidth="2"
          />
          <path
            d="M420 98A122 122 0 0 1 542 220"
            stroke="#D99748"
            strokeWidth="4"
          />
        </g>

        <circle cx="420" cy="220" r="46" fill="#011C6B" stroke="#D99748" strokeWidth="3" />
        <circle className={styles.pulse} cx="420" cy="220" r="14" fill="#D99748" />
        <path d="M404 220H436M420 204V236" stroke="#ffffff" strokeWidth="2" />

        <g className={styles.nodes}>
          <rect x="154" y="106" width="28" height="28" fill="#F0C98D" />
          <rect x="154" y="326" width="28" height="28" fill="#D99748" />
          <rect x="288" y="206" width="28" height="28" fill="#ffffff" />
          <rect x="524" y="206" width="28" height="28" fill="#F0C98D" />
          <rect x="438" y="326" width="28" height="28" fill="#D99748" />
        </g>

        <g className={styles.bars}>
          <rect className={styles.barOne} x="64" y="286" width="18" height="68" fill="#D99748" />
          <rect className={styles.barTwo} x="92" y="264" width="18" height="90" fill="#F0C98D" />
          <rect className={styles.barThree} x="120" y="238" width="18" height="116" fill="#ffffff" />
          <rect className={styles.barFour} x="148" y="216" width="18" height="138" fill="#D99748" />
        </g>

        <g className={styles.frame}>
          <path d="M24 24H56M24 24V56M616 24H584M616 24V56M24 416H56M24 416V384M616 416H584M616 416V384" stroke="#D99748" strokeWidth="3" />
        </g>
      </svg>
    </div>
  );
}
