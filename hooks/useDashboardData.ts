
import { useState, useCallback, useRef } from 'react';
import {
    fetchMarketData,
    MarketData,
} from '../services/geminiService';
import type { WidgetKey } from '../types';

// --- Data Validators ---

const validateMarketData = (data: any): data is MarketData => {
    // Relaxed validation to prevent "Format Incorrect" errors.
    if (!data) return false;

    const validateStockItem = (item: any) => 
        item && 
        typeof item.stockName === 'string';

    const validateIndexItem = (item: any) =>
        item &&
        typeof item.name === 'string';

    // Ensure essential arrays exist. We don't enforce summaries or exchangeRate to be present.
    return (
        Array.isArray(data.koreanTopStocks) && data.koreanTopStocks.every(validateStockItem) &&
        Array.isArray(data.usTopStocks) && data.usTopStocks.every(validateStockItem) &&
        Array.isArray(data.koreanIndices) && data.koreanIndices.every(validateIndexItem) &&
        Array.isArray(data.usIndices) && data.usIndices.every(validateIndexItem)
    );
}

const validators: Partial<Record<WidgetKey, (data: any) => boolean>> = {
    showInvestment: validateMarketData,
};


export const useDashboardData = () => {
    const [marketData, setMarketData] = useState<MarketData | null>(null);
    const [marketProgress, setMarketProgress] = useState(100);
    const [marketError, setMarketError] = useState<string | null>(null);
    
    const isLoadingRef = useRef(false);

    const loadDashboardData = useCallback(async () => {
        if (isLoadingRef.current) return;
        isLoadingRef.current = true;

        const widgetFetchers: Partial<Record<WidgetKey, () => Promise<any>>> = {
            showInvestment: fetchMarketData,
        };

        const statesMap = {
            showInvestment: { setProgress: setMarketProgress, setData: setMarketData, setError: setMarketError, title: '투자' },
        };

        const enabledWidgets: WidgetKey[] = ['showInvestment'];

        // Reset states
        enabledWidgets.forEach(key => {
            const manager = statesMap[key as keyof typeof statesMap];
            if (manager) {
                manager.setData(null);
                manager.setError(null);
                manager.setProgress(0);
            }
        });

        // Fetch
        const fetchPromises = enabledWidgets.map(async (key) => {
            const fetcher = widgetFetchers[key];
            const manager = statesMap[key as keyof typeof statesMap];
            const validator = validators[key];

            if (fetcher && manager) {
                return fetcher()
                    .then(data => {
                        if (validator && !validator(data)) {
                            throw new Error(`AI로부터 받은 ${manager.title} 데이터 형식이 올바르지 않습니다.`);
                        }
                        manager.setData(data);
                    })
                    .catch(error => {
                        console.error(`Error loading data for ${key}:`, error);
                        manager.setError(error.message || '데이터를 불러오는 데 실패했습니다.');
                    })
                    .finally(() => {
                        manager.setProgress(100);
                    });
            }
            return Promise.resolve();
        });

        await Promise.allSettled(fetchPromises);
        isLoadingRef.current = false;
        
    }, []);

    return {
        marketData,
        marketProgress,
        marketError,
        loadDashboardData,
    };
};