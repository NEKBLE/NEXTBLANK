import React from 'react';
import { SportsData, NewsItemData } from '../services/geminiService';
import { 
    ClipboardCheckIcon, NewspaperIcon, CalendarDaysIcon, BaseballIcon, 
    SoccerBallIcon, BasketballIcon, TrophyIcon, AlertTriangleIcon 
} from './Icons';
import SportsTrackerSkeleton from './SportsTrackerSkeleton';


interface SportsTrackerProps {
  data: SportsData | null;
  progress?: number;
  error?: string | null;
  onRefresh?: () => void;
}

const NewsItem: React.FC<{ item: NewsItemData }> = ({ item }) => {
    const createMarkup = (title: string, summary: string) => {
        const formattedTitle = title.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
        const formattedSummary = summary.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
        return { __html: `<strong class="font-semibold text-slate-800 dark:text-neutral-100">${formattedTitle}</strong> ${formattedSummary}` };
    };

    return (
        <div className="p-2.5 bg-blue-500/5 dark:bg-white/5 rounded-xl transition-all duration-300">
            <div className="flex items-start gap-2.5">
                 <div className="flex-shrink-0 w-5 flex items-center justify-center mt-0.5">
                    {item.emoji ? (
                        <span className="text-lg">{item.emoji}</span>
                    ) : (
                        <div className="w-1.5 h-1.5 bg-slate-400 dark:bg-neutral-500 rounded-full"></div>
                    )}
                </div>
                <p 
                    className="flex-1 text-slate-700 dark:text-neutral-300 text-base leading-relaxed break-words"
                    dangerouslySetInnerHTML={createMarkup(item.title, item.summary)}
                />
            </div>
        </div>
    );
};

const SportIcon: React.FC<{ sport: string; className?: string }> = ({ sport, className }) => {
    const lowerCaseSport = sport.toLowerCase();
    if (lowerCaseSport.includes('kbo') || lowerCaseSport.includes('야구')) {
        return <BaseballIcon className={className} />;
    }
    if (lowerCaseSport.includes('k-league') || lowerCaseSport.includes('축구')) {
        return <SoccerBallIcon className={className} />;
    }
    if (lowerCaseSport.includes('농구')) {
        return <BasketballIcon className={className} />;
    }
    return <TrophyIcon className={className} />;
};

const SportsTracker: React.FC<SportsTrackerProps> = ({ data, progress = 100, error, onRefresh }) => {
    const isLoading = progress < 100;

    if (isLoading) {
        return <SportsTrackerSkeleton />;
    }
    
    if (error) {
        return (
            <div className="h-full flex flex-col justify-center items-center text-center p-4">
                <AlertTriangleIcon className="w-10 h-10 text-red-400 mb-2" />
                <p className="font-semibold text-red-600 dark:text-red-400 text-lg">로딩 실패</p>
                <p className="text-base text-slate-500 dark:text-neutral-400 mt-1 max-w-xs">{error}</p>
                {onRefresh && (
                     <button
                        onClick={onRefresh}
                        className="mt-4 px-4 py-2 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
                        aria-label="스포츠 정보 다시 불러오기"
                    >
                        다시 시도
                    </button>
                )}
            </div>
        );
    }
        
    const hasData = data && (data.gameResults?.length > 0 || data.upcomingGames?.length > 0 || data.newsSummary?.news?.length > 0);
    
    if (!hasData) {
        return (
            <div className="h-full flex flex-col justify-center items-center text-center p-4">
                <TrophyIcon className="w-10 h-10 text-slate-400 dark:text-neutral-500 mb-2 opacity-50" />
                <p className="font-semibold text-slate-600 dark:text-neutral-300 text-lg">데이터 없음</p>
                <p className="text-base text-slate-500 dark:text-neutral-400 mt-1">스포츠 정보가 없습니다.</p>
            </div>
        );
    }

    const newsItems = data?.newsSummary?.news || [];
        
    return (
        <div className="space-y-4">
            {/* Game Results */}
            {data.gameResults && data.gameResults.length > 0 && (
                <div>
                    <h3 className="flex items-center gap-1.5 text-base font-bold text-slate-700 dark:text-neutral-300 mb-2 px-1"><ClipboardCheckIcon className="w-3.5 h-3.5"/> 주요 경기 결과</h3>
                    <ul className="space-y-1.5">
                        {data.gameResults.map((item, index) => {
                            const teamsHtml = { __html: item.teams.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') };
                            return (
                                <li key={index} className="p-2 bg-blue-500/5 dark:bg-white/5 rounded-xl">
                                    <p className="flex items-center gap-1 text-sm text-slate-500 dark:text-neutral-400">
                                        <SportIcon sport={item.sport} className="w-3 h-3" />
                                        <span>{item.sport}</span>
                                    </p>
                                    <div className="flex items-center justify-between">
                                        <span
                                            className="font-semibold text-slate-700 dark:text-neutral-200 text-base break-words"
                                            dangerouslySetInnerHTML={teamsHtml}
                                        />
                                        <span className="font-bold text-slate-800 dark:text-neutral-100 text-base">{item.score}</span>
                                    </div>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            )}
            {/* Upcoming Games */}
            {data.upcomingGames && data.upcomingGames.length > 0 && (
                <div>
                    <h3 className="flex items-center gap-1.5 text-base font-bold text-slate-700 dark:text-neutral-300 mb-2 px-1"><CalendarDaysIcon className="w-3.5 h-3.5"/> 주요 경기 예정</h3>
                    <ul className="space-y-1.5">
                        {data.upcomingGames.map((item, index) => {
                            const teamsHtml = { __html: item.teams.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') };
                            return (
                                <li key={index} className="p-2 bg-blue-500/5 dark:bg-white/5 rounded-xl">
                                    <p className="flex items-center gap-1 text-sm text-slate-500 dark:text-neutral-400">
                                        <SportIcon sport={item.sport} className="w-3 h-3" />
                                        <span>{item.sport}</span>
                                    </p>
                                    <div className="flex items-center justify-between">
                                        <span
                                            className="font-semibold text-slate-700 dark:text-neutral-200 text-base break-words"
                                            dangerouslySetInnerHTML={teamsHtml}
                                        />
                                        <span className="font-medium text-slate-600 dark:text-neutral-300 text-sm">{item.time}</span>
                                    </div>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            )}
            {/* News Summary Section */}
            {newsItems.length > 0 && (
                <div>
                    <h3 className="flex items-center gap-1.5 text-base font-bold text-slate-700 dark:text-neutral-300 mb-2 px-1"><NewspaperIcon className="w-3.5 h-3.5"/> 주요 소식</h3>
                    <div className="space-y-1.5">
                        {newsItems.map((item, index) => (
                            <NewsItem key={index} item={item} />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default SportsTracker;
