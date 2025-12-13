import React from 'react';

const ListItemSkeleton = () => (
    <div className="p-2 bg-slate-200/50 dark:bg-white/5 rounded-xl">
        <div className="flex items-center justify-between">
            <div className="space-y-1">
                <div className="h-4 w-28 rounded-md bg-slate-300 dark:bg-neutral-800"></div>
                <div className="h-3 w-20 rounded-md bg-slate-300 dark:bg-neutral-800"></div>
            </div>
            <div className="h-8 w-8 rounded-full bg-slate-300 dark:bg-neutral-800"></div>
        </div>
    </div>
);

const NewsItemSkeleton = () => (
    <div className="p-2.5 bg-slate-200/50 dark:bg-white/5 rounded-xl">
        <div className="flex items-start gap-2.5">
            <div className="w-5 h-5 rounded-full bg-slate-300 dark:bg-neutral-800"></div>
            <div className="flex-1 h-3.5 rounded-md bg-slate-300 dark:bg-neutral-800"></div>
        </div>
    </div>
);


const EntertainmentTrackerSkeleton: React.FC = () => {
    return (
        <div className="space-y-4 animate-pulse">
            {/* Shows Section */}
            <div>
                <div className="h-4 w-1/4 rounded-md mb-2 bg-slate-300 dark:bg-neutral-800"></div>
                <div className="space-y-1.5">
                    <ListItemSkeleton />
                    <ListItemSkeleton />
                </div>
            </div>
            
            {/* News Summary Section */}
            <div>
                <div className="h-4 w-1/4 rounded-md mb-2 bg-slate-300 dark:bg-neutral-800"></div>
                <div className="space-y-1.5">
                    <NewsItemSkeleton />
                </div>
            </div>
        </div>
    );
};

export default EntertainmentTrackerSkeleton;