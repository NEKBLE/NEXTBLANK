import React, { useState, useEffect, useCallback } from 'react';
import { fetchTrendingKeywords } from './services/namuWikiService';
import { getTrendingReason } from './services/geminiService';
import KeywordList from './components/KeywordList';
import SummaryDisplay from './components/SummaryDisplay';
import SearchBar from './components/SearchBar';
import ServiceTracker from './components/ServiceTracker';
import { ServiceIcon } from './components/icons/ServiceIcon';

function App() {
  const [keywords, setKeywords] = useState<string[]>([]);
  const [selectedKeyword, setSelectedKeyword] = useState<string | null>(null);
  const [summary, setSummary] = useState<string>('');
  const [isLoadingKeywords, setIsLoadingKeywords] = useState<boolean>(true);
  const [isLoadingSummary, setIsLoadingSummary] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [view, setView] = useState<'list' | 'summary'>('list');
  const [showServiceTracker, setShowServiceTracker] = useState(false);

  useEffect(() => {
    const loadKeywords = async () => {
      setIsLoadingKeywords(true);
      setError(null);
      try {
        const trendingKeywords = await fetchTrendingKeywords();
        setKeywords(trendingKeywords);
      } catch (err) {
        setError('트렌드 키워드를 불러오는 데 실패했습니다. 잠시 후 다시 시도해주세요.');
        console.error(err);
      } finally {
        setIsLoadingKeywords(false);
      }
    };
    loadKeywords();
  }, []);

  const handleKeywordSelect = useCallback(async (keyword: string) => {
    if (keyword === selectedKeyword) {
      setSelectedKeyword(null);
      setSummary('');
      if (window.innerWidth < 1024) {
        setView('list');
      }
      return;
    }
    
    setSelectedKeyword(keyword);
    if (window.innerWidth < 1024) {
      setView('summary');
    }
    setIsLoadingSummary(true);
    setSummary('');
    setError(null);
    try {
      const reason = await getTrendingReason(keyword);
      setSummary(reason);
    } catch (err) {
      setError(`'${keyword}'에 대한 요약 정보를 가져오는 데 실패했습니다.`);
      console.error(err);
      setSummary('');
    } finally {
      setIsLoadingSummary(false);
    }
  }, [selectedKeyword]);

  return (
    <div className="min-h-screen w-full bg-slate-100 dark:bg-black text-slate-800 dark:text-slate-200 p-4 sm:p-8 font-sans transition-colors duration-500">
      <div className="max-w-7xl mx-auto relative animate-fade-in">
        <header className="flex justify-center items-center mb-6 pt-8 sm:pt-0">
          <h1
            className="text-4xl sm:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-400 cursor-pointer"
            onClick={() => window.location.reload()}
            title="새로고침"
          >
            NEKBLE
          </h1>
        </header>

        <div className="max-w-2xl mx-auto mb-8">
          <SearchBar />
        </div>

        <div className="flex justify-center mb-8">
          <button
            onClick={() => setShowServiceTracker(true)}
            aria-label="ROKAF 861 Tracker 열기"
            title="ROKAF 861 Tracker"
            className="group flex items-center justify-center w-16 h-16 bg-white/60 dark:bg-neutral-800/70 backdrop-blur-2xl rounded-2xl border border-black/10 dark:border-white/10 shadow-lg hover:shadow-xl transition-all duration-300 transform-gpu hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
          >
            <ServiceIcon className="w-8 h-8 text-blue-500 dark:text-blue-400 group-hover:animate-pulse" />
          </button>
        </div>

        <main className={selectedKeyword ? "grid grid-cols-1 lg:grid-cols-3 gap-8" : "flex justify-center"}>
          <div className={
            selectedKeyword 
              ? `${view === 'summary' && window.innerWidth < 1024 ? 'hidden' : 'block'} lg:block lg:col-span-1` 
              : "w-full max-w-2xl"
          }>
            <KeywordList
              keywords={keywords}
              selectedKeyword={selectedKeyword}
              onKeywordSelect={handleKeywordSelect}
              isLoading={isLoadingKeywords}
            />
          </div>
          {selectedKeyword && (
            <div className={`${view === 'list' && window.innerWidth < 1024 ? 'hidden' : 'block'} lg:block lg:col-span-2`}>
              <SummaryDisplay
                keyword={selectedKeyword}
                summary={summary}
                isLoading={isLoadingSummary}
                onBack={() => setView('list')}
              />
            </div>
          )}
        </main>
        
        {error && (
          <div className="fixed bottom-8 right-8 bg-red-100 dark:bg-red-900/50 border border-red-400 dark:border-red-600/80 text-red-700 dark:text-red-300 px-4 py-3 rounded-lg shadow-lg backdrop-blur-sm z-20">
            <p>{error}</p>
          </div>
        )}

        {showServiceTracker && (
          <ServiceTracker onClose={() => setShowServiceTracker(false)} />
        )}

        <footer className="text-center mt-8 pb-4">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            AI는 부정확할 수 있으며, 트렌드 순위는 나무위키 API를 통해 제공됩니다.
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;