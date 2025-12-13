import React from 'react';

export const AlertTriangleIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <style>{`
        .alert-point {
            transform-origin: center bottom;
            animation: alert-shake 2.5s cubic-bezier(0.36, 0.07, 0.19, 0.97) infinite;
        }
        @keyframes alert-shake {
            10%, 90% { transform: translate3d(-0.5px, 0, 0) scale(1.02); }
            20%, 80% { transform: translate3d(1px, 0, 0); }
            30%, 50%, 70% { transform: translate3d(-2px, 0, 0) scale(0.98); }
            40%, 60% { transform: translate3d(2px, 0, 0); }
        }
    `}</style>
    <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <g className="alert-point">
        <line x1="12" y1="9" x2="12" y2="13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <line x1="12" y1="17" x2="12.01" y2="17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </g>
  </svg>
);