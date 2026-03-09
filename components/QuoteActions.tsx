import React, { useState } from 'react';
import { ShoppingBag, FileText } from 'lucide-react';

interface QuoteActionsProps {
  onRequestQuote: () => void;
}

const QuoteActions: React.FC<QuoteActionsProps> = ({ onRequestQuote }) => {
  const [loading, setLoading] = useState<string | null>(null);

  const handleAction = (type: string) => {
    setLoading(type);
    setTimeout(() => {
      setLoading(null);
      if (type === 'Quote List') {
        onRequestQuote(); // Use the modal for Add to Quote now that Add to List is gone
      } else {
        alert(`${type} successful!`);
      }
    }, 800);
  };

  return (
    <div className="space-y-4 w-full">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <button 
          onClick={() => handleAction('Cart')}
          className="flex items-center justify-center space-x-3 py-5 bg-[#009999] text-white rounded-full font-black text-sm uppercase tracking-widest hover:bg-[#007a7a] transition-all shadow-xl shadow-teal-500/10 active:scale-95 relative overflow-hidden group"
        >
          {loading === 'Cart' ? (
             <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <>
              <ShoppingBag className="w-5 h-5 group-hover:scale-110 transition-transform" />
              <span>Add to Cart</span>
            </>
          )}
        </button>

        <button 
          onClick={() => handleAction('Quote List')}
          className="flex items-center justify-center space-x-3 py-5 bg-white text-[#009999] border-2 border-[#009999] rounded-full font-black text-sm uppercase tracking-widest hover:bg-teal-50 transition-all active:scale-95 group"
        >
          {loading === 'Quote List' ? (
             <div className="w-5 h-5 border-2 border-[#009999]/30 border-t-[#009999] rounded-full animate-spin" />
          ) : (
            <>
              <FileText className="w-5 h-5 group-hover:scale-110 transition-transform" />
              <span>Add to Quote</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default QuoteActions;