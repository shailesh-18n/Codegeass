import React, { useEffect } from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { useTTS } from '../hooks/useTTS';

export default function DecisionNode({ node, onSelectOption, onGoBack, showBack }) {
  const { lang, t } = useLanguage();
  const { speak } = useTTS();

  useEffect(() => {
    // Read the question or instructions aloud on mount
    if (node) {
      if (!node.isFinal) {
        const q = node.question[lang] || node.question['en'];
        speak(q, lang);
      } else {
        const instText = node.instructions.map(i => i[lang] || i['en']).join('. ');
        speak('Instructions: ' + instText, lang);
      }
    }
  }, [node, lang, speak]);

  if (!node) return null;

  if (node.isFinal) {
    return (
      <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-4">
        <div className="bg-white rounded-3xl shadow-xl p-8 border-4 border-green-200 text-center">
          <div className="flex items-center justify-center w-[100px] h-[100px] bg-green-100 text-green-600 rounded-full mx-auto mb-6 shadow-inner">
            <span className="text-[60px]">✅</span>
          </div>
          <h2 className="text-3xl font-black text-gray-800">Done! Follow these steps:</h2>
        </div>

        <div className="space-y-4">
          {node.instructions.map((inst, idx) => {
            const text = inst[lang] || inst['en'];
            return (
              <div key={idx} className="bg-white rounded-2xl shadow-md p-6 border-l-8 border-green-500 flex items-start gap-4">
                <span className="flex-shrink-0 w-12 h-12 rounded-full bg-green-100 text-green-800 flex items-center justify-center font-black text-2xl shadow-inner">
                  {idx + 1}
                </span>
                <span className="text-2xl font-bold text-gray-800 leading-snug mt-1">{text}</span>
              </div>
            );
          })}
        </div>
        
        {node.helplineNumber && (
          <div className="mt-6 p-6 bg-black border-4 border-gray-800 rounded-3xl text-center shadow-xl">
            <p className="text-gray-300 font-bold text-xl mb-2">Need Help?</p>
            <a href={`tel:${node.helplineNumber}`} className="bg-red-600 text-white py-4 px-8 rounded-2xl font-black text-4xl shadow-lg inline-block active:scale-95 transition-transform w-full">
              📞 {node.helplineNumber}
            </a>
          </div>
        )}

        {showBack && (
          <button 
            onClick={onGoBack}
            className="mt-6 py-6 w-full bg-gray-200 text-gray-800 rounded-2xl font-black text-2xl hover:bg-gray-300 transition-colors shadow-md active:scale-95 flex justify-center gap-3"
          >
            <span>🔄</span> Start Over
          </button>
        )}
      </div>
    );
  }

  const question = node.question[lang] || node.question['en'];

  return (
    <div className="flex flex-col gap-8 animate-in fade-in zoom-in-95">
      <div className="bg-white rounded-3xl shadow-lg p-8 border-4 border-blue-200">
        <h2 className="text-[32px] leading-tight font-black text-gray-900 text-center">{question}</h2>
      </div>
      
      <div className="flex flex-col gap-4">
        {node.options.map((opt, idx) => {
          const label = opt.label[lang] || opt.label['en'];
          return (
            <button 
              key={idx}
              onClick={() => onSelectOption(opt.nextId)}
              className="min-h-[80px] px-6 bg-white border-4 border-blue-100 text-blue-900 rounded-2xl font-extrabold text-[26px] hover:bg-blue-50 transition-all text-left shadow-md flex justify-between items-center active:scale-95 active:border-blue-300"
            >
              <span className="flex-1 py-4 pr-4">{label}</span>
              <span className="text-4xl">➡️</span>
            </button>
          );
        })}
      </div>

      {showBack && (
        <button 
          onClick={onGoBack}
          className="mt-4 py-4 w-full text-gray-500 font-bold text-2xl hover:text-gray-800 transition-colors underline flex items-center justify-center gap-2"
        >
          <span>⬅️</span> Go Back
        </button>
      )}
    </div>
  );
}
