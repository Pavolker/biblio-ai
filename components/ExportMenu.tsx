import React, { useState } from 'react';
import { ArrowDownTrayIcon, XMarkIcon, CheckIcon } from '@heroicons/react/24/outline';
import { AuthorData } from '../types';
import { exportBibliography } from '../utils/exportFormats';

interface ExportMenuProps {
  data: AuthorData;
}

const ExportMenu: React.FC<ExportMenuProps> = ({ data }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [exported, setExported] = useState<string | null>(null);

  const handleExport = (format: 'abnt' | 'apa' | 'bibtex' | 'markdown') => {
    exportBibliography(data, format);
    setExported(format);
    setTimeout(() => {
      setExported(null);
      setIsOpen(false);
    }, 1500);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 bg-stone-800 text-white rounded-lg hover:bg-stone-700 transition-all shadow-sm text-sm font-medium"
        aria-label="Exportar bibliografia"
      >
        <ArrowDownTrayIcon className="h-5 w-5" />
        Exportar
      </button>

      {isOpen && (
        <>
          {/* Overlay para fechar ao clicar fora */}
          <div
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
          />
          
          {/* Menu dropdown */}
          <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-xl border border-stone-200 overflow-hidden z-20 animate-fade-in">
            <div className="p-2">
              <div className="px-3 py-2 text-xs font-bold text-stone-400 uppercase tracking-wider border-b border-stone-100 mb-2">
                Escolha o formato
              </div>
              
              {[
                { format: 'markdown' as const, label: 'Markdown (.md)', desc: 'Formato completo com biografia' },
                { format: 'abnt' as const, label: 'ABNT (.txt)', desc: 'Padrão brasileiro' },
                { format: 'apa' as const, label: 'APA 7 (.txt)', desc: 'American Psychological Assoc.' },
                { format: 'bibtex' as const, label: 'BibTeX (.bib)', desc: 'Para LaTeX/Academia' },
              ].map(({ format, label, desc }) => (
                <button
                  key={format}
                  onClick={() => handleExport(format)}
                  disabled={exported !== null}
                  className="w-full text-left px-3 py-2.5 rounded-md hover:bg-stone-50 transition-colors disabled:opacity-50 flex items-center justify-between group"
                >
                  <div className="flex-1">
                    <div className="text-sm font-medium text-stone-800 group-hover:text-stone-900">
                      {label}
                    </div>
                    <div className="text-xs text-stone-500 mt-0.5">
                      {desc}
                    </div>
                  </div>
                  
                  {exported === format && (
                    <CheckIcon className="h-5 w-5 text-green-600 flex-shrink-0 ml-2" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default ExportMenu;
