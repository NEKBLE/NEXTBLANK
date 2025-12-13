import React from 'react';

export const WaterDropIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <style>{`
            .water-drop-fill {
                animation: water-drop-fill-anim 3s ease-in-out infinite alternate;
            }
            .humidity-symbol-anim {
                 animation: humidity-symbol-fade 3s ease-in-out infinite alternate;
            }
            @keyframes water-drop-fill-anim {
                from { y: 100%; }
                to { y: 50%; }
            }
             @keyframes humidity-symbol-fade {
                from { opacity: 0.3; }
                to { opacity: 1; }
            }
        `}</style>
        <defs>
            <linearGradient id="water-grad" x1="50%" y1="0%" x2="50%" y2="100%">
                <stop stopColor="#60A5FA" />
                <stop offset="1" stopColor="#3B82F6" />
            </linearGradient>
             <mask id="water-drop-mask-humidity">
                <path d="M12 2.69l5.66 5.66a8 8 0 11-11.31 0L12 2.69z" fill="white" />
            </mask>
        </defs>
        <path d="M12 2.69l5.66 5.66a8 8 0 11-11.31 0L12 2.69z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <rect mask="url(#water-drop-mask-humidity)" className="water-drop-fill" x="0" y="50%" width="100%" height="100%" fill="url(#water-grad)" opacity="0.5" />
        <g className="humidity-symbol-anim" fill="currentColor" stroke="none">
           <circle cx="9.5" cy="12" r="1.2" />
           <path d="M14.5 10.5 L10.5 14.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
           <circle cx="13" cy="15" r="1.2" />
        </g>
    </svg>
);