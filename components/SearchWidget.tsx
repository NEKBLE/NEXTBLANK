
import React, { useState } from 'react';
import { SearchIcon } from './Icons';

const SearchWidget: React.FC = () => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <form 
        action="https://www.google.com/search" 
        method="get" 
        target="_blank" 
        rel="noopener noreferrer"
        className={`
            group relative w-full flex items-center h-10 md:h-11 px-4 md:px-5
            rounded-[20px] md:rounded-[24px] transition-all duration-500 ease-apple
            ${isFocused 
                ? 'bg-white/90 dark:bg-white/15 shadow-[inset_0_0_0_1px_rgba(0,0,0,0.05),0_8px_20px_rgba(0,0,0,0.1)] dark:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.1)] scale-[1.02]' 
                : 'bg-gray-100/50 dark:bg-black/20 shadow-[inset_0_1px_2px_rgba(0,0,0,0.02)] hover:bg-white/60 dark:hover:bg-white/10'
            }
            backdrop-blur-xl backdrop-saturate-150
        `}
    >
        {/* Glossy Reflection Line */}
        <div className="absolute top-0 left-4 right-4 h-[1px] bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-50" />

        <div className={`
            flex-shrink-0 transition-all duration-500 mr-2.5 md:mr-3
            ${isFocused ? 'text-blue-600 dark:text-blue-400 transform -rotate-12 scale-110' : 'text-gray-500 dark:text-gray-400'}
        `}>
            <SearchIcon className="w-4 h-4 md:w-5 md:h-5" />
        </div>
        
        <input
            type="text"
            name="q"
            placeholder="검색어를 입력하세요"
            className="w-full h-full bg-transparent border-none focus:ring-0 focus:outline-none text-[15px] md:text-[17px] text-gray-900 dark:text-white placeholder-gray-500/70 dark:placeholder-gray-400 font-medium tracking-tight"
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            aria-label="검색"
            autoComplete="off"
        />
    </form>
  );
};

export default SearchWidget;
