import { useState } from 'react';

export function useTTS() {
  const [speaking, setSpeaking] = useState(false);

  const speak = (text, lang) => {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);

    let langCode = 'en-IN';
    if (lang === 'hi') langCode = 'hi-IN';
    else if (lang === 'kn') langCode = 'kn-IN';
    else if (lang === 'te') langCode = 'te-IN';
    else if (lang === 'ur') langCode = 'ur-IN';

    utterance.lang = langCode;

    // Explicitly try to find a matching voice (solves issues where browser defaults to English for regional text)
    const voices = window.speechSynthesis.getVoices();
    let selectedVoice = voices.find(v => v.lang === langCode || v.lang.replace('_', '-').startsWith(langCode));
    
    // Fallback: search by language name if code matching fails
    if (!selectedVoice) {
      const langNames = { 'hi': 'hindi', 'kn': 'kannada', 'te': 'telugu', 'ur': 'urdu' };
      if (langNames[lang]) {
        selectedVoice = voices.find(v => v.name.toLowerCase().includes(langNames[lang]));
      }
    }

    const playFallback = () => {
      const safeText = text.substring(0, 200); 
      const audioUrl = `https://translate.googleapis.com/translate_tts?ie=UTF-8&tl=${lang}&client=gtx&q=${encodeURIComponent(safeText)}`;
      const audio = new Audio(audioUrl);
      
      audio.onplay = () => setSpeaking(true);
      audio.onended = () => setSpeaking(false);
      audio.onerror = (e) => {
        console.warn("Cloud TTS Fallback Error:", e);
        setSpeaking(false);
      };
      
      window.__currentFallbackAudio = audio;
      audio.play().catch(err => {
        console.error("Audio playback blocked:", err);
        setSpeaking(false);
      });
    };

    if (selectedVoice) {
      utterance.voice = selectedVoice;
      utterance.onstart = () => setSpeaking(true);
      utterance.onend = () => setSpeaking(false);
      utterance.onerror = (e) => {
        console.warn("Native TTS Error:", e);
        // If native voice fails for any reason, try fallback immediately
        playFallback();
      };
      window.speechSynthesis.speak(utterance);
      
      // On some broken Windows setups, the speech engine hangs and never fires onstart/onend.
      // We set a safety timeout: if it hasn't started speaking in 1 second, force fallback.
      setTimeout(() => {
        if (!speaking && window.speechSynthesis.speaking === false) {
           console.warn("Native TTS hung. Forcing fallback.");
           window.speechSynthesis.cancel();
           playFallback();
        }
      }, 1000);
      
    } else {
      playFallback();
    }
  };

  const cancel = () => {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    if (window.__currentFallbackAudio) {
      window.__currentFallbackAudio.pause();
      window.__currentFallbackAudio = null;
    }
    setSpeaking(false);
  };

  return { speak, cancel, speaking };
}
