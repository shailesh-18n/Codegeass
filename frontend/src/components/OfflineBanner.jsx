import React from 'react';
import { useNetwork } from '../hooks/useNetwork';

export default function OfflineBanner() {
  const { isOnline } = useNetwork();

  if (isOnline) return null;

  return (
    <div className="bg-yellow-400 text-yellow-900 px-6 py-4 text-center text-xl font-extrabold sticky top-0 z-[100] shadow-md border-b-4 border-yellow-500 animate-in slide-in-from-top-4 flex items-center justify-center gap-3 w-full">
      <span className="text-3xl">📶</span>
      <span>You are Offline. Educational content still works!</span>
    </div>
  );
}
