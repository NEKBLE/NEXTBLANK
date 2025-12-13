import React from 'react';

export const SoccerBallIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
     <style>{`
        .soccer-ball-rotate {
            transform-origin: center;
            animation: soccer-ball-rotate-anim 10s linear infinite;
        }
        @keyframes soccer-ball-rotate-anim {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
        }
    `}</style>
    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5"/>
    <g className="soccer-ball-rotate">
        <polygon points="12,9.5 10.5,11.5 11.2,13.8 12.8,13.8 13.5,11.5" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M12 2.05L12 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M12 18l.001 3.95" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M19.79,8.21L17,9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M7,14.5L4.21,15.79" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
         <path d="M19.79,15.79L17,14.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M7,9.5L4.21,8.21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </g>
  </svg>
);