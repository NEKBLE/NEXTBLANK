import React from 'react';

export const SparklesIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <style>{`
        .sparkle {
            animation: sparkle-twinkle 2s ease-in-out infinite;
        }
        @keyframes sparkle-twinkle {
            0%, 100% { opacity: 1; transform: scale(1); }
            50% { opacity: 0.5; transform: scale(0.8); }
        }
    `}</style>
    <defs>
      <linearGradient id="sp-grad" x1="12" y1="3" x2="12" y2="21" gradientUnits="userSpaceOnUse">
        <stop stopColor="#fde047"/>
        <stop offset="1" stopColor="#facc15"/>
      </linearGradient>
       <filter id="sp-shadow" x="-50%" y="-50%" width="200%" height="200%">
        <feDropShadow dx="0" dy="1" stdDeviation="1.5" floodColor="rgba(250,204,21,0.4)"/>
      </filter>
    </defs>
    <g filter="url(#sp-shadow)">
        <path className="sparkle" d="M12 2L9.93905 9.93905L2 12L9.93905 14.0609L12 22L14.0609 14.0609L22 12L14.0609 9.93905L12 2Z" fill="url(#sp-grad)"/>
        <path className="sparkle" style={{ animationDelay: '0.5s' }} d="M20 2L19.5 4L18 4.5L19.5 5L20 7L20.5 5L22 4.5L20.5 4L20 2Z" fill="url(#sp-grad)" opacity="0.8"/>
        <path className="sparkle" style={{ animationDelay: '1s' }} d="M5 17L4.6 18.2L3 18.5L4.6 18.8L5 20L5.4 18.8L7 18.5L5.4 18.2L5 17Z" fill="url(#sp-grad)" opacity="0.7"/>
    </g>
  </svg>
);