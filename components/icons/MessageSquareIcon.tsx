import React from 'react';

export const MessageSquareIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <style>{`
        .typing-dot {
            opacity: 0;
            animation: typing-dot-anim 1.5s ease-in-out infinite;
        }
        @keyframes typing-dot-anim {
            0%, 20% { opacity: 0; }
            50% { opacity: 1; }
            100% { opacity: 0; }
        }
    `}</style>
    <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="8" cy="10" r="1" fill="currentColor" className="typing-dot" style={{ animationDelay: '0s' }} />
    <circle cx="12" cy="10" r="1" fill="currentColor" className="typing-dot" style={{ animationDelay: '0.2s' }} />
    <circle cx="16" cy="10" r="1" fill="currentColor" className="typing-dot" style={{ animationDelay: '0.4s' }} />
  </svg>
);