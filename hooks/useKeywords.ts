
import { useState, useCallback, useEffect, useRef } from 'react';
import { fetchTrendingKeywords } from '../services/namuWikiService';
import { generateBatchTrendReasons, BatchTrendSummaries } from '../services/geminiService';

export const useKeywords = () => {
    const [keywords, setKeywords] = useState<string[]>([]);
    const [trendSummaries, setTrendSummaries] = useState<BatchTrendSummaries | null>(null);
    const [isLoadingKeywords, setIsLoadingKeywords] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    
    // Ref to track if we've already fetched summaries for the current set of keywords
    const fetchedSummariesForRef = useRef<string>('');

    const loadKeywords = useCallback(async () => {
        setIsLoadingKeywords(true);
        setError(null);
        // Do not reset trendSummaries here immediately to avoid flashing, 
        // they will be replaced when new keywords load.
        
        try {
            const trendingKeywords = await fetchTrendingKeywords();
            setKeywords(trendingKeywords);
        } catch (err) {
            setError('트렌드 키워드를 불러오는 데 실패했습니다. 잠시 후 다시 시도해주세요.');
            console.error(err);
        } finally {
            setIsLoadingKeywords(false);
        }
    }, []);

    // Effect to fetch batch summaries when keywords change
    useEffect(() => {
        if (keywords.length > 0) {
            const topKeywords = keywords.slice(0, 10);
            const keywordsKey = JSON.stringify(topKeywords);

            // Prevent duplicate fetching if we already have summaries for these keywords
            if (fetchedSummariesForRef.current === keywordsKey && trendSummaries) {
                return;
            }

            const fetchSummaries = async () => {
                // Stagger delay to prevent API congestion during initial dashboard load
                await new Promise(resolve => setTimeout(resolve, 2000));
                
                try {
                    const result = await generateBatchTrendReasons(topKeywords);
                    setTrendSummaries(result);
                    fetchedSummariesForRef.current = keywordsKey;
                } catch (error) {
                    console.error("Failed to fetch batch trend summaries", error);
                }
            };

            fetchSummaries();
        }
    }, [keywords]);
    
    const clearError = useCallback(() => {
        setError(null);
    }, []);

    return {
        keywords,
        trendSummaries,
        isLoadingKeywords,
        error,
        loadKeywords,
        clearError,
    };
};
