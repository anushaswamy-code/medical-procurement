import React from 'react';
import { Activity, CreditCard } from 'lucide-react';

interface SubscriptionItem {
  id: string;
  name: string;
  status: string;
  cost: string;
}

interface SubscriptionStripProps {
  subscriptions: SubscriptionItem[];
  onViewAll: () => void;
}

const SubscriptionStrip: React.FC<SubscriptionStripProps> = ({ subscriptions, onViewAll }) => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between px-2">
        <h2 className="text-2xl font-bold text-gray-900 flex items-center space-x-3">
          <CreditCard className="w-7 h-7 text-[#009999]" />
          <span>Active Service Subscriptions</span>
        </h2>
        <button onClick={onViewAll} className="text-sm font-bold text-[#009999] hover:underline uppercase tracking-widest">
          View all
        </button>
      </div>
      
      <div className="flex overflow-x-auto pb-4 space-x-6 hide-scrollbar -mx-2 px-2 scroll-smooth">
        {subscriptions.map((sub) => (
          <div 
            key={sub.id} 
            className="flex-shrink-0 w-80 bg-white p-8 rounded-[32px] border border-gray-200 shadow-sm hover:shadow-md transition-all group"
          >
            <div className="flex justify-between items-start mb-6">
              <div className="p-3 bg-teal-50 text-[#009999] rounded-[18px]">
                <Activity className="w-6 h-6" />
              </div>
              <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-2xl ${
                sub.status === 'Active' ? 'bg-teal-50 text-[#009999]' : 'bg-amber-50 text-amber-600'
              }`}>
                {sub.status}
              </span>
            </div>
            <h3 className="font-bold text-gray-900 text-lg mb-2 text-left line-clamp-1">{sub.name}</h3>
            <div className="flex items-baseline space-x-1">
              <span className="text-2xl font-black text-gray-900">{sub.cost.split('/')[0]}</span>
              <span className="text-sm font-bold text-gray-400">/{sub.cost.split('/')[1]}</span>
            </div>
          </div>
        ))}
        
        {/* Add New Subscription Card */}
        <div className="flex-shrink-0 w-80 bg-gray-50 border-2 border-dashed border-gray-200 rounded-[32px] flex flex-col items-center justify-center p-8 text-center space-y-4 hover:bg-gray-100 transition-colors cursor-pointer group">
          <div className="w-12 h-12 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-400 group-hover:text-[#009999] transition-colors">
            <span className="text-2xl font-bold">+</span>
          </div>
          <p className="font-bold text-gray-500 text-sm">Add New Service</p>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionStrip;