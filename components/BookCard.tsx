import React from 'react';
import { Book } from '../types';

interface BookCardProps {
  book: Book;
  index: number;
}

const BookCard: React.FC<BookCardProps> = ({ book, index }) => {
  return (
    <div 
      className="bg-white p-6 border border-stone-100 rounded-none shadow-sm hover:shadow-lg transition-all duration-500 ease-out flex flex-col h-full relative overflow-hidden group"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="absolute top-0 left-0 w-1 h-full bg-stone-200 group-hover:bg-stone-800 transition-colors duration-300"></div>
      
      <div className="mb-4">
        <span className="text-xs font-bold tracking-widest text-stone-400 uppercase font-sans mb-1 block">
          {book.year} — {book.genre}
        </span>
        <h3 className="text-xl font-serif font-semibold text-stone-900 leading-tight mb-1">
          {book.title}
        </h3>
        {book.originalTitle && book.originalTitle !== book.title && (
          <p className="text-sm text-stone-500 italic font-serif">
            Original: {book.originalTitle}
          </p>
        )}
      </div>
      
      <p className="text-stone-600 text-sm leading-relaxed font-sans mt-auto">
        {book.description}
      </p>
    </div>
  );
};

export default BookCard;
