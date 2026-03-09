import React, { useState } from 'react';
import { PageType, Quote } from '../types';
import QuoteFilters from '../components/QuoteFilters';
import QuoteCard from '../components/QuoteCard';
import QuoteDetailDrawer from '../components/QuoteDetailDrawer';
import SmartInsights from '../components/SmartInsights';
import { 
  ArrowRight, FileText, CheckCircle2, Clock, 
  AlertTriangle
} from 'lucide-react';

const MOCK_QUOTES: Quote[] = [
  {
    id: 'Q-2030-88A',
    title: 'Magnetom Flow Upgrade',
    customer: 'New York Logistics Hub',
    totalValue: 117000,
    status: 'In Review',
    lastUpdated: '2h ago',
    type: 'Hardware',
    progress: 65,
    location: 'New York, NY',
    items: 4,
    owner: 'James Doe',
    nextStep: 'Approving Officer Review',
    velocity: 'moving',
    aiInsight: 'Your site readiness score is 85%. We recommend the "Zero-Downtime" installation bundle to ensure immediate clinical handover upon delivery.'
  },
  {
    id: 'Q-2030-92B',
    title: 'Enterprise AI Vision Suite',
    customer: 'Toronto Medical Center',
    totalValue: 42400,
    status: 'Draft',
    lastUpdated: '1d ago',
    type: 'Subscription',
    progress: 20,
    location: 'Toronto, ON',
    items: 2,
    owner: 'James Doe',
    nextStep: 'Finalize Configuration',
    velocity: 'stalled'
  },
  {
    id: 'Q-2029-15C',
    title: 'Mixed Hub Retrofit Kit',
    customer: 'London Logistics',
    totalValue: 185500,
    status: 'Awaiting Approval',
    lastUpdated: '4h ago',
    type: 'Mixed Bundle',
    progress: 80,
    location: 'London, UK',
    items: 12,
    owner: 'Sarah Smith',
    nextStep: 'Finance Sign-off',
    velocity: 'fast',
    aiInsight: 'This configuration qualifies for the 2026 Sustainability Mandate. Schedule a brief walkthrough to verify your green-energy credits.'
  },
  {
    id: 'Q-2031-01A',
    title: 'Cryo-Cooling Maintenance',
    customer: 'Berlin Diagnostics',
    totalValue: 12000,
    status: 'Finalized',
    lastUpdated: '3d ago',
    type: 'Hardware',
    progress: 100,
    location: 'Berlin, DE',
    items: 1,
    owner: 'James Doe',
    nextStep: 'Order Conversion',
    velocity: 'moving'
  }
];

interface MyQuotesProps {
  onNavigate: (page: PageType) => void;
  theme?: 'light' | 'dark';
}

const MyQuotes: React.FC<MyQuotesProps> = ({ onNavigate, theme = 'light' }) => {
  const [selectedQuote, setSelectedQuote] = useState<Quote | null>(null);

  return (
    <div className="min-h-screen bg-[#F9FAFB] pb-12">
      <div className="max-w-[1600px] mx-auto p-8 space-y-12">
        
        {/* 1. HEADER & METRICS */}
        <section className="space-y-8 animate-in fade-in slide-in-from-top-4 duration-500">
           <div className="flex items-end justify-between">
              <div>
                 <h1 className="text-4xl font-black text-gray-900 tracking-tight mb-2">My Quotes</h1>
                 <p className="text-gray-500 font-medium">Manage your active deals, approvals, and renewals.</p>
              </div>
              <button 
                onClick={() => onNavigate('outcome')}
                className="px-6 py-3 bg-[#009999] text-white rounded-full font-bold text-sm shadow-lg hover:bg-[#007a7a] transition-all active:scale-95 flex items-center justify-center space-x-2"
              >
                 <span>Start New Quote</span>
                 <ArrowRight className="w-4 h-4" />
              </button>
           </div>

           {/* Metrics Grid */}
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                 { label: 'Active Quotes', val: '12', sub: 'Total Value $1.2M', icon: FileText },
                 { label: 'Pending Approvals', val: '3', sub: 'Avg wait 1.2d', icon: Clock },
                 { label: 'Awaiting your action', val: '5', sub: 'Action required', icon: AlertTriangle },
                 { label: 'Expiring Soon', val: '2', sub: 'Renewals due', icon: CheckCircle2 }
              ].map((m, i) => (
                 <div key={i} className="bg-white border border-gray-200 p-8 rounded-[32px] flex items-center space-x-6 shadow-sm hover:shadow-md transition-all group">
                    <div className="p-4 bg-[#E6F7F7] text-[#009999] rounded-3xl transition-transform group-hover:scale-105">
                       <m.icon className="w-6 h-6" />
                    </div>
                    <div className="text-left">
                       <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">{m.label}</p>
                       <div className="flex items-baseline space-x-2">
                          <p className="text-2xl font-black text-gray-900">{m.val}</p>
                          <p className="text-xs font-medium text-gray-500">{m.sub}</p>
                       </div>
                    </div>
                 </div>
              ))}
           </div>
        </section>

        {/* 2. MAIN LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
           
           {/* LEFT SIDEBAR: FILTERS (3 Units) */}
           <aside className="lg:col-span-3 space-y-8 hidden lg:block animate-in fade-in slide-in-from-left-4 duration-700 delay-100">
              <div className="bg-white p-6 rounded-[24px] border border-gray-200 shadow-sm sticky top-24">
                 <h3 className="text-lg font-bold text-gray-900 mb-6">Filters</h3>
                 <QuoteFilters />
              </div>
           </aside>

           {/* CENTER: QUOTE LIST (6 Units) */}
           <main className="lg:col-span-6 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
              <div className="flex items-center justify-between mb-2">
                 <h2 className="text-xl font-bold text-gray-900">Recent Deals</h2>
              </div>
              <div className="space-y-4">
                 {MOCK_QUOTES.map(quote => (
                    <QuoteCard 
                        key={quote.id} 
                        quote={quote} 
                        onClick={(q) => setSelectedQuote(q)} 
                    />
                 ))}
              </div>
           </main>

           {/* RIGHT SIDEBAR: SMART INSIGHTS (3 Units) */}
           <aside className="lg:col-span-3 space-y-6 animate-in fade-in slide-in-from-right-4 duration-700 delay-300">
              <SmartInsights />
           </aside>

        </div>
      </div>

      {/* 3. DETAIL DRAWER (Overlay) */}
      {selectedQuote && (
        <>
            <div 
                className="fixed inset-0 bg-gray-900/20 backdrop-blur-sm z-50 animate-in fade-in duration-300"
                onClick={() => setSelectedQuote(null)}
            />
            <QuoteDetailDrawer 
                quote={selectedQuote} 
                onClose={() => setSelectedQuote(null)} 
            />
        </>
      )}

    </div>
  );
};

export default MyQuotes;