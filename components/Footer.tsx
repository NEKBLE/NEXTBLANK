import React, { memo } from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 mt-8 text-center animate-fade-in" style={{ animationDelay: '500ms'}}>
      <p className="text-base text-slate-500 dark:text-neutral-400">
        Powered by{' '}
        <a href="https://namu.wiki/" target="_blank" rel="noopener noreferrer" className="font-semibold hover:text-blue-500 dark:hover:text-blue-400 transition-colors">
          Namuwiki
        </a>{' '}
        &{' '}
        <a href="https://gemini.google.com/" target="_blank" rel="noopener noreferrer" className="font-semibold hover:text-blue-500 dark:hover:text-blue-400 transition-colors">
          Google Gemini
        </a>
        .
      </p>
       <p className="text-base text-slate-400 dark:text-neutral-500 mt-2">
        NEKBLE is a trend analysis tool and is not affiliated with Namuwiki.
      </p>
    </footer>
  );
};

export default memo(Footer);