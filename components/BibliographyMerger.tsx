import React, { useState, useRef, useEffect } from 'react';
import { ArrowUpTrayIcon, DocumentDuplicateIcon, XMarkIcon, DocumentTextIcon, TrashIcon } from '@heroicons/react/24/outline';
import { useFocusTrap } from '../hooks/useFocusTrap';

interface BibliographyMergerProps {
  onClose: () => void;
}

const BibliographyMerger: React.FC<BibliographyMergerProps> = ({ onClose }) => {
  const [files, setFiles] = useState<File[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const modalRef = useFocusTrap(true);

  // Suporte para fechar com ESC
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const newFiles: File[] = Array.from(e.target.files);

      setFiles((prevFiles: File[]) => {
        // Evitar duplicatas exatas baseadas no nome e tamanho
        const uniqueNewFiles = newFiles.filter(
          (nf: File) => !prevFiles.some((pf: File) => pf.name === nf.name && pf.size === nf.size)
        );
        return [...prevFiles, ...uniqueNewFiles];
      });

      // Limpar o input para permitir selecionar o mesmo arquivo novamente se necessário
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const removeFile = (indexToRemove: number) => {
    setFiles((prev) => prev.filter((_, index) => index !== indexToRemove));
  };

  const handleMergeAndDownload = async () => {
    if (files.length === 0) return;

    setIsProcessing(true);

    try {
      let allReferences: string[] = [];

      // Ler todos os arquivos
      const filePromises = files.map((file) => file.text());
      const contents = await Promise.all(filePromises);

      contents.forEach((content) => {
        // Dividir por linhas
        const lines = content.split('\n');

        // Filtrar apenas linhas que são itens de lista (começam com - ou *)
        // e parecem conter referências bibliográficas
        const references = lines
          .map(line => line.trim())
          .filter(line => (line.startsWith('-') || line.startsWith('*')) && line.length > 10)
          .map(line => {
            // Remove bullet point e formatação markdown para deixar apenas o texto
            // Ex: "- **AUTOR**. *Obra*." vira "AUTOR. Obra."
            return line
              .replace(/^[-*]\s+/, '') // Remove hífens ou asteriscos do início
              .replace(/\*\*/g, '')    // Remove negrito
              .replace(/\*/g, '')      // Remove itálico
              .trim();
          });

        allReferences = [...allReferences, ...references];
      });

      // Remover duplicatas e ordenar alfabeticamente
      const uniqueReferences = Array.from(new Set(allReferences));

      // Ordenação simples já que o texto está limpo
      uniqueReferences.sort((a, b) => a.localeCompare(b, 'pt-BR'));

      // Gerar conteúdo final
      const header = `# Bibliografia Consolidada\n\n`;
      // Recria a lista com hífens para manter o formato de lista no Markdown
      const body = uniqueReferences.map(ref => `- ${ref}`).join('\n');
      const finalContent = header + body;
      const timestamp = new Date().toISOString().split('T')[0];
      const defaultName = `bibliografia-consolidada-${timestamp}.md`;

      // Tentar usar a File System Access API para escolher o diretório
      if ('showSaveFilePicker' in window) {
        try {
          // @ts-ignore - TS pode não conhecer essa API ainda
          const handle = await window.showSaveFilePicker({
            suggestedName: defaultName,
            types: [{
              description: 'Markdown File',
              accept: { 'text/markdown': ['.md'] },
            }],
          });

          const writable = await handle.createWritable();
          await writable.write(finalContent);
          await writable.close();

          // Sucesso
          setTimeout(onClose, 1000);
          return;
        } catch (err: any) {
          // Se o usuário cancelar (AbortError), não fazemos nada e retornamos
          if (err.name === 'AbortError') {
            setIsProcessing(false);
            return;
          }
          // Se der outro erro, cai no fallback abaixo
          console.warn("Erro ao usar File System Access API, usando fallback:", err);
        }
      }

      // Fallback: Download tradicional (pasta padrão)
      const blob = new Blob([finalContent], { type: 'text/markdown;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');

      link.href = url;
      link.download = defaultName;
      document.body.appendChild(link);
      link.click();

      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      // Fechar modal após sucesso
      setTimeout(onClose, 1000);

    } catch (error) {
      console.error("Erro ao mesclar arquivos:", error);
      alert("Houve um erro ao processar os arquivos.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/40 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="merger-title"
    >
      <div
        ref={modalRef}
        className="bg-white w-full max-w-lg rounded-xl shadow-2xl border border-stone-100 overflow-hidden flex flex-col max-h-[90vh]"
      >

        {/* Header */}
        <div className="px-6 py-4 border-b border-stone-100 flex justify-between items-center bg-stone-50/50 flex-shrink-0">
          <h3 id="merger-title" className="font-serif font-bold text-lg text-stone-800 flex items-center gap-2">
            <DocumentDuplicateIcon className="h-5 w-5 text-stone-500" />
            Mesclar Bibliografias
          </h3>
          <button
            onClick={onClose}
            className="text-stone-400 hover:text-stone-800 transition-colors p-1 rounded-full hover:bg-stone-200/50"
          >
            <XMarkIcon className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 flex-1 overflow-y-auto">
          <p className="text-stone-600 text-sm mb-6 font-sans leading-relaxed">
            Adicione múltiplos arquivos <strong>.md</strong>. O sistema irá consolidar todas as referências em uma única lista alfabética.
          </p>

          <div
            className="border-2 border-dashed border-stone-300 rounded-lg p-6 text-center hover:bg-stone-50 hover:border-stone-400 transition-all cursor-pointer group mb-6"
            onClick={() => fileInputRef.current?.click()}
          >
            <input
              type="file"
              multiple
              accept=".md,.txt"
              className="hidden"
              ref={fileInputRef}
              onChange={handleFileChange}
            />
            <ArrowUpTrayIcon className="h-8 w-8 text-stone-300 mx-auto mb-2 group-hover:text-stone-500 transition-colors" />
            <span className="text-stone-500 font-medium group-hover:text-stone-800 block text-sm">
              Clique para adicionar arquivos
            </span>
          </div>

          {/* Lista de Arquivos */}
          {files.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold text-stone-400 uppercase tracking-wider">Arquivos ({files.length})</p>
                <button onClick={() => setFiles([])} className="text-xs text-stone-400 hover:text-red-500 underline">Limpar tudo</button>
              </div>
              <div className="space-y-2">
                {files.map((file, index) => (
                  <div key={`${file.name}-${index}`} className="flex items-center justify-between p-3 bg-stone-50 border border-stone-200 rounded-md group hover:border-stone-300 transition-colors">
                    <div className="flex items-center gap-3 overflow-hidden">
                      <DocumentTextIcon className="h-5 w-5 text-stone-400 flex-shrink-0" />
                      <span className="text-sm text-stone-700 truncate font-medium font-sans">{file.name}</span>
                      <span className="text-xs text-stone-400 flex-shrink-0 font-mono">({(file.size / 1024).toFixed(1)} KB)</span>
                    </div>
                    <button
                      onClick={(e) => { e.stopPropagation(); removeFile(index); }}
                      className="text-stone-400 hover:text-red-600 p-1.5 rounded-md hover:bg-red-50 transition-colors"
                      title="Remover arquivo"
                    >
                      <TrashIcon className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-stone-50 border-t border-stone-100 flex justify-end gap-3 flex-shrink-0">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-stone-600 hover:text-stone-900 transition-colors"
          >
            Cancelar
          </button>
          <button
            onClick={handleMergeAndDownload}
            disabled={files.length === 0 || isProcessing}
            className="px-5 py-2 text-sm font-medium text-white bg-stone-800 rounded-md hover:bg-stone-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm transition-all flex items-center gap-2"
          >
            {isProcessing ? 'Processando...' : 'Mesclar e Baixar'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default BibliographyMerger;