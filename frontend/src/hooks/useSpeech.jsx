import { useState, useEffect, useRef } from 'react';

export function useSpeech(lang) {
  const [transcript, setTranscript] = useState('');
  const [interimTranscript, setInterimTranscript] = useState('');
  const [listening, setListening] = useState(false);
  const [isSupported, setIsSupported] = useState(true);
  const [hasError, setHasError] = useState(false);
  const recognitionRef = useRef(null);

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = lang === 'en' ? 'en-IN' : (lang === 'hi' ? 'hi-IN' : (lang === 'kn' ? 'kn-IN' : (lang === 'te' ? 'te-IN' : 'ur-IN')));

      recognition.onresult = (event) => {
        let final = '';
        let interim = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            final += event.results[i][0].transcript;
          } else {
            interim += event.results[i][0].transcript;
          }
        }
        if (final) setTranscript(final);
        setInterimTranscript(interim);
      };

      recognition.onerror = (event) => {
        console.error("Speech recognition error", event.error);
        if (event.error === 'network' || event.error === 'not-allowed') {
          setHasError(true);
        }
        setListening(false);
      };

      recognition.onend = () => {
        setListening(false);
      };

      recognitionRef.current = recognition;
    } else {
      setIsSupported(false);
    }
  }, [lang]);

  const startListening = () => {
    if (recognitionRef.current) {
      try {
        setTranscript('');
        setInterimTranscript('');
        setHasError(false);
        recognitionRef.current.start();
        setListening(true);
      } catch (e) {
        console.error("Failed to start listening", e);
        setHasError(true);
        setListening(false);
      }
    } else {
      setHasError(true);
    }
  };

  const stopListening = () => {
    if (recognitionRef.current && listening) {
      recognitionRef.current.stop();
      setListening(false);
    }
  };

  const resetTranscript = () => {
    setTranscript('');
    setInterimTranscript('');
  };
  
  // Also expose a manual way to set transcript for text fallback
  const setManualTranscript = (text) => {
    setTranscript(text);
  };

  return { 
    transcript, 
    interimTranscript, 
    listening, 
    startListening, 
    stopListening, 
    resetTranscript,
    isSupported,
    hasError,
    setManualTranscript
  };
}
