import React, { useState } from 'react';
import SearchBar from './components/SearchBar';
import AuthorHeader from './components/AuthorHeader';
import BookCard from './components/BookCard';
import BibliographyList from './components/BibliographyList';
import BibliographyMerger from './components/BibliographyMerger';
import { AuthorData } from './types';
import { fetchAuthorBibliography } from './services/geminiService';
import { BookOpenIcon, DocumentDuplicateIcon } from '@heroicons/react/24/outline';

const App: React.FC = () => {
  const [data, setData] = useState<AuthorData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [showMerger, setShowMerger] = useState(false);

  const handleSearch = async (query: string, limit: number) => {
    setLoading(true);
    setError(null);
    setHasSearched(true);
    setData(null);

    try {
      const result = await fetchAuthorBibliography(query, limit);
      if (result) {
        setData(result);
      } else {
        setError("Não foi possível encontrar informações suficientes sobre este autor.");
      }
    } catch (err) {
      setError("Ocorreu um erro ao conectar com a base de dados literária.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 font-sans selection:bg-stone-200 selection:text-stone-900">
      <header className="py-8 px-4 md:px-8 border-b border-stone-200 bg-white/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-6xl mx-auto">
          {/* Primeira linha: Logo + Título centralizado */}
          <div className="flex items-center justify-center gap-2 mb-4 md:mb-6">
            <img src="/centauro.jpg" alt="Logo Centauro" className="h-10 w-auto object-contain rounded-full" />
            <h1 className="text-2xl font-serif font-bold tracking-tight text-stone-900">
              Inteligência Bibliográfica
            </h1>
            <img src="/mdh.gif" alt="Logo MDH" className="h-10 w-auto object-contain" />
          </div>

          {/* Segunda linha: SearchBar + Botões */}
          <div className="flex items-center justify-between gap-4 flex-wrap md:flex-nowrap">
            {hasSearched && (
              <div className="flex-1 w-full md:w-auto">
                <SearchBar onSearch={handleSearch} isLoading={loading} />
              </div>
            )}

            {!hasSearched && (
              <div className="flex-1 text-center md:text-left text-sm text-stone-400 font-serif italic">
                Gestão de Bibliografia Inteligente
              </div>
            )}

            <div className="flex items-center gap-3 flex-shrink-0">
              {hasSearched && data && (
                <button
                  onClick={() => {
                    setData(null);
                    setHasSearched(false);
                    setError(null);
                  }}
                  className="px-4 py-2 text-stone-600 hover:text-stone-900 hover:bg-stone-100 rounded-lg transition-all flex items-center gap-2 border border-stone-200 hover:border-stone-400"
                  title="Limpar e fazer nova busca"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-5 w-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99" />
                  </svg>
                  <span className="text-sm font-medium whitespace-nowrap">Nova Busca</span>
                </button>
              )}
              
              <button
                onClick={() => setShowMerger(true)}
                className="px-4 py-2 text-stone-600 hover:text-stone-900 hover:bg-stone-100 rounded-lg transition-all flex items-center gap-2 border border-stone-200 hover:border-stone-400"
                title="Mesclar arquivos .md"
              >
                <DocumentDuplicateIcon className="h-5 w-5" />
                <span className="text-sm font-medium whitespace-nowrap">Mesclar Bibliografias</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Citação */}
      <div className="bg-stone-100 border-y border-stone-200 py-4">
        <div className="max-w-6xl mx-auto px-4 md:px-8">
          <p className="text-center text-stone-600 font-serif italic text-sm md:text-base">
            "Sem o livro - memória congelada - a humanidade definharia como uma planta sem luz" 
            <span className="text-stone-500 font-sans not-italic text-xs md:text-sm ml-2">— P.Volker</span>
          </p>
        </div>
      </div>

      <main className="max-w-6xl mx-auto px-4 md:px-8 py-12">

        {!hasSearched && (
          <div className="flex flex-col items-center justify-center min-h-[50vh] animate-fade-in text-center">
            <div className="mb-8 p-6 bg-white border border-stone-100 shadow-sm rounded-full inline-block">
              <BookOpenIcon className="h-16 w-16 text-stone-300" />
            </div>
            <h2 className="text-3xl md:text-4xl font-serif font-medium text-stone-800 mb-6">
              Descubra os clássicos.
            </h2>
            <p className="text-stone-500 mb-10 max-w-lg mx-auto text-lg">
              Digite o nome de um autor para gerar instantaneamente uma bibliografia curada com suas obras mais essenciais e dados biográficos.
            </p>
            <div className="w-full max-w-xl">
              <SearchBar onSearch={handleSearch} isLoading={loading} />
            </div>
          </div>
        )}

        {loading && (
          <div className="flex flex-col items-center justify-center py-24 animate-pulse">
            <div className="h-1 w-24 bg-stone-300 mb-4 rounded"></div>
            <p className="text-stone-500 font-serif italic">Consultando os arquivos...</p>
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-100 text-red-800 px-6 py-4 rounded-lg max-w-2xl mx-auto text-center font-medium shadow-sm">
            {error}
          </div>
        )}

        {data && !loading && (
          <div className="animate-fade-in">
            <AuthorHeader data={data} />

            <div className="mb-8">
              <h3 className="text-xl font-serif font-bold text-stone-900 mb-6 flex items-center gap-3">
                <span className="w-8 h-[1px] bg-stone-900"></span>
                Destaques ({Math.min(data.books.length, 6)})
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {data.books.slice(0, 6).map((book, index) => (
                  <BookCard key={`${book.title}-${index}`} book={book} index={index} />
                ))}
              </div>
            </div>

            <BibliographyList data={data} />
          </div>
        )}
      </main>

      {/* Rodapé */}
      <footer className="mt-auto py-6 border-t border-stone-200 bg-white/50">
        <div className="max-w-6xl mx-auto px-4 md:px-8">
          <p className="text-center text-stone-500 text-sm font-sans">
            MDH - @Copywriter 2025 - Versão 1.0 - Desenvolvido por PVolker
          </p>
        </div>
      </footer>

      {/* Modal de Mesclagem */}
      {showMerger && (
        <BibliographyMerger onClose={() => setShowMerger(false)} />
      )}
    </div>
  );
};

export default App;