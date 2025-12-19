import React, { useState, useRef, useEffect } from 'react';
import styles from './AIAssistant.module.scss';
import { FaPaperPlane, FaRobot } from 'react-icons/fa';

const AIAssistant = () => {
    const [messages, setMessages] = useState([
        { id: 1, text: "Hi! I'm your AI Tutor. Ask me about today's topic.", sender: 'ai' }
    ]);
    const [input, setInput] = useState('');
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages]);

    const handleSend = async () => {
        if (!input.trim()) return;

        const userMsg = { id: Date.now(), text: input, sender: 'user' };
        setMessages(prev => [...prev, userMsg]);
        setInput('');

        const apiKey = localStorage.getItem('gemini_api_key');

        if (!apiKey) {
            setTimeout(() => {
                setMessages(prev => [...prev, { id: Date.now(), text: "Please set your Gemini API Key in Settings (Gear Icon) to chat.", sender: 'ai' }]);
            }, 500);
            return;
        }

        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/api/chat`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: input, apiKey })
            });

            const data = await response.json();
            const aiMsg = { id: Date.now() + 1, text: data.reply || "Error: No response.", sender: 'ai' };
            setMessages(prev => [...prev, aiMsg]);

        } catch (error) {
            setMessages(prev => [...prev, { id: Date.now() + 1, text: "Error connecting to AI.", sender: 'ai' }]);
        }
    };

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <FaRobot className={styles.icon} /> AI Tutor
            </div>
            <div className={styles.chatWindow}>
                {messages.map((msg) => (
                    <div key={msg.id} className={`${styles.message} ${msg.sender === 'user' ? styles.user : styles.ai}`}>
                        {msg.text}
                    </div>
                ))}
                <div ref={messagesEndRef} />
            </div>
            <div className={styles.inputArea}>
                <input
                    type="text"
                    placeholder="Ask a question..."
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                />
                <button onClick={handleSend}><FaPaperPlane /></button>
            </div>
        </div>
    );
};

export default AIAssistant;
