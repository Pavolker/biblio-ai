import React from 'react';
import { AuthorData } from '../types';
import { ArrowDownTrayIcon } from '@heroicons/react/24/outline';

interface BibliographyListProps {
  data: AuthorData;
}

const BibliographyList: React.FC<BibliographyListProps> = ({ data }) => {
  const handleDownload = () => {
    // Cabeçalho do arquivo Markdown
    const header = `# Bibliografia: ${data.name}\n\n`;
    
    // Lista formatada
    const list = data.books.map(book => {
      return `- **${data.citationName}**. *${book.title}*. ${book.publisher}. ${book.year}.`;
    }).join('\n');
    
    const content = header + list;
    
    // Criar blob e link para download
    const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    
    // Sanitizar nome do arquivo
    const filename = `bibliografia-${data.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}.md`;
    
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    
    // Limpeza
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mt-16 pt-12 border-t border-stone-200 animate-fade-in pb-12">
      <div className="flex flex-row items-center justify-between mb-8">
        <h3 className="text-xl font-serif font-bold text-stone-900 flex items-center gap-3">
          <span className="w-8 h-[1px] bg-stone-900"></span>
          Referências Bibliográficas
        </h3>
        
        <button 
          onClick={handleDownload}
          className="flex items-center gap-2 px-4 py-2 text-sm font-sans font-medium text-stone-600 bg-white border border-stone-200 rounded hover:bg-stone-50 hover:text-stone-900 hover:border-stone-400 transition-all focus:outline-none focus:ring-2 focus:ring-stone-200 group"
          title="Baixar lista em Markdown"
        >
          <ArrowDownTrayIcon className="h-4 w-4 text-stone-400 group-hover:text-stone-700 transition-colors" />
          Download .md
        </button>
      </div>

      <div className="bg-white p-8 border border-stone-100 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 left-0 w-1 h-full bg-stone-300"></div>
        <ul className="space-y-4 font-serif text-stone-800">
          {data.books.map((book, index) => (
            <li key={index} className="leading-relaxed pl-2 -indent-2 ml-2">
              <span className="font-bold">{data.citationName}</span>. <span className="italic">{book.title}</span>. {book.publisher}. {book.year}.
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default BibliographyList;