import React, { useState, useEffect } from 'react';
import styles from './SettingsModal.module.scss';
import GlassCard from './GlassCard';
import { FaTimes, FaSave, FaKey, FaUser } from 'react-icons/fa';

const SettingsModal = ({ onClose }) => {
    const [apiKey, setApiKey] = useState('');
    const [leetcode, setLeetcode] = useState('');
    const [codechef, setCodechef] = useState('');
    const [gfg, setGfg] = useState('');

    useEffect(() => {
        setApiKey(localStorage.getItem('gemini_api_key') || '');
        setLeetcode(localStorage.getItem('leetcode_user') || '');
        setCodechef(localStorage.getItem('codechef_user') || '');
        setGfg(localStorage.getItem('gfg_user') || '');
    }, []);

    const handleSave = () => {
        localStorage.setItem('gemini_api_key', apiKey);
        localStorage.setItem('leetcode_user', leetcode);
        localStorage.setItem('codechef_user', codechef);
        localStorage.setItem('gfg_user', gfg);
        onClose();
        window.location.reload(); // Reload to apply changes (simple way)
    };

    return (
        <div className={styles.overlay}>
            <GlassCard className={styles.modal}>
                <div className={styles.header}>
                    <h2>Settings</h2>
                    <button onClick={onClose}><FaTimes /></button>
                </div>

                <div className={styles.section}>
                    <h3><FaKey /> AI Configuration</h3>
                    <div className={styles.inputGroup}>
                        <label>Gemini API Key</label>
                        <input
                            type="password"
                            placeholder="Enter your Gemini Flash API Key"
                            value={apiKey}
                            onChange={(e) => setApiKey(e.target.value)}
                        />
                        <small>Required for AI Tutor to function.</small>
                    </div>
                </div>

                <div className={styles.section}>
                    <h3><FaUser /> Coding Profiles</h3>
                    <div className={styles.inputGroup}>
                        <label>LeetCode Username</label>
                        <input type="text" value={leetcode} onChange={(e) => setLeetcode(e.target.value)} />
                    </div>
                    <div className={styles.inputGroup}>
                        <label>CodeChef Username</label>
                        <input type="text" value={codechef} onChange={(e) => setCodechef(e.target.value)} />
                    </div>
                    <div className={styles.inputGroup}>
                        <label>GeeksForGeeks Username</label>
                        <input type="text" value={gfg} onChange={(e) => setGfg(e.target.value)} />
                    </div>
                </div>

                <button className={styles.saveBtn} onClick={handleSave}>
                    <FaSave /> Save Changes
                </button>
            </GlassCard>
        </div>
    );
};

export default SettingsModal;
