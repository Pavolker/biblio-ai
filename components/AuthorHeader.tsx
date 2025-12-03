import React from 'react';
import { AuthorData } from '../types';
import ExportMenu from './ExportMenu';

interface AuthorHeaderProps {
  data: AuthorData;
}

const AuthorHeader: React.FC<AuthorHeaderProps> = ({ data }) => {
  return (
    <div className="mb-12 border-b border-stone-200 pb-8 animate-fade-in-up">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-4">
        <div>
           <span className="text-xs font-bold tracking-[0.2em] text-stone-500 uppercase font-sans block mb-2">
            Perfil do Autor
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-stone-900 tracking-tight">
            {data.name}
          </h2>
          <div className="flex items-center gap-3 mt-2 text-stone-500 font-serif italic text-lg">
            <span>{data.nationality}</span>
            <span className="w-1 h-1 bg-stone-300 rounded-full"></span>
            <span>{data.lifespan}</span>
          </div>
        </div>
        <div className="flex flex-col md:flex-row items-start md:items-center gap-3">
           <span className="inline-block px-3 py-1 bg-stone-100 text-stone-700 text-xs uppercase tracking-wider font-semibold rounded-full">
            {data.style}
           </span>
           <ExportMenu data={data} />
        </div>
      </div>
      
      <p className="text-lg text-stone-700 leading-relaxed max-w-3xl font-serif border-l-2 border-stone-300 pl-6 mt-6">
        {data.bio}
      </p>
    </div>
  );
};

export default AuthorHeader;
