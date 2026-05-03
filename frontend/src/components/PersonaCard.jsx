import React from 'react';

export default function PersonaCard({ type, icon, selected, onSelect }) {
  return (
    <button
      onClick={() => onSelect(type)}
      className={`p-6 rounded-2xl border-4 flex flex-col items-center justify-center min-h-[160px] transition-all
        ${selected === type ? 'border-blue-600 bg-blue-50 shadow-md' : 'border-gray-200 bg-white hover:border-blue-300'}`}
      aria-label={type}
    >
      <span className="text-7xl mb-4 drop-shadow-sm">{icon}</span>
      <span className="text-2xl font-extrabold text-gray-800">{type}</span>
    </button>
  );
}
