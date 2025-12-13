import React from 'react';

export const WindIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <style>{`
            .wind-line-premium-new {
                stroke-dasharray: 20;
                stroke-dashoffset: -20;
                animation: wind-blow-premium-new 2.5s ease-in-out infinite;
            }
            @keyframes wind-blow-premium-new {
                0% { stroke-dashoffset: 20; }
                50% { stroke-dashoffset: 0; }
                100% { stroke-dashoffset: -20; }
            }
        `}</style>
        <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 12h11a3 3 0 1 1-3 3" className="wind-line-premium-new" style={{ animationDelay: '0s' }}/>
            <path d="M3 7h7a3 3 0 1 0-3 3" className="wind-line-premium-new" style={{ animationDelay: '-1.25s' }}/>
            <path d="M3 17h15a3 3 0 1 0-3-3" className="wind-line-premium-new" style={{ animationDelay: '-0.6s' }}/>
        </g>
    </svg>
);