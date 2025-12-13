import React from 'react';

export const BanknotesIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
     <style>{`
        .banknote-anim {
            animation: banknote-float-anim 3s ease-in-out infinite;
        }
        @keyframes banknote-float-anim {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-2px); }
        }
    `}</style>
    <rect x="2" y="8" width="20" height="12" rx="2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="banknote-anim" style={{ animationDelay: '-1.5s' }}/>
    <path d="M4 4h16a2 2 0 0 1 2 2v2" stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="banknote-anim" />
    <circle cx="16" cy="14" r="2" stroke="currentColor" strokeWidth="1.5" className="banknote-anim" style={{ animationDelay: '-1.5s' }}/>
    </svg>
);