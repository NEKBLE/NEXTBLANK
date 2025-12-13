import React from 'react';

const NewsItemSkeleton = () => (
    <div className="p-2.5 bg-slate-200/50 dark:bg-white/5 rounded-xl">
        <div className="flex items-start gap-2.5">
            <div className="w-5 h-5 rounded-full bg-slate-300 dark:bg-neutral-800"></div>
            <div className="flex-1 space-y-1.5">
                <div className="h-3.5 w-full rounded-md bg-slate-300 dark:bg-neutral-800"></div>
                <div className="h-3.5 w-5/6 rounded-md bg-slate-300 dark:bg-neutral-800"></div>
            </div>
        </div>
    </div>
);

const NewsTrackerSkeleton: React.FC = () => {
    return (
        <div className="space-y-4 animate-pulse">
            <div>
                <div className="h-4 w-1/3 rounded-md mb-2 bg-slate-300 dark:bg-neutral-800"></div>
                <div className="space-y-2">
                    <NewsItemSkeleton />
                    <NewsItemSkeleton />
                    <NewsItemSkeleton />
                </div>
            </div>
        </div>
    );
};

export default NewsTrackerSkeleton;
