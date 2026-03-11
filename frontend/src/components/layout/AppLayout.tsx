import React from 'react';
import Sidebar from '../sidebar/Sidebar';
import GraphCanvas from '../graph/GraphCanvas';
import CreateUserForm from '../user/CreateUserForm';
import styles from './layout.module.css';

const AppLayout: React.FC = () => (
  <div className={styles.layout}>
    <Sidebar />
    <main className={styles.main}>
      <GraphCanvas />
    </main>
    <aside className={styles.aside}>
      <CreateUserForm />
    </aside>
  </div>
);

export default AppLayout;
