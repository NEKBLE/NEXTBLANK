import React from 'react';

export const EntertainmentIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <style>{`
        .film-reel-rotate {
            transform-origin: center;
            animation: film-reel-spin 8s linear infinite;
        }
        @keyframes film-reel-spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
        }
    `}</style>
    <defs>
      <linearGradient id="ent-reel-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#a78bfa" />
        <stop offset="100%" stopColor="#f472b6" />
      </linearGradient>
    </defs>
    <g className="film-reel-rotate">
      <circle cx="12" cy="12" r="9" stroke="url(#ent-reel-grad)" strokeWidth="2"/>
      <circle cx="12" cy="12" r="3" fill="url(#ent-reel-grad)"/>
      <path d="M12 3 v2" stroke="url(#ent-reel-grad)" strokeWidth="2" strokeLinecap="round"/>
      <path d="M12 21 v-2" stroke="url(#ent-reel-grad)" strokeWidth="2" strokeLinecap="round"/>
      <path d="M21 12 h-2" stroke="url(#ent-reel-grad)" strokeWidth="2" strokeLinecap="round"/>
      <path d="M3 12 h2" stroke="url(#ent-reel-grad)" strokeWidth="2" strokeLinecap="round"/>
      <path d="M18.36 5.64 l-1.41 1.41" stroke="url(#ent-reel-grad)" strokeWidth="2" strokeLinecap="round"/>
      <path d="M5.64 18.36 l1.41 -1.41" stroke="url(#ent-reel-grad)" strokeWidth="2" strokeLinecap="round"/>
    </g>
  </svg>
);