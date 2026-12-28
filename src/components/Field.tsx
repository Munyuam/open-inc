import styles from "./Field.module.css";

type FieldProps = {
  id: string;
  name: string;
  label: string;
  defaultValue?: string;
  error?: string;
  type?: "text" | "email";
  multiline?: boolean;
  rows?: number;
  required?: boolean;
  autoComplete?: string;
  disabled?: boolean;
};

export function Field({
  id,
  name,
  label,
  defaultValue,
  error,
  type = "text",
  multiline = false,
  rows = 5,
  required = true,
  autoComplete,
  disabled = false,
}: FieldProps) {
  const errorId = `${id}-error`;
  const shared = {
    id,
    name,
    defaultValue,
    required,
    disabled,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errorId : undefined,
    autoComplete,
  };

  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>
      {multiline ? (
        <textarea className={styles.control} rows={rows} {...shared} />
      ) : (
        <input className={styles.control} type={type} {...shared} />
      )}
      {error ? (
        <p id={errorId} className={styles.error}>
          {error}
        </p>
      ) : null}
    </div>
  );
}
