import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import QuoteActions from './QuoteActions';

interface ProductSummaryProps {
  product: {
    name: string;
    price: string;
    oldPrice?: string;
    subscriptionPrice: string;
    subscriptionOptions: { label: string; value: string }[];
    ref?: string;
    description?: string;
  };
  onRequestQuote: () => void;
}

const ProductSummary: React.FC<ProductSummaryProps> = ({ product, onRequestQuote }) => {
  const [qty, setQty] = useState(1);
  const [duration, setDuration] = useState(product.subscriptionOptions?.[0]?.value || "12");

  return (
    <div className="flex flex-col space-y-4 text-left h-full">
      <div className="space-y-3">
        <div className="flex items-center space-x-3">
          <span className="px-3 py-1 bg-teal-50 text-[#009999] text-[10px] font-black uppercase tracking-widest rounded-md border border-teal-100/50">Enterprise Ready</span>
          <span className="text-gray-400 text-xs font-bold">Ref: {product.ref || 'SIE-GEN-001'}</span>
        </div>
        <h1 className="text-4xl font-black text-gray-900 tracking-tight leading-tight">{product.name}</h1>
        <p className="text-gray-500 leading-relaxed font-medium text-sm">
          {product.description || "Industrial component designed for high-reliability medical site deployments."}
        </p>
      </div>

      <div className="flex items-end space-x-4 pt-1">
        <div>
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Total Unit Investment</p>
          <div className="flex items-baseline space-x-3">
             <span className="text-3xl font-black text-gray-900">{product.price}</span>
             {product.oldPrice && <span className="text-lg font-bold text-gray-300 line-through">{product.oldPrice}</span>}
          </div>
        </div>
        {product.subscriptionPrice !== "$0/mo" && (
          <div className="border-l border-gray-100 pl-6 pb-1">
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Recurring Subscription</p>
            <p className="text-xl font-black text-[#009999]">{product.subscriptionPrice}</p>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
        {product.subscriptionOptions && product.subscriptionOptions.length > 0 && product.subscriptionPrice !== "$0/mo" && (
          <div className="space-y-1.5">
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Subscription Duration</p>
            <select 
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="w-full h-[52px] bg-[#F8FAFC] border border-gray-200 px-4 rounded-lg font-bold text-gray-800 focus:ring-2 focus:ring-[#009999] outline-none appearance-none cursor-pointer text-sm"
            >
              {product.subscriptionOptions.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>
        )}
        <div className="space-y-1.5">
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Quantity</p>
          <div className="flex items-center h-[52px] bg-[#F8FAFC] border border-gray-200 px-4 rounded-lg justify-between">
            <button onClick={() => setQty(Math.max(1, qty - 1))} className="p-1 hover:text-[#009999] text-gray-400 transition-colors"><Minus className="w-4 h-4" /></button>
            <span className="font-black text-gray-900 text-base w-10 text-center">{qty}</span>
            <button onClick={() => setQty(qty + 1)} className="p-1 hover:text-[#009999] text-gray-400 transition-colors"><Plus className="w-4 h-4" /></button>
          </div>
        </div>
      </div>

      <div className="pt-1">
        <QuoteActions onRequestQuote={onRequestQuote} />
      </div>
    </div>
  );
};

export default ProductSummary;