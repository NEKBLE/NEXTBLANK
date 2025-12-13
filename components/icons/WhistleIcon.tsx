import React from 'react';

export const WhistleIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <defs>
      <linearGradient id="whistle-grad" x1="12" y1="3" x2="12" y2="21" gradientUnits="userSpaceOnUse">
        <stop stopColor="#e2e8f0"/>
        <stop offset="1" stopColor="#94a3b8"/>
      </linearGradient>
      <filter id="whistle-shadow" x="-50%" y="-50%" width="200%" height="200%">
        <feDropShadow dx="0" dy="1" stdDeviation="1.5" floodColor="rgba(0,0,0,0.2)"/>
      </filter>
    </defs>
    <g filter="url(#whistle-shadow)">
      <circle cx="18" cy="11" r="4" fill="url(#whistle-grad)"/>
      <path d="M14 11H10C8.34315 11 7 9.65685 7 8V6C7 4.34315 5.65685 3 4 3H3" stroke="url(#whistle-grad)" strokeWidth="2.5" strokeLinecap="round"/>
      <circle cx="18" cy="11" r="1.5" fill="#94a3b8"/>
    </g>
  </svg>
);