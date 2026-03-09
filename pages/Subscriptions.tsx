import React, { useState } from 'react';
import { ArrowLeft, Activity, ShieldCheck, Zap, Download, CreditCard, ArrowRight } from 'lucide-react';

interface SubItem {
  id: string;
  name: string;
  qty: number;
  billing: string;
  start: string;
  end?: string;
  nextBilling?: string;
  price: string;
  priceLabel?: string;
  cardType: 'visa' | 'mastercard';
  cardLast4: string;
  imageUrl: string;
  status: 'active' | 'past';
  isBundle?: boolean;
}

const MOCK_ACTIVE_SUBS: SubItem[] = [
  {
    id: 's1',
    name: 'Simatic Net',
    qty: 1,
    billing: 'Every Month · 12 Months',
    start: 'Nov 26, 2025',
    end: 'Nov 27, 2026',
    price: '$525.00',
    priceLabel: 'Enterprise License',
    cardType: 'visa',
    cardLast4: '4242',
    imageUrl: 'https://marketing.webassets.siemens-healthineers.com/1800000006160328/45fcce223dc1/v/3435b1533723/Medium-150_DPI-SH_MR_44511_18_1800000006160328.jpg',
    status: 'active',
    isBundle: true
  },
  {
    id: 's2',
    name: 'Monthly On-Site Service Audits',
    qty: 1,
    billing: 'Every Month · 24 Months',
    start: 'Nov 26, 2025',
    end: 'Nov 27, 2027',
    price: '$3,250.00',
    priceLabel: 'Priority Tier Support',
    cardType: 'mastercard',
    cardLast4: '8819',
    imageUrl: 'https://marketing.webassets.siemens-healthineers.com/1800000006160323/e0e2179c7a32/v/296aa9c8bf4d/Medium-150_DPI-SH_MR_44493_18_1800000006160323.jpg',
    status: 'active'
  },
  {
    id: 's3',
    name: 'Simatic Net - ABL Connect',
    qty: 1,
    billing: 'Every Month · 12 Months',
    start: 'Nov 26, 2025',
    nextBilling: 'Dec 27, 2025',
    price: '$849.00',
    priceLabel: 'Enterprise Connectivity',
    cardType: 'visa',
    cardLast4: '5501',
    imageUrl: 'https://marketing.webassets.siemens-healthineers.com/9ddef20c81692423/16b8bd567d86/v/a48982be9f3d/siemens-healthineers_dh_teamplayimages_keyvisual.jpg',
    status: 'active'
  },
  {
    id: 's4',
    name: 'Access MyData / Collector',
    qty: 2,
    billing: 'Monthly · Until Cancelled',
    start: 'Jan 16, 2025',
    nextBilling: 'Dec 15, 2025',
    price: '$2,180.00',
    priceLabel: 'Global Data Hub Tier',
    cardType: 'visa',
    cardLast4: '9920',
    imageUrl: 'https://marketing.webassets.siemens-healthineers.com/1800000006160324/cdb0f4e73239/v/23de68205bc1/Medium-150_DPI-SH_MR_44494_18_1800000006160324.jpg',
    status: 'active'
  },
  {
    id: 's5',
    name: 'Alarm Control Center',
    qty: 1,
    billing: 'Recurring · Indefinite',
    start: 'Feb 10, 2025',
    nextBilling: 'Dec 10, 2025',
    price: '$1,450.00',
    priceLabel: 'Critical Safety Pack',
    cardType: 'mastercard',
    cardLast4: '3341',
    imageUrl: 'https://marketing.webassets.siemens-healthineers.com/1800000006160325/46ca92712d8b/v/fcffd27b61de/Medium-150_DPI-SH_MR_44508_18_1800000006160325.jpg',
    status: 'active'
  }
];

interface SubscriptionsProps {
  onBack: () => void;
  onManageSubscription: (id: string) => void;
}

const Subscriptions: React.FC<SubscriptionsProps> = ({ onBack, onManageSubscription }) => {
  const [activeTab, setActiveTab] = useState<'active' | 'past'>('active');

  return (
    <div className="max-w-6xl mx-auto space-y-12 animate-in fade-in slide-in-from-right-4 duration-500 pb-24 px-4">
      {/* HEADER NAVIGATION */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="text-left">
           <button onClick={onBack} className="flex items-center text-sm font-bold text-[#009999] mb-4 hover:underline group">
              <ArrowLeft className="w-4 h-4 mr-2 transition-transform group-hover:-translate-x-1" />
              Back to Command Center
           </button>
           <h1 className="text-4xl font-bold text-gray-900 tracking-tight text-left">My Subscriptions <span className="text-gray-400 font-medium ml-2">(9)</span></h1>
        </div>
        <button className="flex items-center space-x-2 px-6 py-3 bg-white border border-gray-200 rounded-full text-sm font-bold text-gray-700 hover:bg-gray-50 transition-all shadow-sm active:scale-95">
           <Download className="w-4 h-4" />
           <span>Export Billing History</span>
        </button>
      </div>

      {/* TABS */}
      <div className="border-b border-gray-100">
        <div className="flex space-x-10">
          <button 
            onClick={() => setActiveTab('active')}
            className={`pb-4 px-2 text-sm font-bold transition-all relative ${activeTab === 'active' ? 'text-gray-900' : 'text-gray-400 hover:text-gray-600'}`}
          >
            Active (5)
            {activeTab === 'active' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gray-900 rounded-t-full" />}
          </button>
          <button 
            onClick={() => setActiveTab('past')}
            className={`pb-4 px-2 text-sm font-bold transition-all relative ${activeTab === 'past' ? 'text-gray-900' : 'text-gray-400 hover:text-gray-600'}`}
          >
            Past (4)
            {activeTab === 'past' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gray-900 rounded-t-full" />}
          </button>
        </div>
      </div>

      {/* METRICS STRIP */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white border border-gray-200 p-8 rounded-[32px] flex items-center space-x-6 shadow-sm hover:shadow-md transition-all group">
           <div className="p-4 bg-[#E6F7F7] text-[#009999] rounded-3xl transition-transform group-hover:scale-105"><Zap className="w-6 h-6" /></div>
           <div className="text-left">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Monthly Burn</p>
              <p className="text-2xl font-black text-gray-900">$8,254.00</p>
           </div>
        </div>
        <div className="bg-white border border-gray-200 p-8 rounded-[32px] flex items-center space-x-6 shadow-sm hover:shadow-md transition-all group">
           <div className="p-4 bg-[#E6F7F7] text-[#009999] rounded-3xl transition-transform group-hover:scale-105"><ShieldCheck className="w-6 h-6" /></div>
           <div className="text-left">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Compliance Status</p>
              <p className="text-2xl font-black text-gray-900">100% Secure</p>
           </div>
        </div>
        <div className="bg-white border border-gray-200 p-8 rounded-[32px] flex items-center space-x-6 shadow-sm hover:shadow-md transition-all group">
           <div className="p-4 bg-[#E6F7F7] text-[#009999] rounded-3xl transition-transform group-hover:scale-105"><Activity className="w-6 h-6" /></div>
           <div className="text-left">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Active Nodes</p>
              <p className="text-2xl font-black text-gray-900">5 Managed</p>
           </div>
        </div>
      </div>

      {/* SUBSCRIPTION LIST */}
      <div className="space-y-6">
        {activeTab === 'active' ? (
          MOCK_ACTIVE_SUBS.map((sub) => (
            <SubscriptionCard key={sub.id} sub={sub} onManage={() => onManageSubscription(sub.id)} />
          ))
        ) : (
          <div className="py-24 text-center space-y-4 bg-white border border-dashed border-gray-200 rounded-[32px]">
            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto">
              <Activity className="w-8 h-8 text-gray-300" />
            </div>
            <div>
              <p className="text-xl font-bold text-gray-900">No Past Subscriptions</p>
              <p className="text-gray-400">Previous service history will appear here once archived.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const SubscriptionCard: React.FC<{ sub: SubItem, onManage: () => void }> = ({ sub, onManage }) => {
  return (
    <div className="bg-white rounded-[32px] border border-gray-200 p-8 flex flex-col md:grid md:grid-cols-12 gap-8 shadow-sm hover:shadow-md transition-all group overflow-hidden">
      
      {/* COLUMN 1: PRODUCT INFO (5 Units) */}
      <div className="md:col-span-5 flex items-start space-x-6">
        <div className="w-28 h-28 bg-gray-50 rounded-2xl overflow-hidden flex-shrink-0 border border-gray-100/50">
          <img 
            src={sub.imageUrl} 
            alt={sub.name} 
            className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-500" 
          />
        </div>
        <div className="flex-1 space-y-3 text-left">
          <div>
            <h3 className="text-[20px] font-bold text-gray-900 leading-tight tracking-tight">{sub.name}</h3>
            <p className="text-xs font-semibold text-gray-500 mt-1 uppercase tracking-wide">Qty: {sub.qty}</p>
          </div>
          <div className="inline-flex items-center px-3 py-1 bg-gray-100 text-[11px] font-bold text-gray-600 rounded-full border border-gray-200/20 shadow-sm">
            {sub.billing}
          </div>
        </div>
      </div>

      {/* COLUMN 2: TIMELINE (3 Units) */}
      <div className="md:col-span-3 flex flex-col space-y-5 border-l border-gray-50 pl-10">
        <div className="text-left">
          <p className="text-[10px] uppercase font-black text-gray-400 tracking-[0.1em] mb-1">Start Date</p>
          <p className="text-sm font-medium text-gray-800">{sub.start}</p>
        </div>
        <div className="text-left">
          <p className="text-[10px] uppercase font-black text-gray-400 tracking-[0.1em] mb-1">
            {sub.end ? 'Renewal Date' : 'Next Billing'}
          </p>
          <p className="text-sm font-medium text-gray-800">{sub.end || sub.nextBilling}</p>
        </div>
      </div>

      {/* COLUMN 3: FINANCE & ACTIONS (4 Units) */}
      <div className="md:col-span-4 flex flex-col justify-between items-end border-l border-gray-50 pl-10">
        {/* Price Area */}
        <div className="text-right">
          <div className="flex flex-col items-end">
            <p className="text-3xl font-black text-gray-900 tracking-tight leading-none mb-1">
              {sub.price}
            </p>
            <p className={`text-xs font-bold tracking-wide uppercase ${sub.isBundle ? 'text-[#009999]' : 'text-gray-400'}`}>{sub.priceLabel}</p>
          </div>
        </div>

        {/* Payment & Actions */}
        <div className="w-full flex flex-col items-end space-y-4 pt-4">
          <div className="flex items-center space-x-3 bg-gray-50/50 px-3 py-2 rounded-full border border-gray-100/50 shadow-sm">
            {/* Card Logo Selection */}
            {sub.cardType === 'visa' ? (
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
            <span className="text-xs font-black text-gray-600 tracking-wider">•••• {sub.cardLast4}</span>
          </div>
          
          <div className="flex items-center space-x-2">
            <button className="px-6 py-2.5 bg-white border border-gray-200 rounded-full text-[11px] font-black text-gray-700 hover:bg-gray-50 hover:border-gray-900 transition-all active:scale-95 uppercase tracking-widest shadow-sm">
              Amend
            </button>
            <button 
              onClick={onManage}
              className="flex items-center space-x-2 px-6 py-2.5 bg-[#009999] text-white rounded-full text-[11px] font-black hover:bg-[#007a7a] transition-all active:scale-95 shadow-md uppercase tracking-widest"
            >
              <span>Manage</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Subscriptions;