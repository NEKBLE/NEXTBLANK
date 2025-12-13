
import { useState, useCallback } from 'react';
import { fetchWeatherData, WeatherData } from '../services/weatherService';

export const useWeather = () => {
    const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
    const [isLoadingWeather, setIsLoadingWeather] = useState(true);
    const [weatherError, setWeatherError] = useState<string | null>(null);

    const loadWeather = useCallback(async () => {
        setIsLoadingWeather(true);
        setWeatherError(null);

        try {
            const data = await fetchWeatherData();
            setWeatherData(data);
        } catch (err) {
            setWeatherError('날씨 정보를 가져올 수 없습니다.');
            console.error(err);
        } finally {
            setIsLoadingWeather(false);
        }
    }, []);

    const handleRefreshWeather = useCallback(() => {
        setWeatherData(null);
        loadWeather();
    }, [loadWeather]);
    
    return { weatherData, isLoadingWeather, weatherError, loadWeather, handleRefreshWeather };
};
