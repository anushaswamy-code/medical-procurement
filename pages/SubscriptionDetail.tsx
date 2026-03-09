import React, { useState } from 'react';
import { 
  ArrowLeft, Settings, FileText, Download, 
  CreditCard, Plus, CheckCircle2, ChevronRight, 
  ChevronDown, HelpCircle, Pause, Play, XCircle, 
  AlertCircle, History, Bot, Sparkles
} from 'lucide-react';

interface SubscriptionDetailProps {
  subscriptionId: string | null;
  onBack: () => void;
}

const SubscriptionDetail: React.FC<SubscriptionDetailProps> = ({ subscriptionId, onBack }) => {
  const [isTimelineOpen, setIsTimelineOpen] = useState(true);
  const [autoRenew, setAutoRenew] = useState(true);

  // Subscription data mapping
  const subscriptionDataMap: Record<string, any> = {
    's1': {
      name: "Simatic Net",
      qty: 1,
      term: "Every Month · 12 Months",
      type: "Enterprise License",
      price: "$525.00",
      tax: "$42.00",
      startDate: "Nov 26, 2025",
      endDate: "Nov 27, 2026",
      nextBilling: "Dec 26, 2025",
      cardLast4: "4242",
      cardType: "visa",
      imageUrl: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=400",
      description: "Industrial automation network infrastructure for seamless device connectivity and data exchange."
    },
    's2': {
      name: "Monthly On-Site Service Audits",
      qty: 1,
      term: "Every Month · 24 Months",
      type: "Priority Tier Support",
      price: "$3,250.00",
      tax: "$260.00",
      startDate: "Nov 26, 2025",
      endDate: "Nov 27, 2027",
      nextBilling: "Dec 26, 2025",
      cardLast4: "8819",
      cardType: "mastercard",
      imageUrl: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?q=80&w=400&h=400&auto=format&fit=crop",
      description: "Regular on-site technical audits and preventive maintenance to ensure optimal system performance."
    },
    's3': {
      name: "Simatic Net - ABL Connect",
      qty: 1,
      term: "Every Month · 12 Months",
      type: "Enterprise Connectivity",
      price: "$849.00",
      tax: "$67.92",
      startDate: "Nov 26, 2025",
      endDate: "Nov 27, 2026",
      nextBilling: "Dec 27, 2025",
      cardLast4: "5501",
      cardType: "visa",
      imageUrl: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=400",
      description: "Advanced business logic connectivity layer for enterprise automation systems."
    },
    's4': {
      name: "Access MyData / Collector",
      qty: 2,
      term: "Monthly · Until Cancelled",
      type: "Global Data Hub Tier",
      price: "$2,180.00",
      tax: "$174.40",
      startDate: "Jan 16, 2025",
      endDate: "N/A",
      nextBilling: "Dec 15, 2025",
      cardLast4: "9920",
      cardType: "visa",
      imageUrl: "https://images.unsplash.com/photo-1551288049-bbdac8626ad1?auto=format&fit=crop&q=80&w=400",
      description: "Direct telemetry bridge connecting high-fidelity imaging units to the Siemens Fleet Archive."
    },
    's5': {
      name: "Alarm Control Center",
      qty: 1,
      term: "Recurring · Indefinite",
      type: "Critical Safety Pack",
      price: "$1,450.00",
      tax: "$116.00",
      startDate: "Feb 10, 2025",
      endDate: "N/A",
      nextBilling: "Dec 10, 2025",
      cardLast4: "3341",
      cardType: "mastercard",
      imageUrl: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=400&h=400&auto=format&fit=crop",
      description: "Centralized alarm management and critical safety monitoring system for facility operations."
    }
  };

  // Get subscription data based on ID, fallback to default if not found
  const subData = subscriptionId && subscriptionDataMap[subscriptionId] 
    ? subscriptionDataMap[subscriptionId]
    : subscriptionDataMap['s4']; // Default fallback

  return (
    <div className="max-w-6xl mx-auto space-y-10 animate-in fade-in slide-in-from-right-4 duration-500 pb-32 px-4 relative">
      
      {/* 1. PAGE HEADER */}
      <div className="flex justify-between items-end pt-8">
        <div className="text-left space-y-2">
          <nav className="flex items-center space-x-2 text-xs font-bold text-gray-400 uppercase tracking-widest">
            <button onClick={onBack} className="hover:text-[#009999] transition-colors">My Subscriptions</button>
            <span className="text-gray-300">/</span>
            <span className="text-[#009999]">{subData.name}</span>
          </nav>
          <h1 className="text-4xl font-black text-gray-900 tracking-tight">{subData.name}</h1>
        </div>
        <button className="p-3 bg-white border border-gray-200 rounded-2xl shadow-sm text-gray-400 hover:text-gray-900 transition-all hover:shadow-md active:scale-95">
          <Settings size={22} />
        </button>
      </div>

      {/* 2. MAIN SUMMARY CARD */}
      <div className="bg-white rounded-[32px] border border-gray-200 p-10 flex flex-col md:grid md:grid-cols-2 gap-12 shadow-sm relative overflow-hidden text-left">
        {/* Left Section */}
        <div className="flex items-start space-x-8">
          <div className="w-32 h-32 bg-gray-50 rounded-[28px] overflow-hidden border border-gray-100/50 shadow-inner flex-shrink-0">
            <img src={subData.imageUrl} alt={subData.name} className="w-full h-full object-cover" />
          </div>
          <div className="space-y-4">
            <div>
              <h2 className="text-[22px] font-black text-gray-900 leading-tight tracking-tight">{subData.name}</h2>
              <p className="text-sm font-bold text-[#009999] mt-1">{subData.type}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="px-4 py-1.5 bg-gray-50 border border-gray-100 rounded-2xl text-[11px] font-black text-gray-600 uppercase tracking-wide">
                Quantity: {subData.qty}
              </span>
              <span className="px-4 py-1.5 bg-teal-50 border border-teal-100/20 rounded-2xl text-[11px] font-black text-[#009999] uppercase tracking-wide">
                {subData.term}
              </span>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed max-w-xs line-clamp-2">
              {subData.description || "Enterprise subscription service for advanced connectivity and support."}
            </p>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex flex-col justify-between items-end border-l border-gray-50 pl-12">
          {/* Stacked Price and Card Details */}
          <div className="flex flex-col items-end space-y-4 mb-8">
            <div className="text-right">
              <p className="text-3xl font-black text-gray-900 leading-none">{subData.price}</p>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">/ Month + {subData.tax} Tax</p>
            </div>
            {/* Payment Badge - Styled as requested */}
            <div className="flex items-center space-x-2 bg-gray-50 px-3 py-1.5 rounded-2xl border border-gray-100/50 shadow-sm">
              {subData.cardType === 'visa' ? (
                <div className="w-8 h-5 bg-[#1A1F71] rounded-sm flex items-center justify-center relative overflow-hidden">
                  <span className="text-[7px] italic font-black text-white transform -skew-x-12 tracking-tighter">VISA</span>
                  <div className="absolute right-0 top-0 bottom-0 w-1 bg-[#F7B600]" />
                </div>
              ) : (
                <div className="w-8 h-5 bg-white flex items-center justify-center space-x-[-10px]">
                  <div className="w-4 h-4 bg-[#EB001B] rounded-full opacity-90" />
                  <div className="w-4 h-4 bg-[#F79E1B] rounded-full opacity-90" />
                </div>
              )}
              <span className="text-[11px] font-black text-gray-500 tracking-wider">•••• {subData.cardLast4}</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-8 w-full">
            <div className="text-left">
              <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">Start Date</p>
              <p className="text-sm font-bold text-gray-800">{subData.startDate}</p>
            </div>
            <div className="text-left">
              <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">End Date</p>
              <p className="text-sm font-bold text-gray-800">{subData.endDate}</p>
            </div>
            <div className="text-left">
              <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">Next Billing</p>
              <p className="text-sm font-bold text-gray-800">{subData.nextBilling}</p>
            </div>
          </div>
        </div>
      </div>

      {/* 3. SPLIT LAYOUT BODY */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 text-left">
        
        {/* LEFT COLUMN: MAIN CONTENT (8 Units) */}
        <div className="lg:col-span-8 space-y-12">
          
          {/* (A) Payment Details - Moved up */}
          <section className="space-y-6">
            <h3 className="text-xl font-bold text-gray-900">Payment Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all group flex items-center justify-between text-left">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-white rounded-2xl shadow-sm border border-gray-100 flex items-center justify-center overflow-hidden">
                    {/* Card Logo */}
                    {subData.cardType === 'visa' ? (
                      <div className="w-10 h-6 bg-[#1A1F71] rounded-sm flex items-center justify-center relative overflow-hidden">
                        <span className="text-[8px] italic font-black text-white transform -skew-x-12 tracking-tighter">VISA</span>
                        <div className="absolute right-0 top-0 bottom-0 w-1 bg-[#F7B600]" />
                      </div>
                    ) : (
                      <div className="w-10 h-6 bg-white flex items-center justify-center space-x-[-10px]">
                        <div className="w-5 h-5 bg-[#EB001B] rounded-full opacity-90" />
                        <div className="w-5 h-5 bg-[#F79E1B] rounded-full opacity-90" />
                      </div>
                    )}
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-bold text-gray-900">{subData.cardType === 'visa' ? 'Visa' : 'Mastercard'} ending in {subData.cardLast4}</p>
                    <p className="text-[11px] font-medium text-gray-500">Primary Method • Exp 05/27</p>
                  </div>
                </div>
                <button className="text-[11px] font-black text-[#009999] uppercase tracking-widest hover:underline">Edit</button>
              </div>
              <button className="bg-white p-6 rounded-2xl border border-dashed border-gray-200 flex items-center justify-center space-x-3 text-gray-400 hover:border-[#009999] hover:text-[#009999] transition-all group">
                <Plus size={18} className="group-hover:scale-110 transition-transform" />
                <span className="text-[11px] font-black uppercase tracking-widest">Add Alternate Payment</span>
              </button>
            </div>
          </section>

          {/* (B) Related Documents - Moved down */}
          <section className="space-y-6">
            <h3 className="text-xl font-bold text-gray-900">Related Documents</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { title: 'Service Agreement', date: 'Jan 2025' },
                { title: 'Billing Invoice #102', date: 'Dec 2024' },
                { title: 'Compliance Cert', date: 'Nov 2024' }
              ].map((doc, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all group cursor-pointer text-left">
                  <div className="w-10 h-10 bg-teal-50 text-[#009999] rounded-2xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110">
                    <FileText size={20} />
                  </div>
                  <h4 className="font-bold text-gray-800 text-sm mb-1 line-clamp-1">{doc.title}</h4>
                  <p className="text-[10px] font-bold text-gray-400 mb-4 uppercase">{doc.date}</p>
                  <button className="flex items-center text-[11px] font-black text-[#009999] uppercase tracking-widest hover:underline">
                    <Download size={12} className="mr-2" />
                    Download PDF
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* (C) Plan Benefits */}
          <section className="space-y-6">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
               <h3 className="text-xl font-bold text-gray-900">Plan Benefits</h3>
               <button className="text-[11px] font-black text-gray-400 uppercase tracking-widest flex items-center hover:text-gray-900 transition-colors">
                  Compare Tiers
                  <ChevronRight size={14} className="ml-1" />
               </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
              {[
                'Global Diagnostic Telemetry Archive',
                '24/7 Priority Clinical Support',
                'HIPAA-Compliant Encrypted Tunneling',
                'Auto-Scaling Data Nodes (Up to 5)',
                'Zero-Latency Alert Routing',
                'On-Site Emergency Response (4h SLA)'
              ].map((benefit, i) => (
                <div key={i} className="flex items-center space-x-3 text-left">
                  <CheckCircle2 size={16} className="text-gray-400 flex-shrink-0" />
                  <span className="text-sm font-medium text-gray-600">{benefit}</span>
                </div>
              ))}
            </div>
          </section>

        </div>

        {/* RIGHT COLUMN: SECONDARY INFO (4 Units) */}
        <div className="lg:col-span-4">
          <div className="bg-white border border-gray-200 rounded-[32px] overflow-hidden shadow-sm">
             <button 
              onClick={() => setIsTimelineOpen(!isTimelineOpen)}
              className="w-full flex items-center justify-between p-8 hover:bg-gray-50 transition-colors"
             >
                <div className="flex items-center space-x-1.5">
                   <div className="p-3 bg-teal-50 text-[#009999] rounded-2xl">
                      <History size={20} />
                   </div>
                   <h3 className="text-lg font-bold text-gray-900">Subscription Timeline</h3>
                </div>
                <ChevronDown size={20} className={`text-gray-400 transition-transform duration-300 ${isTimelineOpen ? 'rotate-180' : ''}`} />
             </button>

             <div className={`px-8 pb-8 transition-all duration-500 overflow-hidden ${isTimelineOpen ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'}`}>
                <div className="space-y-8 relative">
                   {/* Timeline vertical line */}
                   <div className="absolute left-[13px] top-2 bottom-0 w-0.5 bg-gray-100" />
                   
                   <div className="flex items-start space-x-4 relative">
                      <div className="w-7 h-7 bg-emerald-500 text-white rounded-2xl flex items-center justify-center shadow-md z-10 border-4 border-white">
                         <CheckCircle2 size={14} />
                      </div>
                      <div className="flex-1 text-left">
                         <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Nov 12, 2024 · 09:12 AM</p>
                         <p className="text-sm font-bold text-gray-900">Monthly renewal successful</p>
                         <p className="text-xs text-gray-500 mt-1">Billed $2,180.00 to Visa ****9920</p>
                      </div>
                   </div>

                   <div className="flex items-start space-x-4 relative">
                      <div className="w-7 h-7 bg-amber-400 text-white rounded-2xl flex items-center justify-center shadow-md z-10 border-4 border-white">
                         <AlertCircle size={14} />
                      </div>
                      <div className="flex-1 text-left">
                         <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Oct 28, 2024 · 02:45 PM</p>
                         <p className="text-sm font-bold text-gray-900">Quantity increased</p>
                         <p className="text-xs text-gray-500 mt-1">Changed from 1 unit to 2 units (+$1,090.00)</p>
                      </div>
                   </div>

                   <div className="flex items-start space-x-4 relative opacity-60">
                      <div className="w-7 h-7 bg-slate-300 text-white rounded-2xl flex items-center justify-center shadow-md z-10 border-4 border-white">
                         <Play size={14} fill="currentColor" />
                      </div>
                      <div className="flex-1 text-left">
                         <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Jan 16, 2024 · 10:00 AM</p>
                         <p className="text-sm font-bold text-gray-900">Subscription Activated</p>
                         <p className="text-xs text-gray-500 mt-1">Initial contract initialized for 12 months</p>
                      </div>
                   </div>
                </div>
                
                <button className="w-full mt-8 py-3 bg-gray-50 text-gray-500 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-gray-100 transition-all">
                   View Full Activity Log
                </button>
             </div>
          </div>

          <div className="mt-8 bg-white border border-gray-200 rounded-[24px] p-6 space-y-3 shadow-sm hover:shadow-md transition-all text-left">
             <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                   <div className="p-2 bg-teal-50 text-[#009999] rounded-lg">
                      <Bot size={16} />
                   </div>
                   <h4 className="text-sm font-bold text-gray-900">Need help?</h4>
                </div>
                <button className="text-xs font-bold text-[#009999] hover:text-[#007a7a] transition-colors">
                   Get help
                </button>
             </div>
             
             <p className="text-xs text-gray-500 leading-relaxed">
                Your AI agent can help with billing, modifications, or questions about this subscription.
             </p>
          </div>
        </div>
      </div>

      {/* 4. ACTION BUTTON BAR (Sticky Bottom) */}
      <div className="fixed bottom-0 left-0 right-0 z-[100] px-4 pb-8">
         <div className="max-w-6xl mx-auto bg-white/90 backdrop-blur-xl border border-gray-200/50 rounded-2xl px-8 py-4 shadow-2xl flex items-center justify-between">
            <div className="flex items-center space-x-2">
               <button 
                onClick={() => setAutoRenew(!autoRenew)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-full text-xs font-black uppercase tracking-widest transition-all ${autoRenew ? 'bg-[#009999] text-white shadow-lg' : 'bg-gray-100 text-gray-400'}`}
               >
                  <CheckCircle2 size={16} />
                  <span>Auto-Renew: {autoRenew ? 'ON' : 'OFF'}</span>
               </button>
               <div className="h-8 w-px bg-gray-200 mx-2" />
               <button className="px-6 py-3 bg-white text-gray-700 hover:bg-gray-50 rounded-full text-xs font-black uppercase tracking-widest border border-transparent hover:border-gray-200 transition-all flex items-center space-x-2">
                  <Pause size={16} />
                  <span>Pause Service</span>
               </button>
               <button className="px-6 py-3 bg-white text-gray-700 hover:bg-gray-50 rounded-full text-xs font-black uppercase tracking-widest border border-transparent hover:border-gray-200 transition-all flex items-center space-x-2">
                  <History size={16} />
                  <span>Skip Payment</span>
               </button>
            </div>

            <div className="flex items-center space-x-4">
               <button className="px-6 py-3 bg-red-50 text-red-600 hover:bg-red-100 rounded-full text-xs font-black uppercase tracking-widest transition-all flex items-center space-x-2">
                  <XCircle size={16} />
                  <span>Cancel</span>
               </button>
               <button className="px-10 py-3.5 bg-[#009999] text-white rounded-full text-xs font-black uppercase tracking-widest hover:shadow-xl hover:scale-105 active:scale-95 transition-all shadow-lg flex items-center justify-center space-x-2">
                  <span>Amend Subscription</span>
                  <ChevronRight size={18} />
               </button>
            </div>
         </div>
      </div>
    </div>
  );
};

export default SubscriptionDetail;