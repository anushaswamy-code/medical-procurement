import React from 'react';
import { Filter, Search, Calendar, MapPin, Tag } from 'lucide-react';

const QuoteFilters: React.FC = () => {
  return (
    <div className="space-y-8">
      {/* Search Block */}
      <div className="relative">
        <input 
          type="text" 
          placeholder="Search quotes..." 
          className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 focus:ring-2 focus:ring-[#009999] focus:border-[#009999] outline-none transition-all"
        />
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
      </div>

      {/* Filter Groups */}
      <div className="space-y-6">
        {/* Status */}
        <div className="space-y-3">
          <div className="flex items-center space-x-2 text-xs font-black text-gray-400 uppercase tracking-widest">
            <Filter className="w-3 h-3 text-gray-600" />
            <span>STATUS</span>
          </div>
          <div className="space-y-2">
            {['All Active', 'Drafts', 'Awaiting Approval', 'Finalized'].map((status, i) => (
              <label key={i} className="flex items-center space-x-3 cursor-pointer group">
                <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-colors ${i === 0 ? 'bg-[#009999] border-[#009999]' : 'border-gray-300 bg-white group-hover:border-gray-400'}`}>
                  {i === 0 && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                </div>
                <span className={`text-sm font-medium ${i === 0 ? 'text-gray-900 font-bold' : 'text-gray-600 group-hover:text-gray-900'}`}>{status}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Time Period */}
        <div className="space-y-3">
          <div className="flex items-center space-x-2 text-xs font-black text-gray-400 uppercase tracking-widest">
            <Calendar className="w-3 h-3 text-gray-600" />
            <span>TIME PERIOD</span>
          </div>
          <select className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm font-medium text-gray-700 focus:border-[#009999] focus:ring-2 focus:ring-[#009999]/20 outline-none transition-all">
            <option>This Quarter</option>
            <option>Last 30 Days</option>
            <option>Fiscal Year 2026</option>
          </select>
        </div>

        {/* Location */}
        <div className="space-y-3">
           <div className="flex items-center space-x-2 text-xs font-black text-gray-400 uppercase tracking-widest">
            <MapPin className="w-3 h-3 text-gray-600" />
            <span>SITE LOCATION</span>
          </div>
          <div className="flex flex-wrap gap-2">
             {['NY Hub', 'Toronto', 'London', 'Berlin'].map(loc => (
                <button key={loc} className="px-3 py-1.5 bg-white hover:bg-gray-50 border border-gray-200 hover:border-gray-300 rounded-lg text-xs font-bold text-gray-600 transition-all">
                   {loc}
                </button>
             ))}
          </div>
        </div>

        {/* Category */}
        <div className="space-y-3">
           <div className="flex items-center space-x-2 text-xs font-black text-gray-400 uppercase tracking-widest">
            <Tag className="w-3 h-3 text-gray-600" />
            <span>PRODUCT TYPE</span>
          </div>
          <div className="space-y-2">
             <label className="flex items-center space-x-3 cursor-pointer group">
                <input type="checkbox" className="w-4 h-4 text-[#009999] rounded border-gray-300 focus:ring-[#009999] focus:ring-2" defaultChecked />
                <span className="text-sm font-medium text-gray-700">Hardware</span>
             </label>
             <label className="flex items-center space-x-3 cursor-pointer group">
                <input type="checkbox" className="w-4 h-4 text-[#009999] rounded border-gray-300 focus:ring-[#009999] focus:ring-2" />
                <span className="text-sm font-medium text-gray-700">Software / SaaS</span>
             </label>
             <label className="flex items-center space-x-3 cursor-pointer group">
                <input type="checkbox" className="w-4 h-4 text-[#009999] rounded border-gray-300 focus:ring-[#009999] focus:ring-2" defaultChecked />
                <span className="text-sm font-medium text-gray-700">Bundles</span>
             </label>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuoteFilters;