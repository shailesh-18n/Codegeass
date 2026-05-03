import adviceData from '../data/advice.json';

export function routeVoiceCommand(transcript) {
  const t = transcript.toLowerCase();
  
  const topicMap = [
    { keywords: ['upi', 'यूपीआई', 'unified payment', 'send money', 'paisa bhejo', 'पैसा भेजो', 'pay'], topic: 'upi' },
    { keywords: ['neft', 'एनईएफटी', 'national electronic'], topic: 'neft' },
    { keywords: ['rtgs', 'आरटीजीएस', 'real time gross'], topic: 'rtgs' },
    { keywords: ['imps', 'आईएमपीएस', 'immediate payment'], topic: 'imps' },
    { keywords: ['fixed deposit', 'fd', 'एफडी', 'फिक्स्ड डिपॉजिट'], topic: 'fd' },
    { keywords: ['recurring deposit', 'rd', 'आरडी'], topic: 'rd' },
    { keywords: ['kyc', 'केवाईसी', 'know your customer', 'verification'], topic: 'kyc' },
    { keywords: ['scam', 'fraud', 'धोखा', 'fake', 'suspicious', 'शंकास्पद', 'phishing'], topic: 'phishing' },
    { keywords: ['atm', 'एटीएम', 'cash machine', 'cash withdraw'], topic: 'atm' },
    { keywords: ['pin', 'पिन', 'password', 'atm pin'], topic: 'pin' },
    { keywords: ['otp', 'ओटीपी', 'one time password'], topic: 'otp' },
    { keywords: ['cvv', 'सीवीवी', 'card code', 'back of card'], topic: 'cvv' },
    { keywords: ['ifsc', 'आईएफएससी', 'ifsc code'], topic: 'ifsc' },
    { keywords: ['emi', 'ईएमआई', 'equated monthly', 'installment', 'किस्त'], topic: 'emi' },
    { keywords: ['credit score', 'क्रेडिट स्कोर', 'cibil', 'सिबिल'], topic: 'cibil' },
    { keywords: ['npa', 'एनपीए', 'non performing asset', 'bad loan'], topic: 'npa' },
    { keywords: ['mutual funds', 'म्यूचुअल फंड', 'mutual fund'], topic: 'mutual_funds' },
    { keywords: ['sip', 'एसआईपी', 'systematic investment'], topic: 'sip' },
    { keywords: ['overdraft', 'ओवरड्राफ्ट', 'od'], topic: 'overdraft' },
    { keywords: ['passbook', 'पासबुक', 'bank book'], topic: 'passbook' },
    { keywords: ['cheque', 'check', 'चेक', 'bank check'], topic: 'cheque' },
    { keywords: ['nominee', 'नॉमिनी', 'nomination', 'नामांकन'], topic: 'nominee' },
    { keywords: ['pf', 'पीएफ', 'provident fund', 'epf'], topic: 'pf' },
    { keywords: ['tds', 'टीडीएस', 'tax deducted at source'], topic: 'tds' },
    { keywords: ['pan', 'पैन', 'pan card', 'permanent account'], topic: 'pan' },
    { keywords: ['balance', 'बैलेंस', 'बचत', 'savings', 'account balance'], topic: 'balance' },
    { keywords: ['loan', 'लोन', 'कर्ज', 'borrow', 'उधार'], topic: 'loan' },
    { keywords: ['credit card', 'क्रेडिट कार्ड'], topic: 'credit_card' },
    { keywords: ['net banking', 'नेट बैंकिंग', 'internet banking', 'online banking'], topic: 'net_banking' },
    { keywords: ['mobile banking', 'मोबाइल बैंकिंग', 'phone banking'], topic: 'mobile_banking' },
    { keywords: ['nach', 'नाच', 'auto debit', 'mandate', 'ऑटो डेबिट'], topic: 'nach' },
    { keywords: ['collateral', 'कोलैटरल', 'guarantee', 'गारंटी', 'security'], topic: 'collateral' },
    { keywords: ['ussd', 'यूएसएसडी', '*99#'], topic: 'ussd' },
  ];

  // Check for scam-related words
  if (t.includes('scam') || t.includes('fraud') || t.includes('धोखा') || t.includes('fake') || t.includes('suspicious') || t.includes('शंकास्पद')) {
    return { action: 'SCAM_CHECK' };
  }

  // Check for emergency-related words
  if (t.includes('emergency') || t.includes('help') || t.includes('मदद') || t.includes('block') || t.includes('block card') || t.includes('helpline') || t.includes('stolen') || t.includes('चोरी')) {
    return { action: 'EMERGENCY' };
  }

  // Check for financial advice queries
  for (const entry of adviceData) {
    for (const keyword of entry.keywords) {
      if (t.includes(keyword)) {
        return { action: 'ADVICE', params: { topic: entry.id } };
      }
    }
  }

  // Check against all glossary topics
  for (const entry of topicMap) {
    for (const keyword of entry.keywords) {
      if (t.includes(keyword)) {
        return { action: 'LEARN', params: { topic: entry.topic } };
      }
    }
  }

  // Generic banking intent catch — if user asks "what is..." or "kya hai" it's likely a learn request
  if (t.includes('what is') || t.includes('kya hai') || t.includes('क्या है') || t.includes('explain') || t.includes('batao') || t.includes('बताओ') || t.includes('how to') || t.includes('kaise') || t.includes('कैसे')) {
    return { action: 'LEARN', params: { topic: 'general', query: transcript } };
  }
  
  return { action: 'UNKNOWN', params: { transcript } };
}
