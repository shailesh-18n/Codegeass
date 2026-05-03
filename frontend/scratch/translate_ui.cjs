const fs = require('fs');

const files = ['en', 'hi', 'kn', 'te', 'ur'];

const additions = {
  en: { 
    scamTitle: "Scam Checker", 
    scamDesc: "Describe the suspicious message or call.", 
    tapToSpeak: "Tap to Speak", 
    listening: "Listening...", 
    orPaste: "Or Paste Text:", 
    pasteScam: "Paste suspicious SMS here...", 
    checkNow: "Check Now",
    smsTitle: "SMS Explainer",
    smsDesc: "Read or paste your bank SMS to understand it.",
    speakSms: "Speak your SMS",
    pasteSms: "Paste bank SMS here...",
    explainSms: "Explain SMS",
    reading: "Reading...",
    safeStatus: "This looks safe",
    safeDesc: "We didn't detect any known scam patterns. But never share your OTP or PIN.",
    success: "Success",
    failed: "Failed",
    pending: "Pending",
    nextSteps: "Next Steps:"
  },
  hi: { 
    scamTitle: "धोखाधड़ी जांच", 
    scamDesc: "संदिग्ध संदेश या कॉल का वर्णन करें।", 
    tapToSpeak: "बोलने के लिए टैप करें", 
    listening: "सुन रहा हूँ...", 
    orPaste: "या टेक्स्ट पेस्ट करें:", 
    pasteScam: "संदिग्ध SMS यहां पेस्ट करें...", 
    checkNow: "अभी जांचें",
    smsTitle: "SMS व्याख्या",
    smsDesc: "इसे समझने के लिए अपना बैंक SMS पढ़ें या पेस्ट करें।",
    speakSms: "अपना SMS बोलें",
    pasteSms: "बैंक SMS यहां पेस्ट करें...",
    explainSms: "SMS समझाएं",
    reading: "पढ़ रहा हूँ...",
    safeStatus: "यह सुरक्षित लग रहा है",
    safeDesc: "हमें कोई ज्ञात घोटाला नहीं मिला। लेकिन कभी अपना OTP साझा न करें।",
    success: "सफल",
    failed: "विफल",
    pending: "लंबित",
    nextSteps: "अगले कदम:"
  },
  kn: { 
    scamTitle: "ವಂಚನೆ ತಪಾಸಣೆ", 
    scamDesc: "ಅನುಮಾನಾಸ್ಪದ ಸಂದೇಶ ಅಥವಾ ಕರೆಯನ್ನು ವಿವರಿಸಿ.", 
    tapToSpeak: "ಮಾತನಾಡಲು ಟ್ಯಾಪ್ ಮಾಡಿ", 
    listening: "ಆಲಿಸಲಾಗುತ್ತಿದೆ...", 
    orPaste: "ಅಥವಾ ಪಠ್ಯವನ್ನು ಅಂಟಿಸಿ:", 
    pasteScam: "ಅನುಮಾನಾಸ್ಪದ SMS ಅನ್ನು ಇಲ್ಲಿ ಅಂಟಿಸಿ...", 
    checkNow: "ಈಗ ಪರಿಶೀಲಿಸಿ",
    smsTitle: "SMS ವಿವರಣೆ",
    smsDesc: "ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ನಿಮ್ಮ ಬ್ಯಾಂಕ್ SMS ಓದಿ ಅಥವಾ ಅಂಟಿಸಿ.",
    speakSms: "ನಿಮ್ಮ SMS ಅನ್ನು ಮಾತನಾಡಿ",
    pasteSms: "ಬ್ಯಾಂಕ್ SMS ಅನ್ನು ಇಲ್ಲಿ ಅಂಟಿಸಿ...",
    explainSms: "SMS ವಿವರಿಸಿ",
    reading: "ಓದಲಾಗುತ್ತಿದೆ...",
    safeStatus: "ಇದು ಸುರಕ್ಷಿತವಾಗಿದೆ",
    safeDesc: "ಯಾವುದೇ ವಂಚನೆ ಕಂಡುಬಂದಿಲ್ಲ. ಆದರೆ ನಿಮ್ಮ OTP ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.",
    success: "ಯಶಸ್ವಿ",
    failed: "ವಿಫಲವಾಗಿದೆ",
    pending: "ಬಾಕಿ ಉಳಿದಿದೆ",
    nextSteps: "ಮುಂದಿನ ಹಂತಗಳು:"
  },
  te: { 
    scamTitle: "స్కామ్ చెకర్", 
    scamDesc: "అనుమానాస్పద సందేశం లేదా కాల్‌ను వివరించండి.", 
    tapToSpeak: "మాట్లాడటానికి నొక్కండి", 
    listening: "వింటున్నాను...", 
    orPaste: "లేదా వచనాన్ని అతికించండి:", 
    pasteScam: "అనుమానాస్పద SMSని ఇక్కడ అతికించండి...", 
    checkNow: "ఇప్పుడే తనిఖీ చేయండి",
    smsTitle: "SMS వివరణ",
    smsDesc: "అర్థం చేసుకోవడానికి మీ బ్యాంక్ SMS చదవండి లేదా అతికించండి.",
    speakSms: "మీ SMS మాట్లాడండి",
    pasteSms: "బ్యాంక్ SMSని ఇక్కడ అతికించండి...",
    explainSms: "SMS వివరించండి",
    reading: "చదువుతున్నాను...",
    safeStatus: "ఇది సురక్షితం",
    safeDesc: "ఎటువంటి స్కామ్ కనుగొనబడలేదు. కానీ మీ OTPని ఎప్పుడూ పంచుకోవద్దు.",
    success: "విజయం",
    failed: "విఫలమైంది",
    pending: "పెండింగ్",
    nextSteps: "తదుపరి దశలు:"
  },
  ur: { 
    scamTitle: "دھوکہ دہی چیکر", 
    scamDesc: "مشکوک پیغام یا کال کی وضاحت کریں۔", 
    tapToSpeak: "بولنے کے لیے ٹیپ کریں", 
    listening: "سن رہا ہوں...", 
    orPaste: "یا متن پیسٹ کریں:", 
    pasteScam: "مشکوک SMS یہاں پیسٹ کریں...", 
    checkNow: "ابھی چیک کریں",
    smsTitle: "SMS کی وضاحت",
    smsDesc: "سمجھنے کے لیے اپنا بینک SMS پڑھیں یا پیسٹ کریں۔",
    speakSms: "اپنا SMS بولیں",
    pasteSms: "بینک SMS یہاں پیسٹ کریں...",
    explainSms: "SMS کی وضاحت کریں",
    reading: "پڑھ رہا ہوں...",
    safeStatus: "یہ محفوظ لگ رہا ہے",
    safeDesc: "کوئی دھوکہ دہی نہیں ملی۔ لیکن اپنا OTP کبھی شیئر نہ کریں۔",
    success: "کامیاب",
    failed: "ناکام",
    pending: "زیر التواء",
    nextSteps: "اگلے اقدامات:"
  }
};

files.forEach(lang => {
  const path = `src/data/languages/${lang}.json`;
  const data = JSON.parse(fs.readFileSync(path, 'utf8'));
  
  if (!data.ui) data.ui = {};
  Object.assign(data.ui, additions[lang]);
  
  fs.writeFileSync(path, JSON.stringify(data, null, 2));
});

console.log('UI translations updated!');
