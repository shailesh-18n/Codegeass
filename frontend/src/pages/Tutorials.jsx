import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../hooks/useLanguage';
import VideoPlayer from '../components/VideoPlayer';

export default function Tutorials() {
  const { lang, t } = useLanguage();
  const navigate = useNavigate();
  const [activeVideo, setActiveVideo] = useState(null);

  const tutorials = [
    {
      id: 'open_account',
      title: {
        en: 'How to Open a Bank Account',
        hi: 'बैंक खाता कैसे खोलें',
        kn: 'ಬ್ಯಾಂಕ್ ಖಾತೆ ತೆರೆಯುವುದು ಹೇಗೆ',
        te: 'బ్యాంక్ ఖాతా ఎలా తెరవాలి',
        ur: 'بینک اکاؤنٹ کیسے کھولیں'
      },
      duration: '0:15',
      thumbnail: '🏦',
      videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
      transcript: {
        en: "Step 1: Choose a bank.\nStep 2: Visit the branch with your Aadhaar and PAN card.\nStep 3: Fill out the account opening form.\nStep 4: Deposit the minimum balance. Your account will be active within 24 hours.",
        hi: "चरण 1: एक बैंक चुनें।\nचरण 2: अपने आधार और पैन कार्ड के साथ शाखा में जाएं।\nचरण 3: खाता खोलने का फॉर्म भरें।\nचरण 4: न्यूनतम शेष राशि जमा करें। आपका खाता 24 घंटे के भीतर सक्रिय हो जाएगा।"
      }
    },
    {
      id: 'setup_upi',
      title: {
        en: 'How to Set Up UPI',
        hi: 'UPI कैसे सेट करें',
        kn: 'UPI ಸೆಟಪ್ ಮಾಡುವುದು ಹೇಗೆ',
        te: 'UPI ఎలా సెటప్ చేయాలి',
        ur: 'UPI کیسے ترتیب دیں'
      },
      duration: '0:15',
      thumbnail: '📱',
      videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
      transcript: {
        en: "Download a UPI app like BHIM or PhonePe. Verify your mobile number linked to your bank account. Select your bank from the list. Create a secure 4 or 6 digit UPI PIN.",
        hi: "BHIM या PhonePe जैसा UPI ऐप डाउनलोड करें। अपने बैंक खाते से जुड़े मोबाइल नंबर को सत्यापित करें। सूची से अपना बैंक चुनें। 4 या 6 अंकों का सुरक्षित UPI पिन बनाएं।"
      }
    },
    {
      id: 'avoid_scams',
      title: {
        en: 'How to Avoid Bank Scams',
        hi: 'बैंक घोटालों से कैसे बचें',
        kn: 'ಬ್ಯಾಂಕ್ ವಂಚನೆಗಳನ್ನು ತಡೆಯುವುದು ಹೇಗೆ',
        te: 'బ్యాంక్ మోసాలను ఎలా నివారించాలి',
        ur: 'بینک فراڈ سے کیسے بچیں'
      },
      duration: '0:15',
      thumbnail: '🛡️',
      videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
      transcript: {
        en: "Never share your OTP, PIN, or CVV with anyone, even if they claim to be from the bank. Do not click on unknown links in SMS. Always check the sender ID.",
        hi: "अपना OTP, PIN या CVV कभी किसी के साथ साझा न करें, भले ही वे बैंक से होने का दावा करें। SMS में अज्ञात लिंक पर क्लिक न करें। हमेशा प्रेषक आईडी की जांच करें।"
      }
    }
  ];

  return (
    <div className="flex-1 flex flex-col bg-gray-50 pb-20">
      {activeVideo && (
        <VideoPlayer 
          videoUrl={activeVideo.videoUrl}
          title={activeVideo.title[lang] || activeVideo.title['en']} 
          transcript={activeVideo.transcript[lang] || activeVideo.transcript['en']}
          onClose={() => setActiveVideo(null)} 
        />
      )}

      <div className="bg-purple-600 text-white p-6 shadow-md rounded-b-3xl relative">
        <button onClick={() => navigate('/home')} className="absolute top-6 left-6 p-2 bg-white/20 rounded-full">
          ✕
        </button>
        <h1 className="text-3xl font-bold text-center mt-2">Video Guides</h1>
        <p className="text-purple-100 text-lg text-center mt-2">
          Learn banking step by step
        </p>
      </div>

      <div className="p-4 mt-6 flex-1 max-w-md mx-auto w-full space-y-4">
        {tutorials.map((tut) => (
          <button 
            key={tut.id}
            onClick={() => setActiveVideo(tut)}
            className="w-full flex items-center bg-white p-4 rounded-2xl shadow-sm border border-gray-100 hover:border-purple-300 active:bg-purple-50 transition-colors text-left group"
          >
            <div className="w-20 h-20 bg-gray-100 rounded-xl flex items-center justify-center text-4xl relative overflow-hidden group-hover:scale-105 transition-transform">
              {tut.thumbnail}
              <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                <span className="text-white text-xl drop-shadow-md">▶</span>
              </div>
            </div>
            <div className="ml-4 flex-1">
              <h2 className="text-xl font-bold text-gray-800 line-clamp-2">
                {tut.title[lang] || tut.title['en']}
              </h2>
              <span className="text-gray-500 text-sm mt-1 block">
                ⏱ {tut.duration}
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
