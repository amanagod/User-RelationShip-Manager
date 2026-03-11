import React from 'react';
import styles from './sidebar.module.css';

const HOBBIES = ['Reading', 'Gaming', 'Travel', 'Music', 'Cooking', 'Sports', 'Art', 'Photography'];

const HobbyList: React.FC = () => (
  <ul className={styles.hobbyList}>
    {HOBBIES.map((hobby) => (
      <li
        key={hobby}
        draggable
        onDragStart={(e) => e.dataTransfer.setData('hobby', hobby)}
        className={styles.hobbyItem}
      >
        {hobby}
      </li>
    ))}
  </ul>
);

export default HobbyList;
