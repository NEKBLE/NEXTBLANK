import React from 'react';

const CardSkeleton = ({ children }: { children?: React.ReactNode }) => (
    <div className="p-4 rounded-2xl bg-slate-500/5 dark:bg-white/5 border border-black/5 dark:border-white/10">
      {children}
    </div>
);

const TitleSkeleton = () => (
    <div className="flex items-center gap-2">
      <div className="w-5 h-5 rounded-full skeleton-loader"></div>
      <div className="h-5 w-1/3 rounded-md skeleton-loader"></div>
    </div>
);

interface SummarySkeletonProps {
  progress?: number;
}

const SummarySkeleton: React.FC<SummarySkeletonProps> = ({ progress }) => {
  const isProgressVisible = typeof progress === 'number';

  return (
    <div className="w-full">
      <div className="animate-pulse mb-6">
        <div className="h-4 w-1/4 rounded-md skeleton-loader"></div>
        <div className="mt-2 h-10 w-3/4 rounded-lg skeleton-loader"></div>
        <div className="mt-3 h-1 w-20 rounded-full skeleton-loader"></div>
      </div>

      {isProgressVisible && (
        <div className="my-10 text-center animate-fade-in">
          <p className="text-lg font-bold text-slate-600 dark:text-slate-300 mb-3">
            AI가 트렌드를 분석하고 있습니다... {Math.round(progress)}%
          </p>
          <div className="w-full bg-slate-200 dark:bg-slate-700/50 rounded-full h-2 overflow-hidden">
            <div 
              className="bg-gradient-to-r from-blue-500 to-cyan-400 h-full rounded-full transition-all duration-300 ease-linear" 
              style={{ width: `${progress}%` }}>
            </div>
          </div>
        </div>
      )}

      <div className={`space-y-3 animate-pulse ${isProgressVisible ? 'mt-10' : ''}`}>
        <CardSkeleton>
          <TitleSkeleton />
          <div className="mt-3 space-y-1.5">
            <div className="h-4 w-full rounded-md skeleton-loader"></div>
            <div className="h-4 w-5/6 rounded-md skeleton-loader"></div>
          </div>
        </CardSkeleton>
        <CardSkeleton>
          <TitleSkeleton />
          <div className="mt-3 space-y-2">
            {[...Array(2)].map((_, i) => (
              <div key={i} className="flex items-start gap-2.5">
                <div className="mt-2 w-1.5 h-1.5 rounded-full flex-shrink-0 skeleton-loader"></div>
                <div className="h-4 flex-1 rounded-md skeleton-loader"></div>
              </div>
            ))}
          </div>
        </CardSkeleton>
        <CardSkeleton>
          <TitleSkeleton />
          <div className="mt-3 h-4 w-full rounded-md skeleton-loader"></div>
        </CardSkeleton>
        <CardSkeleton>
          <TitleSkeleton />
          <div className="flex flex-wrap gap-2 mt-2.5">
            <div className="h-7 w-16 rounded-full skeleton-loader"></div>
            <div className="h-7 w-20 rounded-full skeleton-loader"></div>
            <div className="h-7 w-14 rounded-full skeleton-loader"></div>
          </div>
        </CardSkeleton>
      </div>
    </div>
  );
};

export default SummarySkeleton;