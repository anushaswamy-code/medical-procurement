import React, { useEffect, useState } from 'react';
import { ShieldCheck, Loader2, CheckCircle2 } from 'lucide-react';
import { Logo } from '../components/landing/Logo';

interface LoginPageProps {
  onSsoComplete: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onSsoComplete }) => {
  const [step, setStep] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  
  const steps = [
    "Initiating Secure Connection...",
    "Contacting NOVAcare Hospitals Identity Provider...",
    "Validating Enterprise SSO Token...",
    "Synchronizing NOVAcare User Profile...",
    "Accessing Siemens Medical Portal..."
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setStep((prev) => {
        if (prev >= steps.length - 1) {
          clearInterval(timer);
          setIsComplete(true);
          // After completion, wait a moment then redirect
          setTimeout(() => {
            onSsoComplete();
          }, 1500);
          return prev;
        }
        return prev + 1;
      });
    }, 1200);

    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-8 text-center border border-gray-100">
        <div className="flex justify-center mb-10">
           <Logo />
        </div>

        <div className="mb-10">
          <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 transition-colors duration-500 ${isComplete ? 'bg-teal-50' : 'bg-brand-primary/10'}`}>
            {isComplete ? (
              <CheckCircle2 className="w-10 h-10 text-brand-primary animate-in zoom-in duration-300" />
            ) : (
              <Loader2 className="w-10 h-10 text-brand-primary animate-spin" />
            )}
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            {isComplete ? "Access Granted" : "NOVAcare Hospitals SSO"}
          </h2>
          <p className="text-gray-500 text-sm">
            {isComplete ? "Identity verified via NOVAcare Enterprise." : "Redirecting to NOVAcare Hospitals' secure authentication portal."}
          </p>
        </div>

        <div className="space-y-4">
          <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
            <div 
              className={`h-full transition-all duration-1000 ease-linear ${isComplete ? 'bg-brand-primary' : 'bg-brand-primary'}`}
              style={{ width: isComplete ? '100%' : `${((step + 1) / steps.length) * 100}%` }}
            ></div>
          </div>
          <p className={`text-sm font-medium transition-colors duration-500 ${isComplete ? 'text-brand-primary' : 'text-brand-primary animate-pulse'}`}>
            {isComplete ? "Login successful, redirecting to dashboard" : steps[step]}
          </p>
        </div>

        <div className="mt-12 text-xs text-gray-400">
          Integrated with NOVAcare Hospitals Active Directory<br />
          Siemens Enterprise Gateway Interface
        </div>
      </div>
      
      <div className="mt-8 flex items-center space-x-2 text-gray-400 text-sm">
        <ShieldCheck className="w-4 h-4" />
        <span>Secure SSO Link: NOVAcare Hospitals ↔ Siemens Medical</span>
      </div>
    </div>
  );
};
