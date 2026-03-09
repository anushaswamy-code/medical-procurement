import React, { useState } from 'react';
import { Plus, ShoppingCart, Check, Loader2 } from 'lucide-react';

interface AddOnCardProps {
  addon: {
    id: string;
    name: string;
    price: string;
    image: string;
  };
  onAddToQuote?: () => void;
}

const AddOnCard: React.FC<AddOnCardProps> = ({ addon, onAddToQuote }) => {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleQuoteClick = () => {
    if (status !== 'idle') return;
    
    setStatus('loading');
    setTimeout(() => {
        if (onAddToQuote) onAddToQuote();
        setStatus('success');
        
        // Reset after 2 seconds
        setTimeout(() => {
            setStatus('idle');
        }, 2000);
    }, 600);
  };

  return (
    <div className="bg-[#F8FAFC] border border-gray-200 rounded-[32px] p-6 flex flex-col group hover:shadow-xl hover:-translate-y-2 transition-all relative">
      
      <div className="h-40 mb-6 bg-white rounded-[24px] overflow-hidden group-hover:shadow-inner transition-all">
        <img src={addon.image} alt={addon.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
      </div>

      <div className="text-left flex-1 space-y-2 mb-6">
        <h4 className="font-bold text-gray-900 text-sm line-clamp-2 h-10">{addon.name}</h4>
        <p className="text-lg font-black text-[#009999]">{addon.price}</p>
      </div>

      <div className="grid grid-cols-2 gap-2">
         <button 
            onClick={handleQuoteClick}
            className={`flex items-center justify-center py-3 border rounded-full transition-all shadow-sm active:scale-95 ${
                status === 'success' 
                    ? 'bg-green-50 border-green-200 text-green-700' 
                    : 'bg-white border-gray-200 hover:bg-[#009999] hover:text-white group/btn'
            }`}
         >
            {status === 'loading' ? (
                <Loader2 className="w-4 h-4 animate-spin" />
            ) : status === 'success' ? (
                <>
                    <Check className="w-4 h-4 mr-1" />
                    <span className="text-[10px] font-black uppercase tracking-widest">Added</span>
                </>
            ) : (
                <>
                    <Plus className="w-4 h-4 mr-1 group-hover/btn:scale-110" />
                    <span className="text-[10px] font-black uppercase tracking-widest">Quote</span>
                </>
            )}
         </button>
         <button className="flex items-center justify-center py-3 bg-[#009999] text-white rounded-full hover:bg-[#007a7a] transition-all shadow-md active:scale-95">
            <ShoppingCart className="w-4 h-4 mr-1" />
            <span className="text-[10px] font-black uppercase tracking-widest">Add</span>
         </button>
      </div>
    </div>
  );
};

export default AddOnCard;