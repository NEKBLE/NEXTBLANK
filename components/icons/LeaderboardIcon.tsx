import React from 'react';

export const LeaderboardIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <defs>
      <linearGradient id="lb-grad" x1="12" y1="3" x2="12" y2="21" gradientUnits="userSpaceOnUse">
        <stop stopColor="#fbbf24"/>
        <stop offset="1" stopColor="#f59e0b"/>
      </linearGradient>
      <filter id="lb-shadow" x="-50%" y="-50%" width="200%" height="200%">
        <feDropShadow dx="0" dy="1" stdDeviation="1.5" floodColor="rgba(245,158,11,0.4)"/>
      </filter>
    </defs>
    <g filter="url(#lb-shadow)">
        <rect x="3" y="12" width="5" height="9" rx="2" fill="url(#lb-grad)" fillOpacity="0.6"/>
        <rect x="9.5" y="8" width="5" height="13" rx="2" fill="url(#lb-grad)"/>
        <rect x="16" y="4" width="5" height="17" rx="2" fill="url(#lb-grad)" fillOpacity="0.8"/>
    </g>
  </svg>
);