import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../hooks/useLanguage';
import { useTTS } from '../hooks/useTTS';
import LanguageSelector from '../components/LanguageSelector';
import PersonaCard from '../components/PersonaCard';

export default function Onboarding() {
  const { lang, setLang, userType, setUserType, t } = useLanguage();
  const navigate = useNavigate();
  const { speak } = useTTS();

  const handleContinue = () => {
    localStorage.setItem('has_completed_onboarding', 'true');
    navigate('/home');
  };

  const handleListen = () => {
    const text = t('onboarding.title') + ". " + t('onboarding.pickLang') + ". " + t('onboarding.pickType');
    speak(text, lang);
  };

  return (
    <div className="flex-1 flex flex-col p-6 overflow-y-auto pb-20 bg-gray-50">
      <div className="flex justify-between items-center mt-6 mb-6">
        <h1 className="text-4xl font-extrabold text-blue-900">{t('onboarding.title') || 'Welcome'}</h1>
        <button 
          onClick={handleListen}
          className="p-4 bg-blue-100 hover:bg-blue-200 rounded-full shadow-sm text-blue-800 active:scale-90 transition-transform flex items-center gap-2"
          aria-label="Listen to instructions"
        >
          <span className="text-2xl">🔊</span>
          <span className="font-bold hidden sm:inline">Listen</span>
        </button>
      </div>
      
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-4 text-gray-800 flex items-center gap-3">
          <span className="text-3xl">🗣️</span> {t('onboarding.pickLang')}
        </h2>
        <LanguageSelector selected={lang} onSelect={setLang} />
      </div>

      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-4 text-gray-800 flex items-center gap-3">
          <span className="text-3xl">👤</span> {t('onboarding.pickType')}
        </h2>
        <div className="grid grid-cols-2 gap-4">
          <PersonaCard type="Beginner" icon="👤" selected={userType} onSelect={setUserType} />
          <PersonaCard type="Elderly" icon="👴" selected={userType} onSelect={setUserType} />
          <PersonaCard type="Farmer" icon="👨‍🌾" selected={userType} onSelect={setUserType} />
          <PersonaCard type="Student" icon="🧑‍🎓" selected={userType} onSelect={setUserType} />
        </div>
      </div>

      <div className="mt-auto mb-4 flex justify-center gap-3">
        <div className="w-4 h-4 rounded-full bg-blue-600"></div>
        <div className="w-4 h-4 rounded-full bg-gray-300"></div>
      </div>

      <button
        onClick={handleContinue}
        className="w-full bg-green-600 hover:bg-green-700 text-white py-6 rounded-2xl text-2xl font-extrabold shadow-lg active:scale-95 transition-transform flex items-center justify-center gap-3"
      >
        <span>{t('onboarding.continue') || 'Continue'}</span>
        <span className="text-3xl">➡️</span>
      </button>
    </div>
  );
}
