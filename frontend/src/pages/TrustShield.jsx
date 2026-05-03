import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../hooks/useLanguage';
import { useTTS } from '../hooks/useTTS';

export default function TrustShield() {
  const { lang, t } = useLanguage();
  const navigate = useNavigate();
  const { speak } = useTTS();

  useEffect(() => {
    // Read the primary promise on load
    const msg = lang === 'hi' ? 'आपकी निजता सुरक्षित है। आपका डेटा आपके ही फोन में रहता है।' : 'Your Privacy is Protected. All your data stays on YOUR device.';
    speak(msg, lang);
  }, [lang, speak]);

  const handleDeleteData = () => {
    if (window.confirm("Are you sure? This will delete all your preferences and restart the app.")) {
      localStorage.clear();
      window.location.href = '/';
    }
  };

  const promises = [
    { text: "Your OTP is NEVER shared", icon: "🔒" },
    { text: "Voice is NEVER recorded", icon: "🎙️" },
    { text: "Data stays on YOUR phone", icon: "📱" },
    { text: "We follow RBI guidelines", icon: "🏦" }
  ];

  return (
    <div className="flex-1 flex flex-col bg-gray-50 pb-28 overflow-y-auto">
      <div className="bg-green-600 text-white p-6 shadow-md rounded-b-3xl relative">
        <button onClick={() => navigate('/home')} className="absolute top-6 left-6 p-4 bg-white/20 rounded-full text-2xl font-bold active:bg-white/30 transition-colors">
          ✕
        </button>
        <div className="flex flex-col items-center mt-4">
          <span className="text-[100px] mb-4 drop-shadow-lg">🛡️</span>
          <h1 className="text-4xl font-black text-center leading-tight">100% Safe <br/>& Secure</h1>
        </div>
      </div>

      <div className="p-6 flex-1 max-w-md mx-auto w-full flex flex-col gap-6">
        <div className="space-y-4 mb-4">
          {promises.map((promise, idx) => (
            <div key={idx} className="flex items-center gap-6 bg-white p-6 rounded-3xl shadow-md border-4 border-green-100 min-h-[120px]">
              <span className="text-5xl">{promise.icon}</span>
              <p className="text-gray-900 font-extrabold text-[26px] leading-snug">{promise.text}</p>
            </div>
          ))}
        </div>

        <button 
          onClick={() => navigate('/home')}
          className="w-full bg-green-600 hover:bg-green-700 text-white font-black py-6 rounded-3xl text-3xl shadow-xl active:scale-95 transition-transform flex items-center justify-center gap-4 mt-auto border-4 border-green-400"
        >
          <span>✅</span> I Understand
        </button>

        <button 
          onClick={handleDeleteData}
          className="w-full bg-red-100 text-red-800 font-bold py-4 rounded-2xl border-4 border-red-200 active:bg-red-200 transition-colors mt-4 text-xl"
        >
          🗑️ Delete All My Data
        </button>
      </div>
    </div>
  );
}
