import styles from "./Marquee.module.css";

const words = ["Design", "Build", "Operate", "Digital products", "Plain words", "Everyday use"];

export function Marquee() {
  return (
    <div className={styles.strip} aria-hidden="true">
      <div className={styles.track}>
        {[0, 1].map((copy) => (
          <div key={copy} className={styles.group}>
            {words.map((word) => (
              <span key={`${copy}-${word}`} className={styles.item}>
                {word}
                <span className={styles.dot} />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
