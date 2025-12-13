
import React, { useState, useEffect } from 'react';
import type { WeatherData, HourlyForecast, DailyForecast } from '../services/weatherService';
import { 
    WeatherConditionIcon, WaterDropIcon, WindIcon, CloseIcon, 
    ArrowTrendingUpIcon, ArrowTrendingDownIcon, ExternalLinkIcon, ThermometerIcon 
} from './Icons';

interface ExpandedWeatherProps {
  isExpanded: boolean;
  weatherData: WeatherData | null;
  onClose: () => void;
}

const HourlyForecastDisplay: React.FC<{ hourlyData: HourlyForecast[] }> = ({ hourlyData }) => {
    if (!hourlyData || hourlyData.length === 0) return null;
    return (
        <div className="mt-4 w-full">
            <h3 className="text-[10px] font-bold text-gray-500/80 dark:text-white/60 mb-2 px-1 uppercase tracking-widest">시간별 예보</h3>
            <div className="flex justify-between gap-2 overflow-x-auto custom-scrollbar -mx-1 px-1 pb-1">
                {hourlyData.map((hour, index) => (
                    <div key={index} className="flex flex-col items-center gap-1 p-2 rounded-xl bg-white/10 dark:bg-white/5 flex-shrink-0 w-14">
                        <span className="text-[10px] font-medium text-gray-600 dark:text-white/80">{hour.time}</span>
                        <WeatherConditionIcon description={hour.weatherDesc} className="w-6 h-6 text-gray-800 dark:text-white my-1" />
                        <span className="text-xs font-bold text-gray-900 dark:text-white">{hour.tempC}°</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

const DailyForecastDisplay: React.FC<{ dailyData: DailyForecast[] }> = ({ dailyData }) => {
    if (!dailyData || dailyData.length === 0) return null;
    const tomorrow = dailyData[0];
    return (
         <div className="mt-3 w-full">
            <h3 className="text-[10px] font-bold text-gray-500/80 dark:text-white/60 mb-2 px-1 uppercase tracking-widest">내일 예보</h3>
            <div className="flex items-center justify-between p-3.5 rounded-2xl bg-white/10 dark:bg-white/5">
                <div className="flex items-center gap-3">
                    <WeatherConditionIcon description={tomorrow.weatherDesc} className="w-8 h-8 text-gray-800 dark:text-white"/>
                    <div>
                        <p className="text-sm font-bold text-gray-900 dark:text-white">{tomorrow.day}</p>
                        <p className="text-[11px] text-gray-500 dark:text-white/60 font-medium">{tomorrow.weatherDesc}</p>
                    </div>
                </div>
                <div className="font-bold text-sm text-gray-900 dark:text-white">
                    {tomorrow.maxTempC}° <span className="text-gray-400 dark:text-white/40 font-normal">/ {tomorrow.minTempC}°</span>
                </div>
            </div>
        </div>
    )
};


const ExpandedWeather: React.FC<ExpandedWeatherProps> = ({ isExpanded, weatherData, onClose }) => {
    const [isRendered, setIsRendered] = useState(isExpanded);

    useEffect(() => {
        if (isExpanded) {
            setIsRendered(true);
        }
    }, [isExpanded]);

    const handleAnimationEnd = () => {
        if (!isExpanded) {
            setIsRendered(false);
        }
    };

    if (!isRendered || !weatherData) {
        return null;
    }

    return (
        <div
            className={`fixed inset-0 z-[60] flex items-center justify-center bg-black/40 backdrop-blur-md ${isExpanded ? 'animate-fade-in' : 'animate-fade-out'}`}
            onClick={onClose}
            aria-modal="true"
            role="dialog"
        >
            <div
                className={`
                    relative w-[340px] overflow-hidden
                    bg-white/60 dark:bg-black/60 
                    backdrop-blur-[50px] backdrop-saturate-150
                    rounded-[40px] 
                    shadow-2xl border border-white/20 dark:border-white/10
                    p-6 pt-8
                    ${isExpanded ? 'modal-scale-enter' : 'modal-scale-exit'}
                `}
                onAnimationEnd={handleAnimationEnd}
                onClick={(e) => e.stopPropagation()}
            >
                {/* Close Button */}
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        onClose();
                    }}
                    className="absolute top-4 right-4 p-1.5 rounded-full bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/20 transition-colors z-50 text-gray-600 dark:text-gray-300"
                    aria-label="Close Weather"
                >
                    <CloseIcon className="w-5 h-5" />
                </button>

                <div className="flex flex-col items-center text-center animate-slide-up">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight mb-1">{weatherData.city}</h2>
                    <p className="text-sm font-medium text-gray-500 dark:text-white/60">{weatherData.weatherDesc}</p>
                    
                    <div className="text-7xl font-thin text-gray-900 dark:text-white tracking-tighter my-2 flex items-start justify-center pl-4">
                        {weatherData.tempC}<span className="text-4xl mt-2">°</span>
                    </div>

                     <div className="flex items-center gap-4 text-sm font-semibold text-gray-900 dark:text-white">
                        <div className="flex items-center gap-1">
                            <span className="text-gray-500 dark:text-white/60">최고:</span>
                            <span>{weatherData.maxTempC}°</span>
                        </div>
                         <div className="flex items-center gap-1">
                            <span className="text-gray-500 dark:text-white/60">최저:</span>
                            <span>{weatherData.minTempC}°</span>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-3 gap-2 mt-6 animate-slide-up" style={{ animationDelay: '100ms' }}>
                  <div className="flex flex-col items-center justify-center gap-1 p-3 rounded-2xl bg-white/10 dark:bg-white/5">
                    <ThermometerIcon className="w-4 h-4 text-gray-400 dark:text-white/40" />
                    <p className="text-[10px] font-bold uppercase text-gray-400 dark:text-white/40">체감</p>
                    <p className="font-bold text-sm text-gray-900 dark:text-white">{weatherData.feelsLikeC}°</p>
                  </div>
                   <div className="flex flex-col items-center justify-center gap-1 p-3 rounded-2xl bg-white/10 dark:bg-white/5">
                    <WaterDropIcon className="w-4 h-4 text-blue-400" />
                    <p className="text-[10px] font-bold uppercase text-gray-400 dark:text-white/40">습도</p>
                    <p className="font-bold text-sm text-gray-900 dark:text-white">{weatherData.humidity}%</p>
                  </div>
                   <div className="flex flex-col items-center justify-center gap-1 p-3 rounded-2xl bg-white/10 dark:bg-white/5">
                    <WindIcon className="w-4 h-4 text-gray-400 dark:text-white/40" />
                    <p className="text-[10px] font-bold uppercase text-gray-400 dark:text-white/40">바람</p>
                    <p className="font-bold text-sm text-gray-900 dark:text-white">{weatherData.windSpeedKmph}<span className="text-[9px] ml-0.5 font-normal">k/h</span></p>
                  </div>
                </div>
                
                <div className="animate-slide-up" style={{ animationDelay: '200ms' }}>
                    <HourlyForecastDisplay hourlyData={weatherData.hourly} />
                </div>
                
                <div className="animate-slide-up" style={{ animationDelay: '250ms' }}>
                    <DailyForecastDisplay dailyData={weatherData.daily} />
                </div>

                <div className="mt-5 animate-slide-up" style={{ animationDelay: '300ms' }}>
                    <a
                        href="https://weather.naver.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-1.5 w-full px-4 py-3 bg-black/5 dark:bg-white/10 text-gray-900 dark:text-white font-bold text-xs rounded-full hover:bg-black/10 dark:hover:bg-white/20 transition-colors"
                    >
                        <span>네이버 날씨 더보기</span>
                        <ExternalLinkIcon className="w-3 h-3 opacity-50" />
                    </a>
                </div>
            </div>
        </div>
    );
};

export default ExpandedWeather;
