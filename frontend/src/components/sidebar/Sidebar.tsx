import React from 'react';
import HobbyList from './HobbyList';
import styles from './sidebar.module.css';

const Sidebar: React.FC = () => (
  <aside className={styles.sidebar}>
    <h3 className={styles.title}>Hobbies</h3>
    <small className={styles.hint}>Drag onto a user node</small>
    <HobbyList />
  </aside>
);

export default Sidebar;
