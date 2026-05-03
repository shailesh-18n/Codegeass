import templates from '../data/tx-templates.json';
import { askGemini } from './geminiEngine';

export async function explainTransaction(smsText, lang, isOnline, isSlowNetwork) {
  if (!smsText) return null;

  // 1. Try Gemini AI if online
  if (isOnline && !isSlowNetwork) {
    try {
      const prompt = `You are a helpful assistant for Indian banking users who don't understand complex English.
Analyze this SMS and explain it simply in the language code '${lang}' (e.g. 'en' for English, 'hi' for Hindi).
Extract the amount, whether it's a debit or credit, and any next steps if it looks suspicious.
Format your output EXACTLY as this JSON, with NO markdown code blocks, just raw JSON:
{
  "summary": "Short plain explanation of what happened",
  "status": "SUCCESS or FAILED or PENDING",
  "amount": "The amount involved, e.g. ₹500",
  "nextSteps": "What should the user do next, if anything?"
}
SMS: "${smsText}"`;

      const response = await askGemini(prompt, 'en'); // Ask to return JSON
      // Clean up markdown if any
      const cleaned = response.replace(/```json/g, '').replace(/```/g, '').trim();
      const aiResult = JSON.parse(cleaned);
      
      return {
        source: 'ai',
        ...aiResult,
        rawSms: smsText
      };
    } catch (e) {
      console.warn("Gemini failed for transaction explainer, falling back to local templates", e);
    }
  }

  // 2. Offline Fallback using templates
  const lowerSms = smsText.toLowerCase();
  let matchedTemplate = null;

  for (const tpl of templates) {
    if (tpl.patterns.some(p => lowerSms.includes(p.toLowerCase()))) {
      matchedTemplate = tpl;
      break;
    }
  }

  if (matchedTemplate) {
    // Extract a rough amount using regex (e.g. Rs. 500, INR 500, ₹500)
    const amountMatch = smsText.match(/(?:rs\.?|inr|₹)\s*([\d,]+(?:\.\d{1,2})?)/i);
    const amountStr = amountMatch ? `₹${amountMatch[1]}` : 'Unknown amount';

    return {
      source: 'offline',
      summary: matchedTemplate.template[lang] || matchedTemplate.template['en'],
      status: matchedTemplate.status,
      amount: amountStr,
      nextSteps: 'Check your balance to confirm.',
      rawSms: smsText
    };
  }

  // Fallback for unknown SMS
  return {
    source: 'offline',
    summary: lang === 'hi' ? 'हम इस संदेश को समझ नहीं पा रहे हैं।' : 'We could not understand this message.',
    status: 'UNKNOWN',
    amount: '---',
    nextSteps: 'If this is from your bank, please call their helpline.',
    rawSms: smsText
  };
}
