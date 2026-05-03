import React from 'react';

export default function AISourceBadge({ source }) {
  if (!source) return null;

  if (source === 'gemini') {
    return (
      <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-900 text-lg font-bold px-4 py-2 rounded-2xl border-2 border-purple-300 shadow-sm">
        <span className="text-xl drop-shadow-sm">✨</span> AI Powered
      </div>
    );
  }

  return (
    <div className="inline-flex items-center gap-2 bg-gray-100 text-gray-800 text-lg font-bold px-4 py-2 rounded-2xl border-2 border-gray-300 shadow-sm">
      <span className="text-xl drop-shadow-sm">🔒</span> Offline Mode
    </div>
  );
}
