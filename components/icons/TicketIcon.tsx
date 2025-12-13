import React from 'react';

export const TicketIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <defs>
      <linearGradient id="ticket-grad" x1="12" y1="4" x2="12" y2="20" gradientUnits="userSpaceOnUse">
        <stop stopColor="#f472b6"/>
        <stop offset="1" stopColor="#ec4899"/>
      </linearGradient>
      <filter id="ticket-shadow" x="-50%" y="-50%" width="200%" height="200%">
        <feDropShadow dx="0" dy="1" stdDeviation="1.5" floodColor="rgba(236,72,153,0.4)"/>
      </filter>
    </defs>
    <g filter="url(#ticket-shadow)">
        <path d="M2 9.5C2 7.84315 3.34315 6.5 5 6.5H19C20.6569 6.5 22 7.84315 22 9.5V14.5C22 16.1569 20.6569 17.5 19 17.5H5C3.34315 17.5 2 16.1569 2 14.5V9.5Z" fill="url(#ticket-grad)"/>
        <path d="M16 6.5V17.5" stroke="white" strokeOpacity="0.3" strokeWidth="2" strokeLinecap="round" strokeDasharray="4 4"/>
    </g>
  </svg>
);