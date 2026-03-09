import React from 'react';
import { Sparkles, Clock, TrendingUp, RefreshCw, Zap, ArrowUpRight } from 'lucide-react';

const FutureEnhancementsPanel: React.FC = () => {
  return (
    <div className="space-y-6">
       {/* Header */}
       <div className="flex items-center space-x-2 px-1">
          <Sparkles className="w-4 h-4 text-[#009999]" />
          <h3 className="text-xs font-black text-gray-900 uppercase tracking-widest">Smart Insights</h3>
       </div>

       {/* Insight Cards */}
       <div className="space-y-4">
          
          {/* AI Next Step */}
          <div className="bg-gradient-to-br from-indigo-50 to-white border border-indigo-100 p-5 rounded-[24px] shadow-sm relative overflow-hidden group hover:shadow-md transition-all">
             <div className="flex items-start justify-between mb-3">
                <div className="p-2 bg-indigo-100 text-indigo-600 rounded-xl">
                    <Zap className="w-4 h-4" />
                </div>
                <span className="text-[9px] font-black text-indigo-400 uppercase tracking-widest bg-white/50 px-2 py-1 rounded-full">AI Recommendation</span>
             </div>
             <p className="text-xs font-medium text-gray-600 mb-3 leading-relaxed">
                Deal <span className="font-bold text-gray-900">#Q-2030</span> is stalled at Finance. Similar deals closed 3 days faster when a 5% subscription discount was applied.
             </p>
             <button className="w-full py-2 bg-white border border-indigo-200 text-indigo-600 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-indigo-50 transition-colors flex items-center justify-center space-x-2">
                <span>Apply 5% Discount</span>
                <ArrowUpRight className="w-3 h-3" />
             </button>
          </div>

          {/* Approval Time Predictor */}
          <div className="bg-white border border-gray-200 p-5 rounded-[24px] shadow-sm group hover:shadow-md transition-all">
             <div className="flex items-center justify-between mb-3">
                 <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4 text-gray-400" />
                    <span className="text-xs font-bold text-gray-900">Time to Close</span>
                 </div>
                 <span className="text-xs font-bold text-[#009999]">2.4 Days</span>
             </div>
             <div className="w-full bg-gray-100 rounded-full h-1.5 overflow-hidden">
                <div className="bg-[#009999] h-full w-[70%] rounded-full" />
             </div>
             <p className="text-[10px] text-gray-400 mt-2 text-right">Based on similar hardware orders</p>
          </div>

          {/* Renewal Insight */}
          <div className="bg-amber-50 border border-amber-100 p-5 rounded-[24px] shadow-sm relative group hover:shadow-md transition-all">
             <div className="flex items-center space-x-2 mb-2">
                <RefreshCw className="w-4 h-4 text-amber-600" />
                <span className="text-xs font-bold text-amber-900">Upcoming Renewal</span>
             </div>
             <p className="text-xs text-amber-800/80 mb-3 font-medium">
                Toronto Hub contract expires in 32 days. 
             </p>
             <button className="text-[10px] font-black text-amber-700 uppercase tracking-widest flex items-center hover:underline">
                Auto-Prep Successor Quote <ArrowUpRight className="w-3 h-3 ml-1" />
             </button>
          </div>

          {/* Deal Velocity */}
          <div className="bg-white border border-gray-200 p-5 rounded-[24px] shadow-sm group hover:shadow-md transition-all">
             <div className="flex items-center justify-between mb-4">
                 <span className="text-xs font-bold text-gray-900">Deal Velocity</span>
                 <TrendingUp className="w-4 h-4 text-green-500" />
             </div>
             <div className="flex items-end justify-between space-x-2 h-10">
                 {[40, 65, 30, 85, 50, 90, 60].map((h, i) => (
                    <div key={i} className="flex-1 bg-gray-100 rounded-t-sm relative group/bar">
                        <div 
                            className={`absolute bottom-0 left-0 right-0 rounded-t-sm transition-all duration-500 ${i === 5 ? 'bg-[#009999]' : 'bg-gray-300'}`} 
                            style={{ height: `${h}%` }} 
                        />
                    </div>
                 ))}
             </div>
             <p className="text-[10px] text-gray-400 mt-3 text-center font-medium">Your velocity is <span className="text-[#009999]">15% higher</span> than team avg.</p>
          </div>

       </div>
    </div>
  );
};

export default FutureEnhancementsPanel;