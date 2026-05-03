import { checkScam } from './scamEngine';
import { askGemini } from './geminiEngine';
import { routeVoiceCommand } from './voiceRouter';

// Glossary-based offline answers for common topics
import glossaryData from '../data/glossary.json';
import adviceData from '../data/advice.json';

function getOfflineGlossaryAnswer(topic, lang) {
  const entry = glossaryData.find(item => item.id === topic);
  if (entry) {
    const title = entry.title[lang] || entry.title['en'];
    const definition = entry.definition[lang] || entry.definition['en'];
    return `${title}: ${definition}`;
  }
  return null;
}

function getOfflineAdvice(topic, lang) {
  const entry = adviceData.find(item => item.id === topic);
  if (entry) {
    return entry.answer[lang] || entry.answer['en'];
  }
  return null;
}

export async function smartAnswer(userMessage, lang, isOnline, isSlowNetwork) {
  // 1. Always check for scams locally first (Zero Trust)
  const scamResult = checkScam(userMessage);
  if (scamResult.isScam) {
    return {
      source: 'offline',
      reply: scamResult.message,
      isScam: true,
      severity: scamResult.severity
    };
  }

  const route = routeVoiceCommand(userMessage);

  // 2. Handle emergencies immediately without AI delay
  if (route.action === 'EMERGENCY') {
    return {
      source: 'offline',
      reply: 'Opening Emergency Helplines.',
      action: route.action,
      isScam: false
    };
  }

  // 3. Use Gemini to its full extent to produce and explain outputs if online
  if (isOnline && !isSlowNetwork) {
    try {
      const reply = await askGemini(userMessage, lang);
      return {
        source: 'gemini',
        reply: reply,
        action: route.action, // Pass the intent along so UI can react if needed
        isScam: false
      };
    } catch (e) {
      console.warn('Gemini failed or timed out. Falling back to offline engine.', e);
    }
  }

  // 4. Fallback to Offline Rules Engine if Gemini fails or is offline
  if (route.action === 'ADVICE') {
    const adviceAnswer = getOfflineAdvice(route.params.topic, lang);
    if (adviceAnswer) {
      return {
        source: 'offline',
        reply: adviceAnswer,
        action: route.action,
        params: route.params,
        isScam: false
      };
    }
  }

  if (route.action === 'LEARN') {
    // Try to pull a real answer from the glossary
    const glossaryAnswer = getOfflineGlossaryAnswer(route.params.topic, lang);
    if (glossaryAnswer) {
      return {
        source: 'offline',
        reply: glossaryAnswer,
        action: route.action,
        params: route.params,
        isScam: false
      };
    }
    
    // Better fallback for "general" or unknown topics
    const fallbackReply = route.params.topic === 'general'
      ? (lang === 'hi' ? 'मैं बैंक गाइड खोल रहा हूँ। आप वहां पढ़ सकते हैं।' : 'Opening the Banking Guide for you. You can learn more there.')
      : `Opening the guide for ${route.params.topic}.`;

    return {
      source: 'offline',
      reply: fallbackReply,
      action: route.action,
      params: route.params,
      isScam: false
    };
  }

  if (route.action === 'SCAM_CHECK') {
    return {
      source: 'offline',
      reply: 'Opening the Scam Check tool for you.',
      action: route.action,
      isScam: false
    };
  }

  // UNKNOWN — give a helpful response instead of a confusing error
  return {
    source: 'offline',
    reply: isOnline
      ? 'I could not process that right now. Try asking about a banking topic like UPI, KYC, or Loans.'
      : 'I am offline right now. Try asking about a banking topic like UPI, FD, or EMI.',
    action: route.action,
    params: route.params,
    isScam: false
  };
}
