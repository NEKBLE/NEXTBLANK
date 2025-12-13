import React from 'react';

export const ThermometerIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <style>{`
        .thermo-level {
            stroke-dasharray: 10;
            stroke-dashoffset: 10;
            animation: thermo-level-fill 2s ease-in-out infinite alternate;
        }
        @keyframes thermo-level-fill {
            from { stroke-dashoffset: 10; }
            to { stroke-dashoffset: 4; }
        }
    `}</style>
    <path d="M14 14.76V3.5a2.5 2.5 0 00-5 0v11.26a4.5 4.5 0 105 0z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 18.5V9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="thermo-level" />
  </svg>
);