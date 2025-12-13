import React from 'react';

export const SendIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
     <style>{`
        .send-fly {
            transition: transform 0.3s cubic-bezier(0.25, 1, 0.5, 1);
        }
        *:active > .send-fly {
            transform: translate(2px, -2px);
        }
    `}</style>
    <g className="send-fly">
        <path d="M22 2L11 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M22 2L15 22L11 13L2 9L22 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </g>
  </svg>
);