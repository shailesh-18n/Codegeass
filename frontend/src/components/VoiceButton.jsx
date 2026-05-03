import React from 'react';
import { useNavigate } from 'react-router-dom';

import { useLanguage } from '../hooks/useLanguage';

export default function VoiceButton() {
  const navigate = useNavigate();
  const { t } = useLanguage();

  return (
    <div className="flex flex-col items-center justify-center my-6">
      <button
        onClick={() => navigate('/voice')}
        className="relative flex items-center justify-center w-[120px] h-[120px] rounded-full bg-blue-600 text-white shadow-xl hover:scale-105 transition-all"
        aria-label="Tap to ask"
      >
        <div className="absolute inset-0 rounded-full border-8 border-blue-400/40 animate-ping"></div>
        <span className="text-6xl drop-shadow-md">🎙️</span>
      </button>
      <span className="mt-4 text-2xl font-bold text-gray-800 bg-white px-6 py-2 rounded-full shadow-sm border border-gray-100">
        {t('home.tapToAsk') || 'Tap to Ask'}
      </span>
    </div>
  );
}
