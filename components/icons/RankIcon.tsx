import React from 'react';

export const RankIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <defs>
      <linearGradient id="rank-grad" x1="12" y1="3" x2="12" y2="21" gradientUnits="userSpaceOnUse">
        <stop stopColor="#a78bfa"/>
        <stop offset="1" stopColor="#8b5cf6"/>
      </linearGradient>
      <filter id="rank-shadow" x="-50%" y="-50%" width="200%" height="200%">
        <feDropShadow dx="0" dy="1" stdDeviation="1.5" floodColor="rgba(139,92,246,0.4)"/>
      </filter>
    </defs>
    <g filter="url(#rank-shadow)">
      <circle cx="12" cy="8" r="4" fill="url(#rank-grad)"/>
      <path d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975C7.29415 20.0076 9.52434 21 12 21C14.4757 21 16.7058 20.0076 17.982 18.725Z" fill="url(#rank-grad)"/>
    </g>
  </svg>
);