import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../hooks/useLanguage';
import { useSpeech } from '../hooks/useSpeech';
import { useTTS } from '../hooks/useTTS';
import { useNetwork } from '../hooks/useNetwork';
import { smartAnswer } from '../engine/smartRouter';
import AISourceBadge from '../components/AISourceBadge';

export default function VoiceAssistant() {
  const { lang, t } = useLanguage();
  const navigate = useNavigate();
  const { isOnline, isSlowNetwork } = useNetwork();
  const { transcript, interimTranscript, listening, startListening, stopListening, isSupported, hasError } = useSpeech(lang);
  const { speak } = useTTS();
  
  const [responseState, setResponseState] = useState({ reply: '', source: null, isScam: false });
  const [inputText, setInputText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const lastProcessedRef = useRef('');

  const getBilingualLabel = (key, enLabel) => {
    const translated = t(`voice.${key}`);
    if (lang === 'en' || !translated || translated === enLabel) return enLabel;
    return `${translated} (${enLabel})`;
  };

  // Process a query through smartRouter
  const processQuery = async (query) => {
    if (!query.trim() || isProcessing) return;
    
    lastProcessedRef.current = query;
    setIsProcessing(true);
    setResponseState({ reply: getBilingualLabel('thinking', 'Thinking...'), source: null, isScam: false });
    
    try {
      const result = await smartAnswer(query, lang, isOnline, isSlowNetwork);
      setResponseState(result);
      
      if (result.reply) {
        speak(result.reply, lang);
      }
    } catch (e) {
      console.error(e);
      setResponseState({ reply: 'Something went wrong. Please try again.', source: 'offline', isScam: false });
    } finally {
      setIsProcessing(false);
    }
  };

  // When voice recognition finishes, process the transcript
  useEffect(() => {
    if (!listening && transcript && transcript !== lastProcessedRef.current) {
      processQuery(transcript);
    }
  }, [listening, transcript]);

  const handleClear = () => {
    setResponseState({ reply: '', source: null, isScam: false });
    setInputText('');
    lastProcessedRef.current = '';
  };

  const handleListenAgain = () => {
    if (responseState.reply) {
      speak(responseState.reply, lang);
    }
  };

  const handleManualSubmit = (e) => {
    e.preventDefault();
    if (inputText.trim()) {
      processQuery(inputText);
    }
  };

  return (
    <div className={`flex-1 flex flex-col items-center justify-start p-6 transition-colors duration-400 pb-28 overflow-y-auto ${listening ? 'bg-blue-100' : responseState.isScam ? 'bg-red-50' : 'bg-gray-50'}`}>
      <div className="w-full flex justify-between items-center mb-10 mt-2">
        <button onClick={() => navigate('/home')} className="p-4 bg-white rounded-full shadow-sm">
          <span className="text-3xl">⬅️</span>
        </button>
        {responseState.source && (
          <AISourceBadge source={responseState.source} />
        )}
      </div>

      <div className="flex-1 flex flex-col items-center justify-center w-full max-w-md">
        {/* Mic Button — Center of Screen */}
        {isSupported && !hasError && (
          <div className="flex flex-col items-center mb-8">
            <button 
              className={`relative flex items-center justify-center w-[140px] h-[140px] rounded-full mb-6 text-white shadow-xl transition-all active:scale-95 ${listening ? 'bg-red-600 scale-110' : 'bg-blue-600 hover:scale-105'}`} 
              onClick={listening ? stopListening : startListening}
            >
              {listening && <div className="absolute inset-0 rounded-full bg-red-400 animate-ping opacity-75"></div>}
              <span className="text-7xl drop-shadow-md">🎙️</span>
            </button>
            <h2 className="text-3xl font-extrabold text-gray-800 text-center">
              {listening ? getBilingualLabel('listening', 'Listening...') : getBilingualLabel('tapToSpeak', 'Tap to Ask')}
            </h2>
          </div>
        )}

        {/* Live transcript display */}
        {(interimTranscript || (listening && !interimTranscript)) && (
          <p className="text-2xl text-blue-800 font-medium italic mb-8 px-4 text-center">
            {interimTranscript || '...'}
          </p>
        )}

        {/* Response area */}
        {responseState.reply && (
          <div className="w-full mt-4 flex flex-col gap-4 animate-in fade-in slide-in-from-bottom-4">
            <div className={`w-full p-8 rounded-3xl shadow-md border-2 ${responseState.isScam ? 'bg-red-100 border-red-300' : 'bg-white border-blue-200'}`}>
              <p className={`text-[26px] font-bold leading-relaxed ${responseState.isScam ? 'text-red-900' : 'text-gray-800'}`}>
                {responseState.reply}
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mt-2">
              <button 
                onClick={handleListenAgain}
                className="py-5 px-4 bg-blue-100 hover:bg-blue-200 text-blue-900 rounded-2xl font-extrabold text-2xl shadow-sm flex items-center justify-center gap-2 transition-colors border-2 border-blue-300"
              >
                <span className="text-3xl">🔊</span> {getBilingualLabel('listenAgain', 'Listen')}
              </button>
              <button 
                onClick={handleClear}
                className="py-5 px-4 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-2xl font-extrabold text-2xl shadow-sm flex items-center justify-center gap-2 transition-colors border-2 border-gray-300"
              >
                <span className="text-3xl">✖️</span> {getBilingualLabel('clear', 'Clear')}
              </button>
            </div>
          </div>
        )}

        {/* Text input — secondary fallback */}
        {!listening && !responseState.reply && (
          <div className="w-full mt-auto px-2">
            <form onSubmit={handleManualSubmit} className="flex gap-2">
              <div className="relative flex-1">
                <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-3xl">⌨️</span>
                <input 
                  type="text" 
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder={getBilingualLabel('typeHere', 'Type here...')}
                  className="w-full pl-14 pr-4 py-4 rounded-2xl border-2 border-gray-300 shadow-sm focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-200 text-2xl h-[72px]"
                  disabled={isProcessing}
                />
              </div>
              <button 
                type="submit" 
                className="bg-blue-600 text-white px-6 rounded-2xl font-extrabold text-2xl shadow-md disabled:opacity-50 min-h-[72px]"
                disabled={isProcessing || !inputText.trim()}
              >
                {isProcessing ? '...' : getBilingualLabel('ask', 'Ask')}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
