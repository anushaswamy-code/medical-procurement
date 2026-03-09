import React from 'react';

export const Logo: React.FC<{ className?: string; iconSize?: string; textSize?: string; light?: boolean }> = ({ 
  className = "", 
  iconSize = "w-10 h-10", 
  textSize = "text-2xl",
  light = false
}) => {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className={`bg-[#009999] ${iconSize} rounded-lg flex items-center justify-center shrink-0`}>
        <span className="text-white font-bold text-xl leading-none">S</span>
      </div>
      <span className={`font-bold ${textSize} tracking-tight ${light ? 'text-white' : 'text-[#1e293b]'}`}>
        Siemens Medical
      </span>
    </div>
  );
};

