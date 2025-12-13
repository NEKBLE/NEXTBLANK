
import React from 'react';
import { EntertainmentData, NewsItemData, SportsMatch } from '../services/geminiService';
import { AlertTriangleIcon, TrophyIcon, CalendarDaysIcon, NewspaperIcon, MessageSquareIcon } from './Icons';
import EntertainmentTrackerSkeleton from './EntertainmentTrackerSkeleton';

interface EntertainmentTrackerProps {
  data: EntertainmentData | null;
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
        <div className="relative group p-4 bg-white/70 dark:bg-[#1c1c1e] rounded-[20px] border border-white/60 dark:border-white/5 shadow-[0_2px_12px_rgba(0,0,0,0.04)] backdrop-blur-md">
            <div className="flex items-start gap-3.5 pr-10">
                <span className="text-2xl mt-0.5 filter drop-shadow-sm">{item.emoji || '📰'}</span>
                <div>
                    <h4 className="text-[16px] font-bold text-gray-900 dark:text-white leading-snug mb-1 tracking-tight" dangerouslySetInnerHTML={createMarkup(item.title)} />
                    <p className="text-[14px] text-gray-600 dark:text-gray-400 leading-relaxed font-medium" dangerouslySetInnerHTML={createMarkup(item.summary)} />
                </div>
            </div>
            {onNavigateToChat && (
                <button
                    onClick={() => onNavigateToChat(`"${item.title.replace(/<[^>]*>/g, '')}"에 대해 더 자세히 알려줘.`)}
                    className="absolute top-3 right-3 p-2 rounded-full bg-gray-100/80 dark:bg-white/5 text-slate-400 dark:text-slate-500 hover:bg-pink-50 dark:hover:bg-pink-500/20 hover:text-pink-500 dark:hover:text-pink-400 transition-all active:scale-90 shadow-sm"
                    title="AI에게 더 물어보기"
                >
                    <MessageSquareIcon className="w-4 h-4" />
                </button>
            )}
        </div>
    );
};

const SportsMatchCard: React.FC<{ match: SportsMatch; onNavigateToChat?: (msg: string) => void }> = ({ match, onNavigateToChat }) => {
    const isFinished = match.status === 'finished';
    return (
        <div className="relative group p-4 bg-blue-50/60 dark:bg-blue-900/10 rounded-[20px] border border-blue-100/80 dark:border-blue-500/10 backdrop-blur-sm">
            <div className="flex justify-between items-center mb-1.5 pr-8">
                <span className="text-[10px] font-extrabold text-blue-600 dark:text-blue-400 uppercase tracking-wider truncate">{match.league}</span>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold flex-shrink-0 ${isFinished ? 'bg-gray-200/80 text-gray-600 dark:bg-gray-700 dark:text-gray-300' : 'bg-green-100/80 text-green-700 dark:bg-green-900/30 dark:text-green-400'}`}>
                    {isFinished ? '종료' : '예정'}
                </span>
            </div>
            <div className="flex justify-between items-center">
                <h4 className="font-bold text-gray-900 dark:text-white text-[15px] tracking-tight">{match.teams}</h4>
                <span className="font-mono font-bold text-lg text-gray-800 dark:text-gray-200">{match.scoreOrTime}</span>
            </div>
             {onNavigateToChat && (
                <button
                    onClick={() => onNavigateToChat(`"${match.league} ${match.teams}" 경기에 대해 알려줘.`)}
                    className="absolute top-3 right-3 p-1.5 rounded-full bg-white/50 dark:bg-white/10 text-slate-400 dark:text-slate-500 hover:bg-white dark:hover:bg-white/20 hover:text-blue-500 dark:hover:text-blue-400 transition-all active:scale-90 shadow-sm"
                    title="경기 상세 질문"
                >
                    <MessageSquareIcon className="w-3.5 h-3.5" />
                </button>
            )}
        </div>
    );
};

const EntertainmentTracker: React.FC<EntertainmentTrackerProps> = ({ data, progress = 100, error, onRefresh, onNavigateToChat }) => {
    const isLoading = progress < 100;

    if (isLoading) return (
        <EntertainmentTrackerSkeleton />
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
    
    const hasData = data && (data.shows?.length > 0 || data.newsSummary?.news?.length > 0 || data.sports?.matches);
    if (!hasData) return (
         <div className="flex flex-col items-center justify-center p-12 text-center bg-gray-50/50 dark:bg-white/5 rounded-[32px]">
            <p className="text-gray-500 font-medium text-base">데이터가 없습니다.</p>
        </div>
    );

    return (
        <div className="space-y-8 animate-fade-in">
            {/* Entertainment Shows */}
            {data.shows && data.shows.length > 0 && (
                <div>
                    <h3 className="text-[10px] font-extrabold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-3 px-1 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-pink-500 rounded-full shadow-[0_0_8px_rgba(236,72,153,0.6)]"></span>
                        Viral Now
                    </h3>
                    <div className="space-y-3.5">
                        {data.shows.map((item, index) => (
                            <div key={index} className="relative group p-4 bg-white/70 dark:bg-[#1c1c1e] rounded-[20px] border border-white/60 dark:border-white/5 shadow-[0_2px_12px_rgba(0,0,0,0.04)] backdrop-blur-md">
                                <div className="flex justify-between items-start mb-1.5 pr-10">
                                    <div>
                                        <h4 className="text-[16px] font-bold text-gray-900 dark:text-white tracking-tight">{item.title}</h4>
                                        <span className="text-[10px] font-bold text-pink-500/90 uppercase tracking-wide bg-pink-50 dark:bg-pink-500/10 px-1.5 py-0.5 rounded-md mt-1 inline-block">{item.platform}</span>
                                    </div>
                                </div>
                                <p className="text-[14px] text-gray-600 dark:text-gray-400 leading-relaxed font-medium">{item.summary}</p>
                                {onNavigateToChat && (
                                    <button
                                        onClick={() => onNavigateToChat(`"${item.title}"에 대해 더 자세히 알려줘.`)}
                                        className="absolute top-3 right-3 p-2 rounded-full bg-gray-100/80 dark:bg-white/5 text-slate-400 dark:text-slate-500 hover:bg-pink-50 dark:hover:bg-pink-500/20 hover:text-pink-500 dark:hover:text-pink-400 transition-all active:scale-90 shadow-sm"
                                        title="AI에게 더 물어보기"
                                    >
                                        <MessageSquareIcon className="w-4 h-4" />
                                    </button>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            )}
            
            {/* Sports Section */}
            {data.sports && (
                <div className="animate-slide-up" style={{ animationDelay: '100ms' }}>
                    <h3 className="text-[10px] font-extrabold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-3 px-1 flex items-center gap-2">
                        <TrophyIcon className="w-3.5 h-3.5 text-yellow-500" />
                        Major Sports
                    </h3>
                    
                    {/* Matches */}
                    {data.sports.matches && data.sports.matches.length > 0 && (
                        <div className="space-y-3.5 mb-5">
                            {data.sports.matches.map((match, idx) => (
                                <SportsMatchCard key={idx} match={match} onNavigateToChat={onNavigateToChat} />
                            ))}
                        </div>
                    )}

                    {/* Sports News */}
                    {data.sports.news && data.sports.news.length > 0 && (
                        <div className="space-y-3.5">
                             {data.sports.news.map((item, index) => (
                                <NewsItem key={`snews-${index}`} item={item} onNavigateToChat={onNavigateToChat} />
                            ))}
                        </div>
                    )}
                </div>
            )}

            {/* Entertainment News */}
            {data.newsSummary?.news?.length && (
                <div className="animate-slide-up" style={{ animationDelay: '200ms' }}>
                    <h3 className="text-[10px] font-extrabold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-3 px-1 flex items-center gap-2">
                         <NewspaperIcon className="w-3.5 h-3.5 text-pink-500" />
                         Showbiz News
                    </h3>
                    <div className="space-y-3.5">
                        {data.newsSummary.news.map((item, index) => (
                            <NewsItem key={index} item={item} onNavigateToChat={onNavigateToChat} />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default EntertainmentTracker;
