import styles from "./Logo.module.css";

type LogoProps = {
  size?: number;
  title?: string;
  className?: string;
};

export function Logo({ size = 36, title, className }: LogoProps) {
  return (
    <svg
      className={className ? `${styles.logo} ${className}` : styles.logo}
      width={size}
      height={Math.round((size * 158) / 128)}
      viewBox="0 0 128 158"
      fill="currentColor"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {title ? <title>{title}</title> : null}
      <path d="M0 0H128V158H104V24H24V158H0Z" />
      <path d="M29 24.5L73 46V137L29 158Z" fill="var(--accent)" />
    </svg>
  );
}
