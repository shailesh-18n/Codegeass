import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../hooks/useLanguage';
import { useSpeech } from '../hooks/useSpeech';
import { useTTS } from '../hooks/useTTS';
import { checkScam } from '../engine/scamEngine';
import ScamAlert from '../components/ScamAlert';

export default function ScamCheck() {
  const { lang, t } = useLanguage();
  const navigate = useNavigate();
  const { transcript, listening, startListening, stopListening, isSupported, hasError } = useSpeech(lang);
  const { speak } = useTTS();

  const getBilingualLabel = (key, enLabel) => {
    const translated = t(`ui.${key}`);
    if (lang === 'en' || !translated || translated === enLabel) return enLabel;
    return `${translated} (${enLabel})`;
  };

  const [inputText, setInputText] = useState('');
  const [result, setResult] = useState(null);

  // Sync voice transcript to input box
  React.useEffect(() => {
    if (transcript && listening) {
      setInputText(transcript);
    }
  }, [transcript, listening]);

  const handleCheck = () => {
    if (!inputText.trim()) return;
    const res = checkScam(inputText);
    setResult(res);
    
    if (!res.isScam) {
      const safeMsg = lang === 'hi' ? 'यह संदेश सुरक्षित लग रहा है। लेकिन हमेशा सतर्क रहें।' : 'This seems safe. But always stay alert.';
      speak(safeMsg, lang);
    }
  };

  const handleDismiss = () => {
    setResult(null);
    setInputText('');
  };

  return (
    <div className={`flex-1 flex flex-col bg-gray-50 pb-28 overflow-y-auto transition-colors duration-400 ${result && !result.isScam ? 'bg-green-100' : ''}`}>
      {result && result.isScam && <ScamAlert result={result} onDismiss={handleDismiss} />}

      <div className="bg-orange-500 text-white p-6 shadow-md rounded-b-3xl">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-4xl font-extrabold flex items-center gap-3">
            <span>🛡️</span> {getBilingualLabel('scamTitle', 'Scam Checker')}
          </h1>
          <button onClick={() => navigate('/home')} className="p-4 bg-white/20 hover:bg-white/30 rounded-full text-2xl font-bold">
            ✕
          </button>
        </div>
        <p className="text-orange-50 text-2xl font-medium mt-2 leading-snug">
          {getBilingualLabel('scamDesc', 'Describe the suspicious message or call.')}
        </p>
      </div>

      <div className="p-6 flex-1 flex flex-col items-center gap-8 max-w-md mx-auto w-full mt-4">
        {/* Primary Voice Input */}
        {isSupported && !hasError && (
          <div className="flex flex-col items-center w-full">
            <button 
              onClick={listening ? stopListening : startListening}
              className={`flex items-center justify-center w-[160px] h-[160px] rounded-full shadow-2xl transition-all active:scale-95 border-8 ${listening ? 'bg-red-600 border-red-300 scale-110 animate-pulse' : 'bg-orange-600 border-orange-200 hover:scale-105'}`}
            >
              <span className="text-[80px] drop-shadow-md">🎙️</span>
            </button>
            <h2 className="text-3xl font-bold text-gray-800 mt-6 text-center">
              {listening ? getBilingualLabel('listening', 'Listening...') : getBilingualLabel('tapToSpeak', 'Tap to Speak')}
            </h2>
            {listening && transcript && (
              <p className="text-2xl text-orange-800 font-medium italic mt-4 text-center px-4">"{transcript}"</p>
            )}
          </div>
        )}

        {/* Secondary Text Input */}
        <div className="w-full relative mt-auto">
          <p className="text-gray-500 font-bold mb-2 uppercase tracking-wide">{getBilingualLabel('orPaste', 'Or Paste Text:')}</p>
          <div className="relative">
            <span className="absolute left-4 top-6 text-3xl">📋</span>
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={getBilingualLabel('pasteScam', 'Paste suspicious SMS here...')}
              className="w-full min-h-[100px] pl-16 pr-4 py-6 rounded-2xl border-2 border-gray-300 shadow-sm focus:ring-4 focus:ring-orange-300 focus:outline-none text-2xl resize-none font-medium text-gray-800"
            />
          </div>
        </div>

        <button 
          onClick={handleCheck}
          disabled={!inputText.trim()}
          className="w-full bg-red-600 hover:bg-red-700 text-white text-[28px] font-extrabold h-[80px] rounded-2xl shadow-xl disabled:opacity-50 active:scale-95 transition-transform flex items-center justify-center gap-4"
        >
          <span>🔍</span> {getBilingualLabel('checkNow', 'Check Now')}
        </button>

        {result && !result.isScam && (
          <div className="mt-4 w-full p-8 bg-white border-4 border-green-400 rounded-3xl flex flex-col items-center text-center animate-in fade-in slide-in-from-bottom-4 shadow-2xl">
            <span className="text-[100px] mb-4">✅</span>
            <h2 className="text-4xl font-extrabold text-green-700 mb-4">{getBilingualLabel('safeStatus', 'This looks safe')}</h2>
            <p className="text-green-800 text-2xl font-bold leading-snug">
              {getBilingualLabel('safeDesc', "We didn't detect any known scam patterns. But never share your OTP or PIN.")}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
