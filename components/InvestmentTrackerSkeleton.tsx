import React from 'react';

const StockCardSkeleton: React.FC = () => (
    <div className="flex-shrink-0 w-40 h-full p-2.5 bg-slate-200/50 dark:bg-white/5 rounded-2xl skeleton-loader">
        <div className="h-4 w-3/4 rounded-md bg-slate-300 dark:bg-neutral-800"></div>
        <div className="mt-1 h-3 w-1/2 rounded-md bg-slate-300 dark:bg-neutral-800"></div>
        <div className="flex items-end justify-between mt-3">
             <div className="h-5 w-1/2 rounded-md bg-slate-300 dark:bg-neutral-800"></div>
             <div className="h-7 w-7 rounded-full bg-slate-300 dark:bg-neutral-800"></div>
        </div>
    </div>
);

const InvestmentTrackerSkeleton: React.FC = () => {
    return (
        <div className="space-y-4 animate-pulse">
            {/* Market Summary Skeleton */}
            <div className="p-2.5 h-10 bg-slate-200/50 dark:bg-white/5 rounded-xl skeleton-loader"></div>

            {/* Top Stocks Skeleton */}
            <div>
                <div className="h-4 w-1/3 rounded-md mb-2 skeleton-loader bg-slate-300 dark:bg-neutral-800"></div>
                <div className="flex gap-2.5 overflow-hidden -mx-2 px-2">
                    {[...Array(3)].map((_, i) => <StockCardSkeleton key={i} />)}
                </div>
            </div>
        </div>
    );
};

export default InvestmentTrackerSkeleton;