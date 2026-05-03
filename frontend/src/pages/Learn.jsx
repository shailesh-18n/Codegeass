import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../hooks/useLanguage';
import { useSpeech } from '../hooks/useSpeech';
import { useNetwork } from '../hooks/useNetwork';
import GlossaryCard from '../components/GlossaryCard';
import VideoPlayer from '../components/VideoPlayer';
import glossaryData from '../data/glossary.json';

export default function Learn() {
  const { lang, t } = useLanguage();
  const navigate = useNavigate();
  const { isOnline } = useNetwork();
  const { transcript, startListening, listening } = useSpeech(lang);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeVideo, setActiveVideo] = useState(null);
  const [showTranscriptFor, setShowTranscriptFor] = useState(null);

  useEffect(() => {
    if (transcript) {
      setSearchTerm(transcript);
    }
  }, [transcript]);

  const extractKeywords = (input) => {
    const fillerWords = new Set(['what', 'is', 'the', 'how', 'explain', 'tell', 'me', 'kya', 'hai', 'kaise', 'batao']);
    return input.toLowerCase().split(/\s+/).filter(w => w.length > 1 && !fillerWords.has(w));
  };

  const filteredGlossary = useMemo(() => {
    if (!searchTerm.trim()) return glossaryData;
    const keywords = extractKeywords(searchTerm);
    if (keywords.length === 0) return glossaryData;

    return glossaryData.filter(item => {
      const id = item.id.toLowerCase();
      const titles = Object.values(item.title).map(t => t.toLowerCase());
      return keywords.some(kw => id.includes(kw) || titles.some(title => title.includes(kw)));
    });
  }, [searchTerm]);

  const tutorials = [
    {
      id: 'open_account',
      title: { en: 'Open Bank Account', hi: 'खाता खोलें' },
      duration: '0:15',
      thumbnail: '🏦',
      videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
      transcript: { en: "1. Choose a bank. 2. Visit branch with Aadhaar. 3. Fill form.", hi: "1. बैंक चुनें। 2. आधार के साथ शाखा जाएं। 3. फॉर्म भरें।" }
    },
    {
      id: 'setup_upi',
      title: { en: 'Set Up UPI', hi: 'UPI सेट करें' },
      duration: '0:15',
      thumbnail: '📱',
      videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
      transcript: { en: "Download BHIM or PhonePe. Verify mobile. Create 4-digit PIN.", hi: "BHIM या PhonePe डाउनलोड करें। मोबाइल वेरीफाई करें। PIN बनाएं।" }
    }
  ];

  return (
    <div className="flex-1 flex flex-col bg-gray-50 pb-28 overflow-y-auto">
      {activeVideo && (
        <VideoPlayer 
          videoUrl={activeVideo.videoUrl}
          title={activeVideo.title[lang] || activeVideo.title['en']} 
          transcript={activeVideo.transcript[lang] || activeVideo.transcript['en']}
          onClose={() => setActiveVideo(null)} 
        />
      )}

      <div className="bg-blue-600 text-white p-6 shadow-md rounded-b-3xl relative">
        <button onClick={() => navigate('/home')} className="absolute top-6 left-6 p-4 bg-white/20 rounded-full text-2xl font-bold active:bg-white/30 transition-colors">
          ✕
        </button>
        <h1 className="text-4xl font-extrabold text-center mt-4">{t('learn.title') || 'Banking Guide'}</h1>
        
        <div className="mt-6 flex gap-3 w-full">
          <input 
            type="text" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search..."
            className="flex-1 px-6 py-4 rounded-2xl text-gray-800 focus:outline-none focus:ring-4 focus:ring-blue-300 shadow-inner text-2xl h-[72px]"
          />
          <button 
            onClick={startListening}
            className={`w-[72px] h-[72px] flex items-center justify-center rounded-2xl shadow-md transition-all border-4 ${listening ? 'bg-red-500 border-red-300 animate-pulse text-white' : 'bg-white border-white text-blue-600 active:scale-95'}`}
          >
            <span className="text-4xl">🎙️</span>
          </button>
        </div>
      </div>

      <div className="p-6 mt-2 max-w-md mx-auto w-full flex flex-col gap-8">
        <div>
          <h2 className="text-3xl font-extrabold text-blue-900 mb-6 flex items-center gap-3">
            <span>📖</span> Glossary
          </h2>
          <div className="grid grid-cols-4 gap-3">
            {filteredGlossary.length > 0 ? (
              filteredGlossary.map((term) => (
                <GlossaryCard key={term.id} term={term} />
              ))
            ) : (
              <div className="col-span-4 text-center py-10 bg-white rounded-2xl border-4 border-gray-200">
                <span className="text-4xl">🔍</span>
                <p className="text-2xl font-bold text-gray-500 mt-4">Not found</p>
              </div>
            )}
          </div>
        </div>

        <div>
          <h2 className="text-3xl font-extrabold text-blue-900 mb-6 flex items-center gap-3">
            <span>📺</span> Video Guides
          </h2>
          <div className="flex flex-col gap-4">
            {tutorials.map((tut) => (
              <div key={tut.id} className="w-full bg-white rounded-3xl shadow-sm border-4 border-blue-100 overflow-hidden">
                <div 
                  onClick={() => isOnline && setActiveVideo(tut)}
                  className={`relative w-full h-[160px] bg-gray-200 flex items-center justify-center ${isOnline ? 'cursor-pointer active:opacity-80' : 'opacity-70 grayscale'}`}
                >
                  <span className="text-[80px] drop-shadow-lg">{tut.thumbnail}</span>
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                    <span className="text-white text-6xl drop-shadow-xl">▶️</span>
                  </div>
                  <span className="absolute bottom-3 right-3 bg-black/80 text-white px-3 py-1 rounded-lg font-bold text-lg">
                    {tut.duration}
                  </span>
                </div>
                
                <div className="p-4 flex flex-col gap-3">
                  <h3 className="text-2xl font-extrabold text-gray-800 leading-tight">
                    {lang === 'en' || !tut.title[lang] || tut.title[lang] === tut.title['en'] 
                      ? (tut.title[lang] || tut.title['en'])
                      : `${tut.title[lang]} (${tut.title['en']})`}
                  </h3>

                  {!isOnline && (
                    <button 
                      onClick={() => setShowTranscriptFor(showTranscriptFor === tut.id ? null : tut.id)}
                      className="w-full bg-blue-100 text-blue-900 py-4 rounded-xl font-bold text-2xl mt-2 border-2 border-blue-300 flex justify-center items-center gap-2 active:scale-95 transition-transform"
                    >
                      <span>📄</span> Read Instead
                    </button>
                  )}

                  {showTranscriptFor === tut.id && !isOnline && (
                    <div className="bg-yellow-50 border-2 border-yellow-200 p-4 rounded-xl mt-2 animate-in fade-in">
                      <p className="text-xl font-bold text-gray-800 leading-relaxed">
                        {tut.transcript[lang] || tut.transcript['en']}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
