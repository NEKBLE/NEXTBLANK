
import React from 'react';
import { ArrowTrendingUpIcon, BanknotesIcon, SparklesIcon } from './Icons';
import { TabKey } from '../App';

interface DesktopSidebarProps {
  activeTab: TabKey;
  onTabChange: (tab: TabKey) => void;
}

const SidebarItem: React.FC<{
  isActive: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}> = ({ isActive, onClick, icon, label }) => {
  return (
    <button
      onClick={onClick}
      className={`
        group relative w-full flex items-center gap-4 px-5 py-3.5 rounded-[20px] transition-all duration-300 ease-spring
        ${isActive 
            ? 'bg-white/10 dark:bg-white/10 shadow-[0_4px_12px_rgba(0,0,0,0.05)] backdrop-blur-md' 
            : 'hover:bg-white/5 dark:hover:bg-white/5 hover:scale-[1.02]'
        }
      `}
    >
      {/* Icon Wrapper with Active Animation State */}
      <div className={`transition-transform duration-300 ${isActive ? 'is-active scale-110' : 'group-hover:scale-105'}`}>
        {React.cloneElement(icon as React.ReactElement, {
             className: "w-6 h-6 drop-shadow-sm transition-colors duration-300"
        })}
      </div>
      
      <span className={`text-[15px] font-bold tracking-tight transition-colors duration-300 ${isActive ? 'text-gray-900 dark:text-white' : 'text-gray-500 dark:text-gray-400 group-hover:text-gray-700 dark:group-hover:text-gray-200'}`}>
        {label}
      </span>

      {/* Active Indicator Dot */}
      {isActive && (
          <div className="absolute right-4 w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]"></div>
      )}
    </button>
  );
};

const DesktopSidebar: React.FC<DesktopSidebarProps> = ({ activeTab, onTabChange }) => {
  return (
    <aside 
        className="hidden lg:flex flex-col w-[280px] fixed left-6 top-6 bottom-6 z-50"
    >
      <div className="
        w-full h-full flex flex-col
        rounded-[40px] 
        bg-white/5 dark:bg-black/20 
        backdrop-blur-[40px] backdrop-saturate-150
        border border-white/20 dark:border-white/5
        shadow-[0_8px_32px_rgba(0,0,0,0.05)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.5)]
        p-6
      ">
          
          {/* Navigation Menu - Top Aligned with padding */}
          <div className="flex flex-col gap-3 flex-1 justify-start pt-4">
            <SidebarItem
                isActive={activeTab === 'trends'}
                onClick={() => onTabChange('trends')}
                icon={<ArrowTrendingUpIcon />}
                label="트렌드"
            />
            <SidebarItem
                isActive={activeTab === 'ai'}
                onClick={() => onTabChange('ai')}
                icon={<SparklesIcon />}
                label="채팅"
            />
            <SidebarItem
                isActive={activeTab === 'investment'}
                onClick={() => onTabChange('investment')}
                icon={<BanknotesIcon />}
                label="투자"
            />
          </div>

          {/* Footer Info Card */}
          <div className="pt-6 border-t border-black/5 dark:border-white/5">
                <div className="p-4 rounded-[24px] bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-white/10 backdrop-blur-md">
                    <p className="text-[11px] font-bold text-gray-800 dark:text-white mb-1.5 flex items-center gap-2">
                        <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                        </span>
                        System Online
                    </p>
                    <p className="text-[11px] text-gray-500 dark:text-gray-400 leading-relaxed font-medium opacity-80">
                        Gemini 2.0 Flash Lite
                    </p>
                </div>
          </div>
      </div>
    </aside>
  );
};

export default DesktopSidebar;
