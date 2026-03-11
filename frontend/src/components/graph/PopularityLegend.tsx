import React from 'react';
import { getNodeColor } from '../../utils/colors';
import styles from './graph.module.css';

const legendItems = [
  { score: 10, label: 'High (8+)' },
  { score: 6, label: 'Medium (5-8)' },
  { score: 3, label: 'Low (2-5)' },
  { score: 0, label: 'Very Low (<2)' },
];

const PopularityLegend: React.FC = () => (
  <div className={styles.legend}>
    <strong>Popularity</strong>
    {legendItems.map((item) => (
      <div key={item.label} className={styles.legendItem}>
        <span className={styles.legendDot} style={{ background: getNodeColor(item.score) }} />
        {item.label}
      </div>
    ))}
  </div>
);

export default PopularityLegend;
