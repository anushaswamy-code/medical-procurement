import React from 'react';
import { LayoutDashboard, FileText, Search, Settings, ShoppingCart, MessageSquare } from 'lucide-react';
import { PageType } from '../types';

interface NavigationProps {
  activePage: PageType;
  onNavigate: (page: PageType) => void;
  hasLiveQuote?: boolean;
  cartItemCount?: number;
}

const Navigation: React.FC<NavigationProps> = ({ activePage, onNavigate, hasLiveQuote, cartItemCount = 0 }) => {
  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div 
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => onNavigate('landing')}
          >
            <div className="w-8 h-8 bg-[#009999] rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">S</span>
            </div>
            <span className="font-bold text-lg text-gray-800 tracking-tight">Siemens Medical</span>
          </div>

          <div className="hidden md:flex space-x-8 items-center">
            <button
              onClick={() => onNavigate('predictive')}
              className={`flex items-center space-x-2 px-1 pt-1 pb-1 border-b-2 text-xs font-bold uppercase tracking-widest transition-colors ${
                activePage === 'predictive'
                  ? 'border-[#009999] text-[#009999]'
                  : 'border-transparent text-gray-400 hover:text-[#009999]'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Command Center</span>
            </button>
            <button 
              onClick={() => onNavigate('my-quotes')}
              className={`flex items-center space-x-2 px-1 pt-1 pb-1 border-b-2 text-xs font-bold uppercase tracking-widest transition-colors ${
                activePage === 'my-quotes'
                  ? 'border-[#009999] text-[#009999]'
                  : 'border-transparent text-gray-400 hover:text-[#009999]'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>My Quotes</span>
            </button>

            {hasLiveQuote && (
                <button
                onClick={() => onNavigate('live-quote')}
                className="flex items-center space-x-2 px-4 py-2 bg-teal-50 border border-teal-100 rounded-full text-xs font-bold uppercase tracking-widest text-[#009999] hover:bg-[#009999] hover:text-white hover:border-[#009999] transition-all animate-in fade-in slide-in-from-top-4 shadow-sm group ml-4"
                >
                    <MessageSquare className="w-4 h-4" />
                    <span>Live Quote</span>
                    <span className="flex h-2 w-2 relative ml-1">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500"></span>
                    </span>
                </button>
            )}
          </div>

          <div className="flex items-center space-x-6">
            <div className="relative group cursor-pointer text-gray-300 hover:text-gray-500 transition-colors">
              <Settings className="w-5 h-5" />
            </div>

            <div className="relative group">
              <Search className="w-5 h-5 text-gray-300 group-hover:text-gray-500 cursor-pointer transition-colors" />
            </div>
            
            <div 
              className="relative group cursor-pointer text-gray-300 hover:text-[#009999] transition-colors"
              onClick={() => onNavigate('cart')}
            >
              <ShoppingCart className="w-5 h-5" />
              {cartItemCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-[#009999] text-white text-[9px] font-black min-w-[18px] h-[18px] rounded-full flex items-center justify-center border-2 border-white px-1">
                  {cartItemCount > 99 ? '99+' : cartItemCount}
                </span>
              )}
            </div>

            <div className="w-8 h-8 rounded-full bg-teal-50 border border-teal-100 flex items-center justify-center overflow-hidden cursor-pointer hover:border-[#009999] transition-all">
               <span className="text-[10px] font-bold text-[#009999]">JD</span>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;