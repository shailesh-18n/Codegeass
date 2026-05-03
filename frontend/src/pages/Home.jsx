import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../hooks/useLanguage';
import { useTTS } from '../hooks/useTTS';
import VoiceButton from '../components/VoiceButton';
import TrustBadge from '../components/TrustBadge';
import scamRules from '../data/scam-rules.json';

export default function Home() {
  const { t, lang, setLang } = useLanguage();
  const navigate = useNavigate();
  const { speak } = useTTS();

  // Pick a random scam tip of the day
  const dailyTip = scamRules[0].tip[lang] || scamRules[0].tip['en'];

  const handleSpeakCard = (e, label) => {
    e.stopPropagation();
    speak(label, lang);
  };

  const [voices, setVoices] = React.useState('');
  React.useEffect(() => {
    const updateVoices = () => {
      const vList = window.speechSynthesis.getVoices().map(v => `${v.lang}: ${v.name}`).join(' | ');
      setVoices(vList || 'No voices loaded yet');
    };
    updateVoices();
    window.speechSynthesis.onvoiceschanged = updateVoices;
  }, []);

  const cycleLanguage = () => {
    const langs = ['en', 'hi', 'kn', 'te', 'ur'];
    const nextIndex = (langs.indexOf(lang) + 1) % langs.length;
    setLang(langs[nextIndex]);
  };

  const getBilingualLabel = (key, enLabel) => {
    const translated = t(`home.${key}`);
    if (lang === 'en' || !translated) return enLabel;
    return `${translated} (${enLabel})`;
  };

  return (
    <div className="flex-1 flex flex-col p-4 bg-gray-50 pb-28 relative min-h-screen overflow-y-auto">
      <header className="flex flex-col gap-4 mb-6 mt-2 sticky top-0 bg-gray-50 z-10 py-2">
        <div className="flex justify-between items-center w-full">
          <h1 className="text-3xl font-extrabold text-blue-900 drop-shadow-sm">TrustBank AI</h1>
          <TrustBadge />
        </div>
        <div className="w-full">
          <select 
            value={lang} 
            onChange={(e) => setLang(e.target.value)} 
            className="w-full bg-blue-100 text-blue-900 border-4 border-blue-300 rounded-2xl px-5 py-3 text-xl font-bold shadow-sm focus:outline-none focus:ring-4 focus:ring-blue-500 appearance-none active:scale-[0.98] transition-transform"
            aria-label="Change Language"
            style={{ backgroundImage: 'url("data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%231E3A8A%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E")', backgroundRepeat: 'no-repeat', backgroundPosition: 'right 1.5rem top 50%', backgroundSize: '1.2rem auto' }}
          >
            <option value="en">🌐 English</option>
            <option value="hi">🌐 हिंदी (Hindi)</option>
            <option value="kn">🌐 ಕನ್ನಡ (Kannada)</option>
            <option value="te">🌐 తెలుగు (Telugu)</option>
            <option value="ur">🌐 اردو (Urdu)</option>
          </select>
        </div>
      </header>

      <div className="flex flex-col items-center mb-8">
        <VoiceButton />
      </div>

      <div className="grid grid-cols-2 gap-4 mb-8">
        <ActionCard icon="📚" label={getBilingualLabel('learn', 'Learn')} onClick={() => navigate('/learn')} onSpeak={handleSpeakCard} bgColor="bg-blue-100" borderColor="border-blue-300" textColor="text-blue-900" />
        <ActionCard icon="📺" label={getBilingualLabel('video', 'Videos')} onClick={() => navigate('/tutorials')} onSpeak={handleSpeakCard} bgColor="bg-purple-100" borderColor="border-purple-300" textColor="text-purple-900" />
        <ActionCard icon="🛡️" label={getBilingualLabel('scam', 'Scam')} onClick={() => navigate('/scam-check')} onSpeak={handleSpeakCard} bgColor="bg-orange-100" borderColor="border-orange-300" textColor="text-orange-900" />
        <ActionCard icon="💬" label={getBilingualLabel('sms', 'SMS')} onClick={() => navigate('/transactions')} onSpeak={handleSpeakCard} bgColor="bg-teal-100" borderColor="border-teal-300" textColor="text-teal-900" />
        <ActionCard icon="🆔" label={getBilingualLabel('kyc', 'KYC')} onClick={() => navigate('/kyc')} onSpeak={handleSpeakCard} bgColor="bg-green-100" borderColor="border-green-300" textColor="text-green-900" />
        <ActionCard icon="🚨" label={getBilingualLabel('sos', 'SOS')} onClick={() => navigate('/emergency')} onSpeak={handleSpeakCard} bgColor="bg-red-100" borderColor="border-red-400" textColor="text-red-900" />
      </div>

      <div className="mb-6 p-6 bg-yellow-50 border-2 border-yellow-300 rounded-2xl shadow-sm relative">
        <h3 className="text-2xl font-bold text-yellow-900 mb-3 flex items-center gap-3">
          <span className="text-4xl">💡</span> {getBilingualLabel('tip', 'Tip')}
        </h3>
        <p className="text-yellow-900 text-2xl font-medium leading-snug pr-12">{dailyTip}</p>
        <button 
          onClick={(e) => handleSpeakCard(e, dailyTip)}
          className="absolute top-6 right-6 p-4 bg-yellow-200 hover:bg-yellow-300 rounded-full shadow-sm text-gray-800 active:scale-90 transition-transform"
          aria-label="Listen to Tip"
        >
          🔊
        </button>
      </div>

      <div id="tts-debug" className="w-full text-xs text-gray-500 break-words mt-4 p-2 bg-gray-200">
        TTS Voices: {voices}
      </div>
    </div>
  );
}

function ActionCard({ icon, label, onClick, onSpeak, bgColor = 'bg-white', borderColor = 'border-gray-200', textColor = 'text-gray-800' }) {
  return (
    <div className="relative">
      <button
        onClick={onClick}
        className={`w-full p-4 rounded-2xl border-4 ${bgColor} ${borderColor} shadow-sm flex flex-col items-center justify-center min-h-[140px] hover:shadow-md transition-all active:scale-95`}
        aria-label={label}
      >
        <span className="text-6xl mb-3 drop-shadow-sm">{icon}</span>
        <span className={`text-2xl font-extrabold text-center leading-tight ${textColor}`}>{label}</span>
      </button>
      <button 
        onClick={(e) => onSpeak(e, label)}
        className="absolute top-2 right-2 p-3 bg-white/70 hover:bg-white rounded-full shadow-sm text-gray-800 active:scale-90 transition-transform"
        aria-label={`Listen`}
      >
        🔊
      </button>
    </div>
  );
}
