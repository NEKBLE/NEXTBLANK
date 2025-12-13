import React from 'react';

export const ThunderstormIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <style>{`
            .lightning-bolt-premium {
                animation: lightning-flash-premium 2.5s ease-in-out infinite;
                filter: drop-shadow(0 0 3px #FBBF24);
            }
            @keyframes lightning-flash-premium {
                0%, 45%, 100% { opacity: 0; }
                48% { opacity: 1; }
                50% { opacity: 0.3; }
                52% { opacity: 1; }
            }
        `}</style>
         <defs>
             <linearGradient id="cloud-grad-storm" x1="50%" y1="0%" x2="50%" y2="100%">
                <stop offset="0%" stopColor="#64748B" />
                <stop offset="100%" stopColor="#334155" />
            </linearGradient>
        </defs>
        <path d="M17.5 16H6.5C4.01472 16 2 13.9853 2 11.5C2 9.01472 4.01472 7 6.5 7C6.98396 4.0253 9.47465 2 12.5 2C15.5254 2 18.016 4.0253 18.5 7C20.9853 7 23 9.01472 23 11.5C23 13.9853 20.9853 16 18.5 16H17.5Z" fill="url(#cloud-grad-storm)" stroke="#334155" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M11 15 l-3 5 h5 l-3 5" stroke="#FBBF24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lightning-bolt-premium"/>
    </svg>
);