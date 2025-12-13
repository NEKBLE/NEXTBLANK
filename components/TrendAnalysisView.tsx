
import React from 'react';
import type { Chat } from '@google/genai';
import { CloseIcon, AlertTriangleIcon } from './Icons';
import type { TrendSummary } from '../services/geminiService';
import AnimatedText from './AnimatedText';

interface TrendAnalysisViewProps {
    keyword: string | null;
    trendAnalysis: TrendSummary | null;
    isLoading: boolean;
    chat: Chat | null; // Kept for prop compatibility but unused
    onClose: () => void;
    onRetry: () => void;
    error: string | null;
    onKeywordClick: (keyword: string) => void;
    onGoBack: () => void;
    canGoBack: boolean;
}

const TrendAnalysisView: React.FC<TrendAnalysisViewProps> = ({ 
    keyword, trendAnalysis, isLoading, error, 
    onClose, onRetry, onKeywordClick
}) => {
    
    if (!keyword) return null;

    const analysisToShow = trendAnalysis?.analysis;

    return (
        <div 
            key={keyword} // Triggers animation whenever keyword changes
            className="h-full flex flex-col overflow-hidden relative rounded-[40px] shadow-2xl bg-white/95 dark:bg-[#121212]/90 backdrop-blur-[60px] backdrop-saturate-150 border border-white/60 dark:border-white/10 animate-scale-enter origin-center transform-gpu"
        >
            {/* Background Ambient Effects - Subtle and Blended */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3 pointer-events-none mix-blend-multiply dark:mix-blend-screen opacity-50" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/3 pointer-events-none mix-blend-multiply dark:mix-blend-screen opacity-50" />

            {/* Header - Transparent, No Border */}
            <div className="relative z-10 px-10 pt-10 pb-4 flex flex-col bg-transparent">
                <span className="text-[11px] font-extrabold text-blue-600 dark:text-blue-400 uppercase tracking-widest mb-2 ml-1">NEKBLE</span>
                <div className="flex items-start justify-between w-full">
                    <div className="flex-1 min-w-0 pr-4">
                        <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-red-500/5 dark:bg-red-500/20 border border-red-500/10 dark:border-red-500/10 mb-3 shadow-sm backdrop-blur-sm animate-fade-in">
                            <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                            </span>
                            <span className="text-[11px] font-extrabold text-red-600 dark:text-red-400 uppercase tracking-wider">Live 분석</span>
                        </div>
                        <h2 className="text-4xl lg:text-5xl font-black tracking-tighter text-slate-900 dark:text-white leading-none drop-shadow-sm animate-slide-up break-keep">
                            {keyword}
                        </h2>
                    </div>
                    <button
                        onClick={onClose}
                        className="flex-shrink-0 p-3 rounded-full bg-gray-100 dark:bg-white/10 hover:bg-gray-200 dark:hover:bg-white/20 transition-all text-slate-500 dark:text-gray-300 active:scale-90 duration-200 backdrop-blur-sm group"
                    >
                        <CloseIcon className="w-6 h-6 group-hover:rotate-90 transition-transform duration-300" />
                    </button>
                </div>
            </div>

            {/* Scrollable Content */}
            <div className="flex-grow overflow-y-auto custom-scrollbar px-10 pb-10 pt-2 relative z-10 overscroll-contain">
                {isLoading ? (
                    <div className="h-full flex flex-col items-center justify-center space-y-8 opacity-100 pb-20">
                        <div className="relative w-16 h-16">
                             <div className="absolute inset-0 border-4 border-slate-100 dark:border-white/5 rounded-full"></div>
                             <div className="absolute inset-0 border-4 border-blue-500 rounded-full border-t-transparent animate-spin"></div>
                        </div>
                        <div className="text-center animate-pulse">
                             <p className="text-lg font-bold text-slate-900 dark:text-white">데이터 분석 중...</p>
                             <p className="text-sm text-slate-500 dark:text-gray-500 mt-1">실시간 정보를 수집하고 있습니다.</p>
                        </div>
                    </div>
                ) : error ? (
                    <div className="h-full flex flex-col items-center justify-center text-center animate-fade-in pb-20">
                        <div className="w-20 h-20 bg-red-500/5 dark:bg-red-500/10 rounded-full flex items-center justify-center mb-6 shadow-sm backdrop-blur-sm border border-red-500/10">
                            <AlertTriangleIcon className="w-10 h-10 text-red-500" />
                        </div>
                        <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">분석 실패</h3>
                        <p className="text-slate-600 dark:text-gray-400 mb-8 max-w-xs leading-relaxed">{error}</p>
                        <button onClick={onRetry} className="px-8 py-3 rounded-full bg-slate-900 dark:bg-white text-white dark:text-black font-bold hover:scale-105 transition-transform shadow-lg hover:shadow-xl active:scale-95">
                            다시 시도
                        </button>
                    </div>
                ) : analysisToShow ? (
                    <div className="space-y-6 max-w-4xl mx-auto pb-8">
                        
                        {/* Core Summary Card - Glass on Glass */}
                        <div className="p-8 rounded-[32px] bg-white/50 dark:bg-white/5 border border-white/60 dark:border-white/5 shadow-sm backdrop-blur-xl animate-slide-up" style={{ animationDelay: '0ms' }}>
                            <h4 className="text-xs font-extrabold text-blue-600 dark:text-blue-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                                <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                                핵심 요약
                            </h4>
                            <AnimatedText text={analysisToShow.coreSummary} className="text-[20px] font-bold text-slate-900 dark:text-white leading-relaxed tracking-tight" />
                        </div>

                        {/* Key Reasons - Layered Glass */}
                        <div className="space-y-4 animate-slide-up" style={{ animationDelay: '100ms' }}>
                            <h4 className="text-[11px] font-bold text-slate-400 dark:text-gray-500 uppercase tracking-widest px-2 ml-1">주요 원인</h4>
                            {analysisToShow.mainReasons.map((reason, i) => (
                                <div key={i} className="flex gap-5 p-6 rounded-[28px] bg-white/40 dark:bg-white/5 border border-white/60 dark:border-white/5 shadow-sm hover:bg-white/60 dark:hover:bg-white/10 transition-colors duration-300 backdrop-blur-md items-start">
                                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-50 dark:bg-white/10 text-blue-600 dark:text-white flex items-center justify-center text-sm font-bold mt-0.5">
                                        {i + 1}
                                    </div>
                                    <AnimatedText text={reason} className="text-[16px] text-slate-800 dark:text-gray-200 leading-loose font-medium pt-0.5" />
                                </div>
                            ))}
                        </div>

                        {/* Grid Info - Layered Glass */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 animate-slide-up" style={{ animationDelay: '200ms' }}>
                            <div className="p-7 rounded-[28px] bg-white/40 dark:bg-white/5 border border-white/60 dark:border-white/5 shadow-sm backdrop-blur-md hover:bg-white/60 dark:hover:bg-white/10 transition-colors">
                                <h4 className="text-[11px] font-bold text-slate-400 dark:text-gray-500 uppercase tracking-widest mb-3">대중 반응</h4>
                                <p className="text-[15px] text-slate-800 dark:text-gray-300 leading-relaxed font-medium">{analysisToShow.publicReaction}</p>
                            </div>
                            <div className="p-7 rounded-[28px] bg-white/40 dark:bg-white/5 border border-white/60 dark:border-white/5 shadow-sm backdrop-blur-md hover:bg-white/60 dark:hover:bg-white/10 transition-colors">
                                <h4 className="text-[11px] font-bold text-slate-400 dark:text-gray-500 uppercase tracking-widest mb-3">파급 효과</h4>
                                <p className="text-[15px] text-slate-800 dark:text-gray-300 leading-relaxed font-medium">{analysisToShow.impact}</p>
                            </div>
                        </div>

                        {/* Keywords Tags */}
                         {analysisToShow.relatedKeywords && (
                            <div className="flex flex-wrap gap-2.5 pt-4 animate-slide-up" style={{ animationDelay: '300ms' }}>
                                {analysisToShow.relatedKeywords.map((kw, idx) => (
                                    <button 
                                        key={idx}
                                        onClick={() => onKeywordClick(kw)}
                                        className="px-4 py-2 rounded-full bg-white/60 dark:bg-white/10 border border-white/60 dark:border-white/5 text-[14px] font-bold text-slate-600 dark:text-gray-300 hover:bg-white dark:hover:bg-white/20 transition-all hover:scale-105 active:scale-95 backdrop-blur-sm shadow-sm"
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

export default TrendAnalysisView;
