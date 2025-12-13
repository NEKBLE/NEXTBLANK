import React, { memo } from 'react';

interface TrendTickerProps {
  keywords: string[];
  isLoading: boolean;
  onKeywordSelect: (keyword: string) => void;
}

const TrendTicker: React.FC<TrendTickerProps> = ({ keywords, isLoading, onKeywordSelect }) => {
  if (isLoading) {
    return (
      <div className="w-full h-12 rounded-2xl skeleton-loader"></div>
    );
  }

  if (keywords.length === 0) {
    return null;
  }

  const TickerItems = () => (
    <>
      {keywords.map((keyword, index) => (
        <button
          key={`${keyword}-${index}`}
          onClick={() => onKeywordSelect(keyword)}
          className="flex-shrink-0 flex items-center gap-2 mx-3 px-2.5 py-1 rounded-xl bg-slate-200/60 dark:bg-white/5 hover:bg-slate-300/80 dark:hover:bg-white/10 transition-colors"
          aria-label={`${keyword} 트렌드 요약 보기`}
        >
          <span className="font-bold text-base text-slate-500 dark:text-neutral-400">{index + 1}</span>
          <span className="font-semibold text-base text-slate-800 dark:text-neutral-200">{keyword}</span>
        </button>
      ))}
    </>
  );

  return (
    <div className="relative w-full glass-card rounded-2xl flex items-center overflow-hidden h-12 shadow-lg dark:shadow-lg dark:shadow-black/40">
        <div className="absolute inset-0 edge-blur-mask">
            <div className="flex items-center h-full whitespace-nowrap">
                <div className="animate-marquee flex items-center">
                    <TickerItems />
                    <TickerItems />
                </div>
            </div>
        </div>
    </div>
  );
};

export default memo(TrendTicker);