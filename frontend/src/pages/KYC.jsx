import React, { useState, useEffect, useCallback } from 'react';
import { useLanguage } from '../hooks/useLanguage';
import DecisionNode from '../components/DecisionNode';
import { getNode, resetPath, appendToPath, getCurrentPath } from '../engine/kycRunner';

export default function KYC() {
  const { lang, t } = useLanguage();
  const [currentNodeId, setCurrentNodeId] = useState('root');
  const [nodeData, setNodeData] = useState(null);
  const [step, setStep] = useState(1);
  
  useEffect(() => {
    const node = getNode(currentNodeId);
    setNodeData(node);
    setStep(getCurrentPath().length);
  }, [currentNodeId, lang]);

  const handleSelectOption = useCallback((nextId) => {
    appendToPath(nextId);
    setCurrentNodeId(nextId);
  }, []);

  const handleGoBack = useCallback(() => {
    resetPath();
    setCurrentNodeId('root');
  }, []);

  const totalSteps = 4; // Simulated fixed length for demo

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50 pb-28">
      {/* Header */}
      <div className="bg-green-600 text-white p-6 shadow-md rounded-b-3xl">
        <h1 className="text-4xl font-extrabold flex items-center gap-3">
          <span>🆔</span> {t('kyc.title') || 'KYC Help'}
        </h1>
        
        <div className="mt-6 flex flex-col gap-2">
          <div className="flex justify-between items-end">
            <span className="text-2xl font-bold">Step {Math.min(step, totalSteps)} of {totalSteps}</span>
            {step > totalSteps && <span className="bg-white text-green-700 px-3 py-1 rounded-lg text-sm font-bold">Done</span>}
          </div>
          <div className="w-full bg-green-800 h-4 rounded-full overflow-hidden">
            <div 
              className="bg-white h-full transition-all duration-500 ease-out" 
              style={{ width: `${Math.min((step / totalSteps) * 100, 100)}%` }}
            ></div>
          </div>
        </div>
      </div>

      <div className="p-6 mt-4 max-w-md mx-auto w-full">
        <DecisionNode 
          node={nodeData} 
          onSelectOption={handleSelectOption} 
          onGoBack={handleGoBack}
          showBack={currentNodeId !== 'root'}
        />
      </div>
    </div>
  );
}
