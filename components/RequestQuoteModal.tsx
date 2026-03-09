import React, { useState } from 'react';
import { X, Send, MapPin, ClipboardList } from 'lucide-react';

interface RequestQuoteModalProps {
  productName: string;
  productId?: string;
  productPrice?: string;
  productImage?: string;
  onClose: () => void;
  onOpenLiveQuote?: () => void;
  onAddToLiveQuote?: (item: any) => void;
}

const RequestQuoteModal: React.FC<RequestQuoteModalProps> = ({ productName, productId, productPrice, productImage, onClose, onOpenLiveQuote, onAddToLiveQuote }) => {
  const [formData, setFormData] = useState({
    qty: '1',
    locations: 'New York Hub',
    notes: ''
  });

  const handleOpenLiveQuote = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Add product to live quote if handler is available
    if (onAddToLiveQuote && productId) {
      const numericPrice = productPrice ? Number(productPrice.replace(/[^0-9.-]+/g, "")) : 0;
      onAddToLiveQuote({
        id: productId,
        name: productName,
        desc: `Requested from ${formData.locations}`,
        price: numericPrice,
        originalPrice: numericPrice,
        qty: parseInt(formData.qty) || 1,
        image: productImage || '',
        isFromQuote: true
      });
    }
    
    onClose();
    if (onOpenLiveQuote) {
      // Small delay to allow modal to close smoothly
    setTimeout(() => {
        onOpenLiveQuote();
      }, 100);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm" onClick={onClose} />
      
      <div className="bg-white rounded-[40px] w-full max-w-xl shadow-2xl relative overflow-hidden animate-in zoom-in-95 duration-300">
        <form onSubmit={handleOpenLiveQuote} className="p-10 space-y-8">
            <div className="flex justify-between items-start">
               <div className="text-left space-y-1">
                  <h3 className="text-2xl font-black text-gray-900 tracking-tight">Request Official Quote</h3>
                  <p className="text-sm text-gray-500 font-medium">For: <span className="text-[#009999] font-bold">{productName}</span></p>
               </div>
               <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors"><X className="w-6 h-6 text-gray-400" /></button>
            </div>

            <div className="space-y-6">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2 text-left">
                     <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Quantity Requested</label>
                     <input 
                      type="number" 
                      value={formData.qty} 
                      onChange={(e) => setFormData({...formData, qty: e.target.value})}
                      className="w-full bg-[#F8FAFC] border border-gray-200 px-5 py-4 rounded-full font-bold text-gray-800 focus:ring-2 focus:ring-[#009999] outline-none" 
                     />
                  </div>
                  <div className="space-y-2 text-left">
                     <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Delivery Location</label>
                     <div className="relative">
                        <select 
                          value={formData.locations}
                          onChange={(e) => setFormData({...formData, locations: e.target.value})}
                          className="w-full bg-[#F8FAFC] border border-gray-200 px-5 py-4 rounded-full font-bold text-gray-800 focus:ring-2 focus:ring-[#009999] outline-none appearance-none cursor-pointer"
                        >
                          <option>New York Hub</option>
                          <option>Toronto Medical</option>
                          <option>London Logistics</option>
                          <option>Multi-Site (Manual List)</option>
                        </select>
                        <MapPin className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300 pointer-events-none" />
                     </div>
                  </div>
               </div>

               <div className="space-y-2 text-left">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Additional Project Notes</label>
                  <textarea 
                    rows={4}
                    placeholder="Describe specific site constraints or timeline requirements..."
                    value={formData.notes}
                    onChange={(e) => setFormData({...formData, notes: e.target.value})}
                    className="w-full bg-[#F8FAFC] border border-gray-200 px-5 py-4 rounded-3xl font-medium text-gray-800 focus:ring-2 focus:ring-[#009999] outline-none resize-none"
                  />
               </div>

               <div className="p-4 bg-teal-50 rounded-2xl flex items-start space-x-3 text-left">
                  <ClipboardList className="w-5 h-5 text-[#009999] flex-shrink-0 mt-0.5" />
                  <p className="text-[11px] text-[#007a7a] font-medium leading-relaxed">
                    Contact information will be auto-filled from your JD profile (Jane Doe, Regional Procurement Mgr). Estimated response time: &lt; 4 hours.
                  </p>
               </div>
            </div>

            <button 
              type="submit"
              className="w-full py-5 bg-[#009999] text-white rounded-full font-black text-sm uppercase tracking-widest shadow-xl shadow-teal-500/20 hover:bg-[#007a7a] transition-all active:scale-95 flex items-center justify-center space-x-3"
            >
              <Send className="w-5 h-5" />
              <span>Open Live Quote</span>
            </button>
          </form>
      </div>
    </div>
  );
};

export default RequestQuoteModal;