

import { useState, useCallback } from 'react';
import { fetchYonhapBreakingNews } from '../services/newsService';
import { fetchBreakingNewsWithAI } from '../services/geminiService';
import type { BreakingNewsItem } from '../types';
// Fix: Import AppSettings from the central types file.
import type { AppSettings } from '../types';

export const useBreakingNews = (settings: AppSettings) => {
    const [breakingNews, setBreakingNews] = useState<BreakingNewsItem[]>([]);
    const [isLoadingBreakingNews, setIsLoadingBreakingNews] = useState<boolean>(true);
    const [breakingNewsError, setBreakingNewsError] = useState<string | null>(null);

    const loadBreakingNews = useCallback(async () => {
        if (!settings.showNews) {
            setIsLoadingBreakingNews(false);
            setBreakingNews([]);
            return;
        }
        setIsLoadingBreakingNews(true);
        setBreakingNewsError(null);
        try {
            // Attempt 1: Fetch from RSS
            const data = await fetchYonhapBreakingNews();
            if (data && data.length > 0) {
                 setBreakingNews(data);
            } else {
                // If RSS returns empty, treat it as a failure to trigger AI fallback.
                throw new Error("RSS feed returned no items.");
            }
        } catch (rssError: any) {
            console.warn("RSS feed failed, falling back to AI:", rssError.message);
            try {
                // Attempt 2: Fetch from AI
                const aiData = await fetchBreakingNewsWithAI();
                setBreakingNews(aiData);
            } catch (aiError: any) {
                console.error('AI fallback for breaking news also failed:', aiError);
                setBreakingNews([]);
                // Report a clearer error message when both sources fail.
                setBreakingNewsError('속보를 가져오는 데 실패했습니다 (RSS/AI).');
            }
        } finally {
            setIsLoadingBreakingNews(false);
        }
    }, [settings.showNews]);
    
    return { breakingNews, isLoadingBreakingNews, loadBreakingNews, breakingNewsError };
};