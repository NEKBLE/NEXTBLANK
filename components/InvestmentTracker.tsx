
import React, { useState } from 'react';
import { MarketData, StockItem, MarketIndex, ExchangeRate, HotTheme } from '../services/geminiService';
import { AlertTriangleIcon, BanknotesIcon, ArrowTrendingUpIcon, ArrowTrendingDownIcon, MessageSquareIcon, SparklesIcon, ChartBarIcon } from './Icons';
import InvestmentTrackerSkeleton from './InvestmentTrackerSkeleton';
import AnimatedText from './AnimatedText';

interface InvestmentTrackerProps {
  data: MarketData | null;
  progress?: number;
  error?: string | null;
  onRefresh?: () => void;
  onNavigateToChat?: (message: string) => void;
}

const StockCard: React.FC<{ item: StockItem, market: 'KR' | 'US', onNavigateToChat?: (msg: string) => void }> = ({ item, market, onNavigateToChat }) => {
    const isUp = item.changeDirection === 'up';
    const isDown = item.changeDirection === 'down';
    const colorClass = isUp ? 'text-red-500' : isDown ? 'text-blue-500' : 'text-gray-500';
    
    const financeUrl = market === 'KR' 
        ? `https://www.google.com/finance/quote/${item.tickerSymbol}:KRX`
        : `https://www.google.com/finance/quote/${item.tickerSymbol}`;

    return (
        <div className="flex-shrink-0 w-44 relative group">
            <a href={financeUrl} target="_blank" rel="noopener noreferrer" className="block p-4 bg-white/70 dark:bg-[#1c1c1e] rounded-[20px] border border-white/60 dark:border-white/5 shadow-[0_2px_12px_rgba(0,0,0,0.04)] backdrop-blur-md h-full transition-all hover:scale-[1.02]">
                <h4 className="font-bold text-gray-900 dark:text-white truncate text-[14px] tracking-tight pr-8">{item.stockName}</h4>
                <p className="text-[11px] font-bold text-gray-400 mb-2 font-mono tracking-wide">{item.tickerSymbol}</p>
                <div className="flex items-center gap-1 mb-1">
                    <span className={`text-lg font-bold tracking-tight ${colorClass}`}>{item.changeAmount}</span>
                    {isUp && <ArrowTrendingUpIcon className={`w-4 h-4 ${colorClass}`} />}
                    {isDown && <ArrowTrendingDownIcon className={`w-4 h-4 ${colorClass}`} />}
                </div>
                {item.reason && (
                    <p className="text-[11px] text-gray-500 dark:text-gray-400 line-clamp-2 leading-snug">{item.reason}</p>
                )}
            </a>
            {onNavigateToChat && (
                <button
                    onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        onNavigateToChat(`"${item.stockName}" 주가 흐름과 전망에 대해 알려줘.`);
                    }}
                    className="absolute top-2 right-2 p-1.5 rounded-full bg-gray-100/50 dark:bg-white/5 text-slate-400 dark:text-slate-500 hover:bg-blue-50 dark:hover:bg-blue-500/20 hover:text-blue-500 dark:hover:text-blue-400 transition-all active:scale-90 z-10 shadow-sm"
                    title="AI 주식 분석"
                >
                    <MessageSquareIcon className="w-3.5 h-3.5" />
                </button>
            )}
        </div>
    );
};

const MarketIndices: React.FC<{ indices?: MarketIndex[] }> = ({ indices }) => {
    if (!Array.isArray(indices) || indices.length === 0) return null;
    return (
        <div className="grid grid-cols-2 gap-3">
            {indices.map(index => {
                const isUp = index.changeDirection === 'up';
                const colorClass = isUp ? 'text-red-500' : 'text-blue-500';
                return (
                    <div key={index.name} className="p-4 bg-white/70 dark:bg-[#1c1c1e] rounded-[20px] border border-white/60 dark:border-white/5 shadow-sm backdrop-blur-md">
                        <p className="text-[10px] font-extrabold text-gray-400 uppercase tracking-widest mb-1">{index.name}</p>
                        <p className="text-xl font-black text-gray-900 dark:text-white tracking-tight mb-0.5">{index.value}</p>
                        <p className={`text-xs font-bold ${colorClass}`}>{index.change} ({index.changePercent})</p>
                    </div>
                )
            })}
        </div>
    );
}

const ExchangeRateCard: React.FC<{ rates?: ExchangeRate[] }> = ({ rates }) => {
    if (!rates || rates.length === 0) return null;
    return (
        <div className="p-5 bg-white/70 dark:bg-[#1c1c1e] rounded-[20px] border border-white/60 dark:border-white/5 shadow-sm backdrop-blur-md">
             <h4 className="text-[10px] font-extrabold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-3 px-1 flex items-center gap-2">
                <BanknotesIcon className="w-3.5 h-3.5 text-green-500" />
                Exchange Rates
             </h4>
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {rates.map((rate, idx) => {
                    const isUp = rate.changeDirection === 'up';
                    const colorClass = isUp ? 'text-red-500' : 'text-blue-500';
                    return (
                        <div key={idx} className="flex justify-between items-center">
                            <span className="text-sm font-bold text-gray-700 dark:text-gray-300">{rate.name}</span>
                            <div className="text-right">
                                <p className="text-base font-black text-gray-900 dark:text-white">{rate.value}</p>
                                <p className={`text-xs font-bold ${colorClass}`}>{rate.change}</p>
                            </div>
                        </div>
                    );
                })}
             </div>
        </div>
    );
};

const HotThemesSection: React.FC<{ themes?: HotTheme[], onNavigateToChat?: (msg: string) => void }> = ({ themes, onNavigateToChat }) => {
    if (!themes || themes.length === 0) return null;
    return (
        <div>
            <h3 className="text-[10px] font-extrabold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-3 px-1 flex items-center gap-2">
                <ChartBarIcon className="w-3.5 h-3.5 text-orange-500" />
                Market Movers
            </h3>
            <div className="space-y-3">
                {themes.map((theme, idx) => (
                    <div key={idx} className="relative group p-4 bg-white/70 dark:bg-[#1c1c1e] rounded-[20px] border border-white/60 dark:border-white/5 shadow-sm backdrop-blur-md">
                        <div className="flex justify-between items-start mb-1">
                            <h4 className="text-[15px] font-bold text-gray-900 dark:text-white">{theme.name}</h4>
                            <span className="text-xs font-bold text-red-500 bg-red-50 dark:bg-red-900/20 px-2 py-0.5 rounded-full">{theme.change}</span>
                        </div>
                        <p className="text-[13px] text-gray-600 dark:text-gray-400 leading-relaxed">{theme.reason}</p>
                        
                        {onNavigateToChat && (
                            <button
                                onClick={() => onNavigateToChat(`"${theme.name}" 테마가 왜 뜨고 있는지 자세히 설명해줘.`)}
                                className="absolute top-3 right-3 p-1.5 rounded-full bg-gray-100/50 dark:bg-white/5 text-slate-400 dark:text-slate-500 hover:bg-orange-50 dark:hover:bg-orange-500/20 hover:text-orange-500 dark:hover:text-orange-400 transition-all active:scale-90 shadow-sm"
                            >
                                <MessageSquareIcon className="w-3.5 h-3.5" />
                            </button>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

const MarketSummary: React.FC<{ summary: string; onNavigateToChat?: (msg: string) => void }> = ({ summary, onNavigateToChat }) => {
    if (!summary) return null;
    return (
        <div className="relative p-5 bg-gradient-to-br from-blue-50/80 to-white/50 dark:from-blue-900/10 dark:to-[#1c1c1e] rounded-[20px] border border-blue-100/60 dark:border-white/5 shadow-sm backdrop-blur-md">
            <h4 className="text-[10px] font-extrabold text-blue-600 dark:text-blue-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(59,130,246,0.6)]"></span>
                Market Briefing
            </h4>
            <AnimatedText text={summary} className="text-[14px] text-gray-700 dark:text-gray-300 leading-relaxed font-medium mb-3" />
            
            {onNavigateToChat && (
                <button 
                    onClick={() => onNavigateToChat("현재 주식 시장 상황에 대해 더 깊이 분석해줘.")}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/60 dark:bg-white/10 text-xs font-bold text-blue-600 dark:text-blue-400 border border-blue-100 dark:border-white/5 hover:bg-white dark:hover:bg-white/20 transition-all active:scale-95 shadow-sm ml-auto"
                >
                    <SparklesIcon className="w-3.5 h-3.5" />
                    <span>더 깊게 알아보기</span>
                </button>
            )}
        </div>
    );
};

const InvestmentTracker: React.FC<InvestmentTrackerProps> = ({ data, progress = 100, error, onRefresh, onNavigateToChat }) => {
    const [activeTab, setActiveTab] = useState<'korean' | 'us'>('korean');
    const isLoading = progress < 100;

    if (isLoading) return (
        <InvestmentTrackerSkeleton />
    );
    if (error || !data) return (
        <div className="flex flex-col items-center justify-center p-12 text-center bg-gray-50/50 dark:bg-white/5 rounded-[32px]">
            <p className="text-gray-500 font-medium text-base">시장 데이터를 불러올 수 없습니다.</p>
        </div>
    );

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Simple Tab Switcher - iOS Segmented Control Style */}
            <div className="flex p-1 bg-gray-200/50 dark:bg-white/10 rounded-full w-fit backdrop-blur-sm">
                <button 
                    onClick={() => setActiveTab('korean')}
                    className={`px-5 py-1.5 rounded-full text-[12px] font-bold transition-all duration-300 ease-apple ${activeTab === 'korean' ? 'bg-white dark:bg-[#2c2c2e] text-black dark:text-white shadow-[0_2px_8px_rgba(0,0,0,0.08)]' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700'}`}
                >
                    Korea
                </button>
                <button 
                    onClick={() => setActiveTab('us')}
                    className={`px-5 py-1.5 rounded-full text-[12px] font-bold transition-all duration-300 ease-apple ${activeTab === 'us' ? 'bg-white dark:bg-[#2c2c2e] text-black dark:text-white shadow-[0_2px_8px_rgba(0,0,0,0.08)]' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700'}`}
                >
                    USA
                </button>
            </div>

            {activeTab === 'korean' ? (
                <div className="space-y-6 animate-fade-in">
                    {data.koreanMarketSummary && <MarketSummary summary={data.koreanMarketSummary} onNavigateToChat={onNavigateToChat} />}
                    <MarketIndices indices={data.koreanIndices} />
                    
                    {data.exchangeRates && <ExchangeRateCard rates={data.exchangeRates} />}

                    {data.hotThemes && <HotThemesSection themes={data.hotThemes} onNavigateToChat={onNavigateToChat} />}

                    {data.koreanTopStocks?.length > 0 && (
                        <div>
                             <h3 className="text-[10px] font-extrabold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-3 px-1 flex items-center gap-2">
                                <ArrowTrendingUpIcon className="w-3.5 h-3.5 text-red-500" />
                                Top Movers
                             </h3>
                             <div className="flex gap-3 overflow-x-auto pb-4 -mx-2 px-2 custom-scrollbar">
                                {data.koreanTopStocks.map((item) => (
                                    <StockCard key={item.tickerSymbol} item={item} market="KR" onNavigateToChat={onNavigateToChat} />
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            ) : (
                 <div className="space-y-6 animate-fade-in">
                    {data.usMarketSummary && <MarketSummary summary={data.usMarketSummary} onNavigateToChat={onNavigateToChat} />}
                    <MarketIndices indices={data.usIndices} />
                    {data.usTopStocks?.length > 0 && (
                        <div>
                             <h3 className="text-[10px] font-extrabold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-3 px-1 flex items-center gap-2">
                                <ArrowTrendingUpIcon className="w-3.5 h-3.5 text-red-500" />
                                Top Movers
                             </h3>
                             <div className="flex gap-3 overflow-x-auto pb-4 -mx-2 px-2 custom-scrollbar">
                                {data.usTopStocks.map((item) => (
                                    <StockCard key={item.tickerSymbol} item={item} market="US" onNavigateToChat={onNavigateToChat} />
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default InvestmentTracker;
