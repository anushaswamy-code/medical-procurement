import React from 'react';
import { PiggyBank, TrendingUp, Lightbulb, ArrowRight } from 'lucide-react';

const SmartInsights: React.FC = () => {
  const insights = [
    {
      id: 'sav-1',
      title: 'Cost Optimization',
      insight: 'Q-2030-88A can get an 8% discount if you upgrade to Enterprise Plus.',
      subText: 'Save $9,360 on this quote',
      cta: 'Apply discount',
      icon: PiggyBank
    },
    {
      id: 'timing-1',
      title: 'Approval Window',
      insight: 'Finance reviews quotes faster on Tuesdays and Thursdays. Submit now to get approved 2-3 days sooner.',
      subText: 'Best time to submit: Tomorrow 9 AM',
      cta: 'Schedule submission',
      icon: TrendingUp
    },
    {
      id: 'pricing-1',
      title: 'Pricing Opportunity',
      insight: 'Q-2030-92B draft matches Q-2029-15C. Bundle them together to save 12%.',
      subText: 'Save 12% on the combined value',
      cta: 'Explore bundle',
      icon: Lightbulb
    }
  ];

  return (
    <div className="space-y-6">
       {/* Header */}
       <div className="px-1">
          <h3 className="text-xl font-bold text-gray-900">Smart Insights</h3>
       </div>

       {/* Combined Insights Panel */}
       <div className="bg-white rounded-[24px] border border-gray-200 shadow-sm p-6 space-y-6">
          {insights.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={item.id} className={index !== insights.length - 1 ? 'pb-6 border-b border-gray-100' : ''}>
                 <div className="flex items-start space-x-3 mb-3">
                    <div className="p-2 rounded-lg bg-teal-50 text-gray-600 flex-shrink-0">
                       <Icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                       <h4 className="text-xs font-black uppercase tracking-widest text-gray-500 mb-3">
                          {item.title}
                       </h4>
                       <p className="text-sm font-bold text-gray-900 leading-snug mb-2">
                          {item.insight}
                       </p>
                       {item.subText && (
                          <p className="text-xs font-medium text-gray-600 mb-4">
                             {item.subText}
                          </p>
                       )}
                       <button 
                          onClick={() => alert(`Action triggered: ${item.cta}`)}
                          className="flex items-center space-x-1.5 text-xs font-bold text-[#009999] hover:text-[#007a7a] transition-colors group"
                       >
                          <span>{item.cta}</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                       </button>
                    </div>
                 </div>
              </div>
            );
          })}
       </div>
    </div>
  );
};

export default SmartInsights;