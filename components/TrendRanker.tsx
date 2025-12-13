
import React, { memo } from 'react';
import { BatchTrendSummaries } from '../services/geminiService';
import { NamuwikiIcon, ArcaIcon, MessageSquareIcon } from './Icons';

interface TrendRankerItemProps {
    keyword: string;
    index: number;
    summary: string | undefined;
    isLoadingSummary: boolean;
    onNavigateToChat?: (message: string) => void;
}

const TrendRankerItem: React.FC<TrendRankerItemProps> = memo(({ keyword, index, summary, isLoadingSummary, onNavigateToChat }) => {
    
    const handleNamuwikiClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        window.open(`https://namu.wiki/w/${encodeURIComponent(keyword)}`, '_blank');
    };

    const handleArcaClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        window.open(`https://arca.live/b/namuhotnow?target=title_content&keyword=${encodeURIComponent(keyword)}`, '_blank');
    };

    const handleChatClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (onNavigateToChat) {
            onNavigateToChat(`"${keyword}" 트렌드에 대해 자세히 설명해줘.`);
        }
    };

    return (
        <div
            className="group relative px-4 py-3.5 rounded-[18px] transition-all duration-300 ease-apple mb-2.5 backdrop-blur-md animate-slide-up bg-white/60 dark:bg-white/5 border border-white/60 dark:border-white/5 shadow-[0_2px_10px_rgba(0,0,0,0.03)]"
            style={{ animationDelay: `${index * 50}ms` }}
        >
            <div className="flex items-center gap-3.5">
                <div className="flex-shrink-0 w-7 h-7 flex items-center justify-center rounded-full text-[13px] font-bold transition-colors bg-gray-100 dark:bg-white/10 text-gray-500 dark:text-gray-400 group-hover:text-gray-700 dark:group-hover:text-gray-200">
                    {index + 1}
                </div>

                <div className="flex-grow min-w-0 flex flex-col justify-center">
                    <div className="flex items-center gap-2">
                        <h3 className="text-[16px] font-semibold truncate leading-tight tracking-tight transition-colors text-gray-900 dark:text-white">
                            {keyword}
                        </h3>
                    </div>
                    
                    {summary && (
                         <p className="text-[12px] line-clamp-2 mt-0.5 font-medium transition-colors leading-snug text-gray-500 dark:text-gray-400">
                            {summary}
                        </p>
                    )}
                </div>

                {/* Shortcut Buttons */}
                <div className="flex items-center gap-1.5 flex-shrink-0 pl-1">
                    <button
                        onClick={handleChatClick}
                        className="p-1.5 rounded-full transition-all duration-200 active:scale-90 bg-gray-100/50 dark:bg-white/5 hover:bg-blue-50 dark:hover:bg-blue-500/10 text-gray-400 dark:text-gray-500 hover:text-blue-500 dark:hover:text-blue-400"
                        title="AI에게 물어보기"
                        aria-label="AI 채팅"
                    >
                        <MessageSquareIcon className="w-3.5 h-3.5" />
                    </button>
                    <button
                        onClick={handleNamuwikiClick}
                        className="p-1.5 rounded-full transition-all duration-200 active:scale-90 bg-gray-100/50 dark:bg-white/5 hover:bg-[#00A495]/10 text-gray-400 dark:text-gray-500 hover:text-[#00A495] dark:hover:text-[#20c997]"
                        title="나무위키 바로가기"
                        aria-label="나무위키"
                    >
                        <NamuwikiIcon className="w-3.5 h-3.5" />
                    </button>
                    <button
                        onClick={handleArcaClick}
                        className="p-1.5 rounded-full transition-all duration-200 active:scale-90 bg-gray-100/50 dark:bg-white/5 hover:bg-blue-50 dark:hover:bg-blue-500/10 text-gray-400 dark:text-gray-500 hover:text-blue-500 dark:hover:text-blue-400"
                        title="아카라이브 검색"
                        aria-label="아카라이브"
                    >
                        <ArcaIcon className="w-3.5 h-3.5" />
                    </button>
                </div>
            </div>
        </div>
    );
});

interface TrendRankerProps {
    keywords: string[];
    trendSummaries: BatchTrendSummaries | null;
    isLoading: boolean;
    onNavigateToChat?: (message: string) => void;
}

const TrendRanker: React.FC<TrendRankerProps> = ({ keywords, trendSummaries, isLoading, onNavigateToChat }) => {
    if (isLoading) {
        return (
            <div className="space-y-2.5 animate-pulse">
                {[...Array(8)].map((_, i) => (
                    <div 
                        key={i} 
                        className="h-[60px] w-full rounded-[18px] bg-white/40 dark:bg-white/5 backdrop-blur-md border border-white/20 dark:border-white/5" 
                        style={{ animationDelay: `${i * 50}ms` }}
                    />
                ))}
            </div>
        );
    }

    return (
        <div className="flex flex-col pb-24 lg:pb-0">
            {keywords.map((keyword, index) => (
                <TrendRankerItem
                    key={keyword}
                    keyword={keyword}
                    index={index}
                    summary={trendSummaries?.[keyword]}
                    // Only show loading state for the items we are actually fetching (top 10)
                    isLoadingSummary={!trendSummaries && index < 10} 
                    onNavigateToChat={onNavigateToChat}
                />
            ))}
        </div>
    );
};

export default TrendRanker;
