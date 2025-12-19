import React from 'react';
import Sidebar from './Sidebar';
import styles from './MainLayout.module.scss';
import { Outlet } from 'react-router-dom';
import AIAssistant from './AIAssistant';

const MainLayout = () => {
    return (
        <div className={styles.container}>
            <Sidebar />
            <main className={styles.mainContent}>
                <Outlet />
            </main>
            <aside className={styles.utilityPanel}>
                <AIAssistant />
            </aside>
        </div>
    );
};

export default MainLayout;
