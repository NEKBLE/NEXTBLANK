import React from 'react';

export const BriefingIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M4 7.5V16.5C4 17.0523 4.44772 17.5 5 17.5H7.5L13.5 21.5V2.5L7.5 6.5H5C4.44772 6.5 4 6.94772 4 7.5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M17.5 8C18.423 9.40466 18.423 11.3953 17.5 12.8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M19.5 6C21.4442 8.7943 21.4442 12.7057 19.5 15.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ animation: 'briefing-pulse 2s infinite ease-out' }} />
    <style>{`
        @keyframes briefing-pulse {
            0% { opacity: 0.3; }
            50% { opacity: 1; }
            100% { opacity: 0.3; }
        }
    `}</style>
  </svg>
);
