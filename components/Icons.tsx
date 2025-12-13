
import React from 'react';

// --- Tab & Navigation Icons ---

export const ArrowTrendingUpIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <style>{`
        .is-active .trend-line {
            stroke-dasharray: 24;
            stroke-dashoffset: 24;
            animation: trend-draw 1.5s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }
        .is-active .trend-arrow {
            opacity: 0;
            animation: trend-fade-in 0.5s ease-out 1s forwards;
        }
        @keyframes trend-draw { to { stroke-dashoffset: 0; } }
        @keyframes trend-fade-in { to { opacity: 1; } }
    `}</style>
    <path className="trend-line" d="M22 7L13.5 15.5L8.5 10.5L2 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path className="trend-arrow" d="M17 7H22V12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const BanknotesIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <style>{`
        .is-active .bill-wave {
            transform-origin: center;
            animation: bill-wave-anim 3s ease-in-out infinite;
        }
        @keyframes bill-wave-anim {
            0%, 100% { transform: rotate(0deg) translateY(0); }
            25% { transform: rotate(-3deg) translateY(-1px); }
            75% { transform: rotate(3deg) translateY(1px); }
        }
    `}</style>
    <g className="bill-wave">
        <rect x="3" y="6" width="18" height="12" rx="2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="12" cy="12" r="2" stroke="currentColor" strokeWidth="2"/>
        <path d="M6 12H7" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M17 12H18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    </g>
  </svg>
);

export const SparklesIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <style>{`
        .is-active .chat-bubble {
            animation: chat-float 3s ease-in-out infinite;
        }
        .is-active .chat-star {
            transform-origin: 12px 12px;
            animation: star-spin 4s linear infinite;
        }
        @keyframes chat-float {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-3px); }
        }
        @keyframes star-spin {
            0% { transform: rotate(0deg) scale(1); }
            50% { transform: rotate(180deg) scale(1.2); }
            100% { transform: rotate(360deg) scale(1); }
        }
    `}</style>
    <g className="chat-bubble">
        <path d="M21 11.5C21 16.75 16.97 21 12 21C10.74 21 9.55 20.74 8.45 20.26L3 21.5L4.77 17.95C3.65 16.5 3 14.65 3 11.5C3 6.25 7.03 2 12 2C16.97 2 21 6.25 21 11.5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </g>
    <path className="chat-star" d="M12 7L13.5 10.5L17 12L13.5 13.5L12 17L10.5 13.5L7 12L10.5 10.5L12 7Z" fill="currentColor" stroke="none"/>
  </svg>
);

// --- Action & UI Icons ---

export const SearchIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M20 20L16 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const RefreshCwIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M22 10C21.3636 6.36364 17.7273 3 12 3C7.02944 3 3 7.02944 3 12C3 16.9706 7.02944 21 12 21C15.866 21 19.1557 18.57 20.42 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M22 4V10H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const MessageSquareIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <style>{`
        .typing-dot { animation: type-pulse 1.4s infinite ease-in-out both; }
        .d1 { animation-delay: 0s; }
        .d2 { animation-delay: 0.2s; }
        .d3 { animation-delay: 0.4s; }
        @keyframes type-pulse {
            0%, 80%, 100% { opacity: 0; transform: scale(0.8); }
            40% { opacity: 1; transform: scale(1); }
        }
    `}</style>
    <path d="M3 20.29V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H7.961a2 2 0 0 0-1.561.75l-2.331 2.914A.6.6 0 0 1 3 20.29z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <circle className="typing-dot d1" cx="8" cy="10" r="1" fill="currentColor"/>
    <circle className="typing-dot d2" cx="12" cy="10" r="1" fill="currentColor"/>
    <circle className="typing-dot d3" cx="16" cy="10" r="1" fill="currentColor"/>
  </svg>
);

export const SendIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <style>{`
        .send-plane { transition: transform 0.2s; }
        *:hover > .send-plane { transform: translate(2px, -2px); }
    `}</style>
    <path className="send-plane" d="M22 2L11 13M22 2L15 22L11 13L2 9L22 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const ExternalLinkIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M15 3h6v6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M10 14L21 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const CloseIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const ArrowLeftIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M19 12H5M12 19l-7-7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const ChevronDownIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const ChevronUpIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M18 15l-6-6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const AlertTriangleIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 9v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 17h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const ArrowTrendingDownIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M22 17L13.5 8.5L8.5 13.5L2 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M17 17H22V12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// --- Brand / Source Icons ---

export const NamuwikiIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M12 3v18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 14l-6-4V7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 14l6-4V7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M6 18h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const NaverIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M4 4v16h4.5l7-10v10h4.5V4h-4.5l-7 10V4H4z" />
  </svg>
);

export const ArcaIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="2"/>
    <path d="M8 12c0 3 2.5 5 4 5s4-2 4-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const ChartBarIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M18 20V10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 20V4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M6 20V14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const InfoIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
    <path d="M12 16v-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <path d="M12 8h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

// --- Expanded Icons ---

export const LocationMarkerIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <defs>
      <linearGradient id="lm-grad" x1="12" y1="2" x2="12" y2="22" gradientUnits="userSpaceOnUse">
        <stop stopColor="#f87171"/>
        <stop offset="1" stopColor="#ef4444"/>
      </linearGradient>
      <filter id="lm-shadow" x="-50%" y="-50%" width="200%" height="200%">
        <feDropShadow dx="0" dy="1" stdDeviation="1.5" floodColor="rgba(239,68,68,0.4)"/>
      </filter>
    </defs>
    <g filter="url(#lm-shadow)">
      <path d="M12 2C8.13401 2 5 5.13401 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 5.13401 15.866 2 12 2Z" fill="url(#lm-grad)"/>
      <circle cx="12" cy="9" r="3" fill="white"/>
    </g>
  </svg>
);

export const NewspaperIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <style>{`
        .news-line-anim {
            stroke-dasharray: 8;
            stroke-dashoffset: 8;
            animation: draw-news-line 3s ease-in-out infinite;
        }
        @keyframes draw-news-line {
            0% { stroke-dashoffset: 8; }
            30% { stroke-dashoffset: 0; }
            70% { stroke-dashoffset: 0; }
            100% { stroke-dashoffset: -8; }
        }
    `}</style>
    <path d="M19 20H5C3.89543 20 3 19.1046 3 18V6C3 4.89543 3.89543 4 5 4H16L21 9V18C21 19.1046 20.1046 20 19 20Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M16 4V9H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M7 12h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="news-line-anim" style={{ animationDelay: '0s' }}/>
    <path d="M7 16h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="news-line-anim" style={{ animationDelay: '-1.5s' }}/>
  </svg>
);

export const TrophyIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <style>{`
        .trophy-shine {
            animation: trophy-shine-anim 3s ease-in-out infinite;
        }
        @keyframes trophy-shine-anim {
            0%, 100% {
                opacity: 0;
                transform: translateX(-100%) skewX(-15deg);
            }
            20% {
                opacity: 0.8;
                transform: translateX(100%) skewX(-15deg);
            }
        }
    `}</style>
    <path d="M12 22s8-4 8-10V5H4v7c0 6 8 10 8 10z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 12V2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M4 5h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M8 22h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path className="trophy-shine" d="M4 5h16" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const CalendarDaysIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
     <style>{`
        .cal-dot {
            animation: cal-dot-appear 2s ease-in-out infinite;
        }
        @keyframes cal-dot-appear {
            0%, 50% { opacity: 0; }
            100% { opacity: 1; }
        }
    `}</style>
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <line x1="16" y1="2" x2="16" y2="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <line x1="8" y1="2" x2="8" y2="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <line x1="3" y1="10" x2="21" y2="10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="8" cy="14" r="1" fill="currentColor" className="cal-dot" style={{animationDelay: '0s'}} />
    <circle cx="12" cy="14" r="1" fill="currentColor" className="cal-dot" style={{animationDelay: '0.2s'}} />
    <circle cx="16" cy="14" r="1" fill="currentColor" className="cal-dot" style={{animationDelay: '0.4s'}} />
  </svg>
);

export const ClipboardCheckIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <style>{`
        .clipboard-check {
            stroke-dasharray: 14;
            stroke-dashoffset: 14;
            animation: clipboard-check-draw 2s ease-in-out infinite;
            animation-delay: 0.5s;
        }
        @keyframes clipboard-check-draw {
            0% { stroke-dashoffset: 14; }
            50% { stroke-dashoffset: 0; }
            100% { stroke-dashoffset: 14; }
        }
    `}</style>
    <path d="M16 4h2a2 2 0 012 2v14a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2h2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <rect x="8" y="2" width="8" height="4" rx="1" ry="1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M9 14l2 2 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="clipboard-check" />
  </svg>
);

export const BaseballIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <style>{`
        .baseball-spin {
            transform-origin: center;
            animation: baseball-spin-anim 8s linear infinite;
        }
        @keyframes baseball-spin-anim {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
        }
    `}</style>
    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.5"/>
    <g className="baseball-spin">
        <path d="M19.0711 4.92893C15.1658 8.83417 15.1658 15.1658 19.0711 19.0711" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M4.92893 19.0711C8.83417 15.1658 8.83417 8.83417 4.92893 4.92893" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </g>
  </svg>
);

export const SoccerBallIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
     <style>{`
        .soccer-ball-rotate {
            transform-origin: center;
            animation: soccer-ball-rotate-anim 10s linear infinite;
        }
        @keyframes soccer-ball-rotate-anim {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
        }
    `}</style>
    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5"/>
    <g className="soccer-ball-rotate">
        <polygon points="12,9.5 10.5,11.5 11.2,13.8 12.8,13.8 13.5,11.5" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M12 2.05L12 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M12 18l.001 3.95" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M19.79,8.21L17,9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M7,14.5L4.21,15.79" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
         <path d="M19.79,15.79L17,14.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M7,9.5L4.21,8.21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </g>
  </svg>
);

export const BasketballIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
     <style>{`
        .basketball-bounce {
            transform-origin: center bottom;
            animation: basketball-bounce-anim 2s ease-in-out infinite;
        }
        @keyframes basketball-bounce-anim {
            0%, 100% { transform: translateY(0) scale(1, 1); }
            50% { transform: translateY(-2px) scale(1, 1); }
            90% { transform: translateY(0) scale(1.05, 0.95); }
        }
    `}</style>
    <g className="basketball-bounce">
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M2.5 9.5C7.5 6 16.5 6 21.5 9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M2.5 14.5C7.5 18 16.5 18 21.5 14.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M12 2.0498V21.9498" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </g>
  </svg>
);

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

export const WindIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <style>{`
            .wind-line-premium-new {
                stroke-dasharray: 20;
                stroke-dashoffset: -20;
                animation: wind-blow-premium-new 2.5s ease-in-out infinite;
            }
            @keyframes wind-blow-premium-new {
                0% { stroke-dashoffset: 20; }
                50% { stroke-dashoffset: 0; }
                100% { stroke-dashoffset: -20; }
            }
        `}</style>
        <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 12h11a3 3 0 1 1-3 3" className="wind-line-premium-new" style={{ animationDelay: '0s' }}/>
            <path d="M3 7h7a3 3 0 1 0-3 3" className="wind-line-premium-new" style={{ animationDelay: '-1.25s' }}/>
            <path d="M3 17h15a3 3 0 1 0-3-3" className="wind-line-premium-new" style={{ animationDelay: '-0.6s' }}/>
        </g>
    </svg>
);

export const ThermometerIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <style>{`
        .thermo-level {
            stroke-dasharray: 10;
            stroke-dashoffset: 10;
            animation: thermo-level-fill 2s ease-in-out infinite alternate;
        }
        @keyframes thermo-level-fill {
            from { stroke-dashoffset: 10; }
            to { stroke-dashoffset: 4; }
        }
    `}</style>
    <path d="M14 14.76V3.5a2.5 2.5 0 00-5 0v11.26a4.5 4.5 0 105 0z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 18.5V9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="thermo-level" />
  </svg>
);

// --- Weather Specific Icons ---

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

interface WeatherConditionIconProps {
  description: string;
  className?: string;
}

export const WeatherConditionIcon: React.FC<WeatherConditionIconProps> = ({ description, className }) => {
  if (!description) {
    return <CloudIcon className={className} />;
  }

  if (description.includes('뇌우') || description.includes('우박')) {
    return <ThunderstormIcon className={className} />;
  }
  if (description.includes('눈') || description.includes('싸락눈')) {
    return <SnowIcon className={className} />;
  }
  if (description.includes('비') || description.includes('이슬비') || description.includes('소나기')) {
    return <RainIcon className={className} />;
  }
  if (description.includes('맑음')) {
    return <SunIcon className={className} />;
  }
  if (description.includes('구름') || description.includes('흐림') || description.includes('안개')) {
    return <CloudIcon className={className} />;
  }

  // Default icon for any other conditions
  return <CloudIcon className={className} />;
};
