import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import styles from './WeekView.module.scss';
import GlassCard from '../components/GlassCard';
import { FaCheckCircle, FaRegCircle, FaPlay } from 'react-icons/fa';
import classNames from 'classnames';

const WeekView = () => {
    const { id } = useParams();
    const [weekData, setWeekData] = useState(null);
    const [selectedDay, setSelectedDay] = useState(null);
    const [progress, setProgress] = useState({});

    useEffect(() => {
        fetch(`${import.meta.env.VITE_API_URL}/api/curriculum/${id}`)
            .then(res => res.json())
            .then(data => {
                setWeekData(data);
                if (data.days && data.days.length > 0) {
                    setSelectedDay(data.days[0]);
                }
            })
            .catch(err => console.error(err));

        // Fetch progress
        fetch(`${import.meta.env.VITE_API_URL}/api/progress`)
            .then(res => res.json())
            .then(data => setProgress(data))
            .catch(err => console.error(err));

    }, [id]);

    const toggleTask = (dayId, taskIndex) => {
        // TODO: Implement task specific toggling.
        // For now, we just track "Day Complete" if all tasks done?
        // Simplifying: Just track checkbox state locally or via API
        console.log("Task toggled", dayId, taskIndex);
    };

    if (!weekData) return <div className={styles.loading}>Loading Curriculum...</div>;

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1>{weekData.title}</h1>
                <p>{weekData.description}</p>
            </header>

            <div className={styles.contentGrid}>
                {/* Days List */}
                <div className={styles.daysList}>
                    {weekData.days.map((day) => (
                        <GlassCard
                            key={day.id}
                            className={classNames(styles.dayCard, { [styles.activeDay]: selectedDay?.id === day.id })}
                            onClick={() => setSelectedDay(day)}
                        >
                            <div className={styles.dayHeader}>
                                <span>Day {day.id}</span>
                                {/* Add checkmark if day complete */}
                            </div>
                            <h3>{day.title}</h3>
                        </GlassCard>
                    ))}
                </div>

                {/* Active Day Content */}
                <div className={styles.dayContent}>
                    {selectedDay ? (
                        <div className={styles.dayDetail}>
                            <h2>Day {selectedDay.id}: {selectedDay.title}</h2>

                            {/* Videos */}
                            <div className={styles.section}>
                                <h3><FaPlay className={styles.icon} /> Video Resources</h3>
                                <div className={styles.videoList}>
                                    {selectedDay.videos?.map((vid, idx) => {
                                        const videoId = vid.url.split('v=')[1]?.split('&')[0];
                                        return (
                                            <div key={idx} className={styles.videoItem}>
                                                <div className={styles.videoTitle}>{vid.title}</div>
                                                {videoId ? (
                                                    <div className={styles.videoEmbed}>
                                                        <iframe
                                                            width="100%"
                                                            height="315"
                                                            src={`https://www.youtube.com/embed/${videoId}`}
                                                            title={vid.title}
                                                            frameBorder="0"
                                                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                                            allowFullScreen
                                                        ></iframe>
                                                    </div>
                                                ) : (
                                                    <a href={vid.url} target="_blank" rel="noopener noreferrer">Watch on YouTube</a>
                                                )}
                                            </div>
                                        );
                                    })}
                                    {selectedDay.videos?.length === 0 && <p className={styles.empty}>No videos today.</p>}
                                </div>
                            </div>

                            {/* Practice */}
                            <div className={styles.section}>
                                <h3>Practice & Tasks</h3>
                                <ul className={styles.taskList}>
                                    {selectedDay.practice?.map((task, idx) => (
                                        <li key={idx} className={styles.taskItem}>
                                            <button className={styles.checkbox} onClick={() => toggleTask(selectedDay.id, idx)}>
                                                <FaRegCircle />
                                            </button>
                                            <span>{task}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Project */}
                            {selectedDay.project && (
                                <GlassCard className={styles.projectCard}>
                                    <h3>🚀 Daily Project</h3>
                                    <p>{selectedDay.project}</p>
                                </GlassCard>
                            )}

                        </div>
                    ) : (
                        <div className={styles.placeholder}>Select a day to view content</div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default WeekView;
