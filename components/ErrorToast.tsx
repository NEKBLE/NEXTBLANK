import React, { useEffect, useState } from 'react';
import { CloseIcon, AlertTriangleIcon } from './Icons';

interface ErrorToastProps {
  message: string | null;
  onClose: () => void;
}

const ErrorToast: React.FC<ErrorToastProps> = ({ message, onClose }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (message) {
      setIsVisible(true);
      const timer = setTimeout(() => {
        handleClose();
      }, 8000); // Auto-dismiss after 8 seconds
      return () => clearTimeout(timer);
    } else {
      setIsVisible(false);
    }
  }, [message]);

  const handleClose = () => {
    setIsVisible(false);
    // Allow animation to finish before calling onClose
    setTimeout(onClose, 300);
  };

  if (!message && !isVisible) return null;

  return (
    <div 
        role="alert"
        aria-live="assertive"
        className={`fixed top-5 right-5 z-50 w-full max-w-sm transition-all duration-300 ease-out-quart ${isVisible ? 'toast-enter-active' : 'toast-exit-active'}`}
    >
      <div className="glass-card flex items-start p-4 rounded-2xl border border-red-500/30 dark:border-red-500/40 bg-red-50/70 dark:bg-red-950/70">
        <div className="flex-shrink-0">
          <AlertTriangleIcon className="h-6 w-6 text-red-500" />
        </div>
        <div className="ml-3 flex-1">
          <p className="text-base font-medium text-red-800 dark:text-red-200">
            오류 발생
          </p>
          <p className="mt-1 text-base text-red-700 dark:text-red-300">
            {message}
          </p>
        </div>
        <div className="ml-4 flex-shrink-0">
          <button
            onClick={handleClose}
            className="inline-flex rounded-lg p-1.5 text-red-500 hover:bg-red-100 dark:hover:bg-red-900/50 focus:outline-none focus:ring-2 focus:ring-red-600 focus:ring-offset-2 focus:ring-offset-red-50 dark:focus:ring-offset-red-950"
            aria-label="닫기"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ErrorToast;
