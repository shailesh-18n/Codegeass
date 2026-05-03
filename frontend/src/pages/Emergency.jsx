import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../hooks/useLanguage';
import { useTTS } from '../hooks/useTTS';
import emergencyData from '../data/emergency.json';

export default function Emergency() {
  const { lang } = useLanguage();
  const navigate = useNavigate();
  const { speak } = useTTS();
  
  const [selectedScenario, setSelectedScenario] = useState(null);

  const handleScenarioSelect = (scenario) => {
    setSelectedScenario(scenario);
    const title = scenario.title[lang] || scenario.title['en'];
    const firstStep = scenario.steps[0][lang] || scenario.steps[0]['en'];
    speak(`${title}. ${firstStep}`, lang);
  };

  if (selectedScenario) {
    return (
      <div className="fixed inset-0 z-[100] flex flex-col items-center justify-start p-6 bg-red-600 text-white animate-in fade-in overflow-y-auto pb-28">
        <div className="w-full max-w-md pt-4">
          <button onClick={() => setSelectedScenario(null)} className="mb-8 p-4 bg-red-800 rounded-2xl font-bold flex items-center gap-3 text-2xl w-full active:scale-95 transition-transform">
            <span className="text-3xl">⬅️</span> Back to Scenarios
          </button>
          
          <h1 className="text-5xl font-black mb-8 leading-tight drop-shadow-md text-center">
            <span className="block text-7xl mb-4">{selectedScenario.icon}</span>
            {selectedScenario.title[lang] || selectedScenario.title['en']}
          </h1>

          <div className="bg-white text-gray-900 rounded-3xl p-8 mb-8 shadow-2xl">
            <h2 className="text-2xl font-black text-red-600 mb-6 uppercase tracking-wider text-center">Follow these steps:</h2>
            <div className="space-y-6">
              {selectedScenario.steps.slice(0, 3).map((stepObj, idx) => (
                <div key={idx} className="flex gap-4 items-start">
                  <span className="text-4xl">{['1️⃣', '2️⃣', '3️⃣'][idx]}</span>
                  <span className="text-[26px] font-bold leading-snug">
                    {stepObj[lang] || stepObj['en']}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {emergencyData.helplines.map((hl, idx) => (
              <a 
                key={idx} 
                href={`tel:${hl.number}`} 
                className="w-full block bg-black py-6 rounded-3xl font-extrabold text-3xl text-center shadow-xl active:scale-95 transition-transform border-4 border-gray-800"
              >
                <span className="block text-2xl text-gray-300 mb-1">📞 Call {hl.name}</span>
                <span className="text-white text-[44px] tracking-widest">{hl.number}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-gray-50 pb-28 overflow-y-auto">
      <div className="bg-red-600 text-white p-6 shadow-md rounded-b-3xl relative">
        <button onClick={() => navigate('/home')} className="absolute top-6 left-6 p-4 bg-white/20 rounded-full text-2xl font-bold active:bg-white/30 transition-colors">
          ✕
        </button>
        <h1 className="text-4xl font-extrabold text-center mt-4">SOS Help</h1>
        <p className="text-red-100 text-2xl font-medium text-center mt-2 leading-snug">
          Tap on what went wrong.
        </p>
      </div>

      <div className="p-6 mt-4 flex-1 max-w-md mx-auto w-full flex flex-col gap-6">
        {emergencyData.scenarios.map(scenario => (
          <button 
            key={scenario.id}
            onClick={() => handleScenarioSelect(scenario)}
            className="flex items-center gap-6 bg-white p-8 rounded-3xl shadow-md border-4 border-red-200 hover:border-red-400 active:bg-red-50 transition-colors text-left w-full active:scale-95 transition-transform"
          >
            <span className="text-[64px] drop-shadow-sm">{scenario.icon}</span>
            <span className="text-3xl font-extrabold text-gray-800 leading-tight">
              {scenario.title[lang] || scenario.title['en']}
            </span>
          </button>
        ))}

        <div className="mt-8 bg-black rounded-3xl p-8 text-center shadow-2xl">
          <h2 className="text-3xl font-black text-white mb-2">Cyber Police</h2>
          <p className="text-red-400 text-xl font-bold mb-6">Report fraud immediately</p>
          <a href="tel:1930" className="bg-red-600 text-white py-6 px-8 rounded-2xl font-black text-[44px] shadow-lg inline-flex items-center gap-4 w-full justify-center active:scale-95 transition-transform">
            <span>📞</span> 1930
          </a>
        </div>
      </div>
    </div>
  );
}
