import React from 'react';
import Loader from './Loader';
import { SearchIcon } from './icons/SearchIcon';
import { BookIcon } from './icons/BookIcon';

interface KeywordListProps {
  keywords: string[];
  selectedKeyword: string | null;
  onKeywordSelect: (keyword: string) => void;
  isLoading: boolean;
}

const KeywordList: React.FC<KeywordListProps> = ({ keywords, selectedKeyword, onKeywordSelect, isLoading }) => {
  return (
    <div className="p-6 bg-white/60 dark:bg-neutral-800/70 backdrop-blur-2xl rounded-2xl border border-black/10 dark:border-white/10 shadow-lg h-full transition-colors duration-500">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-semibold text-slate-800 dark:text-slate-200">실시간 트렌드 순위</h2>
      </div>

      {isLoading ? (
        <div className="flex justify-center items-center h-64">
          <Loader />
        </div>
      ) : (
        <ol className="space-y-2">
          {keywords.map((keyword, index) => (
            <li
              key={keyword}
              style={{ animationDelay: `${index * 50}ms` }}
              onClick={() => onKeywordSelect(keyword)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onKeywordSelect(keyword);
                }
              }}
              role="button"
              tabIndex={0}
              aria-label={`${keyword} 선택`}
              className={`relative overflow-hidden keyword-item w-full rounded-lg transition-all duration-300 ease-[cubic-bezier(0.25,0.1,0.25,1)] flex items-center justify-between gap-2 p-3 transform-gpu cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 animate-fade-in-up ${
                selectedKeyword === keyword
                  ? 'bg-blue-500 text-white shadow-lg scale-[1.03] shadow-blue-500/20'
                  : 'bg-black/5 text-slate-700 hover:bg-black/10 hover:scale-[1.02] dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10'
              }`}
            >
              <div className="flex items-center gap-4 flex-grow truncate">
                <span className={`text-lg font-bold w-8 text-center ${selectedKeyword === keyword ? 'text-blue-200' : 'text-slate-500 dark:text-slate-400'}`}>
                  {index + 1}
                </span>
                <span className="truncate">{keyword}</span>
              </div>
              <div className="flex items-center gap-0.5 flex-shrink-0">
                <a
                  href={`https://arca.live/b/namuhotnow?target=all&keyword=${encodeURIComponent(keyword)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-2 rounded-full transition-all duration-300 ease-[cubic-bezier(0.25,0.1,0.25,1)] ${
                    selectedKeyword === keyword 
                      ? 'text-white/80 hover:text-white hover:bg-black/10 dark:hover:bg-white/20'
                      : 'text-slate-500 hover:bg-black/10 dark:text-slate-400 dark:hover:bg-white/20'
                  }`}
                  aria-label={`${keyword} - Arca.live에서 검색`}
                  title={`${keyword} - Arca.live에서 검색`}
                  onClick={(e) => e.stopPropagation()}
                >
                  <SearchIcon className="w-5 h-5" />
                </a>
                <a
                  href={`https://namu.wiki/w/${encodeURIComponent(keyword)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-2 rounded-full transition-all duration-300 ease-[cubic-bezier(0.25,0.1,0.25,1)] ${
                    selectedKeyword === keyword 
                      ? 'text-white/80 hover:text-white hover:bg-black/10 dark:hover:bg-white/20'
                      : 'text-slate-500 hover:bg-black/10 dark:text-slate-400 dark:hover:bg-white/20'
                  }`}
                  aria-label={`${keyword} - Namu.wiki에서 보기`}
                  title={`${keyword} - Namu.wiki에서 보기`}
                  onClick={(e) => e.stopPropagation()}
                >
                  <BookIcon className="w-5 h-5" />
                </a>
              </div>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
};

export default KeywordList;