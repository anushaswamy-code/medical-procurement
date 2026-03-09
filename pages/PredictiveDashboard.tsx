import React from 'react';
import { 
  Activity, Target, RotateCcw, Search, 
  ClipboardCheck, CreditCard, ArrowRight, Bell
} from 'lucide-react';
import { PageType } from '../types';
import HeroTile from '../components/HeroTile';
import AlertCard from '../components/AlertCard';
import SubscriptionStrip from '../components/SubscriptionStrip';

const MOCK_ALERTS = [
  {
    id: '1',
    title: 'MRI Router Cooling Fault',
    location: 'New York Logistics Hub',
    severity: 'high' as const,
    description: 'Critical failure detected in unit cooling system. Immediate replacement recommended to avoid diagnostic downtime.'
  },
  {
    id: '2',
    title: 'SLA Expiry in 45 Days',
    location: 'Toronto Medical Center',
    severity: 'medium' as const,
    description: 'Lab Scanner Module 12 service contract is nearing end of term. Review renewal or upgrade paths.'
  }
];

const MOCK_SUBSCRIPTIONS = [
  { id: 's1', name: 'Premium AI Diagnostics', status: 'Active', cost: '$450/mo' },
  { id: 's2', name: '24/7 Remote Hub Support', status: 'Expiring Soon', cost: '$1,200/mo' },
  { id: 's3', name: 'Enterprise Security Compliance', status: 'Active', cost: '$800/mo' },
  { id: 's4', name: 'Bio-Archive Cloud', status: 'Active', cost: '$150/mo' },
  { id: 's5', name: 'Edge Node Telemetry', status: 'Active', cost: '$300/mo' }
];

const PENDING_ACTIONS = [
  {
    id: 'p1',
    title: 'Approve PO #8821',
    subtitle: 'MRI Replacement Kit • NY Hub',
    time: 'Due EOD',
    icon: ClipboardCheck
  },
  {
    id: 'p2',
    title: 'Renew Service SLA',
    subtitle: 'Toronto Hub • Tier 1 Hub',
    time: 'In 12 days',
    icon: RotateCcw
  },
  {
    id: 'p3',
    title: 'Update Billing Entity',
    subtitle: 'Corporate Office • Finance',
    time: 'Review needed',
    icon: CreditCard
  }
];

interface DashboardProps {
  onNavigate: (page: PageType) => void;
  onReviewPlan: (id: string) => void;
  onReviewRenewal: (id: string) => void;
  onViewAllSubscriptions: () => void;
}

const PredictiveDashboard: React.FC<DashboardProps> = ({ onNavigate, onReviewPlan, onReviewRenewal, onViewAllSubscriptions }) => {
  return (
    <div className="space-y-20 animate-in fade-in slide-in-from-bottom-6 duration-700 max-w-[1440px] mx-auto pb-24">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-12">
        <div className="px-4 space-y-4 mb-10">
          <h1 className="text-4xl font-black text-gray-900 tracking-tight leading-tight text-left">
            Siemens Medical Command
          </h1>
          <p className="text-xl text-gray-400 font-medium leading-relaxed text-left whitespace-nowrap">
            Unified predictive fleet management and goal-driven procurement for your diagnostic network.
          </p>
        </div>

        {/* EQUAL WEIGHTAGE HERO TILES */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 px-4">
          <HeroTile 
            title="Outcome Search"
            description="Define objectives like budget, compliance, or uptime, and let AI build a custom procurement plan tailored to your fleet's specific needs."
            Icon={Target}
            variant="primary"
            onClick={() => onNavigate('outcome')}
            accentColor="#009999"
          />
          <HeroTile 
            title="Rapid Reorder"
            description="Instantly clone successful past configurations or standardized medical site kits from your deployment history for maximum speed."
            Icon={RotateCcw}
            variant="secondary"
            onClick={() => onNavigate('reorder')}
            accentColor="#005f5f"
          />
        </div>
      </section>

      {/* 2. MAIN LAYOUT GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 px-4">
        
        {/* LEFT COLUMN (8 Units) */}
        <div className="lg:col-span-8 space-y-20">
          
          {/* A. CRITICAL FLEET ALERTS - Primary system signal */}
          <div className="space-y-10">
            <div className="flex items-center justify-between px-2">
              <h2 className="text-3xl font-black text-gray-900 flex items-center space-x-4 tracking-tight text-left">
                <div className="w-1.5 h-8 bg-red-600 rounded-full" />
                <span>Critical Fleet Alerts</span>
              </h2>
            </div>
            
            <div className="space-y-6">
              {MOCK_ALERTS.map((alert) => (
                <AlertCard 
                  key={alert.id} 
                  alert={alert} 
                  onClick={() => {
                    // Route to renewal page for SLA expiry alerts, plan upgrade for others
                    if (alert.id === '2' || alert.title.toLowerCase().includes('sla') || alert.title.toLowerCase().includes('expiry') || alert.title.toLowerCase().includes('renewal')) {
                      onReviewRenewal(alert.id);
                    } else {
                      onReviewPlan(alert.id);
                    }
                  }} 
                />
              ))}
            </div>
          </div>

          {/* B. SUBSCRIPTIONS STRIP - Background operational state */}
          <SubscriptionStrip 
            subscriptions={MOCK_ALERTS.length > 0 ? MOCK_SUBSCRIPTIONS : []} 
            onViewAll={onViewAllSubscriptions}
          />
        </div>

        {/* RIGHT COLUMN (4 Units) */}
        <div className="lg:col-span-4 space-y-10">
          
          {/* TOP CARD: PENDING ACTIONS HUB - Decisions downstream of alerts */}
          <div className="bg-white p-10 rounded-[40px] shadow-sm border border-gray-200 space-y-8 transition-all hover:shadow-lg">
            <div className="flex items-center justify-between border-b border-gray-50 pb-6">
              <div className="text-left flex items-center space-x-3">
                <h2 className="text-xl font-black text-gray-900">
                  Pending Actions
                </h2>
                <div className="bg-teal-50 text-[#009999] w-8 h-8 rounded-full flex items-center justify-center text-xs font-black">3</div>
              </div>
            </div>

            <div className="space-y-8">
              {PENDING_ACTIONS.map((action) => (
                <div key={action.id} className="group cursor-pointer">
                  <div className="flex items-start space-x-5">
                    <div className="p-3 bg-[#E6F7F7] text-[#009999] rounded-3xl transition-transform group-hover:scale-110">
                      <action.icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 text-left">
                      <div className="flex items-center justify-between">
                        <p className="font-bold text-gray-900 group-hover:text-[#009999] transition-colors">{action.title}</p>
                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{action.time}</span>
                      </div>
                      <p className="text-xs text-gray-500 mt-0.5">{action.subtitle}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button className="w-full h-[44px] bg-[#009999] text-white rounded-full font-bold text-sm uppercase tracking-wider shadow-lg shadow-teal-500/20 hover:bg-[#007a7a] transition-all active:scale-95 flex items-center justify-center space-x-2">
              <span>Launch Hub</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* BOTTOM CARD: INVENTORY ALERT - Informational system status */}
          <div className="bg-white p-10 rounded-[40px] shadow-sm border border-gray-200 transition-all hover:shadow-lg">
            <div className="flex items-center justify-between border-b border-gray-50 pb-6 mb-6">
              <div className="text-left">
                <h2 className="text-xl font-black text-gray-900">
                  Inventory Alert
                </h2>
                <p className="text-xs font-bold text-gray-400 mt-1 uppercase tracking-widest">In Transit</p>
              </div>
            </div>
            <div className="space-y-6 text-left">
              <p className="text-gray-500 text-base leading-relaxed font-medium">
                You currently have <span className="text-gray-900 font-black">3 imaging modules</span> in-transit to your NY Hub. Expect arrival by Thursday EOD.
              </p>
              <button className="w-full h-[44px] bg-[#009999] text-white rounded-full font-bold text-sm uppercase tracking-wider shadow-lg shadow-teal-500/20 hover:bg-[#007a7a] transition-all active:scale-95 flex items-center justify-center space-x-2">
                <span>Track Live Shipments</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default PredictiveDashboard;