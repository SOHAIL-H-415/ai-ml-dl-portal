import React, { useEffect, useState } from 'react';
import GlassCard from '../components/GlassCard';

const Curriculum = () => {
    // Placeholder data until we connect to backend
    return (
        <div>
            <h1 style={{ marginBottom: '20px' }}>Your Journey</h1>
            <GlassCard>
                <h2>Welcome mostly to the AI Portal</h2>
                <p>Select a week from the sidebar to begin learning.</p>
            </GlassCard>
        </div>
    );
};

export default Curriculum;
