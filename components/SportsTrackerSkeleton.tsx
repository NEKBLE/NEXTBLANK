import React from 'react';

const SectionHeaderSkeleton = () => (
    <div className="h-4 w-1/3 rounded-md mb-2 bg-slate-300 dark:bg-neutral-800"></div>
);

const GameListItemSkeleton = () => (
    <div className="p-2 bg-slate-200/50 dark:bg-white/5 rounded-xl">
        <div className="flex items-center gap-1.5 mb-1">
            <div className="w-4 h-4 rounded-full bg-slate-300 dark:bg-neutral-800"></div>
            <div className="h-3 w-1/4 rounded-md bg-slate-300 dark:bg-neutral-800"></div>
        </div>
        <div className="flex justify-between items-center">
            <div className="h-4 w-1/2 rounded-md bg-slate-300 dark:bg-neutral-800"></div>
            <div className="h-4 w-1/4 rounded-md bg-slate-300 dark:bg-neutral-800"></div>
        </div>
    </div>
);

const NewsItemSkeleton = () => (
    <div className="p-2.5 bg-slate-200/50 dark:bg-white/5 rounded-xl">
        <div className="flex items-start gap-2.5">
            <div className="w-5 h-5 rounded-full bg-slate-300 dark:bg-neutral-800"></div>
            <div className="flex-1 space-y-1.5">
                <div className="h-3.5 w-full rounded-md bg-slate-300 dark:bg-neutral-800"></div>
            </div>
        </div>
    </div>
);

const SportsTrackerSkeleton: React.FC = () => {
    return (
        <div className="space-y-4 animate-pulse">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <SectionHeaderSkeleton />
                    <div className="space-y-1.5">
                        <GameListItemSkeleton />
                        <GameListItemSkeleton />
                    </div>
                </div>
                 <div>
                    <SectionHeaderSkeleton />
                    <div className="space-y-1.5">
                        <GameListItemSkeleton />
                         <GameListItemSkeleton />
                    </div>
                </div>
            </div>
            
            {/* News Summary Section */}
            <div>
                <SectionHeaderSkeleton />
                <div className="space-y-1.5">
                    <NewsItemSkeleton />
                    <NewsItemSkeleton />
                </div>
            </div>
        </div>
    );
};

export default SportsTrackerSkeleton;