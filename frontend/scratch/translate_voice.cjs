const fs = require('fs');

const files = ['en', 'hi', 'kn', 'te', 'ur'];

const additions = {
  en: { listenAgain: "Listen Again", clear: "Clear", typeHere: "Type here...", ask: "Ask", thinking: "Thinking..." },
  hi: { listenAgain: "फिर सुनें", clear: "साफ़ करें", typeHere: "यहां टाइप करें...", ask: "पूछें", thinking: "सोच रहा हूँ..." },
  kn: { listenAgain: "ಮತ್ತೆ ಆಲಿಸಿ", clear: "ತೆರವುಗೊಳಿಸಿ", typeHere: "ಇಲ್ಲಿ ಟೈಪ್ ಮಾಡಿ...", ask: "ಕೇಳಿ", thinking: "ಯೋಚಿಸುತ್ತಿದೆ..." },
  te: { listenAgain: "మళ్లీ వినండి", clear: "క్లియర్ చేయండి", typeHere: "ఇక్కడ టైప్ చేయండి...", ask: "అడగండి", thinking: "ఆలోచిస్తోంది..." },
  ur: { listenAgain: "دوبارہ سنیں", clear: "صاف کریں", typeHere: "یہاں ٹائپ کریں...", ask: "پوچھیں", thinking: "سوچ رہا ہے..." }
};

files.forEach(lang => {
  const path = `src/data/languages/${lang}.json`;
  const data = JSON.parse(fs.readFileSync(path, 'utf8'));
  
  if (!data.voice) data.voice = {};
  Object.assign(data.voice, additions[lang]);
  
  fs.writeFileSync(path, JSON.stringify(data, null, 2));
});

console.log('Voice translations updated!');
