import React, { useState } from 'react';
import { Package, ChevronDown, CheckCircle2, ShieldCheck, Zap } from 'lucide-react';
import GeminiImage from './GeminiImage';

interface BundleItem {
  id: string;
  name: string;
  qty: number;
  price: string;
  type: string;
  notes: string;
  imageUrl?: string;
}

interface BundleListProps {
  items: BundleItem[];
}

const BundleList: React.FC<BundleListProps> = ({ items }) => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-gray-100 pb-4">
        <h2 className="text-2xl font-bold text-gray-900">Items Included ({items.length})</h2>
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center space-x-2 text-xs font-bold text-gray-400 hover:text-gray-900 uppercase tracking-widest transition-colors"
        >
          <span>{isOpen ? 'Hide Details' : 'Show Details'}</span>
          <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
        </button>
      </div>

      {isOpen && (
        <div className="space-y-4 animate-in slide-in-from-top-4 duration-500">
          <div className="bg-[#F8FAFC] rounded-[32px] border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-white border-b border-gray-200">
                    <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest">Image</th>
                    <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest">Item Name</th>
                    <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest">Qty</th>
                    <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest">Price</th>
                    <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest">Type</th>
                    <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest">Term/Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item, idx) => {
                    const isSub = item.type === 'Subscription';
                    return (
                      <tr key={item.id} className={`${idx !== items.length - 1 ? 'border-b border-gray-100/50' : ''} hover:bg-white/50 transition-colors group`}>
                        <td className="px-8 py-6">
                          <div className="w-16 h-16 bg-white rounded-xl border border-gray-200 overflow-hidden flex items-center justify-center group-hover:shadow-sm transition-all relative">
                            {item.imageUrl ? (
                              <GeminiImage src={item.imageUrl} alt={item.name} fill />
                            ) : (
                              <Package className={`w-10 h-10 ${isSub ? 'text-amber-500' : 'text-[#009999]'}`} />
                            )}
                          </div>
                        </td>
                        <td className="px-8 py-6 font-bold text-gray-900">{item.name}</td>
                        <td className="px-8 py-6 font-black text-gray-500">{item.qty}</td>
                        <td className="px-8 py-6 font-bold text-gray-900">{item.price}</td>
                        <td className="px-8 py-6">
                          <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border ${
                            isSub ? 'bg-amber-50 text-amber-600 border-amber-100' : 
                            item.type === 'Hardware' ? 'bg-teal-50 text-[#009999] border-teal-100' : 'bg-blue-50 text-blue-600 border-blue-100'
                          }`}>
                            {item.type}
                          </span>
                        </td>
                        <td className="px-8 py-6 text-sm text-gray-500 font-medium">{item.notes}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Accordion Specs placeholder */}
      <div className="border border-gray-200 rounded-[20px] p-6 text-left flex items-center justify-between group cursor-pointer hover:bg-gray-50 transition-all">
        <div className="flex items-center space-x-4">
           <ShieldCheck className="w-5 h-5 text-gray-400" />
           <span className="font-bold text-gray-900">Technical Specifications & Compliance Info</span>
        </div>
        <ChevronDown className="w-5 h-5 text-gray-300 group-hover:text-gray-900 transition-all" />
      </div>
    </div>
  );
};

export default BundleList;