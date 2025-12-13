import React from 'react';

export const NewspaperIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <style>{`
        .news-line-anim {
            stroke-dasharray: 8;
            stroke-dashoffset: 8;
            animation: draw-news-line 3s ease-in-out infinite;
        }
        @keyframes draw-news-line {
            0% { stroke-dashoffset: 8; }
            30% { stroke-dashoffset: 0; }
            70% { stroke-dashoffset: 0; }
            100% { stroke-dashoffset: -8; }
        }
    `}</style>
    <path d="M19 20H5C3.89543 20 3 19.1046 3 18V6C3 4.89543 3.89543 4 5 4H16L21 9V18C21 19.1046 20.1046 20 19 20Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M16 4V9H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M7 12h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="news-line-anim" style={{ animationDelay: '0s' }}/>
    <path d="M7 16h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="news-line-anim" style={{ animationDelay: '-1.5s' }}/>
  </svg>
);