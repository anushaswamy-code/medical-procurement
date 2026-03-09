import React from 'react';
import { LucideIcon } from 'lucide-react';

interface RightSummaryCardProps {
  title: string;
  items: {
    label: string;
    value: string;
    subValue?: string;
    Icon: LucideIcon;
    iconBg: string;
    iconColor: string;
    subValueColor?: string;
  }[];
  footer?: React.ReactNode;
}

const RightSummaryCard: React.FC<RightSummaryCardProps> = ({ title, items, footer }) => {
  return (
    <div className="bg-white p-10 rounded-[40px] shadow-sm border border-gray-200 space-y-10 transition-all hover:shadow-md">
      <h2 className="text-xl font-bold text-gray-900 text-left border-b border-gray-50 pb-6">{title}</h2>
      <div className="space-y-10">
        {items.map((item, idx) => (
          <div key={idx} className="flex items-start space-x-6 group">
            <div className={`p-4 rounded-[22px] transition-transform group-hover:scale-105`} style={{ backgroundColor: item.iconBg, color: item.iconColor }}>
              <item.Icon className="w-7 h-7" />
            </div>
            <div className="text-left">
              <p className="text-[10px] font-black text-gray-300 uppercase tracking-[0.2em] mb-1.5">{item.label}</p>
              <p className="text-lg font-bold text-gray-800 leading-tight">{item.value}</p>
              {item.subValue && (
                <p className={`text-xs mt-1 font-semibold ${item.subValueColor || 'text-gray-400'}`}>{item.subValue}</p>
              )}
            </div>
          </div>
        ))}
      </div>
      {footer && <div className="pt-10 border-t border-gray-50">{footer}</div>}
    </div>
  );
};

export default RightSummaryCard;