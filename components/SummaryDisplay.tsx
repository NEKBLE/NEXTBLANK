import React from 'react';
import Loader from './Loader';
import { ArrowLeftIcon } from './icons/ArrowLeftIcon';
import { InfoIcon } from './icons/InfoIcon';

interface SummaryDisplayProps {
  keyword: string | null;
  summary: string;
  isLoading: boolean;
  onBack: () => void;
}

const SummaryDisplay: React.FC<SummaryDisplayProps> = ({ keyword, summary, isLoading, onBack }) => {
  return (
    <div className="relative p-8 bg-white/60 dark:bg-neutral-800/70 backdrop-blur-2xl rounded-2xl border border-black/10 dark:border-white/10 shadow-lg min-h-[20rem] lg:min-h-full flex flex-col justify-center transition-colors duration-500 animate-fade-in lg:animate-slide-in-from-right">
       <button
        onClick={onBack}
        className="lg:hidden absolute top-5 left-5 p-2 rounded-full text-slate-500 dark:text-slate-400 hover:bg-black/10 dark:hover:bg-white/10 transition-colors"
        aria-label="목록으로 돌아가기"
      >
        <ArrowLeftIcon className="w-6 h-6" />
      </button>
      {isLoading ? (
        <div className="flex flex-col items-center justify-center text-center text-slate-600 dark:text-slate-400">
          <Loader />
          <p className="mt-4 text-lg">AI가 최신 트렌드를 분석 중입니다...</p>
        </div>
      ) : keyword ? (
        <div>
          <h3 
            className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-400 mb-6"
            style={{ animation: 'fadeInUp 0.6s cubic-bezier(0.25, 0.1, 0.25, 1) forwards' }}
          >
            {keyword}
          </h3>
          <p 
            className="text-slate-700 dark:text-slate-300 text-lg leading-relaxed whitespace-pre-wrap"
            style={{ animation: 'fadeInUp 0.6s 0.1s cubic-bezier(0.25, 0.1, 0.25, 1) forwards', opacity: 0 }}
          >
            {summary}
          </p>
        </div>
      ) : (
        <div className="text-center text-slate-500 dark:text-slate-400 flex flex-col items-center justify-center">
          <InfoIcon className="w-12 h-12 mb-4 text-slate-400 dark:text-slate-500" />
          <h3 className="text-2xl font-semibold mb-2">트렌딩 요약</h3>
        </div>
      )}
    </div>
  );
};

export default SummaryDisplay;