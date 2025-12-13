
import React, { useState, useEffect } from 'react';
import type { AppSettings, WidgetKey } from '../types';
import { 
    CloseIcon, ArrowTrendingUpIcon, 
    BanknotesIcon, ChevronDownIcon, ChevronUpIcon 
} from './Icons';


interface SettingsListItemProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  icon: React.ReactNode;
  onMoveUp: () => void;
  onMoveDown: () => void;
  isFirst: boolean;
  isLast: boolean;
}

const SettingsListItem: React.FC<SettingsListItemProps> = ({ label, checked, onChange, icon, onMoveUp, onMoveDown, isFirst, isLast }) => (
    <li className="flex items-center justify-between p-4 bg-white/50 dark:bg-white/5 rounded-2xl transition-all duration-200 border border-white/20 dark:border-white/5 hover:bg-white/70 dark:hover:bg-white/10">
        <div className="flex items-center gap-3">
            <div className="flex flex-col -my-1 gap-1">
                <button
                    onClick={onMoveUp}
                    disabled={isFirst}
                    className="p-1 rounded-md text-gray-400 dark:text-neutral-500 disabled:opacity-20 disabled:cursor-not-allowed enabled:hover:bg-black/5 enabled:dark:hover:bg-white/10 enabled:text-blue-500 transition-colors"
                    aria-label={`${label} 위로 이동`}
                >
                    <ChevronUpIcon className="w-4 h-4" />
                </button>
                <button
                    onClick={onMoveDown}
                    disabled={isLast}
                    className="p-1 rounded-md text-gray-400 dark:text-neutral-500 disabled:opacity-20 disabled:cursor-not-allowed enabled:hover:bg-black/5 enabled:dark:hover:bg-white/10 enabled:text-blue-500 transition-colors"
                    aria-label={`${label} 아래로 이동`}
                >
                    <ChevronDownIcon className="w-4 h-4" />
                </button>
            </div>
            <div className="p-2 rounded-xl bg-white dark:bg-white/10 shadow-sm">
                {icon}
            </div>
            <span className="text-base font-bold text-gray-800 dark:text-neutral-200">{label}</span>
        </div>
        <label className="relative cursor-pointer">
          <input type="checkbox" className="sr-only" checked={checked} onChange={(e) => onChange(e.target.checked)} />
          <div className={`block w-12 h-7 rounded-full transition-colors duration-300 ${checked ? 'bg-blue-500' : 'bg-gray-200 dark:bg-neutral-700'}`}></div>
          <div className={`absolute left-1 top-1 bg-white w-5 h-5 rounded-full shadow-md transition-transform duration-300 ${checked ? 'translate-x-5' : ''}`}></div>
        </label>
    </li>
);


interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: AppSettings;
  updateSetting: <K extends keyof AppSettings>(key: K, value: AppSettings[K]) => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose, settings, updateSetting }) => {
  const [isRendered, setIsRendered] = useState(isOpen);
  const [orderedKeys, setOrderedKeys] = useState(settings.widgetOrder);

  useEffect(() => {
    if (isOpen) {
      setIsRendered(true);
      setOrderedKeys(settings.widgetOrder);
    }
  }, [isOpen, settings.widgetOrder]);

  const handleAnimationEnd = () => {
    if (!isOpen) {
      setIsRendered(false);
    }
  };

  if (!isRendered) {
    return null;
  }
  
  const settingLabels: { [K in WidgetKey]: { label: string; icon: React.ReactNode } } = {
    showTrendRanker: { label: 'Trends', icon: <ArrowTrendingUpIcon className="w-5 h-5 text-indigo-500" /> },
    showInvestment: { label: 'Investment', icon: <BanknotesIcon className="w-5 h-5 text-blue-500" /> },
  };

  const handleMove = (index: number, direction: 'up' | 'down') => {
    if ((direction === 'up' && index === 0) || (direction === 'down' && index === orderedKeys.length - 1)) {
        return;
    }

    const newOrderedKeys = [...orderedKeys];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    
    // Swap elements
    [newOrderedKeys[index], newOrderedKeys[targetIndex]] = [newOrderedKeys[targetIndex], newOrderedKeys[index]];
    
    setOrderedKeys(newOrderedKeys);
    updateSetting('widgetOrder', newOrderedKeys);
  };

  return (
    <div 
        className={`fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-md ${isOpen ? 'animate-fade-in' : 'animate-fade-out'}`} 
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-labelledby="settings-title"
    >
      <div 
        className={`relative ios-card w-full max-w-md p-6 pt-10 overflow-hidden shadow-2xl ${isOpen ? 'modal-scale-enter' : 'modal-scale-exit'}`}
        onClick={(e) => e.stopPropagation()}
        onAnimationEnd={handleAnimationEnd}
      >
        {/* Robust Close Button */}
        <button
            onClick={(e) => {
                e.stopPropagation();
                onClose();
            }}
            className="absolute top-4 right-4 p-2 rounded-full bg-gray-200/50 dark:bg-white/10 hover:bg-gray-300/50 dark:hover:bg-white/20 transition-colors z-50 text-gray-600 dark:text-gray-300"
            aria-label="Close Settings"
        >
            <CloseIcon className="w-6 h-6" />
        </button>

        <h2 id="settings-title" className="text-3xl font-black text-gray-900 dark:text-white mb-8 px-1">Settings</h2>
        
        <h3 className="text-xs font-bold text-gray-400 dark:text-neutral-500 uppercase tracking-wider mb-3 px-1">Widget Customization</h3>
        
        <ul className="space-y-3">
          {orderedKeys.map((key, index) => {
            const settingInfo = settingLabels[key];
            if (!settingInfo) return null;
            return (
              <SettingsListItem
                key={key}
                label={settingInfo.label}
                icon={settingInfo.icon}
                checked={settings[key]}
                onChange={(value) => updateSetting(key, value)}
                onMoveUp={() => handleMove(index, 'up')}
                onMoveDown={() => handleMove(index, 'down')}
                isFirst={index === 0}
                isLast={index === orderedKeys.length - 1}
              />
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export default SettingsModal;