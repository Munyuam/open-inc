import { useId, type ReactNode } from "react";
import styles from "./Illustration.module.css";

type IllustrationProps = {
  viewBox: string;
  title: string;
  description?: string;
  caption?: string;
  children: ReactNode;
  className?: string;
};

export function Illustration({
  viewBox,
  title,
  description,
  caption,
  children,
  className,
}: IllustrationProps) {
  const id = useId();
  const titleId = `${id}-title`;
  const descriptionId = `${id}-description`;

  return (
    <figure className={styles.figure}>
      <svg
        className={className ? `${styles.drawing} ${className}` : styles.drawing}
        viewBox={viewBox}
        role="img"
        aria-labelledby={
          description ? `${titleId} ${descriptionId}` : titleId
        }
        focusable="false"
      >
        <title id={titleId}>{title}</title>
        {description ? <desc id={descriptionId}>{description}</desc> : null}
        {children}
      </svg>
      {caption ? <figcaption className={styles.caption}>{caption}</figcaption> : null}
    </figure>
  );
}
