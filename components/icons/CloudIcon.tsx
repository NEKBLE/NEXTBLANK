import React from 'react';

export const CloudIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <style>{`
            .cloud-premium {
                animation: cloud-float-premium 8s ease-in-out infinite;
            }
            @keyframes cloud-float-premium {
                0%, 100% { transform: translateX(0); }
                50% { transform: translateX(-2px); }
            }
        `}</style>
        <defs>
             <linearGradient id="cloud-grad-premium" x1="50%" y1="0%" x2="50%" y2="100%">
                <stop offset="0%" stopColor="#F1F5F9" />
                <stop offset="100%" stopColor="#E2E8F0" />
            </linearGradient>
        </defs>
        <g className="cloud-premium">
          <path d="M17.5 19H6.5C4.01472 19 2 16.9853 2 14.5C2 12.0147 4.01472 10 6.5 10C6.98396 7.0253 9.47465 5 12.5 5C15.5254 5 18.016 7.0253 18.5 10C20.9853 10 23 12.0147 23 14.5C23 16.9853 20.9853 19 18.5 19H17.5Z" fill="url(#cloud-grad-premium)" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </g>
    </svg>
);