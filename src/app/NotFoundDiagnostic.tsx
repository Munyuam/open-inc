"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";
import styles from "./not-found.module.css";

function traceId(path: string) {
  let hash = 2166136261;
  for (let index = 0; index < path.length; index += 1) {
    hash ^= path.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return `404-${(hash >>> 0).toString(16).toUpperCase().padStart(8, "0")}`;
}

export function NotFoundDiagnostic() {
  const pathname = usePathname();
  const path = pathname ?? "unknown";
  const [copied, setCopied] = useState(false);

  const copyPath = async () => {
    try {
      await navigator.clipboard.writeText(path);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className={styles.panel}>
      <div className={styles.panelBar} aria-hidden="true">
        <span className={styles.dot} />
        <span className={styles.dot} />
        <span className={styles.dot} />
        <span className={styles.panelTitle}>diagnostics / not-found</span>
      </div>
      <dl className={styles.readout}>
        <div className={styles.row}>
          <dt>STATUS</dt>
          <dd className={styles.status}>HTTP 404 · RESOURCE_NOT_FOUND</dd>
        </div>
        <div className={styles.row}>
          <dt>CODE</dt>
          <dd>ERR_RESOURCE_NOT_FOUND</dd>
        </div>
        <div className={styles.row}>
          <dt>REQUEST</dt>
          <dd className={styles.path}>{path}</dd>
        </div>
        <div className={styles.row}>
          <dt>TRACE</dt>
          <dd>{traceId(path)}</dd>
        </div>
        <div className={styles.row}>
          <dt>SUGGESTION</dt>
          <dd>Verify the path, retry the request, or return to a known route.</dd>
        </div>
      </dl>
      <div className={styles.panelActions}>
        <button type="button" className={styles.retry} onClick={() => window.location.reload()}>
          Retry request
        </button>
        <button type="button" className={styles.copy} onClick={copyPath}>
          {copied ? "Path copied" : "Copy path"}
        </button>
      </div>
    </div>
  );
}
