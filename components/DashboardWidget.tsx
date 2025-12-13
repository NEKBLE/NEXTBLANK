
import React, { memo } from 'react';

interface DashboardWidgetProps {
    children: React.ReactNode;
    className?: string;
    icon?: React.ReactNode;
    title?: string;
    delay: number;
}

const DashboardWidget: React.FC<DashboardWidgetProps> = ({ children, className = '', title, delay }) => {
    return (
        <div 
            className={`flex flex-col w-full animate-slide-up ${className}`}
            style={{ animationDelay: `${delay * 50}ms` }}
        >
            {/* 
               Title handling is now delegated to the child components (NewsTracker, etc.)
               to allow for more complex header layouts (Large Title + Button).
            */}
            {title && (
                 <div className="flex items-center justify-between mb-6 px-1">
                    <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-gray-900 dark:text-white leading-none">{title}</h2>
                </div>
            )}
            
            <div className="relative z-10 h-full flex flex-col">
                {children}
            </div>
        </div>
    );
};

export default memo(DashboardWidget);
