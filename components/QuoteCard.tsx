import React from 'react';
import { Quote } from '../types';
import { 
  MoreHorizontal, ArrowRight, FileText, 
  Layers, Box, Clock
} from 'lucide-react';

interface QuoteCardProps {
  quote: Quote;
  onClick: (quote: Quote) => void;
}

const QuoteCard: React.FC<QuoteCardProps> = ({ quote, onClick }) => {
  // Helpers for styling based on status
  const getStatusStyle = (status: string) => {
    switch(status) {
      case 'Finalized': return 'bg-green-50 text-green-700 border-green-100';
      case 'Awaiting Approval': return 'bg-amber-50 text-amber-700 border-amber-100';
      case 'In Review': return 'bg-blue-50 text-blue-700 border-blue-100';
      case 'Draft': return 'bg-gray-100 text-gray-600 border-gray-200';
      case 'Converted': return 'bg-[#009999] text-white border-transparent';
      default: return 'bg-gray-50 text-gray-600';
    }
  };

  // Helper for side strip color to match the status label
  const getSideStripColor = (status: string) => {
    switch(status) {
      case 'Finalized': return 'bg-green-500';
      case 'Awaiting Approval': return 'bg-amber-500';
      case 'In Review': return 'bg-blue-500';
      case 'Draft': return 'bg-gray-400';
      case 'Converted': return 'bg-[#009999]';
      default: return 'bg-gray-300';
    }
  };

  const getTypeIcon = (type: string) => {
    switch(type) {
      case 'Mixed Bundle': return <Layers className="w-3.5 h-3.5" />;
      case 'Hardware': return <Box className="w-3.5 h-3.5" />;
      case 'Subscription': return <Clock className="w-3.5 h-3.5" />;
      default: return <FileText className="w-3.5 h-3.5" />;
    }
  };

  return (
    <div 
      onClick={() => onClick(quote)}
      className="group bg-white rounded-[24px] p-4 border border-gray-200 shadow-sm hover:shadow-lg transition-all cursor-pointer"
    >
      {/* Top Row: ID & Status */}
      <div className="flex justify-between items-start mb-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-2 mb-0.5">
             <h3 className="font-bold text-gray-900 text-base group-hover:text-[#009999] transition-colors truncate">{quote.id}</h3>
             {quote.aiInsight && (
                <div className="w-2 h-2 bg-[#009999] rounded-full flex-shrink-0" title="Einstein Insight Available" />
             )}
          </div>
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wide truncate">{quote.customer}</p>
        </div>
        
        <div className="ml-3 flex-shrink-0">
            <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase tracking-widest border ${getStatusStyle(quote.status)}`}>
              {quote.status}
            </span>
        </div>
      </div>

      {/* Middle Row: Content & Value */}
      <div className="flex items-center justify-between mb-3">
         <div className="flex items-center space-x-3 flex-1 min-w-0">
            <span className={`flex items-center space-x-1.5 px-2 py-0.5 rounded-lg text-[10px] font-bold uppercase tracking-wider bg-gray-50 text-gray-600 border border-gray-100 flex-shrink-0`}>
                {getTypeIcon(quote.type)}
                <span>{quote.type}</span>
            </span>
            <span className="text-[10px] font-medium text-gray-400 whitespace-nowrap">{quote.items} Items</span>
            <span className="text-[10px] font-medium text-gray-400 text-gray-400">•</span>
            <span className="text-[10px] font-medium text-gray-400 truncate">Updated {quote.lastUpdated}</span>
         </div>
         <div className="text-right ml-4 flex-shrink-0">
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-0.5">Total Value</p>
            <p className="text-xl font-black text-gray-900">${quote.totalValue.toLocaleString()}</p>
         </div>
      </div>

      {/* Footer: Micro CTAs */}
      <div className="pt-3 border-t border-gray-50 flex justify-between items-center">
        <div className="flex items-center space-x-2">
             <div className="flex -space-x-2">
                {[1,2].map((_, i) => (
                    <div key={i} className="w-5 h-5 rounded-full border-2 border-white bg-gray-200 flex items-center justify-center text-[8px] font-bold text-gray-500">
                        {String.fromCharCode(65+i)}
                    </div>
                ))}
             </div>
             <span className="text-[10px] font-medium text-gray-400">+ {Math.floor(Math.random() * 3) + 1} others</span>
        </div>
        
        <div className="flex items-center">
           <button 
             onClick={(e) => {
               e.stopPropagation();
               onClick(quote);
             }}
             className="flex items-center space-x-1.5 px-4 py-1.5 bg-[#009999] text-white rounded-full text-xs font-bold hover:bg-[#007a7a] transition-all group/btn shadow-sm"
           >
              <span>View Details</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
           </button>
        </div>
      </div>
    </div>
  );
};

export default QuoteCard;