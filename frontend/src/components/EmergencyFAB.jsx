import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

export default function EmergencyFAB() {
  const navigate = useNavigate();
  const location = useLocation();

  // Don't show the FAB on the emergency page itself or onboarding
  if (location.pathname === '/emergency' || location.pathname === '/') return null;

  return (
    <button 
      onClick={() => navigate('/emergency')}
      className="fixed bottom-[110px] right-6 w-[80px] h-[80px] bg-red-600 text-white rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.3)] flex flex-col items-center justify-center font-black z-[90] focus:outline-none focus:ring-4 focus:ring-red-300 border-4 border-red-300"
      aria-label="Emergency Help"
    >
      <span className="text-[32px] drop-shadow-sm leading-none mt-1">🆘</span>
      <span className="text-sm font-bold tracking-widest uppercase">SOS</span>
    </button>
  );
}
