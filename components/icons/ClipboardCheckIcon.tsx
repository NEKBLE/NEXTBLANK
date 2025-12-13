import React from 'react';

export const ClipboardCheckIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <style>{`
        .clipboard-check {
            stroke-dasharray: 14;
            stroke-dashoffset: 14;
            animation: clipboard-check-draw 2s ease-in-out infinite;
            animation-delay: 0.5s;
        }
        @keyframes clipboard-check-draw {
            0% { stroke-dashoffset: 14; }
            50% { stroke-dashoffset: 0; }
            100% { stroke-dashoffset: 14; }
        }
    `}</style>
    <path d="M16 4h2a2 2 0 012 2v14a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2h2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <rect x="8" y="2" width="8" height="4" rx="1" ry="1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M9 14l2 2 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="clipboard-check" />
  </svg>
);