import React from 'react';
import { LucideIcon, ArrowRight } from 'lucide-react';

export type InsightVariant = 'savings' | 'action' | 'warning' | 'risk';

interface InsightCardProps {
  title: string;
  insight: string;
  subText?: string;
  cta: string;
  onCtaClick: () => void;
  variant: InsightVariant;
  icon: LucideIcon;
}

const InsightCard: React.FC<InsightCardProps> = ({ 
  title, 
  insight, 
  subText, 
  cta, 
  onCtaClick, 
  variant, 
  icon: Icon 
}) => {
  
  const getStyles = (v: InsightVariant) => {
    switch(v) {
      case 'savings':
        return {
          wrapper: 'bg-gradient-to-br from-emerald-50 to-white border-emerald-100 hover:border-emerald-200',
          iconBg: 'bg-emerald-100',
          iconColor: 'text-emerald-600',
          titleColor: 'text-emerald-900',
          btn: 'bg-white text-emerald-700 border-emerald-200 hover:bg-emerald-50'
        };
      case 'action':
        return {
          wrapper: 'bg-gradient-to-br from-blue-50 to-white border-blue-100 hover:border-blue-200',
          iconBg: 'bg-blue-100',
          iconColor: 'text-blue-600',
          titleColor: 'text-blue-900',
          btn: 'bg-white text-blue-700 border-blue-200 hover:bg-blue-50'
        };
      case 'warning':
        return {
          wrapper: 'bg-gradient-to-br from-amber-50 to-white border-amber-100 hover:border-amber-200',
          iconBg: 'bg-amber-100',
          iconColor: 'text-amber-600',
          titleColor: 'text-amber-900',
          btn: 'bg-white text-amber-700 border-amber-200 hover:bg-amber-50'
        };
      case 'risk':
        return {
          wrapper: 'bg-gradient-to-br from-rose-50 to-white border-rose-100 hover:border-rose-200',
          iconBg: 'bg-rose-100',
          iconColor: 'text-rose-600',
          titleColor: 'text-rose-900',
          btn: 'bg-white text-rose-700 border-rose-200 hover:bg-rose-50'
        };
      default:
        return {
            wrapper: 'bg-white border-gray-200',
            iconBg: 'bg-gray-100',
            iconColor: 'text-gray-600',
            titleColor: 'text-gray-900',
            btn: 'bg-gray-50 text-gray-700 border-gray-200'
        };
    }
  };

  const styles = getStyles(variant);

  return (
    <div className={`p-5 rounded-[24px] border shadow-sm transition-all hover:shadow-md group flex flex-col items-start text-left ${styles.wrapper}`}>
      
      {/* Header: Icon + Title */}
      <div className="flex items-center space-x-3 mb-3 w-full">
        <div className={`p-2 rounded-xl flex-shrink-0 ${styles.iconBg} ${styles.iconColor}`}>
          <Icon className="w-4 h-4" />
        </div>
        <h4 className={`font-black text-sm uppercase tracking-wide ${styles.titleColor}`}>
          {title}
        </h4>
      </div>

      {/* Body: Insight & Context */}
      <div className="mb-5 pl-1">
        <p className="text-sm font-bold text-gray-800 leading-snug mb-1">
          {insight}
        </p>
        {subText && (
          <p className="text-xs font-medium text-gray-500">
            {subText}
          </p>
        )}
      </div>

      {/* Footer: CTA */}
      <button 
        onClick={onCtaClick}
        className={`w-full py-2.5 px-4 rounded-full border text-xs font-black uppercase tracking-widest flex items-center justify-center space-x-2 transition-all active:scale-95 ${styles.btn}`}
      >
        <span>{cta}</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};

export default InsightCard;