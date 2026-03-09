import React from 'react';
import { LucideIcon, ArrowRight } from 'lucide-react';

interface HeroTileProps {
  title: string;
  description: string;
  Icon: LucideIcon;
  variant: 'primary' | 'secondary';
  onClick: () => void;
  accentColor: string;
}

const HeroTile: React.FC<HeroTileProps> = ({ title, description, Icon, variant, onClick, accentColor }) => {
  return (
    <div 
      onClick={onClick}
      className="bg-white rounded-[32px] p-6 shadow-sm border border-gray-200 flex flex-col transition-all hover:shadow-lg hover:-translate-y-0.5 group cursor-pointer relative overflow-hidden"
    >
      {/* Decorative background circle */}
      <div className={`absolute -top-6 -right-6 w-20 h-20 rounded-full opacity-[0.03] transition-transform group-hover:scale-125`} style={{ backgroundColor: accentColor }} />
      
      {/* Icon */}
      <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-5 transition-transform group-hover:scale-110`} style={{ backgroundColor: `${accentColor}15`, color: accentColor }}>
        <Icon size={28} />
      </div>
      
      {/* Title */}
      <h2 className="text-2xl font-bold text-gray-900 tracking-tight mb-3">{title}</h2>
      
      {/* Description */}
      <p className="text-gray-500 leading-relaxed text-sm mb-6 flex-1">
        {description}
      </p>
      
      {/* Button */}
      <button 
        onClick={(e) => {
          e.stopPropagation();
          onClick();
        }}
        className="self-start h-[40px] px-6 bg-[#009999] text-white rounded-full font-bold text-sm uppercase tracking-wider hover:bg-[#007a7a] transition-all flex items-center justify-center space-x-2 shadow-md group-hover:shadow-lg active:scale-95"
      >
        <span>START</span>
        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
      </button>
    </div>
  );
};

export default HeroTile;