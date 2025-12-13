import React from 'react';

export const ChartPieIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
     <style>{`
        .chart-pie-slice {
            transform-origin: center;
            animation: chart-pie-reveal 2s ease-in-out infinite alternate;
        }
        @keyframes chart-pie-reveal {
            from { transform: rotate(-90deg); }
            to { transform: rotate(0deg); }
        }
    `}</style>
    <path d="M21.21 15.89A10 10 0 118 2.83" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M22 12A10 10 0 0012 2v10h10z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="chart-pie-slice"/>
  </svg>
);