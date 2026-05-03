import React, { useState } from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { useTTS } from '../hooks/useTTS';

export default function GlossaryCard({ term }) {
  const { lang, t } = useLanguage();
  const { speak } = useTTS();
  const [expanded, setExpanded] = useState(false);

  const getBilingualTitle = () => {
    const enTitle = term.title['en'];
    const translatedTitle = term.title[lang];
    if (lang === 'en' || !translatedTitle || translatedTitle === enTitle) {
      return translatedTitle || enTitle;
    }
    return `${translatedTitle} (${enTitle})`;
  };

  const title = getBilingualTitle();
  const definition = term.definition[lang] || term.definition['en'];

  const handleListen = (e) => {
    e.stopPropagation();
    speak(definition, lang);
  };

  if (!expanded) {
    return (
      <button 
        onClick={() => setExpanded(true)}
        className="bg-white rounded-2xl shadow-sm border-2 border-gray-200 flex flex-col items-center justify-center p-2 min-h-[100px] hover:border-blue-300 active:bg-gray-50 transition-all col-span-1"
        aria-label={`Expand ${title}`}
      >
        <span className="text-[40px] drop-shadow-sm mb-1">{term.icon}</span>
        <span className="text-sm font-extrabold text-gray-800 text-center leading-tight truncate w-full px-1">{title}</span>
      </button>
    );
  }

  return (
    <div className="bg-blue-50 rounded-2xl shadow-md p-6 border-4 border-blue-400 flex flex-col gap-4 col-span-4 animate-in fade-in zoom-in-95 duration-300 relative">
      <button 
        onClick={() => setExpanded(false)}
        className="absolute top-4 right-4 p-2 bg-white/50 hover:bg-white rounded-full text-xl"
        aria-label="Close"
      >
        ✕
      </button>

      <div className="flex items-center gap-4 pr-10">
        <span className="text-[60px] drop-shadow-md">{term.icon}</span>
        <h3 className="text-3xl font-black text-blue-900 leading-tight">
          {title}
        </h3>
      </div>
      
      <p className="text-gray-800 text-2xl font-bold leading-snug bg-white p-4 rounded-xl shadow-inner border border-blue-100">
        {definition}
      </p>
      
      <button 
        onClick={handleListen}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-extrabold text-2xl shadow-md active:scale-95 transition-transform flex items-center justify-center gap-3 mt-2"
        aria-label={t('glossary.listen') || 'Listen'}
      >
        <span className="text-3xl">🔊</span> Listen
      </button>
    </div>
  );
}
