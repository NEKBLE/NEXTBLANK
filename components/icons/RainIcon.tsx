import React from 'react';

export const RainIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <style>{`
            .rain-drop-premium {
                animation: rain-fall-premium 1.5s linear infinite;
                transform-origin: center;
            }
            @keyframes rain-fall-premium {
                0% { transform: translateY(-2px) scaleY(1); opacity: 0; }
                20% { opacity: 1; }
                90% { opacity: 1; transform: translateY(8px) scaleY(1.2); }
                100% { transform: translateY(10px) scaleY(1.2); opacity: 0; }
            }
        `}</style>
        <defs>
             <linearGradient id="cloud-grad-rain" x1="50%" y1="0%" x2="50%" y2="100%">
                <stop offset="0%" stopColor="#CBD5E1" />
                <stop offset="100%" stopColor="#94A3B8" />
            </linearGradient>
             <linearGradient id="rain-grad-premium" x1="50%" y1="0%" x2="50%" y2="100%">
                <stop offset="0%" stopColor="#60A5FA" />
                <stop offset="100%" stopColor="#3B82F6" />
            </linearGradient>
        </defs>
        <path d="M17.5 16H6.5C4.01472 16 2 13.9853 2 11.5C2 9.01472 4.01472 7 6.5 7C6.98396 4.0253 9.47465 2 12.5 2C15.5254 2 18.016 4.0253 18.5 7C20.9853 7 23 9.01472 23 11.5C23 13.9853 20.9853 16 18.5 16H17.5Z" fill="url(#cloud-grad-rain)" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <g stroke="url(#rain-grad-premium)" strokeWidth="1.5" strokeLinecap="round">
            <path d="M8 18 L7 22" className="rain-drop-premium" style={{ animationDelay: '0s' }}/>
            <path d="M12 18 L11 22" className="rain-drop-premium" style={{ animationDelay: '0.8s' }}/>
            <path d="M16 18 L15 22" className="rain-drop-premium" style={{ animationDelay: '0.4s' }}/>
        </g>
    </svg>
);