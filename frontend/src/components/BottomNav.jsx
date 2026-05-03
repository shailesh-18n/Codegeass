import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useLanguage } from '../hooks/useLanguage';

export default function BottomNav() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();

  // Hide nav on onboarding
  if (location.pathname === '/') return null;

  const tabs = [
    { id: '/home', icon: '🏠', label: t('nav.home') || 'Home' },
    { id: '/voice', icon: '🎙️', label: t('nav.voice') || 'Voice' },
    { id: '/scam-check', icon: '🛡️', label: t('nav.scam') || 'Scam' },
    { id: '/learn', icon: '📖', label: t('nav.learn') || 'Learn' },
    { id: '/emergency', icon: '🆘', label: t('nav.sos') || 'SOS' }
  ];

  return (
    <nav className="absolute bottom-0 left-0 w-full h-[80px] bg-white border-t border-gray-200 flex justify-around items-center px-2 z-50 shadow-[0_-4px_10px_rgba(0,0,0,0.05)]">
      {tabs.map((tab) => {
        const isActive = location.pathname.startsWith(tab.id);
        return (
          <button
            key={tab.id}
            onClick={() => navigate(tab.id)}
            className={`flex flex-col items-center justify-center w-full h-full min-h-[60px] ${
              isActive ? 'text-primary border-t-4 border-primary' : 'text-gray-400 border-t-4 border-transparent'
            }`}
            aria-label={tab.label}
          >
            <span className={`text-[32px] ${isActive ? '' : 'opacity-60 grayscale'}`}>
              {tab.icon}
            </span>
            {/* The rule says nav labels are the ONE exception to 22px rule - they should be 12px */}
            <span className={`text-[12px] font-bold mt-1 ${isActive ? 'text-primary' : 'text-gray-500'}`} style={{ fontSize: '14px !important' }}>
              {tab.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
