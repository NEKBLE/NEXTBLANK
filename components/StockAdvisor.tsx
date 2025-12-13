
import React from 'react';
import { useStockAdvisor } from '../hooks/useStockAdvisor';
import { ChartBarIcon, ArrowTrendingUpIcon, ArrowTrendingDownIcon, AlertTriangleIcon, ExternalLinkIcon } from './Icons';

interface StockAdvisorProps {
    keyword: string | null;
    delay?: number;
}

const StockCardSkeleton: React.FC = () => (
    <div className="p-3 bg-slate-500/5 dark:bg-white/5 rounded-2xl border border-black/5 dark:border-white/10 animate-pulse">
        <div className="flex justify-between items-center">
            <div className="h-4 w-1/3 rounded-lg skeleton-loader"></div>
            <div className="h-3 w-1/4 rounded-lg skeleton-loader"></div>
        </div>
        <div className="mt-2.5 h-3 w-full rounded-lg skeleton-loader"></div>
        <div className="mt-1 h-3 w-5/6 rounded-lg skeleton-loader"></div>
        <div className="mt-3 grid grid-cols-2 gap-3">
            <div>
                <div className="h-3 w-1/2 rounded-lg skeleton-loader mb-1.5"></div>
                <div className="h-2.5 w-full rounded-lg skeleton-loader"></div>
            </div>
            <div>
                <div className="h-3 w-1/2 rounded-lg skeleton-loader mb-1.5"></div>
                <div className="h-2.5 w-full rounded-lg skeleton-loader"></div>
            </div>
        </div>
    </div>
);

const StockAdvisor: React.FC<StockAdvisorProps> = ({ keyword, delay = 700 }) => {
    const { analysis, isLoading, error } = useStockAdvisor(keyword);

    if (isLoading) {
        return (
            <div className="mt-6 animate-subtle-slide-in-up" style={{ animationDelay: `${delay}ms` }}>
                <h3 className="text-xl font-bold text-slate-800 dark:text-neutral-100 flex items-center gap-1.5 mb-3">
                    <ChartBarIcon className="w-5 h-5 text-green-500" />
                    투자 인사이트
                </h3>
                <div className="space-y-3">
                    <StockCardSkeleton />
                </div>
            </div>
        );
    }

    if (error || !analysis || analysis.length === 0) {
        return null; // Don't show the component if there's an error or no data
    }

    return (
        <div className="mt-6 animate-subtle-slide-in-up" style={{ animationDelay: `${delay}ms` }}>
            <h3 className="text-xl font-bold text-slate-800 dark:text-neutral-100 flex items-center gap-1.5 mb-3">
                <ChartBarIcon className="w-5 h-5 text-green-500" />
                투자 인사이트
            </h3>

            <div className="p-2.5 mb-3 bg-amber-500/10 dark:bg-amber-500/10 backdrop-blur-sm border border-amber-500/20 rounded-xl flex items-start gap-2 text-amber-800 dark:text-amber-200">
                <AlertTriangleIcon className="w-4 h-4 flex-shrink-0 mt-0.5 text-amber-500" />
                <p className="text-sm">본 정보는 AI가 생성한 분석이며 투자 조언이 아닙니다. 투자 결정에 대한 책임은 본인에게 있습니다.</p>
            </div>

            <div className="space-y-3">
                {analysis.map((item, index) => (
                    <div key={index} className="p-3 glass-inner-card rounded-2xl">
                        <div className="flex justify-between items-center gap-2">
                            <h4 className="text-lg font-semibold text-slate-800 dark:text-neutral-100 truncate">{item.stockName}</h4>
                            <a 
                                href={`https://www.google.com/finance/quote/${item.tickerSymbol}:KRX`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-sm font-mono text-slate-500 dark:text-neutral-400 bg-slate-200 dark:bg-neutral-700 px-1.5 py-0.5 rounded-md hover:bg-slate-300 dark:hover:bg-neutral-600 transition-colors flex items-center gap-1"
                                title="Google Finance에서 보기"
                            >
                                {item.tickerSymbol}
                                <ExternalLinkIcon className="w-2.5 h-2.5"/>
                            </a>
                        </div>
                        <p className="mt-1.5 text-base text-slate-600 dark:text-neutral-400">{item.relationToKeyword}</p>
                        
                        <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3">
                            <div>
                                <h5 className="flex items-center gap-1 text-base font-semibold text-blue-600 dark:text-blue-400 mb-1">
                                    <ArrowTrendingUpIcon className="w-3.5 h-3.5" />
                                    긍정적 전망
                                </h5>
                                <p className="text-sm text-slate-600 dark:text-neutral-400">{item.bullCase}</p>
                            </div>
                            <div>
                                <h5 className="flex items-center gap-1 text-base font-semibold text-red-600 dark:text-red-400 mb-1">
                                    <ArrowTrendingDownIcon className="w-3.5 h-3.5" />
                                    부정적 전망
                                </h5>
                                <p className="text-sm text-slate-600 dark:text-neutral-400">{item.bearCase}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default StockAdvisor;
