import React from 'react';
import styles from './ui.module.css';

export const Loader: React.FC<{ size?: number }> = ({ size = 40 }) => (
  <div className={styles.loaderContainer}>
    <div className={styles.loader} style={{ width: size, height: size }} />
  </div>
);
