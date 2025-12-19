import React from 'react';
import styles from './Dashboard.module.scss';
import GlassCard from '../components/GlassCard';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { FaCode } from 'react-icons/fa';

const Dashboard = () => {
    const [platforms, setPlatforms] = React.useState([
        { name: 'LeetCode', solved: 0, total: 0, rank: 'N/A', color: '#ffa116' },
        { name: 'CodeForces', solved: 0, total: 0, rank: 'N/A', color: '#1fa2ff' }, // Not integrated yet
        { name: 'CodeChef', solved: 0, total: 0, rank: 'N/A', color: '#5b4638' },
        { name: 'GeeksForGeeks', solved: 0, total: 0, rank: 'N/A', color: '#2f8d46' },
    ]);

    React.useEffect(() => {
        const fetchStats = async () => {
            const lcUser = localStorage.getItem('leetcode_user');
            const ccUser = localStorage.getItem('codechef_user');
            const gfgUser = localStorage.getItem('gfg_user');

            // Default mock data if no users
            if (!lcUser && !ccUser && !gfgUser) {
                setPlatforms([
                    { name: 'LeetCode', solved: 450, total: 2500, rank: 145000, color: '#ffa116' },
                    { name: 'CodeChef', solved: 150, total: 1000, rank: 1800, color: '#5b4638' },
                    { name: 'GeeksForGeeks', solved: 220, total: 800, rank: 5000, color: '#2f8d46' },
                ]);
                return;
            }

            const newPlatforms = [];

            // LeetCode
            if (lcUser) {
                try {
                    const res = await fetch(`${import.meta.env.VITE_API_URL}/api/stats/leetcode`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ username: lcUser })
                    });
                    const data = await res.json();
                    newPlatforms.push({ name: 'LeetCode', solved: data.total, total: '?', rank: data.ranking, color: '#ffa116' });
                } catch (e) { console.error(e); }
            }

            // CodeChef
            if (ccUser) {
                try {
                    const res = await fetch(`${import.meta.env.VITE_API_URL}/api/stats/codechef`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ username: ccUser })
                    });
                    const data = await res.json();
                    newPlatforms.push({ name: 'CodeChef', solved: '?', total: '?', rank: data.globalRank, color: '#5b4638' });
                } catch (e) { console.error(e); }
            }

            // GFG
            if (gfgUser) {
                try {
                    const res = await fetch(`${import.meta.env.VITE_API_URL}/api/stats/gfg`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ username: gfgUser })
                    });
                    const data = await res.json();
                    newPlatforms.push({ name: 'GeeksForGeeks', solved: data.problemsSolved, total: '?', rank: data.rank, color: '#2f8d46' });
                } catch (e) { console.error(e); }
            }

            if (newPlatforms.length > 0) setPlatforms(newPlatforms);
        };

        fetchStats();
    }, []);

    const activityData = [
        { name: 'Mon', problems: 4 },
        { name: 'Tue', problems: 7 },
        { name: 'Wed', problems: 2 },
        { name: 'Thu', problems: 9 },
        { name: 'Fri', problems: 5 },
        { name: 'Sat', problems: 12 },
        { name: 'Sun', problems: 8 },
    ];

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1>Coder Profile</h1>
                <p>Your competitive programming journey across all platforms.</p>
            </header>

            <div className={styles.statsGrid}>
                {platforms.map((p) => (
                    <GlassCard key={p.name} className={styles.statCard} style={{ borderTop: `3px solid ${p.color}` }}>
                        <h3>{p.name}</h3>
                        <div className={styles.statRow}>
                            <div className={styles.number}>{p.solved}</div>
                            <div className={styles.label}>Solved</div>
                        </div>
                        <div className={styles.rank}>Rank: #{p.rank}</div>
                    </GlassCard>
                ))}
            </div>

            <div className={styles.chartsSection}>
                <GlassCard className={styles.chartCard}>
                    <h3>Weekly Activity</h3>
                    <div className={styles.chartWrapper}>
                        <ResponsiveContainer width="100%" height={300}>
                            <AreaChart data={activityData}>
                                <defs>
                                    <linearGradient id="colorProb" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#00f3ff" stopOpacity={0.8} />
                                        <stop offset="95%" stopColor="#00f3ff" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                                <XAxis dataKey="name" stroke="#a0a0b0" />
                                <YAxis stroke="#a0a0b0" />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#1a1a2e', borderColor: '#00f3ff' }}
                                    itemStyle={{ color: '#fff' }}
                                />
                                <Area type="monotone" dataKey="problems" stroke="#00f3ff" fillOpacity={1} fill="url(#colorProb)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </GlassCard>
            </div>
        </div>
    );
};

export default Dashboard;
