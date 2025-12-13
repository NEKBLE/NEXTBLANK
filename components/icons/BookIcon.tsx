import React from 'react';

export const BookIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
     <style>{`
        .book-page-turn {
            transform-origin: left center;
            animation: book-page-turn-anim 2s ease-in-out infinite;
        }
        @keyframes book-page-turn-anim {
            0%, 100% { transform: scaleX(1); }
            50% { transform: scaleX(0.1); }
        }
    `}</style>
    <path d="M4 19.5A2.5 2.5 0 016.5 17H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M6.5 2H20v15H6.5A2.5 2.5 0 014 14.5V4.5A2.5 2.5 0 016.5 2z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M9 6h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="book-page-turn" style={{ animationDelay: '0s' }} />
    <path d="M9 10h3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="book-page-turn" style={{ animationDelay: '-1s' }} />
  </svg>
);