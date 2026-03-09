import React, { useState, useEffect } from 'react';
import { History, Package, Calendar, MapPin, Repeat, ArrowLeft, DollarSign, Plus, Trash2 } from 'lucide-react';
import { ReorderKit } from '../types';

// Template components mapping (same as in PlanDetail.tsx)
const templateComponents: Record<string, any[]> = {
  'k1': [
    { name: 'X200 Router Unit', price: 35000, qty: 1 },
    { name: 'AI Vision License', price: 899, qty: 1 },
    { name: 'Mounting Brackets', price: 3700, qty: 2 }
  ],
  'k2': [
    { name: 'Bridge Module', price: 30000, qty: 1 },
    { name: 'Threat Detection Service', price: 8000, qty: 1 },
    { name: 'Installation Kit', price: 2120, qty: 1 }
  ],
  'k3': [
    { name: 'Coolant Array Unit', price: 12000, qty: 1 },
    { name: 'Valve Kit', price: 3000, qty: 1 },
    { name: 'Thermal Probes', price: 2300, qty: 1 }
  ],
  'k4': [
    { name: 'Gradient Coil Upgrade', price: 150000, qty: 1 },
    { name: 'Flow AI Vision Subscription', price: 25000, qty: 1 },
    { name: 'Eco-Power Transformer', price: 25000, qty: 1 },
    { name: 'Performance Monitoring Hub', price: 20350, qty: 1 }
  ]
};

// Calculate total from template components
const calculateTemplateTotal = (kitId: string): number => {
  const components = templateComponents[kitId];
  if (!components) return 0;
  
  return components.reduce((total, item) => {
    return total + (item.price * (item.qty || 1));
  }, 0);
};

const MOCK_KITS: ReorderKit[] = [
  {
    id: 'k1',
    orderId: 'TMP-LAB-ROUTER-X200',
    name: 'Lab Imaging Router Kit X200',
    units: 12,
    price: `$${calculateTemplateTotal('k1').toLocaleString()}`,
    lastOrdered: 'May 12, 2024',
    status: 'Delivered'
  },
  {
    id: 'k2',
    orderId: 'TMP-DIAG-SWITCH-MB',
    name: 'Modular Diagnostic Switch + Pack',
    units: 8,
    price: `$${calculateTemplateTotal('k2').toLocaleString()}`,
    lastOrdered: 'March 24, 2024',
    status: 'Installed'
  },
  {
    id: 'k3',
    orderId: 'TMP-COOLING-ARRAY-STD',
    name: 'Standard Diagnostic Cooling Array',
    units: 5,
    price: `$${calculateTemplateTotal('k3').toLocaleString()}`,
    lastOrdered: 'Feb 02, 2024',
    status: 'Installed'
  },
  {
    id: 'k4',
    orderId: 'TMP-SCANNER-HUB-HT',
    name: 'High-Throughput Scanner Hub',
    units: 3,
    price: `$${calculateTemplateTotal('k4').toLocaleString()}`,
    lastOrdered: 'Jan 15, 2024',
    status: 'Installed'
  }
];

interface RapidReorderProps {
  onReorder: (id: string) => void;
  onModify: (id: string, templateName?: string) => void;
  onBack: () => void;
  onNavigate?: (page: string) => void;
  savedTemplates?: ReorderKit[];
  onSaveTemplate?: (templateId: string, templateName: string, customizations: any) => void;
  onRemoveTemplate?: (id: string) => void;
}

const RapidReorder: React.FC<RapidReorderProps> = ({ onReorder, onModify, onBack, onNavigate, savedTemplates = [], onSaveTemplate, onRemoveTemplate }) => {
  const [activeTab, setActiveTab] = useState<'company' | 'my'>('company');
  return (
    <div className="max-w-7xl mx-auto space-y-12 py-8 animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="flex items-center space-x-4">
        <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <ArrowLeft className="w-6 h-6 text-gray-500" />
        </button>
        <div className="space-y-1 text-left">
          <h1 className="text-4xl font-bold text-gray-900 tracking-tight">Rapid Reorder</h1>
          <p className="text-gray-500">Use company-configured order templates for quick deployment.</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 border-b border-gray-200">
        <button
          onClick={() => setActiveTab('company')}
          className={`px-6 py-3 text-sm font-bold border-b-2 transition-colors ${
            activeTab === 'company'
              ? 'border-[#009999] text-[#009999]'
              : 'border-transparent text-gray-400 hover:text-gray-600'
          }`}
        >
          Company Templates
        </button>
        <button
          onClick={() => setActiveTab('my')}
          className={`px-6 py-3 text-sm font-bold border-b-2 transition-colors ${
            activeTab === 'my'
              ? 'border-[#009999] text-[#009999]'
              : 'border-transparent text-gray-400 hover:text-gray-600'
          }`}
        >
          My Templates
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {(activeTab === 'company' ? MOCK_KITS : savedTemplates).map((kit) => (
          <div 
            key={kit.id}
            className="bg-white rounded-[40px] p-10 shadow-sm border border-gray-200 hover:shadow-2xl hover:-translate-y-1 transition-all flex flex-col group"
          >
            <div className="flex items-start justify-between mb-6">
              <div className="w-16 h-16 bg-teal-50 rounded-2xl flex items-center justify-center text-[#009999] transition-transform group-hover:scale-110">
                <Package className="w-8 h-8" />
              </div>
              {activeTab === 'my' && onRemoveTemplate ? (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    if (window.confirm(`Are you sure you want to remove "${kit.name}"?`)) {
                      onRemoveTemplate(kit.id);
                    }
                  }}
                  className="px-3 py-1.5 text-xs text-gray-400 hover:text-red-600 transition-colors rounded-full hover:bg-red-50 flex items-center space-x-1.5"
                  title="Remove template"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Remove</span>
                </button>
              ) : (
                <span className={`text-[10px] uppercase font-bold tracking-widest px-4 py-1.5 rounded-full ${
                  kit.status === 'Delivered' ? 'bg-blue-50 text-blue-600' : 
                  kit.status === 'Saved' ? 'bg-teal-50 text-[#009999]' :
                  'bg-green-50 text-green-600'
                }`}>
                  {kit.status}
                </span>
              )}
            </div>

            <div className="mb-6 text-left">
              <h3 className="text-2xl font-black text-gray-900 leading-tight mb-2">{kit.name}</h3>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wide">{kit.orderId}</p>
            </div>
            
            <div className="space-y-3 mb-8 flex-1">
              <div className="flex items-center text-sm text-gray-500">
                <MapPin className="w-5 h-5 mr-3 text-gray-300" />
                <span>Configured for: <span className="text-gray-900 font-bold">All Company Locations</span></span>
              </div>
              <div className="flex items-center text-sm text-gray-500">
                <Repeat className="w-5 h-5 mr-3 text-gray-300" />
                <span>Default Units: <span className="text-gray-900 font-bold">{kit.units} units</span></span>
              </div>
              <div className="flex items-center text-sm text-gray-500">
                <DollarSign className="w-5 h-5 mr-3 text-gray-300" />
                <span>Est. Value: <span className="text-[#009999] font-black">{kit.price}</span></span>
              </div>
              <div className="flex items-center text-sm text-gray-500">
                <Calendar className="w-5 h-5 mr-3 text-gray-300" />
                <span>Last used: <span className="text-gray-900 font-bold">{kit.lastOrdered}</span></span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button 
                className="py-4 bg-[#009999] text-white rounded-full font-bold text-sm shadow-lg hover:bg-[#007a7a] transition-all active:scale-95"
                onClick={() => onReorder(kit.id)}
              >
                Reorder
              </button>
              <button 
                className="py-4 bg-gray-50 text-gray-700 border border-gray-200 rounded-full font-bold text-sm hover:bg-gray-100 transition-all"
                onClick={() => onModify(kit.id, kit.name)}
              >
                Customize
              </button>
            </div>
          </div>
        ))}

        {/* Empty placeholder card */}
        {activeTab === 'company' ? (
          <div 
            onClick={() => onNavigate ? onNavigate('outcome') : onModify('new', 'New Template')}
            className="bg-gray-50/50 rounded-[40px] p-10 border-2 border-dashed border-gray-200 flex flex-col items-center justify-center text-center space-y-6 hover:border-[#009999] transition-colors cursor-pointer group"
          >
            <div className="w-16 h-16 rounded-full border-2 border-gray-200 flex items-center justify-center text-gray-300 group-hover:border-[#009999] group-hover:text-[#009999] transition-colors">
              <Plus className="w-8 h-8" />
            </div>
            <div className="space-y-2">
              <p className="text-base font-bold text-gray-600 group-hover:text-[#009999] transition-colors">Create Your Own Template</p>
              <p className="text-sm text-gray-400 max-w-[200px] mx-auto">Start building a custom order template by selecting products and configuring your preferences.</p>
            </div>
          </div>
        ) : (
          savedTemplates.length === 0 && (
            <div className="bg-gray-50/50 rounded-[40px] p-10 border-2 border-dashed border-gray-200 flex flex-col items-center justify-center text-center space-y-6">
              <div className="w-16 h-16 rounded-full border-2 border-gray-200 flex items-center justify-center text-gray-300">
                <Package className="w-8 h-8" />
              </div>
              <div className="space-y-2">
                <p className="text-base font-bold text-gray-600">No Saved Templates</p>
                <p className="text-sm text-gray-400 max-w-[200px] mx-auto">Customize a company template and save it to appear here.</p>
              </div>
            </div>
          )
        )}
      </div>

      <div className="pt-12 border-t border-gray-100">
         <div className="bg-white p-8 rounded-[32px] border border-gray-200 flex items-center justify-between shadow-sm">
            <div className="flex items-center space-x-6">
               <div className="p-4 bg-teal-50 text-[#009999] rounded-2xl">
                  <History className="w-8 h-8" />
               </div>
               <div className="text-left">
                  <h3 className="text-xl font-bold text-gray-900">Template Usage</h3>
                  <p className="text-sm text-gray-500">These company templates have been used 38 times this fiscal year across all locations.</p>
               </div>
            </div>
            <button className="px-8 py-3 bg-white border border-gray-200 rounded-full font-bold text-gray-700 hover:bg-gray-50">View Full History</button>
         </div>
      </div>
    </div>
  );
};

export default RapidReorder;