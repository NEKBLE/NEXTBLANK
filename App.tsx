
import React, { useState, useEffect, useCallback } from 'react';
import { useKeywords } from './hooks/useKeywords';
import { useDashboardData } from './hooks/useDashboardData';
import { useTheme } from './hooks/useTheme';
import DashboardWidget from './components/DashboardWidget';
import { 
    RefreshCwIcon, 
    NamuwikiIcon,
    ExternalLinkIcon
} from './components/Icons';
import InvestmentTracker from './components/InvestmentTracker';
import TrendRanker from './components/TrendRanker';
import ErrorToast from './components/ErrorToast';
import BottomTabBar from './components/BottomTabBar';
import DesktopSidebar from './components/DesktopSidebar';
import AIChatTab from './components/AIChatTab';

const useMediaQuery = (query: string): boolean => {
    const [matches, setMatches] = useState(() => window.matchMedia(query).matches);

    useEffect(() => {
        const media = window.matchMedia(query);
        if (media.matches !== matches) {
            setMatches(media.matches);
        }
        const listener = () => setMatches(media.matches);
        media.addEventListener('change', listener);
        return () => media.removeEventListener('change', listener);
    }, [matches, query]);

    return matches;
};

export type TabKey = 'trends' | 'investment' | 'ai';

// Define the order of tabs to determine slide direction
const TAB_ORDER: TabKey[] = ['trends', 'ai', 'investment'];

function App() {
  useTheme();
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  
  // State for active tab and animation direction
  const [activeTab, setActiveTab] = useState<TabKey>('trends');
  const [slideDirection, setSlideDirection] = useState<'right' | 'left'>('right');

  // State for cross-tab chat navigation
  const [pendingChatMessage, setPendingChatMessage] = useState<string | null>(null);

  const handleTabChange = useCallback((newTab: TabKey) => {
    const currentIndex = TAB_ORDER.indexOf(activeTab);
    const newIndex = TAB_ORDER.indexOf(newTab);
    
    setSlideDirection(newIndex > currentIndex ? 'right' : 'left');
    setActiveTab(newTab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);

  const handleNavigateToChat = useCallback((message: string) => {
      setPendingChatMessage(message);
      handleTabChange('ai');
  }, [handleTabChange]);

  const handleMessageSent = useCallback(() => {
      setPendingChatMessage(null);
  }, []);

  const {
    keywords,
    trendSummaries,
    isLoadingKeywords,
    error: keywordError,
    loadKeywords,
    clearError: clearKeywordError,
  } = useKeywords();
  
  const { 
    marketData, marketProgress, marketError,
    loadDashboardData,
  } = useDashboardData();

  const [isRefreshing, setIsRefreshing] = useState(false);
  
  const handleRefreshAll = useCallback(async () => {
    setIsRefreshing(true);
    Object.keys(localStorage).forEach(key => {
        if (key.startsWith('nekble_cache_')) {
            localStorage.removeItem(key);
        }
    });
    
    await Promise.allSettled([
      loadKeywords(),
      loadDashboardData(),
    ]);
    setIsRefreshing(false);
  }, [loadKeywords, loadDashboardData]);

  useEffect(() => {
    loadKeywords();
    loadDashboardData();
  }, [loadKeywords, loadDashboardData]);
  
  const combinedError = keywordError || marketError;
  const clearCombinedError = () => {
    if (keywordError) clearKeywordError();
  };

  // Reusable Page Header Component
  const PageHeader = ({ 
    title, 
    link, 
    linkText, 
    linkIcon 
  }: { 
    title: string; 
    link?: string; 
    linkText?: string; 
    linkIcon?: React.ReactNode 
  }) => (
    <div className="flex flex-col mb-5 mt-14 px-1">
        <span className="text-[11px] font-extrabold text-blue-600 dark:text-blue-400 uppercase tracking-widest mb-1">NEKBLE Trends</span>
        <div className="flex items-end justify-between">
             <h2 className="text-[34px] font-bold text-gray-900 dark:text-white tracking-tight leading-none">{title}</h2>
             
             <div className="flex items-center gap-2 mb-1.5">
                {link && (
                    <a 
                        href={link} 
                        target="_blank"
                        rel="noopener noreferrer" 
                        className="p-2 rounded-full bg-gray-100/50 dark:bg-white/5 text-gray-400 hover:text-blue-500 transition-colors"
                        title={linkText}
                    >
                        {linkIcon || <ExternalLinkIcon className="w-4 h-4"/>}
                    </a>
                )}

                <button
                    onClick={handleRefreshAll}
                    disabled={isRefreshing}
                    className="p-1.5 rounded-full bg-gray-100/50 dark:bg-white/5 border border-black/5 dark:border-white/5 text-slate-500 dark:text-slate-400 hover:bg-gray-200 dark:hover:bg-white/10 transition-all active:scale-90"
                    aria-label="새로고침"
                >
                    <RefreshCwIcon className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
                </button>
            </div>
        </div>
    </div>
  );

  // Render Content based on activeTab
  const renderContent = () => {
    switch (activeTab) {
        case 'trends':
            return (
                <div className="h-full flex flex-col">
                    <div className="flex-1 min-w-0 max-w-4xl mx-auto w-full">
                        <PageHeader 
                            title="Trends" 
                            link="https://namu.wiki/" 
                            linkText="나무위키"
                            linkIcon={<NamuwikiIcon className="w-4 h-4" />}
                        />
                        {/* Trend List */}
                        <TrendRanker 
                            keywords={keywords}
                            trendSummaries={trendSummaries}
                            isLoading={isLoadingKeywords} 
                            onNavigateToChat={handleNavigateToChat}
                        />
                    </div>
                </div>
            );
        case 'investment':
            return (
                 <div className="pb-28 lg:pb-0 max-w-4xl mx-auto w-full">
                    <PageHeader 
                        title="투자" 
                        link="https://finance.naver.com/"
                        linkText="네이버 증권"
                    />
                    <DashboardWidget delay={1}>
                        <InvestmentTracker 
                            data={marketData} 
                            progress={marketProgress} 
                            error={marketError} 
                            onRefresh={loadDashboardData}
                            onNavigateToChat={handleNavigateToChat}
                        />
                    </DashboardWidget>
                 </div>
            );
        case 'ai':
            return (
                <div className="pb-0 h-full">
                   <AIChatTab 
                        initialMessage={pendingChatMessage} 
                        onMessageSent={handleMessageSent} 
                   />
                </div>
            );
        default:
            return null;
    }
  };

  const isAiTab = activeTab === 'ai';

  // Conditional layout for Chat Tab vs Standard Tabs
  const mainClass = isAiTab
    ? `flex-1 min-w-0 p-0 mt-0 h-full overflow-hidden ${isDesktop ? 'lg:pl-[320px]' : ''}` 
    : `flex-1 min-w-0 px-4 sm:px-6 lg:px-10 py-6 lg:py-8 mt-2 lg:mt-0 pt-[env(safe-area-inset-top)] ${isDesktop ? 'lg:pl-[320px]' : ''}`;

  return (
    <>
      <div className="min-h-screen">
          {/* Desktop Sidebar (Fixed Position) */}
          <DesktopSidebar activeTab={activeTab} onTabChange={handleTabChange} />

          {/* Main Content Area */}
          <main className={mainClass}>
             {/* Animation Wrapper */}
             <div 
                key={activeTab} 
                className={`w-full h-full ${slideDirection === 'right' ? 'animate-slide-in-right' : 'animate-slide-in-left'}`}
             >
                {renderContent()}
             </div>
          </main>
      </div>

      {/* Mobile Bottom Tab Bar */}
      <BottomTabBar activeTab={activeTab} onTabChange={handleTabChange} />
      
      <ErrorToast message={combinedError} onClose={clearCombinedError} />
    </>
  );
}

export default App;
