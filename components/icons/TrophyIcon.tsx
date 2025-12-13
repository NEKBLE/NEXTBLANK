import React from 'react';

export const TrophyIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <style>{`
        .trophy-shine {
            animation: trophy-shine-anim 3s ease-in-out infinite;
        }
        @keyframes trophy-shine-anim {
            0%, 100% {
                opacity: 0;
                transform: translateX(-100%) skewX(-15deg);
            }
            20% {
                opacity: 0.8;
                transform: translateX(100%) skewX(-15deg);
            }
        }
    `}</style>
    <path d="M12 22s8-4 8-10V5H4v7c0 6 8 10 8 10z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 12V2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M4 5h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M8 22h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path className="trophy-shine" d="M4 5h16" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);