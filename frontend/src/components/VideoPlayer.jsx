import React, { useState, useRef, useEffect } from 'react';

export default function VideoPlayer({ videoUrl, title, transcript, onClose }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const videoRef = useRef(null);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  useEffect(() => {
    // Autoplay when loaded
    if (videoRef.current) {
      videoRef.current.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    }
  }, []);

  return (
    <div className="fixed inset-0 z-50 bg-black/90 flex flex-col items-center justify-center p-4 animate-in fade-in zoom-in-95 duration-200">
      <div className="w-full max-w-3xl bg-gray-900 rounded-2xl overflow-hidden shadow-2xl relative">
        <div className="flex justify-between items-center p-4 bg-gray-800">
          <h2 className="text-white text-xl font-bold truncate pr-4">{title}</h2>
          <button onClick={onClose} className="text-white hover:text-red-400 p-2 bg-gray-700 rounded-full w-10 h-10 flex items-center justify-center">
            ✕
          </button>
        </div>

        {/* Video Area */}
        <div className="aspect-video bg-black relative" onClick={togglePlay}>
          <video 
            ref={videoRef}
            src={videoUrl}
            className="w-full h-full object-cover cursor-pointer"
            onEnded={() => setIsPlaying(false)}
            onPause={() => setIsPlaying(false)}
            onPlay={() => setIsPlaying(true)}
            controls
          />
        </div>

        {/* Controls Bar (Optional, since native controls are enabled above) */}
        <div className="p-4 bg-gray-800 flex justify-between items-center">
          <button 
            onClick={() => setShowTranscript(!showTranscript)}
            className="w-full py-3 bg-gray-700 text-white rounded-lg text-lg font-bold hover:bg-gray-600 border border-gray-600 shadow-md"
          >
            {showTranscript ? 'Hide Text Explanation' : 'Read Text Explanation'}
          </button>
        </div>

        {/* Transcript Panel */}
        {showTranscript && (
          <div className="p-6 bg-white max-h-64 overflow-y-auto">
            <h3 className="font-bold text-gray-800 mb-2">Text Explanation</h3>
            <p className="text-gray-600 whitespace-pre-line leading-relaxed text-lg">
              {transcript}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
