import React from 'react';

export const GamepadIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <defs>
      <linearGradient id="gp-grad" x1="12" y1="5" x2="12" y2="19" gradientUnits="userSpaceOnUse">
        <stop stopColor="#334155"/>
        <stop offset="1" stopColor="#1e293b"/>
      </linearGradient>
      <filter id="gp-shadow" x="-50%" y="-50%" width="200%" height="200%">
        <feDropShadow dx="0" dy="1" stdDeviation="1.5" floodColor="rgba(0,0,0,0.4)"/>
      </filter>
    </defs>
    <g filter="url(#gp-shadow)">
      <path d="M21 9C21 6.23858 18.7614 4 16 4H8C5.23858 4 3 6.23858 3 9V15C3 17.7614 5.23858 20 8 20H16C18.7614 20 21 17.7614 21 15V9Z" fill="url(#gp-grad)"/>
      <path d="M7 10V14" stroke="#64748b" strokeWidth="2" strokeLinecap="round"/>
      <path d="M9 12H5" stroke="#64748b" strokeWidth="2" strokeLinecap="round"/>
      <circle cx="16.5" cy="10.5" r="1.5" fill="#ef4444"/>
      <circle cx="14" cy="13" r="1.5" fill="#3b82f6"/>
    </g>
  </svg>
);