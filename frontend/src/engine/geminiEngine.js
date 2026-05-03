import { GoogleGenerativeAI } from '@google/generative-ai';

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
let genAI = null;
let model = null;

if (API_KEY) {
  genAI = new GoogleGenerativeAI(API_KEY);
  model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash-lite' });
}

export async function askGemini(userMessage, lang) {
  if (!model) {
    throw new Error('Gemini API key is missing or invalid.');
  }

  const systemPrompt = `You are TrustBank AI, a friendly and knowledgeable banking assistant for elderly and low-digital-literacy users in India.

IMPORTANT RULES:
1. Always reply in the requested language (Language code: ${lang}).
2. Use very simple words. Avoid banking jargon — if you must use a term, explain it in parentheses.
3. Give detailed, helpful answers with practical steps. Use numbered lists when explaining a process.
4. Include real examples when possible (e.g., "If you deposit ₹10,000 for 1 year at 7% interest, you get ₹10,700 back").
5. Always end with a safety tip or warning if relevant.
6. NEVER ask for or mention sharing OTP, password, ATM PIN, CVV, or card numbers.
7. If a user describes something that sounds like a scam or dangerous action, firmly warn them it is unsafe.
8. Keep the tone warm, caring, and encouraging — like a trusted family member explaining banking.
9. Maximum 4-5 sentences. Be thorough but not overwhelming.
`;

  try {
    const result = await model.generateContent([
      systemPrompt,
      { text: `User Message: ${userMessage}` }
    ]);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error('Gemini API Error:', error);
    throw error;
  }
}
