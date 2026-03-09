import React, { useState } from 'react';
import { Quote } from '../types';
import { 
  X, Bot, Clock, FileText, CheckCircle2, 
  AlertCircle, ChevronRight, User, Plus, History, Sparkles
} from 'lucide-react';

interface QuoteDetailDrawerProps {
  quote: Quote | null;
  onClose: () => void;
}

const QuoteDetailDrawer: React.FC<QuoteDetailDrawerProps> = ({ quote, onClose }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'activity'>('overview');

  if (!quote) return null;

  return (
    <div className="fixed inset-y-0 right-0 w-[480px] bg-white shadow-2xl transform transition-transform duration-300 z-[60] flex flex-col animate-in slide-in-from-right">
      
      {/* Header */}
      <div className="px-8 py-6 border-b border-gray-200 flex items-center justify-between bg-white">
         <div>
            <div className="flex items-center space-x-2 mb-1">
                <span className="text-xs font-black text-gray-400 uppercase tracking-widest">Quote Details</span>
                <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase border ${
                    quote.status === 'Finalized' ? 'bg-green-50 text-green-600 border-green-100' : 'bg-gray-50 text-gray-500 border-gray-200'
                }`}>
                    {quote.status}
                </span>
            </div>
            <h2 className="text-2xl font-black text-gray-900 tracking-tight">{quote.id}</h2>
         </div>
         <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full text-gray-400 hover:text-gray-900 transition-colors">
            <X className="w-6 h-6" />
         </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-100 px-8">
         <button 
            onClick={() => setActiveTab('overview')}
            className={`py-4 mr-8 text-sm font-bold border-b-2 transition-colors ${activeTab === 'overview' ? 'border-[#009999] text-[#009999]' : 'border-transparent text-gray-400 hover:text-gray-600'}`}
         >
            Overview
         </button>
         <button 
            onClick={() => setActiveTab('activity')}
            className={`py-4 text-sm font-bold border-b-2 transition-colors ${activeTab === 'activity' ? 'border-[#009999] text-[#009999]' : 'border-transparent text-gray-400 hover:text-gray-600'}`}
         >
            Activity & Comments
         </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-8 space-y-8 bg-[#F9FAFB]">
        {activeTab === 'overview' ? (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2">
                
                {/* Einstein Suggestion Card */}
                {quote.aiInsight && (
                    <div className="bg-white p-6 rounded-[32px] border border-gray-200 shadow-sm">
                        <div className="flex items-start space-x-4 mb-4">
                            <div className="p-2.5 bg-[#E6F7F7] text-[#009999] rounded-xl flex-shrink-0">
                                <Bot className="w-5 h-5" />
                            </div>
                            <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                                    <span className="text-xs font-black text-[#009999] uppercase tracking-wider">Einstein Suggestion</span>
                                    <Sparkles className="w-3.5 h-3.5 text-[#009999]" />
                                </div>
                                <p className="text-sm font-semibold text-gray-800 leading-relaxed">
                                    {quote.aiInsight}
                                </p>
                            </div>
                        </div>
                        <div className="flex items-center space-x-3 pt-4 border-t border-gray-100">
                            <button className="flex-1 py-2.5 bg-[#009999] text-white rounded-full text-xs font-bold hover:bg-[#007a7a] transition-colors shadow-sm active:scale-95">
                                Apply Suggestion
                            </button>
                            <button className="px-4 py-2.5 text-gray-500 text-xs font-bold hover:text-gray-700 hover:bg-gray-50 rounded-full transition-colors">
                                Dismiss
                            </button>
                        </div>
                    </div>
                )}

                {/* Main Info */}
                <div className="bg-white p-6 rounded-[24px] border border-gray-200 shadow-sm space-y-6">
                    <div>
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Customer Entity</p>
                        <p className="text-lg font-bold text-gray-900">{quote.customer}</p>
                        <div className="flex items-center space-x-2 mt-2">
                            <div className="w-5 h-5 bg-gray-100 rounded-full flex items-center justify-center text-[10px] font-bold text-gray-500">
                                NY
                            </div>
                            <span className="text-sm text-gray-500 font-medium">{quote.location}</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-50">
                        <div>
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Total Value</p>
                            <p className="text-xl font-black text-gray-900">${quote.totalValue.toLocaleString()}</p>
                        </div>
                        <div>
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Deal Owner</p>
                            <div className="flex items-center space-x-2">
                                <div className="w-6 h-6 bg-teal-50 rounded-full flex items-center justify-center text-[#009999] text-[10px] font-bold">
                                    {quote.owner.split(' ').map(n => n[0]).join('')}
                                </div>
                                <p className="text-sm font-bold text-gray-700">{quote.owner}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Timeline Step */}
                <div className="bg-white p-6 rounded-[24px] border border-gray-200 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                        <span className="text-xs font-bold text-gray-900">Progress</span>
                        <span className="text-xs font-bold text-[#009999]">{quote.progress}% Complete</span>
                    </div>
                    <div className="relative pl-4 space-y-6">
                        <div className="absolute left-[7px] top-2 bottom-2 w-0.5 bg-gray-100" />
                        
                        <div className="flex items-start space-x-3 relative">
                            <div className="w-4 h-4 rounded-full bg-green-500 border-2 border-white z-10 shadow-sm mt-0.5 flex items-center justify-center">
                                <CheckCircle2 className="w-2.5 h-2.5 text-white" />
                            </div>
                            <div>
                                <p className="text-xs font-bold text-gray-900">Draft Created</p>
                                <p className="text-[10px] text-gray-400">Oct 20, 2:30 PM</p>
                            </div>
                        </div>
                        
                        <div className="flex items-start space-x-3 relative">
                            <div className="w-4 h-4 rounded-full bg-blue-500 border-2 border-white z-10 shadow-sm mt-0.5 flex items-center justify-center">
                                <Clock className="w-2.5 h-2.5 text-white" />
                            </div>
                            <div>
                                <p className="text-xs font-bold text-gray-900">Internal Review</p>
                                <p className="text-[10px] text-gray-400">In Progress</p>
                            </div>
                        </div>

                        <div className="flex items-start space-x-3 relative opacity-40">
                            <div className="w-4 h-4 rounded-full bg-gray-300 border-2 border-white z-10 shadow-sm mt-0.5" />
                            <div>
                                <p className="text-xs font-bold text-gray-900">Customer Approval</p>
                                <p className="text-[10px] text-gray-400">Pending</p>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        ) : (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2">
                {/* Collaborators */}
                <div className="flex items-center justify-between">
                    <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest">Collaborators</h4>
                    <button className="text-[#009999] hover:bg-teal-50 p-1.5 rounded-full transition-colors">
                        <Plus className="w-4 h-4" />
                    </button>
                </div>
                <div className="flex -space-x-2 overflow-hidden py-1">
                    {[1,2,3].map(i => (
                        <div key={i} className="inline-block h-8 w-8 rounded-full ring-2 ring-white bg-gray-200 flex items-center justify-center text-xs font-bold text-gray-500">
                           U{i}
                        </div>
                    ))}
                </div>

                {/* Comment Input */}
                <div className="relative">
                    <textarea 
                        rows={3} 
                        className="w-full bg-white border border-gray-200 rounded-3xl p-4 text-sm focus:ring-2 focus:ring-[#009999] outline-none resize-none"
                        placeholder="Add a note or @mention..."
                    />
                    <div className="absolute bottom-4 right-4 flex space-x-2">
                        <button className="p-1.5 bg-gray-100 hover:bg-gray-200 rounded-full text-gray-500 transition-colors">
                            <User className="w-3.5 h-3.5" />
                        </button>
                    </div>
                </div>

                {/* Activity Feed */}
                <div className="space-y-4">
                    <div className="flex space-x-3">
                        <div className="w-8 h-8 bg-teal-50 rounded-full flex items-center justify-center text-[#009999] text-xs font-bold flex-shrink-0">
                            JD
                        </div>
                        <div className="bg-white p-3 rounded-xl rounded-tl-none border border-gray-100 shadow-sm text-sm text-gray-600 px-5">
                            <p className="font-bold text-gray-900 text-xs mb-1">James Doe</p>
                            Updated the discount tier to <span className="font-bold text-[#009999]">Level 2</span> based on the new volume projection.
                        </div>
                    </div>
                     <div className="flex space-x-3">
                        <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-gray-500 text-xs font-bold flex-shrink-0">
                            SYS
                        </div>
                        <div className="text-xs text-gray-400 italic py-2">
                            Quote status changed to <span className="font-bold text-gray-500">In Review</span> by System.
                        </div>
                    </div>
                </div>
            </div>
        )}
      </div>

      {/* Footer CTAs */}
      <div className="p-6 border-t border-gray-100 bg-white space-y-3">
         <button className="w-full py-4 bg-[#009999] text-white rounded-full font-black text-sm uppercase tracking-widest shadow-lg hover:bg-[#007a7a] transition-all active:scale-95 flex items-center justify-center space-x-2">
            <span>Continue Quote</span>
            <ChevronRight className="w-4 h-4" />
         </button>
         <div className="grid grid-cols-2 gap-3">
            <button className="py-3 bg-white border border-gray-200 text-gray-700 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-gray-50 transition-all">
                Share
            </button>
            <button className="py-3 bg-white border border-gray-200 text-gray-700 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-gray-50 transition-all">
                Export PDF
            </button>
         </div>
      </div>
    </div>
  );
};

export default QuoteDetailDrawer;