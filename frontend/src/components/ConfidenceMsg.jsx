import React, { useEffect } from 'react';
import { useTTS } from '../hooks/useTTS';
import { useLanguage } from '../hooks/useLanguage';

export default function ConfidenceMsg({ type = 'safe', message }) {
  const { lang, t } = useLanguage();
  const { speak } = useTTS();

  const configs = {
    safe: {
      icon: '✅',
      color: 'bg-green-50 text-green-800 border-green-200',
      defaultMsg: t('confidence.safe') || 'You are safe. Your money is secure.'
    },
    processing: {
      icon: '⏳',
      color: 'bg-blue-50 text-blue-800 border-blue-200',
      defaultMsg: t('confidence.processing') || 'This is normal. Transactions take up to 30 minutes.'
    },
    verified: {
      icon: '🔒',
      color: 'bg-indigo-50 text-indigo-800 border-indigo-200',
      defaultMsg: t('confidence.verified') || 'Verified. This is a legitimate process.'
    }
  };

  const config = configs[type] || configs.safe;
  const displayMsg = message || config.defaultMsg;

  // Removed auto-speak on mount to prevent annoying the user

  return (
    <div className={`flex items-center gap-4 p-6 rounded-2xl border-4 shadow-sm ${config.color} animate-in fade-in slide-in-from-bottom-2`}>
      <span className="text-4xl drop-shadow-sm">{config.icon}</span>
      <p className="text-[22px] font-extrabold leading-snug">{displayMsg}</p>
    </div>
  );
}
