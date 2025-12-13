
import React, { useState, useRef, useEffect } from 'react';
import { ArrowTrendingUpIcon, BanknotesIcon, SearchIcon, CloseIcon, SparklesIcon } from './Icons';
import { TabKey } from '../App';

interface BottomTabBarProps {
  activeTab: TabKey;
  onTabChange: (tab: TabKey) => void;
}

const TabButton: React.FC<{
  isActive: boolean;
  onClick: () => void;
  icon: React.ReactNode;
}> = ({ isActive, onClick, icon }) => {
  return (
    <button
      onClick={onClick}
      className="group relative flex flex-1 items-center justify-center h-full outline-none"
    >
      <div 
        key={isActive ? 'active' : 'inactive'} 
        className={`
            transition-all duration-300 ease-spring transform
            ${isActive 
                ? 'text-black dark:text-white scale-110 -translate-y-0.5 is-active' 
                : 'text-gray-500/80 dark:text-white/60 hover:text-gray-900 dark:hover:text-white hover:scale-105'
            }
        `}
      >
         {React.cloneElement(icon as React.ReactElement, {
             className: "w-6 h-6 drop-shadow-sm"
        })}
      </div>
    </button>
  );
};

const BottomTabBar: React.FC<BottomTabBarProps> = ({ activeTab, onTabChange }) => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen && inputRef.current) {
        setTimeout(() => {
            inputRef.current?.focus();
        }, 100);
    }
  }, [isSearchOpen]);

  const handleSearchSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if (inputRef.current?.value) {
          window.open(`https://www.google.com/search?q=${encodeURIComponent(inputRef.current.value)}`, '_blank');
          setIsSearchOpen(false);
          if (inputRef.current) inputRef.current.value = '';
      }
  };

  return (
    <div className="lg:hidden fixed bottom-6 left-0 right-0 z-50 flex justify-center pointer-events-none px-4">
        <div 
            className={`
                pointer-events-auto 
                bg-white/5 dark:bg-white/5 
                backdrop-blur-[2px] 
                rounded-[32px] 
                border border-white/5 dark:border-white/5
                h-[64px] flex items-center overflow-hidden
                transition-all duration-500 cubic-bezier(0.32, 0.72, 0, 1)
            `}
            style={{ 
                width: isSearchOpen ? '100%' : 'auto',
                minWidth: isSearchOpen ? 'auto' : '200px',
                padding: isSearchOpen ? '0' : '0 12px'
            }}
        >
            {/* Tabs Container */}
            <div 
                className={`
                    flex items-center justify-between gap-1 h-full
                    transition-all duration-500 cubic-bezier(0.32, 0.72, 0, 1)
                `}
                style={{
                    width: isSearchOpen ? '0px' : '100%',
                    opacity: isSearchOpen ? 0 : 1,
                    overflow: 'hidden',
                    flex: isSearchOpen ? '0 0 0' : '1'
                }}
            >
                <div className="flex w-full justify-around min-w-[150px]">
                    <TabButton
                        isActive={activeTab === 'trends'}
                        onClick={() => onTabChange('trends')}
                        icon={<ArrowTrendingUpIcon />}
                    />
                    <TabButton
                        isActive={activeTab === 'ai'}
                        onClick={() => onTabChange('ai')}
                        icon={<SparklesIcon />}
                    />
                    <TabButton
                        isActive={activeTab === 'investment'}
                        onClick={() => onTabChange('investment')}
                        icon={<BanknotesIcon />}
                    />
                </div>
            </div>

            {/* Separator / Divider */}
            <div 
                className={`w-[1px] h-5 bg-black/5 dark:bg-white/10 mx-1 transition-opacity duration-300 ${isSearchOpen ? 'opacity-0' : 'opacity-100'}`}
            ></div>

            {/* Search Container */}
            <div 
                className={`
                    flex items-center h-full
                    transition-all duration-500 cubic-bezier(0.32, 0.72, 0, 1)
                `}
                style={{
                    flex: isSearchOpen ? '1' : '0 0 auto',
                    paddingLeft: isSearchOpen ? '16px' : '0',
                    paddingRight: isSearchOpen ? '16px' : '6px'
                }}
            >
                {!isSearchOpen ? (
                    <button 
                        onClick={() => setIsSearchOpen(true)}
                        className="p-3 text-gray-600 dark:text-white/80 hover:text-blue-600 dark:hover:text-blue-400 hover:scale-110 transition-all duration-300 active:scale-95"
                        aria-label="검색 열기"
                    >
                        <SearchIcon className="w-6 h-6 drop-shadow-sm" />
                    </button>
                ) : (
                    <form 
                        className="flex w-full h-full items-center gap-3 relative"
                        onSubmit={handleSearchSubmit}
                    >
                        {/* Wrapper for Icon and Input to handle vertical alignment together */}
                        <div className="flex-1 flex items-center h-full gap-3 pt-[2px]">
                            <SearchIcon className="w-5 h-5 text-gray-500 dark:text-gray-400 flex-shrink-0" />
                            <input 
                                ref={inputRef}
                                type="text" 
                                name="q"
                                placeholder="Google 검색..."
                                className="flex-1 bg-transparent border-none outline-none text-[17px] text-gray-900 dark:text-white placeholder-gray-500/60 h-full py-0 m-0 leading-normal"
                                autoComplete="off"
                            />
                        </div>

                        {/* Close Button - Optically adjusted with margin top */}
                        <button
                            type="button" 
                            onClick={(e) => {
                                e.stopPropagation();
                                setIsSearchOpen(false);
                            }}
                            className="w-7 h-7 flex items-center justify-center rounded-full bg-gray-200/50 dark:bg-white/10 text-gray-600 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-white/20 transition-colors flex-shrink-0 active:scale-90 mt-[2px]"
                            aria-label="검색 닫기"
                        >
                            <CloseIcon className="w-4 h-4" />
                        </button>
                    </form>
                )}
            </div>
        </div>
    </div>
  );
};

export default BottomTabBar;
