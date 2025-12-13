import React from 'react';

export const SunIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <style>{`
            .sun-rays-premium {
                transform-origin: center;
                animation: sun-rotate-premium 15s linear infinite;
            }
            .sun-body-premium {
                 transform-origin: center;
                 animation: sun-pulse-premium 4s ease-in-out infinite;
            }
            @keyframes sun-rotate-premium {
                to { transform: rotate(360deg); }
            }
            @keyframes sun-pulse-premium {
                0%, 100% { transform: scale(1); opacity: 1; }
                50% { transform: scale(1.03); opacity: 0.95; }
            }
        `}</style>
        <defs>
            <linearGradient id="sun-grad-premium" x1="50%" y1="0%" x2="50%" y2="100%">
                <stop offset="0%" stopColor="#FFD60A" />
                <stop offset="100%" stopColor="#FFC300" />
            </linearGradient>
             <filter id="sun-glow-premium" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur in="SourceGraphic" stdDeviation="1" result="blur" />
                <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                </feMerge>
            </filter>
        </defs>
        <g stroke="url(#sun-grad-premium)" strokeWidth="1.5" strokeLinecap="round">
            <g className="sun-rays-premium">
                <line x1="12" y1="2" x2="12" y2="4" />
                <line x1="12" y1="20" x2="12" y2="22" />
                <line x1="4.93" y1="4.93" x2="6.34" y2="6.34" />
                <line x1="17.66" y1="17.66" x2="19.07" y2="19.07" />
                <line x1="2" y1="12" x2="4" y2="12" />
                <line x1="20" y1="12" x2="22" y2="12" />
                <line x1="4.93" y1="19.07" x2="6.34" y2="17.66" />
                <line x1="17.66" y1="6.34" x2="19.07" y2="4.93" />
            </g>
        </g>
        <circle cx="12" cy="12" r="5" fill="url(#sun-grad-premium)" className="sun-body-premium" filter="url(#sun-glow-premium)" />
    </svg>
);