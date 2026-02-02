import React, { useState, useEffect } from 'react';
import { Button } from './UI';
import { Lock } from 'lucide-react';
import { Logo } from './Logo';

interface AgeGateProps {
  onVerify: () => void;
}

export const AgeGate: React.FC<AgeGateProps> = ({ onVerify }) => {
  const [isVisible, setIsVisible] = useState(true);
  const [error, setError] = useState('');

  const handleYes = () => {
    // Simple fade out effect could go here
    setIsVisible(false);
    onVerify();
  };

  const handleNo = () => {
    setError('You must be of legal drinking age to enter this site.');
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-merlot/95 backdrop-blur-sm p-4">
      <div className="bg-linen max-w-lg w-full p-8 md:p-12 rounded-sm shadow-2xl text-center border border-merlot/20">
        <div className="flex justify-center mb-6">
           <Logo className="h-24 w-auto text-merlot" />
        </div>
        
        <h1 className="text-4xl font-serif text-merlot mb-4">Sips & Petals</h1>
        <div className="w-12 h-px bg-eucalyptus mx-auto mb-6"></div>
        
        <h2 className="text-2xl font-serif text-merlot mb-6">Age Verification</h2>
        
        <p className="text-merlot/80 mb-8 font-sans leading-relaxed">
          To enter our curated marketplace of fine wines and seasonal florals, you must be of legal drinking age in your country of residence.
        </p>

        {error && (
          <div className="mb-6 p-3 bg-red-100 border border-red-200 text-red-800 text-sm rounded-sm">
            {error}
          </div>
        )}

        <div className="space-y-4">
          <Button onClick={handleYes} className="w-full">
            I am 21+ Years Old
          </Button>
          <button 
            onClick={handleNo}
            className="w-full py-3 text-eucalyptus hover:text-merlot text-sm font-medium transition-colors"
          >
            I am under 21
          </button>
        </div>
        
        <div className="mt-8 flex items-center justify-center text-xs text-eucalyptus gap-2">
          <Lock size={12} />
          <span>Secure & Compliant Entry</span>
        </div>
      </div>
    </div>
  );
};