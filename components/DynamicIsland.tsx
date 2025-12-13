
import React, { useState, useEffect } from 'react';
import type { Chat } from '@google/genai';
import { CloseIcon, AlertTriangleIcon } from './Icons';
import type { TrendSummary } from '../services/geminiService';
import AnimatedText from './AnimatedText';

interface DynamicIslandProps {
    keyword: string | null;
    trendAnalysis: TrendSummary | null;
    isLoading: boolean;
    chat: Chat | null; // Kept for prop compatibility but unused
    onClose: () => void;
    onRetry: () => void;
    error: string | null;
    onKeywordClick: (keyword: string) => void;
}

const DynamicIsland: React.FC<DynamicIslandProps> = ({ 
    keyword, 
    trendAnalysis, 
    isLoading, 
    onClose, 
    onRetry, 
    error,
    onKeywordClick
}) => {
    const [isRendered, setIsRendered] = useState(false);
    const [isClosing, setIsClosing] = useState(false);
    
    const isVisible = !!keyword;
    
    useEffect(() => {
        if (isVisible) {
            setIsRendered(true);
            setIsClosing(false);
            // Removed body scroll lock to allow background interaction (Widget style)
        } else {
            setIsClosing(true);
            const timer = setTimeout(() => {
                setIsRendered(false);
                setIsClosing(false);
            }, 400); // Wait for animation to finish
            return () => clearTimeout(timer);
        }
    }, [isVisible]);

    if (!isRendered && !isVisible) return null;

    const analysisToShow = trendAnalysis?.analysis;
    const isError = !!error && !isLoading;
    
    // Animation States for Widget
    const widgetClass = isVisible && !isClosing 
        ? 'translate-y-0 opacity-100 scale-100' 
        : 'translate-y-10 opacity-0 scale-95 pointer-events-none';

    return (
        <div
            className={`
                fixed z-40 
                left-4 right-4 md:left-auto md:right-6 md:w-96
                bottom-[96px] 
                h-[58vh] 
                rounded-[32px] 
                bg-white/80 dark:bg-black/70 
                backdrop-blur-[40px] backdrop-saturate-150
                shadow-[0_8px_32px_rgba(0,0,0,0.12),inset_0_1px_1px_rgba(255,255,255,0.4)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.1)]
                border border-white/40 dark:border-white/10
                flex flex-col overflow-hidden
                transform-gpu transition-all duration-500 cubic-bezier(0.32, 0.72, 0, 1)
                ${widgetClass}
            `}
        >
            {/* Drag Handle / Visual Indicator */}
            <div 
                className="absolute top-0 left-0 right-0 h-6 z-50 flex justify-center pt-2.5 cursor-grab active:cursor-grabbing"
                onClick={onClose}
            >
                <div className="w-10 h-1 rounded-full bg-gray-300/50 dark:bg-gray-600/50" />
            </div>

            {/* Loading Overlay */}
            {isLoading && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 z-[60] bg-white/50 dark:bg-black/50 backdrop-blur-sm rounded-[32px]">
                    <div className="relative w-10 h-10">
                            <div className="absolute inset-0 border-4 border-gray-200 dark:border-white/10 rounded-full"></div>
                            <div className="absolute inset-0 border-4 border-blue-500 rounded-full border-t-transparent animate-spin"></div>
                    </div>
                    <p className="text-xs font-bold text-slate-500 dark:text-gray-400 animate-pulse">AI 분석 중...</p>
                </div>
            )}

            {/* Header */}
            <div className="flex flex-col px-6 pt-8 pb-3 shrink-0 relative z-40">
                <span className="text-[10px] font-extrabold text-blue-600 dark:text-blue-400 uppercase tracking-widest mb-1">NEKBLE</span>
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-black tracking-tight truncate pr-4 text-slate-900 dark:text-white leading-none">
                        {keyword || "..."}
                    </h2>
                    <button 
                        onClick={onClose}
                        className="p-1.5 -mr-2 rounded-full bg-gray-200/50 dark:bg-white/10 hover:bg-gray-300/50 dark:hover:bg-white/20 text-slate-500 dark:text-gray-300 transition-colors active:scale-90"
                    >
                        <CloseIcon className="w-5 h-5" />
                    </button>
                </div>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto custom-scrollbar px-6 pb-6 mask-image-b">
                {isError ? (
                    <div className="flex flex-col items-center justify-center h-full text-center animate-fade-in pb-10">
                        <div className="p-3 bg-red-100 dark:bg-red-500/10 rounded-full mb-3">
                            <AlertTriangleIcon className="w-8 h-8 text-red-500" />
                        </div>
                        <p className="font-bold mb-1 text-lg text-slate-900 dark:text-white">분석 실패</p>
                        <p className="text-xs text-slate-500 dark:text-gray-400 mb-6 max-w-[200px] leading-relaxed">{error}</p>
                        <button 
                            onClick={onRetry} 
                            className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-lg shadow-blue-500/20 active:scale-95 transition-all"
                        >
                            다시 시도
                        </button>
                    </div>
                ) : analysisToShow ? (
                    <div className="space-y-6">
                        {/* Summary Section */}
                        <div className="animate-slide-up" style={{ animationDelay: '50ms' }}>
                                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-100/80 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300 mb-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400 animate-pulse"></span>
                                    핵심 요약
                                </div>
                                <AnimatedText text={analysisToShow.coreSummary} className="text-[15px] font-medium leading-relaxed text-slate-800 dark:text-gray-100" />
                        </div>
                        
                        {/* Key Reasons */}
                        <div className="space-y-2.5 animate-slide-up" style={{ animationDelay: '150ms' }}>
                            {analysisToShow.mainReasons.map((reason, i) => (
                                <div key={i} className="flex gap-3 p-4 rounded-[20px] bg-white/60 dark:bg-white/5 shadow-sm border border-black/5 dark:border-white/5">
                                    <span className="flex-shrink-0 w-5 h-5 flex items-center justify-center rounded-full bg-slate-200/80 text-slate-600 dark:bg-white/10 dark:text-white font-bold text-[10px] mt-0.5">{i+1}</span>
                                    <AnimatedText text={reason} className="text-[13px] leading-relaxed text-slate-700 dark:text-gray-300 font-medium" />
                                </div>
                            ))}
                        </div>

                        {/* Reaction & Impact Grid */}
                        <div className="grid grid-cols-1 gap-3 animate-slide-up" style={{ animationDelay: '250ms' }}>
                            {analysisToShow.publicReaction && (
                                <div className="p-4 rounded-[20px] bg-white/60 dark:bg-white/5 shadow-sm border border-black/5 dark:border-white/5">
                                    <h4 className="text-[10px] font-bold text-slate-400 dark:text-gray-500 mb-2 uppercase tracking-wider">대중 반응</h4>
                                    <p className="text-[13px] text-slate-800 dark:text-gray-300 leading-relaxed font-medium">{analysisToShow.publicReaction}</p>
                                </div>
                            )}
                        </div>
                        
                        {/* Tags */}
                        {analysisToShow.relatedKeywords && (
                            <div className="flex flex-wrap gap-1.5 pt-1 animate-slide-up" style={{ animationDelay: '350ms' }}>
                                {analysisToShow.relatedKeywords.map((kw, idx) => (
                                    <button 
                                        key={idx}
                                        onClick={() => onKeywordClick(kw)}
                                        className="px-3 py-1.5 rounded-full bg-white/60 dark:bg-white/5 border border-black/5 dark:border-white/5 text-[11px] font-bold text-slate-600 dark:text-gray-300 active:scale-95 transition-transform"
                                    >
                                        #{kw}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                ) : null}
            </div>
        </div>
    );
};

export default DynamicIsland;
