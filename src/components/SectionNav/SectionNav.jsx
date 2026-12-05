import React from "react";

import styles from "./SectionNav.module.css";

export const SectionNav = ({ prev, next }) => {
  return (
    <nav className={styles.nav} aria-label="Section navigation">
      {prev ? (
        <a className={styles.btn} href={prev.href}>
          <span className={`${styles.arrow} ${styles.arrowUp}`} aria-hidden="true">
            ↑
          </span>
          {prev.label}
        </a>
      ) : (
        <span className={styles.spacer} aria-hidden="true" />
      )}
      <span className={styles.dots} aria-hidden="true">
        <span />
        <span />
        <span />
      </span>
      {next ? (
        <a className={styles.btn} href={next.href}>
          {next.label}
          <span className={`${styles.arrow} ${styles.arrowDown}`} aria-hidden="true">
            ↓
          </span>
        </a>
      ) : (
        <span className={styles.spacer} aria-hidden="true" />
      )}
    </nav>
  );
};
