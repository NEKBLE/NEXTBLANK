import React from 'react';

const Loader: React.FC = () => {
  return (
    <div className="w-12 h-12 border-4 border-slate-300 dark:border-slate-500 border-t-blue-500 dark:border-t-blue-400 rounded-full animate-spin"></div>
  );
};

export default Loader;