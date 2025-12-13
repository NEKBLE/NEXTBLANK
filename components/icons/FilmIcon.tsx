import React from 'react';

export const FilmIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
     <style>{`
        .film-frame {
            animation: film-scroll 2s linear infinite;
        }
        @keyframes film-scroll {
            from { transform: translateY(0); }
            to { transform: translateY(-4px); }
        }
    `}</style>
    <rect x="2" y="3" width="20" height="18" rx="2" stroke="currentColor" strokeWidth="2"/>
    <g className="film-frame">
        <path d="M7 3v18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M17 3v18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M2 8h20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M2 12h20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M2 16h20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </g>
  </svg>
);