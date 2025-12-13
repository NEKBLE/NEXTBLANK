import React from 'react';

export const MusicNoteIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
     <style>{`
        .music-note-float {
            animation: music-note-float-anim 3s ease-in-out infinite;
        }
        @keyframes music-note-float-anim {
            0% { transform: translate(0, 0); opacity: 1; }
            50% { transform: translate(1px, -4px); opacity: 1; }
            100% { transform: translate(2px, -8px); opacity: 0; }
        }
    `}</style>
    <path d="M9 18V5l12-2v13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="6" cy="18" r="3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="18" cy="16" r="3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M9 10l3-1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="music-note-float" style={{ animationDelay: '-1.5s' }}/>
    <path d="M21 8l-3-1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="music-note-float" />
  </svg>
);