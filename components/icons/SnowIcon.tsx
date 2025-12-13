import React from 'react';

export const SnowIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <style>{`
            .snow-flake-premium {
                transform-origin: center;
                animation: snow-fall-premium 6s linear infinite;
            }
            @keyframes snow-fall-premium {
                0% { transform: translate(0, -4px) rotate(0deg); opacity: 0; }
                20% { opacity: 1; }
                90% { opacity: 1; }
                100% { transform: translate(1px, 8px) rotate(90deg); opacity: 0; }
            }
        `}</style>
         <defs>
             <linearGradient id="cloud-grad-snow" x1="50%" y1="0%" x2="50%" y2="100%">
                <stop offset="0%" stopColor="#E2E8F0" />
                <stop offset="100%" stopColor="#CBD5E1" />
            </linearGradient>
        </defs>
        <path d="M17.5 16H6.5C4.01472 16 2 13.9853 2 11.5C2 9.01472 4.01472 7 6.5 7C6.98396 4.0253 9.47465 2 12.5 2C15.5254 2 18.016 4.0253 18.5 7C20.9853 7 23 9.01472 23 11.5C23 13.9853 20.9853 16 18.5 16H17.5Z" fill="url(#cloud-grad-snow)" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <g stroke="#93C5FD" strokeWidth="1.5" strokeLinecap="round">
            <g className="snow-flake-premium" style={{ animationDelay: '0s' }}>
                <path d="M8 18 v3 M6.5 19.5 h3 M7.2 18 l1.6 1.6 M9.8 18 l-1.6 1.6" />
            </g>
            <g className="snow-flake-premium" style={{ animationDelay: '-3s' }}>
                 <path d="M16 18 v3 M14.5 19.5 h3 M15.2 18 l1.6 1.6 M17.8 18 l-1.6 1.6" />
            </g>
        </g>
    </svg>
);