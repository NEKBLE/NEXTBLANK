
import React, { useState } from 'react';
import { NewsSummary, NewsItemData } from '../services/geminiService';
import { AlertTriangleIcon, NewspaperIcon, MessageSquareIcon, ChevronDownIcon } from './Icons';
import NewsTrackerSkeleton from './NewsTrackerSkeleton';

interface NewsTrackerProps {
  newsData?: NewsSummary | null;
  progress?: number;
  error?: string | null;
  onRefresh?: () => void;
  onNavigateToChat?: (message: string) => void;
}

const NewsItem: React.FC<{ item: NewsItemData; onNavigateToChat?: (msg: string) => void }> = ({ item, onNavigateToChat }) => {
    const createMarkup = (text: string) => {
        return { __html: text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') };
    };

    return (
        <div className="relative group p-5 bg-white/70 dark:bg-[#1c1c1e] rounded-[20px] border border-white/60 dark:border-white/5 shadow-[0_2px_12px_rgba(0,0,0,0.04)] backdrop-blur-md">
            <div className="flex flex-col gap-2.5">
                 <div className="flex items-start gap-3.5 pr-10">
                    <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-blue-50 to-blue-100/50 dark:from-blue-900/20 dark:to-blue-800/20 flex items-center justify-center text-xl border border-blue-100/50 dark:border-white/5 shadow-inner">
                        {item.emoji ? (
                             <span>{item.emoji}</span>
                        ) : (
                             <NewspaperIcon className="w-5 h-5 text-blue-500 dark:text-blue-400" />
                        )}
                    </div>
                    <h4 
                        className="text-[16px] font-bold text-gray-900 dark:text-white leading-snug mt-0.5 tracking-tight"
                        dangerouslySetInnerHTML={createMarkup(item.title)}
                    />
                </div>
                <p 
                    className="text-gray-600 dark:text-gray-400 text-[14px] leading-relaxed pl-[54px] font-medium"
                    dangerouslySetInnerHTML={createMarkup(item.summary)}
                />
            </div>
            
            {onNavigateToChat && (
                <button
                    onClick={() => onNavigateToChat(`"${item.title.replace(/<[^>]*>/g, '')}"에 대해 더 자세히 알려줘.`)}
                    className="absolute top-4 right-4 p-2 rounded-full bg-gray-100/50 dark:bg-white/5 text-slate-400 dark:text-slate-500 hover:bg-blue-50 dark:hover:bg-blue-500/20 hover:text-blue-500 dark:hover:text-blue-400 transition-all active:scale-90 shadow-sm"
                    title="AI에게 더 물어보기"
                >
                    <MessageSquareIcon className="w-4 h-4" />
                </button>
            )}
        </div>
    );
};

const NewsTracker: React.FC<NewsTrackerProps> = ({
  newsData,
  progress = 100,
  error,
  onRefresh,
  onNavigateToChat
}) => {
    const isLoadingAINews = progress < 100;
    const [visibleCount, setVisibleCount] = useState(5);

    if (isLoadingAINews) return (
        <NewsTrackerSkeleton />
    );

    if (error) {
        return (
            <div className="flex flex-col items-center justify-center p-12 text-center bg-gray-50/50 dark:bg-white/5 rounded-[32px] border border-gray-100 dark:border-white/5 backdrop-blur-sm">
                <AlertTriangleIcon className="w-10 h-10 text-gray-400 mb-3" />
                <p className="text-sm text-gray-500 font-medium">{error}</p>
                <button onClick={onRefresh} className="mt-6 px-6 py-2.5 rounded-full bg-blue-500 text-white text-sm font-bold hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/20 active:scale-95">다시 시도</button>
            </div>
        );
    }
    
    const newsItems = newsData?.news || [];

    if (newsItems.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center p-12 text-center bg-gray-50/50 dark:bg-white/5 rounded-[32px]">
                <p className="text-gray-500 font-medium text-base">새로운 뉴스가 없습니다.</p>
            </div>
        );
    }

    const displayedNews = newsItems.slice(0, visibleCount);
    const hasMore = visibleCount < newsItems.length;

    return (
        <div className="space-y-3.5">
            {displayedNews.map((item, index) => (
                <NewsItem key={index} item={item} onNavigateToChat={onNavigateToChat} />
            ))}
            
            {hasMore && (
                <button 
                    onClick={() => setVisibleCount(prev => Math.min(prev + 5, newsItems.length))}
                    className="w-full py-3 mt-2 rounded-[20px] bg-white/60 dark:bg-white/10 text-sm font-bold text-gray-600 dark:text-gray-300 hover:bg-white dark:hover:bg-white/20 transition-all active:scale-95 flex items-center justify-center gap-1.5 shadow-sm border border-gray-200/50 dark:border-white/5"
                >
                    <span>뉴스 더보기</span>
                    <ChevronDownIcon className="w-4 h-4" />
                </button>
            )}
        </div>
    );
};

export default NewsTracker;
