import React from 'react';
import styles from './Sidebar.module.scss';
import { NavLink } from 'react-router-dom';
import SettingsModal from './SettingsModal';
import { FaBook, FaCode, FaTrophy, FaCalendarAlt, FaCog } from 'react-icons/fa';
import classNames from 'classnames';

const Sidebar = () => {
    const [weeks, setWeeks] = React.useState([]);
    const [showSettings, setShowSettings] = React.useState(false);

    React.useEffect(() => {
        fetch(`${import.meta.env.VITE_API_URL}/api/curriculum`)
            .then(res => res.json())
            .then(data => setWeeks(data))
            .catch(err => console.error("Failed to fetch curriculum:", err));
    }, []);

    const navItems = [
        { icon: <FaBook />, label: 'Curriculum', path: '/' },
        { icon: <FaCode />, label: 'Dashboard', path: '/dashboard' },
        { icon: <FaTrophy />, label: 'Contests', path: '/contests' },
    ];

    return (
        <aside className={styles.sidebar}>
            <div className={styles.logo}>
                <span className={styles.neonText}>AI</span> Portal
            </div>
            <nav className={styles.nav}>
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) => isActive ? styles.active : ''}
                        end={item.path === '/'}
                    >
                        {item.icon}
                        <span>{item.label}</span>
                    </NavLink>
                ))}
                <button className={styles.settingsBtn} onClick={() => setShowSettings(true)}>
                    <FaCog /> <span>Settings</span>
                </button>
            </nav>
            <div className={styles.weeksContainer}>
                <h3>Weeks</h3>
                <div className={styles.scrollArea}>
                    {weeks.map((week) => (
                        <NavLink
                            key={week.id}
                            to={`/week/${week.id}`}
                            className={({ isActive }) => classNames(styles.weekItem, { [styles.activeWeek]: isActive })}
                        >
                            Week {week.id}: {week.title.split('—')[1]?.trim() || week.title}
                        </NavLink>
                    ))}
                </div>
            </div>
            {showSettings && <SettingsModal onClose={() => setShowSettings(false)} />}
        </aside>
    );
};

export default Sidebar;
