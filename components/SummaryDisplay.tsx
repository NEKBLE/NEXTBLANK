
import React, { useState, useRef, useEffect } from 'react';
import { TrendSummary } from '../services/geminiService';
import type { Chat } from '@google/genai';
import { ArrowLeftIcon, InfoIcon, ExternalLinkIcon, CloseIcon, AlertTriangleIcon } from './Icons';
import { CircularProgress } from './SkeletonLoader';
import AnimatedText from './AnimatedText';
import StockAdvisor from './StockAdvisor';
import ChatBox from './ChatBox';

interface SummaryDisplayProps {
  keyword: string | null;
  trendSummary: TrendSummary | null;
  isLoading: boolean;
  onClose: () => void;
  chat: Chat | null;
  onKeywordClick: (keyword: string) => void;
  onGoBack: () => void;
  canGoBack: boolean;
  error: string | null;
  onRetry: () => void;
}

const SummaryDisplay: React.FC<SummaryDisplayProps> = ({ keyword, trendSummary, isLoading, onClose, chat, onKeywordClick, onGoBack, canGoBack, error, onRetry }) => {
  const analysis = trendSummary?.analysis;
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | undefined;

    if (isLoading) {
      setProgress(0); // Reset progress on new load

      // Simulate a realistic loading progress
      interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 95) {
            if (interval) clearInterval(interval);
            return 95;
          }
          let increment = Math.random() * (100 - prev) / 15;
          return Math.min(prev + increment, 95);
        });
      }, 300);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isLoading]);

  return (
    <div 
      className="glass-card rounded-l-3xl xl:rounded-3xl flex flex-col overflow-y-auto custom-scrollbar h-full px-6 sm:px-8 overscroll-contain"
      style={{
        paddingTop: 'var(--summary-pt)',
        paddingBottom: 'var(--summary-pb)',
      }}
    >
      <div className="absolute top-5 right-5 z-10 flex items-center gap-2">
         {canGoBack && (
           <button
              onClick={onGoBack}
              className="p-2 rounded-full text-slate-500 dark:text-neutral-400 bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10"
              aria-label="이전"
            >
              <ArrowLeftIcon className="w-6 h-6" />
            </button>
         )}
         <button
          onClick={onClose}
          className="p-2 rounded-full text-slate-500 dark:text-neutral-400 bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10"
          aria-label="닫기"
        >
          <CloseIcon className="w-6 h-6" />
        </button>
      </div>

      {isLoading ? (
        <div className="flex flex-col items-center justify-center h-full w-full animate-fade-in">
          <CircularProgress progress={progress} size={120} strokeWidth={8} />
          <h3 className="mt-8 text-3xl font-bold text-slate-700 dark:text-neutral-200">
              트렌드 분석 중
          </h3>
          <p className="mt-2 text-lg text-slate-500 dark:text-neutral-400">
              최신 정보를 기반으로 요약하고 있습니다.
          </p>
        </div>
      ) : error ? (
        <div className="flex flex-col items-center justify-center h-full w-full text-center animate-fade-in">
            <AlertTriangleIcon className="w-12 h-12 mb-4 text-red-400" />
            <h3 className="mt-4 text-2xl font-bold text-slate-700 dark:text-neutral-200">
                분석 실패
            </h3>
            <p className="mt-2 text-base text-slate-500 dark:text-neutral-400 max-w-sm">
                {error}
            </p>
            <button
                onClick={onRetry}
                className="mt-6 px-5 py-2.5 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
            >
                다시 시도
            </button>
        </div>
      ) : analysis && keyword ? (
        <div key={keyword} className="w-full">
          <div className="mb-6 animate-fade-in-up">
              <p className="text-sm font-semibold text-blue-600 dark:text-blue-400">트렌드 분석 리포트</p>
              <h3 
                  className="text-4xl lg:text-5xl font-extrabold text-slate-800 dark:text-neutral-100 mt-1 tracking-tighter break-words"
                  aria-label={keyword}
              >
                  {keyword}
              </h3>
              <div className="mt-3 h-1 w-20 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full"></div>
          </div>
          
           <div className="max-w-none space-y-3">
            <div className="p-4 bg-slate-500/5 dark:bg-white/5 rounded-2xl border border-black/5 dark:border-white/10 animate-subtle-slide-in-up" style={{ animationDelay: '0ms' }}>
                <h4 className="text-lg font-semibold text-slate-800 dark:text-neutral-100 flex items-center gap-2.5">💎 핵심 요약</h4>
                <AnimatedText text={analysis.coreSummary} className="text-base leading-7 text-slate-700 dark:text-neutral-300 mt-2 break-words" />
            </div>
            
            {analysis.mainReasons && analysis.mainReasons.length > 0 && (
              <div className="p-4 bg-slate-500/5 dark:bg-white/5 rounded-2xl border border-black/5 dark:border-white/10 animate-subtle-slide-in-up" style={{ animationDelay: '100ms' }}>
                  <h4 className="text-lg font-semibold text-slate-800 dark:text-neutral-100 flex items-center gap-2.5">🔍 주요 원인</h4>
                  <ul className="space-y-1.5 mt-2">
                    {analysis.mainReasons.map((reason, index) => (
                      <li key={index} className="flex items-start gap-2.5">
                        <span className="mt-2 w-1.5 h-1.5 bg-slate-400 dark:bg-neutral-500 rounded-full flex-shrink-0"></span>
                        <AnimatedText text={reason} as="span" className="flex-1 text-base leading-7 text-slate-700 dark:text-neutral-300 break-words" />
                      </li>
                    ))}
                  </ul>
              </div>
            )}
            
            {analysis.publicReaction && (
              <div className="p-4 bg-slate-500/5 dark:bg-white/5 rounded-2xl border border-black/5 dark:border-white/10 animate-subtle-slide-in-up" style={{ animationDelay: '200ms' }}>
                  <h4 className="text-lg font-semibold text-slate-800 dark:text-neutral-100 flex items-center gap-2.5">💬 대중 반응</h4>
                  <AnimatedText text={analysis.publicReaction} className="text-base leading-7 text-slate-700 dark:text-neutral-300 mt-2 break-words" />
              </div>
            )}

            {analysis.historicalContext && analysis.historicalContext !== '특별한 역사적 맥락 없음' && (
              <div className="p-4 bg-slate-500/5 dark:bg-white/5 rounded-2xl border border-black/5 dark:border-white/10 animate-subtle-slide-in-up" style={{ animationDelay: '300ms' }}>
                  <h4 className="text-lg font-semibold text-slate-800 dark:text-neutral-100 flex items-center gap-2.5">📜 역사적 맥락</h4>
                  <AnimatedText text={analysis.historicalContext} className="text-base leading-7 text-slate-700 dark:text-neutral-300 mt-2 break-words" />
              </div>
            )}
            
            {analysis.impact && (
              <div className="p-4 bg-slate-500/5 dark:bg-white/5 rounded-2xl border border-black/5 dark:border-white/10 animate-subtle-slide-in-up" style={{ animationDelay: '400ms' }}>
                  <h4 className="text-lg font-semibold text-slate-800 dark:text-neutral-100 flex items-center gap-2.5">🌍 파급 효과</h4>
                  <AnimatedText text={analysis.impact} className="text-base leading-7 text-slate-700 dark:text-neutral-300 mt-2 break-words" />
              </div>
            )}
            
            {analysis.relatedFiguresOrEvents && analysis.relatedFiguresOrEvents.length > 0 && (
              <div className="p-4 bg-slate-500/5 dark:bg-white/5 rounded-2xl border border-black/5 dark:border-white/10 animate-subtle-slide-in-up" style={{ animationDelay: '500ms' }}>
                  <h4 className="text-lg font-semibold text-slate-800 dark:text-neutral-100 flex items-center gap-2.5">🔗 관련 인물/사건</h4>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {analysis.relatedFiguresOrEvents.map((item, index) => (
                       <button
                         key={index}
                         onClick={() => onKeywordClick(item)}
                         className="bg-slate-200 text-slate-800 text-sm font-medium px-2.5 py-1.5 rounded-full dark:bg-neutral-700 dark:text-neutral-300 hover:bg-slate-300 dark:hover:bg-neutral-600 transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500"
                       >
                         {item}
                       </button>
                    ))}
                  </div>
              </div>
            )}
            
            {analysis.relatedKeywords && analysis.relatedKeywords.length > 0 && (
              <div className="p-4 bg-slate-500/5 dark:bg-white/5 rounded-2xl border border-black/5 dark:border-white/10 animate-subtle-slide-in-up" style={{ animationDelay: '600ms' }}>
                  <h4 className="text-lg font-semibold text-slate-800 dark:text-neutral-100 flex items-center gap-2.5">🔑 핵심 키워드</h4>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {analysis.relatedKeywords.map((kw, index) => (
                       <button
                         key={index}
                         onClick={() => onKeywordClick(kw)}
                         className="bg-blue-100 text-blue-800 text-sm font-medium px-2.5 py-1.5 rounded-full dark:bg-blue-900 dark:text-blue-300 hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500"
                       >
                         {kw}
                       </button>
                    ))}
                  </div>
              </div>
            )}
          </div>

          {chat && (
            <div className="animate-subtle-slide-in-up" style={{ animationDelay: `700ms` }}>
                <ChatBox chat={chat} keyword={keyword} />
            </div>
           )}

          <StockAdvisor keyword={keyword} delay={800} />

           {trendSummary.sources.length > 0 && (
              <div className="mt-6 pt-4 border-t border-black/10 dark:border-white/10 animate-subtle-slide-in-up" style={{ animationDelay: '900ms' }}>
                  <h4 className="text-sm font-semibold text-slate-600 dark:text-neutral-400 mb-2">참고 자료</h4>
                  <ul className="space-y-1">
                      {trendSummary.sources.map((source, index) => (
                          <li key={index}>
                              <a
                                  href={source.uri}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex items-center gap-1.5 p-0.5 group"
                              >
                                  <ExternalLinkIcon className="w-3 h-3 flex-shrink-0 text-slate-400 group-hover:text-blue-500" />
                                  <span className="text-sm text-slate-600 dark:text-neutral-400 truncate group-hover:text-blue-600 dark:group-hover:text-blue-400 group-hover:underline" title={source.title}>{source.title}</span>
                              </a>
                          </li>
                      ))}
                  </ul>
              </div>
            )}
        </div>
      ) : (
        <div className="text-center text-slate-500 dark:text-neutral-400 flex flex-col items-center justify-center h-96">
          <InfoIcon className="w-12 h-12 mb-4 text-slate-400 dark:text-neutral-500" />
          <h3 className="text-3xl font-semibold mb-2">트렌딩 요약</h3>
          <p className="text-lg">왼쪽 목록에서 키워드를 선택하여 AI 요약을 확인하세요.</p>
        </div>
      )}
    </div>
  );
};

export default SummaryDisplay;
