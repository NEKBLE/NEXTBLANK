import React from 'react';

export const ChartBarIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <style>{`
        .chart-bar {
            transform-origin: bottom;
            animation: chart-bar-grow 1.5s cubic-bezier(0.25, 1, 0.5, 1) infinite;
        }
        @keyframes chart-bar-grow {
            0%, 100% { transform: scaleY(0.2); }
            50% { transform: scaleY(1); }
        }
    `}</style>
    <path d="M18 20V10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="chart-bar" style={{ animationDelay: '0s' }}/>
    <path d="M12 20V4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="chart-bar" style={{ animationDelay: '0.2s' }}/>
    <path d="M6 20V14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="chart-bar" style={{ animationDelay: '0.4s' }}/>
  </svg>
);