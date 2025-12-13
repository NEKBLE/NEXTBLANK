import React from 'react';

export const BasketballIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
     <style>{`
        .basketball-bounce {
            transform-origin: center bottom;
            animation: basketball-bounce-anim 2s ease-in-out infinite;
        }
        @keyframes basketball-bounce-anim {
            0%, 100% { transform: translateY(0) scale(1, 1); }
            50% { transform: translateY(-2px) scale(1, 1); }
            90% { transform: translateY(0) scale(1.05, 0.95); }
        }
    `}</style>
    <g className="basketball-bounce">
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M2.5 9.5C7.5 6 16.5 6 21.5 9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M2.5 14.5C7.5 18 16.5 18 21.5 14.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M12 2.0498V21.9498" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </g>
  </svg>
);