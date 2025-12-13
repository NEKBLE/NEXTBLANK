import React from 'react';

export const BaseballIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <style>{`
        .baseball-spin {
            transform-origin: center;
            animation: baseball-spin-anim 8s linear infinite;
        }
        @keyframes baseball-spin-anim {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
        }
    `}</style>
    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.5"/>
    <g className="baseball-spin">
        <path d="M19.0711 4.92893C15.1658 8.83417 15.1658 15.1658 19.0711 19.0711" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M4.92893 19.0711C8.83417 15.1658 8.83417 8.83417 4.92893 4.92893" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </g>
  </svg>
);