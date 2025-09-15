import React, { useState } from 'react';
import { SearchIcon } from './icons/SearchIcon';

const SearchBar: React.FC = () => {
  const [query, setQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      const searchUrl = `https://www.google.com/search?q=${encodeURIComponent(query.trim())}`;
      window.open(searchUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <form
      onSubmit={handleSearch}
      className="relative w-full group"
    >
      <div className="relative p-1 bg-white/60 dark:bg-neutral-800/70 backdrop-blur-2xl rounded-full border border-black/10 dark:border-white/10 shadow-lg transition-all duration-300 group-focus-within:border-blue-500/80 dark:group-focus-within:border-blue-400/80 group-focus-within:shadow-xl group-focus-within:shadow-blue-500/10">
        <div className="relative flex items-center w-full">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full h-12 pl-6 pr-14 bg-transparent text-slate-800 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none rounded-full"
            aria-label="Google 검색"
          />
          <button
            type="submit"
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-blue-500 text-white hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 transition-all duration-300 transform-gpu hover:scale-110"
            aria-label="검색"
          >
            <SearchIcon className="w-5 h-5" />
          </button>
        </div>
      </div>
    </form>
  );
};

export default SearchBar;