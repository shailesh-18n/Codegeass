import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../hooks/useLanguage';
import { useSpeech } from '../hooks/useSpeech';
import { useTTS } from '../hooks/useTTS';
import { useNetwork } from '../hooks/useNetwork';
import { explainTransaction } from '../engine/txExplainer';
import AISourceBadge from '../components/AISourceBadge';

export default function Transactions() {
  const { lang, t } = useLanguage();
  const navigate = useNavigate();
  const { isOnline, isSlowNetwork } = useNetwork();
  const { transcript, listening, startListening, stopListening, isSupported, hasError } = useSpeech(lang);
  const { speak } = useTTS();

  const getBilingualLabel = (key, enLabel) => {
    const translated = t(`ui.${key}`);
    if (lang === 'en' || !translated || translated === enLabel) return enLabel;
    return `${translated} (${enLabel})`;
  };

  const [inputText, setInputText] = useState('');
  const [result, setResult] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);

  React.useEffect(() => {
    if (transcript && listening) {
      setInputText(transcript);
    }
  }, [transcript, listening]);

  const handleExplain = async () => {
    if (!inputText.trim()) return;
    setIsProcessing(true);
    setResult(null);

    const res = await explainTransaction(inputText, lang, isOnline, isSlowNetwork);
    setResult(res);
    setIsProcessing(false);
    
    // Read the explanation aloud
    if (res && res.summary) {
      let voiceMsg = res.summary;
      if (res.amount && res.amount !== '---' && res.amount !== 'Unknown amount') {
        const actionStr = (res.summary.toLowerCase().includes('deduct') || res.summary.toLowerCase().includes('debit')) ? 'debited' : 'credited';
        voiceMsg = `Amount ${res.amount} has been ${actionStr}. ` + res.summary;
      }
      speak(voiceMsg, lang);
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-gray-50 pb-28 overflow-y-auto">
      <div className="bg-indigo-600 text-white p-6 shadow-md rounded-b-3xl">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-4xl font-extrabold flex items-center gap-3">
            <span>💬</span> {getBilingualLabel('smsTitle', 'SMS Explainer')}
          </h1>
          <button onClick={() => navigate('/home')} className="p-4 bg-white/20 hover:bg-white/30 rounded-full text-2xl font-bold">
            ✕
          </button>
        </div>
        <p className="text-indigo-100 text-2xl font-medium mt-2 leading-snug">
          {getBilingualLabel('smsDesc', 'Read or paste your bank SMS to understand it.')}
        </p>
      </div>

      <div className="p-6 flex-1 flex flex-col items-center gap-8 max-w-md mx-auto w-full mt-4">
        {/* Primary Voice Input */}
        {isSupported && !hasError && (
          <div className="flex flex-col items-center w-full">
            <button 
              onClick={listening ? stopListening : startListening}
              className={`flex items-center justify-center w-[160px] h-[160px] rounded-full shadow-2xl transition-all active:scale-95 border-8 ${listening ? 'bg-red-600 border-red-300 scale-110 animate-pulse' : 'bg-indigo-600 border-indigo-200 hover:scale-105'}`}
            >
              <span className="text-[80px] drop-shadow-md">🎙️</span>
            </button>
            <h2 className="text-3xl font-bold text-gray-800 mt-6 text-center">
              {listening ? getBilingualLabel('listening', 'Listening...') : getBilingualLabel('speakSms', 'Speak your SMS')}
            </h2>
            {listening && transcript && (
              <p className="text-2xl text-indigo-800 font-medium italic mt-4 text-center px-4">"{transcript}"</p>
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
              placeholder={getBilingualLabel('pasteSms', 'Paste bank SMS here...')}
              className="w-full min-h-[100px] pl-16 pr-4 py-6 rounded-2xl border-2 border-gray-300 shadow-sm focus:ring-4 focus:ring-indigo-300 focus:outline-none text-2xl resize-none font-medium text-gray-800"
            />
          </div>
        </div>

        <button 
          onClick={handleExplain}
          disabled={!inputText.trim() || isProcessing}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-[28px] font-extrabold h-[80px] rounded-2xl shadow-xl disabled:opacity-50 active:scale-95 transition-transform flex items-center justify-center gap-4"
        >
          <span>🔍</span> {isProcessing ? getBilingualLabel('reading', 'Reading...') : getBilingualLabel('explainSms', 'Explain SMS')}
        </button>

        {result && (
          <div className="mt-4 w-full p-8 bg-white border-4 border-gray-200 rounded-3xl shadow-xl animate-in fade-in slide-in-from-bottom-4">
            <div className="flex justify-between items-start mb-6">
              <span className={`px-6 py-2 rounded-full text-xl font-extrabold tracking-wide uppercase shadow-sm ${result.status === 'SUCCESS' ? 'bg-green-100 text-green-800 border-2 border-green-300' : result.status === 'FAILED' ? 'bg-red-100 text-red-800 border-2 border-red-300' : 'bg-yellow-100 text-yellow-800 border-2 border-yellow-300'}`}>
                {result.status === 'SUCCESS' ? `🟢 ${getBilingualLabel('success', 'Success')}` : result.status === 'FAILED' ? `🔴 ${getBilingualLabel('failed', 'Failed')}` : `🟡 ${getBilingualLabel('pending', 'Pending')}`}
              </span>
              <AISourceBadge source={result.source} />
            </div>

            <div className="text-[48px] font-black text-gray-900 mb-6 flex items-center gap-2">
              <span className="text-gray-500">₹</span> {result.amount.replace(/[^0-9.]/g, '') || result.amount}
            </div>

            <p className="text-[24px] text-gray-800 font-bold mb-8 leading-relaxed">
              {result.summary}
            </p>

            <div className="bg-blue-50 border-2 border-blue-200 rounded-2xl p-6">
              <span className="font-extrabold text-blue-900 text-[26px] block mb-4 flex items-center gap-2">
                <span>📌</span> {getBilingualLabel('nextSteps', 'Next Steps:')}
              </span>
              <div className="flex flex-col gap-4">
                {result.nextSteps.split('.').map(s => s.trim()).filter(s => s.length > 0).slice(0, 3).map((step, idx) => (
                  <div key={idx} className="flex gap-4 items-start">
                    <span className="text-3xl">{['1️⃣', '2️⃣', '3️⃣'][idx]}</span>
                    <span className="text-[22px] text-blue-900 font-medium leading-tight">{step}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
