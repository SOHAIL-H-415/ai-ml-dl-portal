import React, { useState } from 'react';
import styles from './Contests.module.scss';
import GlassCard from '../components/GlassCard';
import { FaCalendarPlus, FaExternalLinkAlt } from 'react-icons/fa';

const Contests = () => {
    // Mock Data mimicking API response
    const [contests, setContests] = useState([
        { id: 1, name: "Codeforces Round 920 (Div. 2)", start_time: "2025-12-20T14:35:00.000Z", site: "CodeForces", url: "https://codeforces.com" },
        { id: 2, name: "Weekly Contest 380", start_time: "2025-12-21T02:30:00.000Z", site: "LeetCode", url: "https://leetcode.com" },
        { id: 3, name: "AtCoder Beginner Contest 337", start_time: "2025-12-21T12:00:00.000Z", site: "AtCoder", url: "https://atcoder.jp" },
        { id: 4, name: "Starters 115", start_time: "2025-12-24T14:30:00.000Z", site: "CodeChef", url: "https://codechef.com" },
    ]);

    const addToCalendar = (contest) => {
        const title = encodeURIComponent(contest.name);
        const start = new Date(contest.start_time).toISOString().replace(/-|:|\.\d\d\d/g, "");
        // End time assumed +2 hours for mock
        const end = new Date(new Date(contest.start_time).getTime() + 2 * 60 * 60 * 1000).toISOString().replace(/-|:|\.\d\d\d/g, "");

        // Google Calendar Link format
        const gCalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${start}/${end}&details=Contest+on+${contest.site}&location=${contest.url}`;

        window.open(gCalUrl, '_blank');
    };

    const getSiteColor = (site) => {
        switch (site) {
            case 'CodeForces': return '#1fa2ff';
            case 'LeetCode': return '#ffa116';
            case 'CodeChef': return '#5b4638';
            case 'AtCoder': return '#ffffff'; // Use white for atcoder on dark
            default: return '#bd00ff';
        }
    };

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1>Upcoming Contests</h1>
                <p>Sync these battles to your Google Calendar.</p>
            </header>

            <div className={styles.contestList}>
                {contests.map((contest) => (
                    <GlassCard key={contest.id} className={styles.contestCard} style={{ borderLeft: `4px solid ${getSiteColor(contest.site)}` }}>
                        <div className={styles.contestInfo}>
                            <span className={styles.siteBadge} style={{ backgroundColor: getSiteColor(contest.site) + '20', color: getSiteColor(contest.site) }}>
                                {contest.site}
                            </span>
                            <h3>{contest.name}</h3>
                            <p className={styles.time}>{new Date(contest.start_time).toLocaleString()}</p>
                        </div>
                        <div className={styles.actions}>
                            <button className={styles.calBtn} onClick={() => addToCalendar(contest)} title="Add to Google Calendar">
                                <FaCalendarPlus />
                            </button>
                            <a href={contest.url} target="_blank" rel="noopener noreferrer" className={styles.linkBtn}>
                                <FaExternalLinkAlt />
                            </a>
                        </div>
                    </GlassCard>
                ))}
            </div>
        </div>
    );
};

export default Contests;
