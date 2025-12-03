import React, { useState, useCallback, useEffect, useRef } from 'react';
import { MagnifyingGlassIcon, ClockIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { useDebounce } from '../hooks/useDebounce';
import { getSearchHistory, addToSearchHistory, removeFromHistory, SearchHistoryItem } from '../utils/searchHistory';

interface SearchBarProps {
  onSearch: (query: string, limit: number) => void;
  isLoading: boolean;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch, isLoading }) => {
  const [input, setInput] = useState('');
  const [limit, setLimit] = useState(5);
  const [showHistory, setShowHistory] = useState(false);
  const [history, setHistory] = useState<SearchHistoryItem[]>([]);
  const wrapperRef = useRef<HTMLDivElement>(null);

  // Carregar histórico
  useEffect(() => {
    setHistory(getSearchHistory());
  }, []);

  // Fechar dropdown ao clicar fora
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setShowHistory(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const debouncedSearch = useDebounce((q: string, l: number) => {
    onSearch(q, l);
  }, 400);

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      addToSearchHistory(input.trim());
      setHistory(getSearchHistory());
      debouncedSearch(input.trim(), limit);
      setShowHistory(false);
    }
  }, [input, limit, debouncedSearch]);

  const handleHistoryClick = (query: string) => {
    setInput(query);
    setShowHistory(false);
    onSearch(query, limit);
  };

  const handleRemoveHistory = (e: React.MouseEvent, query: string) => {
    e.stopPropagation();
    removeFromHistory(query);
    setHistory(getSearchHistory());
  };

  return (
    <div ref={wrapperRef} className="w-full max-w-2xl mx-auto relative">
      <form onSubmit={handleSubmit} className="w-full group">
        <div className="relative flex items-center w-full bg-white border border-stone-200 rounded-lg shadow-sm hover:shadow-md transition-all duration-300 focus-within:ring-1 focus-within:ring-stone-400 focus-within:border-stone-400 overflow-hidden">
        
        {/* Icon */}
        <div className="pl-4 flex-shrink-0 text-stone-400 pointer-events-none">
          <MagnifyingGlassIcon className="h-5 w-5" />
        </div>

        {/* Text Input */}
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onFocus={() => history.length > 0 && setShowHistory(true)}
          disabled={isLoading}
          placeholder="Autor (ex: Clarice Lispector)..."
          className="flex-1 py-4 pl-3 pr-2 bg-transparent border-none text-stone-800 placeholder-stone-400 focus:outline-none focus:ring-0 font-serif text-lg disabled:cursor-not-allowed disabled:bg-transparent"
        />

        {/* Divider */}
        <div className="h-8 w-px bg-stone-100 mx-1"></div>

        {/* Limit Selector */}
        <div className="flex items-center pl-2 pr-1">
          <select
            value={limit}
            onChange={(e) => setLimit(Number(e.target.value))}
            disabled={isLoading}
            className="bg-transparent border-none text-xs font-sans font-medium text-stone-500 focus:ring-0 cursor-pointer outline-none py-2 pr-2 text-right hover:text-stone-800 transition-colors"
            title="Número de obras para listar"
          >
            <option value={3}>3 obras</option>
            <option value={5}>5 obras</option>
            <option value={10}>10 obras</option>
            <option value={15}>15 obras</option>
          </select>
        </div>

        {/* Search Button */}
        <button
          type="submit"
          disabled={isLoading || !input.trim()}
          className="m-1.5 px-5 py-2.5 bg-stone-800 text-stone-50 text-sm font-medium rounded-md hover:bg-stone-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-sans tracking-wide flex-shrink-0"
        >
          {isLoading ? '...' : 'Consultar'}
        </button>
        </div>
      </form>

      {/* Histórico Dropdown */}
      {showHistory && history.length > 0 && (
        <div className="absolute w-full mt-2 bg-white border border-stone-200 rounded-lg shadow-lg overflow-hidden z-30 animate-fade-in">
          <div className="px-3 py-2 bg-stone-50 border-b border-stone-100 flex items-center gap-2">
            <ClockIcon className="h-4 w-4 text-stone-400" />
            <span className="text-xs font-bold text-stone-500 uppercase tracking-wider">
              Buscas Recentes
            </span>
          </div>
          <div className="max-h-64 overflow-y-auto">
            {history.map((item, index) => (
              <div
                key={`${item.query}-${index}`}
                onClick={() => handleHistoryClick(item.query)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => { if (e.key === 'Enter') handleHistoryClick(item.query); }}
                className="w-full px-4 py-3 text-left hover:bg-stone-50 transition-colors flex items-center justify-between group cursor-pointer"
              >
                <span className="text-sm text-stone-700 font-serif group-hover:text-stone-900">
                  {item.query}
                </span>
                <button
                  onClick={(e) => handleRemoveHistory(e, item.query)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-stone-200 rounded"
                  aria-label="Remover do histórico"
                >
                  <XMarkIcon className="h-4 w-4 text-stone-400 hover:text-stone-700" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchBar;