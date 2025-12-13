
import React from 'react';
import type { WeatherData } from '../services/weatherService';
import { WeatherConditionIcon, AlertTriangleIcon } from './Icons';

interface WelcomeHeaderProps {
    weatherData: WeatherData | null;
    isLoadingWeather: boolean;
    weatherError: string | null;
    compact?: boolean;
}

const WelcomeHeader: React.FC<WelcomeHeaderProps> = ({ weatherData, isLoadingWeather, weatherError, compact = false }) => {
    
    // Loading State
    if (isLoadingWeather) {
        return (
            <div className="flex items-center gap-2 px-2.5 py-1 rounded-full bg-gray-100/50 dark:bg-white/5 border border-black/5 dark:border-white/5 animate-pulse">
                <div className="w-3.5 h-3.5 rounded-full bg-gray-200 dark:bg-white/20"></div>
                <div className="w-6 h-2.5 bg-gray-200 dark:bg-white/20 rounded-full"></div>
            </div>
        );
    }
    
    // Error State
    if (weatherError || !weatherData) {
        return (
            <div className="flex items-center justify-center w-7 h-7 rounded-full bg-red-50 dark:bg-red-900/20">
                <AlertTriangleIcon className="w-3.5 h-3.5 text-red-500" />
            </div>
        );
    }

    // Success State - Compact Pill Design
    return (
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gray-100/50 dark:bg-white/5 border border-black/5 dark:border-white/5 hover:bg-gray-200 dark:hover:bg-white/10 transition-colors cursor-pointer backdrop-blur-sm">
            <WeatherConditionIcon description={weatherData.weatherDesc} className="w-3.5 h-3.5 text-gray-700 dark:text-white" />
            <span className="text-xs font-bold text-gray-800 dark:text-white leading-none pt-[1px]">{weatherData.tempC}°</span>
        </div>
    );
};

export default WelcomeHeader;
