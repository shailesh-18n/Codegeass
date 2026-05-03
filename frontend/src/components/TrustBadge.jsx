import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function TrustBadge() {
  const navigate = useNavigate();

  return (
    <button 
      onClick={() => navigate('/trust-shield')}
      className="flex items-center gap-3 bg-green-50 border-4 border-green-200 text-green-800 px-6 py-3 rounded-full text-xl font-black shadow-md hover:bg-green-100 transition-colors active:scale-95"
      aria-label="Privacy and Security Info"
    >
      <span className="text-3xl drop-shadow-sm">🛡️</span>
      <span className="uppercase tracking-wide">100% Secure</span>
    </button>
  );
}
