import React from 'react';

export const ArrowTrendingUpIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <style>{`
        .trending-graph-line {
            stroke-dasharray: 100;
            stroke-dashoffset: 100;
            animation: draw-graph-line 1.2s cubic-bezier(0.25, 1, 0.5, 1) forwards;
        }
        .trending-graph-pulse {
            animation: pulse-graph 2.5s ease-in-out infinite;
            animation-delay: 1.2s; /* Start after drawing */
        }
        @keyframes draw-graph-line { to { stroke-dashoffset: 0; } }
        @keyframes pulse-graph {
            0%, 100% { stroke-width: 2; }
            50% { stroke-width: 2.5; }
        }
    `}</style>
    <g className="trending-graph-pulse">
        <path className="trending-graph-line" d="M3 19.5L9 13.5L13 17.5L21 9.5M21 9.5H15.5M21 9.5V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </g>
  </svg>
);