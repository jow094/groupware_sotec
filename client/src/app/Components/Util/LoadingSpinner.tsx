"use client";

import styles from "./LoadingSpinner.module.css";

interface LoadingSpinnerProps {
  width?: number;
}

export default function LoadingSpinner({ width = 40 }: LoadingSpinnerProps) {
  return (
    <div className={styles.container}>
      <div className={styles.spinner} style={{ width, height: width }} />
    </div>
  );
}
