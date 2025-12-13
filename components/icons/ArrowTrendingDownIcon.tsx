import React from 'react';

export const ArrowTrendingDownIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
     <style>{`
        .trending-arrow-down-animated {
            stroke-dasharray: 42;
            stroke-dashoffset: 42;
            animation: trending-arrow-draw 1s cubic-bezier(0.25, 1, 0.5, 1) 0.2s forwards;
        }
        @keyframes trending-arrow-draw { to { stroke-dashoffset: 0; } }
    `}</style>
    <defs>
      <linearGradient id="atd-grad-simple" x1="7" y1="7" x2="17" y2="17" gradientUnits="userSpaceOnUse">
        <stop stopColor="#60a5fa"/>
        <stop offset="1" stopColor="#3b82f6"/>
      </linearGradient>
    </defs>
    <path className="trending-arrow-down-animated" d="M7 7L17 17M17 17V7M17 17H7" stroke="url(#atd-grad-simple)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);