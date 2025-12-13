import React from 'react';

export const InfoIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <style>{`
        .info-pulse {
            animation: info-pulse-anim 2s ease-in-out infinite;
        }
        @keyframes info-pulse-anim {
            0%, 100% { transform: scale(1); opacity: 1; }
            50% { transform: scale(1.05); opacity: 0.8; }
        }
    `}</style>
    <g className="info-pulse">
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
        <line x1="12" y1="16" x2="12" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <line x1="12" y1="8" x2="12.01" y2="8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
    </g>
  </svg>
);