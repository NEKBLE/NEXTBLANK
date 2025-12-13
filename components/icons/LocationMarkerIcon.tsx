import React from 'react';

export const LocationMarkerIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <defs>
      <linearGradient id="lm-grad" x1="12" y1="2" x2="12" y2="22" gradientUnits="userSpaceOnUse">
        <stop stopColor="#f87171"/>
        <stop offset="1" stopColor="#ef4444"/>
      </linearGradient>
      <filter id="lm-shadow" x="-50%" y="-50%" width="200%" height="200%">
        <feDropShadow dx="0" dy="1" stdDeviation="1.5" floodColor="rgba(239,68,68,0.4)"/>
      </filter>
    </defs>
    <g filter="url(#lm-shadow)">
      <path d="M12 2C8.13401 2 5 5.13401 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 5.13401 15.866 2 12 2Z" fill="url(#lm-grad)"/>
      <circle cx="12" cy="9" r="3" fill="white"/>
    </g>
  </svg>
);