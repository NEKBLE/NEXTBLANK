import React from 'react';

export const FlameIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <style>{`
        .flame-path-anim {
            transform-origin: 50% 95%;
            animation: flame-flicker-anim 2s ease-in-out infinite;
        }
        @keyframes flame-flicker-anim {
            0%, 100% { transform: scale(1, 1) skewX(0); }
            25% { transform: scale(1.05, 0.95) skewX(8deg); }
            50% { transform: scale(0.95, 1.05) skewX(-8deg); }
            75% { transform: scale(1.02, 0.98) skewX(4deg); }
        }
    `}</style>
    <path className="flame-path-anim" d="M12 2C8.5 6.5 7 10 9.5 13C11.5 15.5 10.5 18 12 22C13.5 18 12.5 15.5 14.5 13C17 10 15.5 6.5 12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);