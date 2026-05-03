import React, { useEffect } from 'react';
import { useTTS } from '../hooks/useTTS';
import { useLanguage } from '../hooks/useLanguage';

export default function ScamAlert({ result, onDismiss }) {
  const { lang, t } = useLanguage();
  const { speak } = useTTS();

  useEffect(() => {
    if (result && result.isScam) {
      const warningText = lang === 'hi' ? 'यह एक घोटाला है। कुछ भी साझा न करें।' : 'This is a SCAM. Do not share anything.';
      // Read slowly by adding punctuation and calling speak
      speak(warningText, lang);
    }
  }, [result, lang, speak]);

  if (!result || !result.isScam) return null;

  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center p-6 bg-red-600 text-white animate-in fade-in zoom-in duration-400">
      <div className="flex flex-col items-center text-center max-w-sm mx-auto w-full">
        <span className="text-[100px] mb-6 animate-pulse drop-shadow-lg">⚠️</span>
        
        <h1 className="text-4xl font-black mb-12 leading-tight uppercase tracking-wide">
          {lang === 'hi' ? 'यह एक घोटाला है। कुछ भी साझा न करें।' : 'This is a SCAM. Do not share anything.'}
        </h1>

        <div className="w-full flex flex-col gap-6">
          <button className="w-full bg-white text-red-700 py-6 px-4 rounded-2xl font-extrabold text-3xl shadow-xl active:scale-95 transition-transform flex items-center justify-center gap-4 border-4 border-red-300">
            <span>🚫</span> Block Number
          </button>
          
          <a href="tel:1930" className="w-full bg-black text-white py-6 px-4 rounded-2xl font-extrabold text-3xl shadow-xl active:scale-95 transition-transform flex items-center justify-center gap-4 border-4 border-gray-800">
            <span>📢</span> Report Fraud
          </a>
          
          <button 
            onClick={onDismiss} 
            className="w-full bg-green-500 hover:bg-green-600 text-white py-6 px-4 rounded-2xl font-extrabold text-3xl shadow-xl active:scale-95 transition-transform flex items-center justify-center gap-4 mt-6 border-4 border-green-400"
          >
            <span>✅</span> I Am Safe Now
          </button>
        </div>
      </div>
    </div>
  );
}
