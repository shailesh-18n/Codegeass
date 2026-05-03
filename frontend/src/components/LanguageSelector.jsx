import React from 'react';

export default function LanguageSelector({ selected, onSelect }) {
  const langs = [
    { code: 'en', flag: '🇬🇧', label: 'English' },
    { code: 'hi', flag: '🇮🇳', label: 'हिन्दी' },
    { code: 'kn', flag: '🇮🇳', label: 'ಕನ್ನಡ' },
    { code: 'te', flag: '🇮🇳', label: 'తెలుగు' },
    { code: 'ur', flag: '🇮🇳', label: 'اردو' }
  ];

  return (
    <div className="grid grid-cols-1 gap-4 my-4">
      {langs.map((l) => (
        <button
          key={l.code}
          onClick={() => onSelect(l.code)}
          className={`p-6 rounded-2xl border-4 flex flex-row items-center justify-start gap-6 min-h-[100px] transition-all
            ${selected === l.code ? 'border-blue-600 bg-blue-50 shadow-md' : 'border-gray-200 bg-white'}`}
          aria-label={l.label}
        >
          <span className="text-6xl drop-shadow-sm">{l.flag}</span>
          <span className="text-3xl font-extrabold text-gray-800">{l.label}</span>
          {selected === l.code && <span className="ml-auto text-4xl text-blue-600">✅</span>}
        </button>
      ))}
    </div>
  );
}
