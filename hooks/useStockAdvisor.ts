import { useState, useCallback, useEffect } from 'react';
import { fetchStockAnalysis, StockAnalysisItem } from '../services/geminiService';

export const useStockAdvisor = (keyword: string | null) => {
    const [analysis, setAnalysis] = useState<StockAnalysisItem[] | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const loadAnalysis = useCallback(async (kw: string) => {
        setIsLoading(true);
        setError(null);
        setAnalysis(null);
        try {
            const data = await fetchStockAnalysis(kw);
            // Only set if we get actual results
            if (data && data.length > 0) {
                 setAnalysis(data);
            } else {
                 setAnalysis([]); // Set to empty array to indicate no results found
            }
        } catch (err) {
            setError('주식 분석 정보를 불러오는 데 실패했습니다.');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        if (keyword) {
            loadAnalysis(keyword);
        } else {
            // Clear data when keyword is unselected
            setAnalysis(null);
            setIsLoading(false);
            setError(null);
        }
    }, [keyword, loadAnalysis]);

    return { analysis, isLoading, error };
};
