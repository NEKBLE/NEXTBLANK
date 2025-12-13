import React from 'react';

interface CircularProgressProps {
  progress: number;
  size?: number;
  strokeWidth?: number;
}

export const CircularProgress: React.FC<CircularProgressProps> = ({ progress, size = 100, strokeWidth = 8 }) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg className="absolute w-full h-full" viewBox={`0 0 ${size} ${size}`}>
        <circle
          className="text-slate-200 dark:text-slate-700/50"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          fill="transparent"
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
        <circle
          className="text-blue-500 transition-all duration-300 ease-linear"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          fill="transparent"
          r={radius}
          cx={size / 2}
          cy={size / 2}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transform: 'rotate(-90deg)', transformOrigin: 'center' }}
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
        />
      </svg>
      <span className="text-xl font-bold text-slate-700 dark:text-slate-200">
        {`${Math.round(progress)}%`}
      </span>
    </div>
  );
};

const SkeletonLoader: React.FC = () => {
    return (
        <div className="w-full h-full p-2">
            <div className="space-y-4">
                <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-full skeleton-loader"></div>
                    <div className="h-5 w-1/3 rounded-md skeleton-loader"></div>
                </div>
                 <div className="space-y-3 pt-2">
                    <div className="h-6 w-full rounded-lg skeleton-loader"></div>
                    <div className="h-6 w-5/6 rounded-lg skeleton-loader"></div>
                    <div className="h-6 w-full rounded-lg skeleton-loader"></div>
                    <div className="h-6 w-4/6 rounded-lg skeleton-loader"></div>
                </div>
                <div className="space-y-3 pt-4">
                    <div className="h-4 w-1/4 rounded-md skeleton-loader"></div>
                     <div className="h-5 w-full rounded-md skeleton-loader"></div>
                      <div className="h-5 w-full rounded-md skeleton-loader"></div>
                </div>
            </div>
        </div>
    );
};

export default SkeletonLoader;
