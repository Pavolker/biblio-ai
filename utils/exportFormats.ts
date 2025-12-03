import { AuthorData, Book } from "../types";

/**
 * Formata uma referência bibliográfica no padrão ABNT
 */
export const formatABNT = (data: AuthorData): string => {
  const references = data.books.map((book: Book) => {
    const author = data.citationName.toUpperCase();
    const title = book.originalTitle ? `${book.title} (${book.originalTitle})` : book.title;
    const year = book.year;
    const publisher = book.publisher;
    
    return `${author}. **${title}**. ${publisher}, ${year}.`;
  });

  return references.join('\n');
};

/**
 * Formata uma referência bibliográfica no padrão APA 7
 */
export const formatAPA = (data: AuthorData): string => {
  const references = data.books.map((book: Book) => {
    // Extrair sobrenome e iniciais do nome de citação
    const nameParts = data.citationName.split(',');
    const lastName = nameParts[0]?.trim() || '';
    const firstName = nameParts[1]?.trim() || '';
    const initials = firstName.split(' ').map(n => n[0]).join('. ') + '.';
    
    const authorAPA = `${lastName}, ${initials}`;
    const title = book.originalTitle ? `${book.title} (${book.originalTitle})` : book.title;
    const year = book.year;
    const publisher = book.publisher;
    
    return `${authorAPA} (${year}). *${title}*. ${publisher}.`;
  });

  return references.join('\n\n');
};

/**
 * Formata uma referência bibliográfica no formato BibTeX
 */
export const formatBibTeX = (data: AuthorData): string => {
  const entries = data.books.map((book: Book, index: number) => {
    const citationKey = `${data.name.split(' ')[0].toLowerCase()}${book.year}_${index + 1}`;
    const author = data.name;
    const title = book.originalTitle || book.title;
    const year = book.year;
    const publisher = book.publisher;
    
    return `@book{${citationKey},
  author = {${author}},
  title = {${title}},
  year = {${year}},
  publisher = {${publisher}}
}`;
  });

  return entries.join('\n\n');
};

/**
 * Gera arquivo markdown com a bibliografia completa
 */
export const formatMarkdown = (data: AuthorData): string => {
  let md = `# ${data.name}\n\n`;
  md += `**Período:** ${data.lifespan}  \n`;
  md += `**Nacionalidade:** ${data.nationality}  \n`;
  md += `**Estilo:** ${data.style}\n\n`;
  md += `## Biografia\n\n${data.bio}\n\n`;
  md += `## Bibliografia\n\n`;
  
  data.books.forEach((book: Book, index: number) => {
    md += `### ${index + 1}. ${book.title}\n\n`;
    if (book.originalTitle) {
      md += `**Título Original:** ${book.originalTitle}  \n`;
    }
    md += `**Ano:** ${book.year}  \n`;
    md += `**Gênero:** ${book.genre}  \n`;
    md += `**Editora:** ${book.publisher}  \n\n`;
    md += `${book.description}\n\n`;
    md += `---\n\n`;
  });
  
  return md;
};

/**
 * Exporta bibliografia no formato escolhido
 */
export const exportBibliography = (data: AuthorData, format: 'abnt' | 'apa' | 'bibtex' | 'markdown') => {
  let content = '';
  let filename = '';
  let mimeType = 'text/plain;charset=utf-8';

  switch (format) {
    case 'abnt':
      content = formatABNT(data);
      filename = `${data.name.toLowerCase().replace(/\s+/g, '_')}_abnt.txt`;
      break;
    case 'apa':
      content = formatAPA(data);
      filename = `${data.name.toLowerCase().replace(/\s+/g, '_')}_apa.txt`;
      break;
    case 'bibtex':
      content = formatBibTeX(data);
      filename = `${data.name.toLowerCase().replace(/\s+/g, '_')}.bib`;
      mimeType = 'application/x-bibtex;charset=utf-8';
      break;
    case 'markdown':
      content = formatMarkdown(data);
      filename = `${data.name.toLowerCase().replace(/\s+/g, '_')}.md`;
      mimeType = 'text/markdown;charset=utf-8';
      break;
  }

  // Criar e fazer download do arquivo
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
