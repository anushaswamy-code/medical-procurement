import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Search, Bot, CheckCircle2, ArrowRight, Clock, ArrowLeft, Package, Boxes, Target, List, Filter, X, ChevronDown, Layers, Zap, ShieldCheck, TrendingUp, TrendingDown, Activity, Leaf, Battery, Award, Gauge } from 'lucide-react';
import { OutcomePlan, CatalogItem } from '../types';
import GeminiImage from '../components/GeminiImage';

const MOCK_PLANS: (OutcomePlan & { recurringCost?: string })[] = [
  {
    id: 'fast-1',
    type: 'Fastest',
    title: 'Magnetom Flow Performance Upgrade',
    description: 'Prioritize deployment speed. Local stock availability ensures your lab is back online in under a week.',
    cost: '$117,000',
    leadTime: '7 Days',
    equipment: ['40% Lower TCO (12 mo)', '99.9% Fleet Uptime SLA', '15% Energy Reduction'],
    servicePlan: '24/7 Remote Monitoring (1 Yr)',
    imageUrl: 'https://marketing.webassets.siemens-healthineers.com/1800000006160323/e0e2179c7a32/v/296aa9c8bf4d/Medium-150_DPI-SH_MR_44493_18_1800000006160323.jpg'
  },
  {
    id: 'bundle-1',
    type: 'Compliance',
    title: 'ISO-27001 Network Retrofit',
    description: 'A comprehensive mixed bundle combining modular imaging hardware with a native AI Vision diagnostic subscription.',
    cost: '$142,500',
    recurringCost: '$2,499/mo',
    leadTime: '10 Days',
    equipment: ['2.4x Faster Scan Cycles', '100% HIPAA Compliance', '32% Increased Lab ROI'],
    servicePlan: 'Premium Enterprise Support (3 Yr)',
    imageUrl: 'https://marketing.webassets.siemens-healthineers.com/4e3405b30753922a/878aa9d280fe/v/76481fdc04ce/siemens-healthineers_CT_ProPulse_Hero_02_3k.png?nowebp=1'
  },
  {
    id: 'lowcost-1',
    type: 'Lowest Cost',
    title: 'Essential Core Refurbishment',
    description: 'Optimize for budget while maintaining core diagnostic integrity. Refurbished high-grade components available.',
    cost: '$85,000',
    leadTime: '10 Days',
    equipment: ['25% Lower CapEx Costs', 'Eco-Standard Tech Tier', '24-Month Parts Warranty'],
    servicePlan: 'Basic Remote Support (1 Yr)',
    imageUrl: 'https://marketing.webassets.siemens-healthineers.com/782c9ea365c47050/fb213e8adada/v/1620b42606f8/NAEOTOM-Alpha.Peak-image-3.jpg?nowebp=1'
  }
];

const MOCK_CATALOG: CatalogItem[] = [
  {
    id: 'cat-1',
    name: 'X200 Hub + AI Vision Subscription',
    category: 'Imaging Routers',
    price: '$42,400 + $899/mo',
    stockStatus: 'In Stock',
    description: 'The ultimate mixed bundle. Includes the X200 physical router hardware and a 12-month renewable subscription to AI Vision diagnostics.',
    specs: ['X200 Hardware Unit', 'Predictive AI License', '24/7 Cloud Sync'],
    imageUrl: 'https://marketing.webassets.siemens-healthineers.com/9ddef20c81692423/16b8bd567d86/v/a48982be9f3d/siemens-healthineers_dh_teamplayimages_keyvisual.jpg'
  },
  {
    id: 'cat-6',
    name: 'X-Series Hub Power Module',
    category: 'Imaging Routers',
    price: '$8,200',
    stockStatus: 'In Stock',
    description: 'Redundant power supply unit designed for X-Series diagnostic hubs. Hot-swappable for zero-downtime maintenance.',
    specs: ['Redundant PSU', 'Surge Protection', 'Modular Connector'],
    imageUrl: 'https://marketing.webassets.siemens-healthineers.com/40bca460c9892723/67334709c3df/v/4da8ac02f72b/NAEOTOM-Alpha.Peak-image-2.jpg?nowebp=1'
  },
  {
    id: 'cat-3',
    name: 'Liquid Nitrogen Coolant Array V4',
    category: 'Cooling Systems',
    price: '$28,000',
    stockStatus: 'Low Stock',
    description: 'Advanced thermal management for heavy-duty MRI and CT scanner hubs. High-efficiency hardware for extreme workloads.',
    specs: ['Zero-Leak Guarantee', 'Titanium Cooling Fins', 'Remote Purge Support'],
    imageUrl: 'https://marketing.webassets.siemens-healthineers.com/1800000006160325/46ca92712d8b/v/fcffd27b61de/Medium-150_DPI-SH_MR_44508_18_1800000006160325.jpg'
  },
  {
    id: 'cat-4',
    name: 'Standard Fiber Interconnect',
    category: 'Diagnostic Bridges',
    price: '$4,500',
    stockStatus: 'In Stock',
    description: 'Industrial grade fiber optic bridge for high-fidelity data transmission across hub sites.',
    specs: ['Multi-mode Fiber', 'Titanium Casing', 'Low Latency ASIC'],
    imageUrl: 'https://marketing.webassets.siemens-healthineers.com/1800000006160328/45fcce223dc1/v/3435b1533723/Medium-150_DPI-SH_MR_44511_18_1800000006160328.jpg'
  },
  {
    id: 'cat-5',
    name: 'Thermal Sensor E1 + Alert Subscription',
    category: 'Cooling Systems',
    price: '$2,450 + $45/mo',
    stockStatus: 'In Stock',
    description: 'Localized thermal monitoring bundle with automated mobile alert subscription for on-call lab technicians.',
    specs: ['IoT Sensor Hardware', 'Push-Alert Subscription', 'Wireless Battery Hub'],
    imageUrl: 'https://marketing.webassets.siemens-healthineers.com/46e61f90f91491df/4be009846ccb/v/48a53f6dcf6f/siemens-healthineers_dh_teamplayimages_iPhone.jpg'
  },
  {
    id: 'cat-2',
    name: 'Smart Bridge Pro + Security Subscription',
    category: 'Diagnostic Bridges',
    price: '$15,200 + $249/mo',
    stockStatus: 'In Stock',
    description: 'Connect legacy lab scanners to modern networks with an integrated security subscription for automated threat detection.',
    specs: ['Physical Bridge Module', 'Managed Security Subscription', 'Legacy Port Support'],
    imageUrl: 'https://marketing.webassets.siemens-healthineers.com/06800f6592ee5ba0/bae87d005b57/siemens-healthineers_teamplay_dashboard_overview.jpg'
  }
];

const GOAL_SUGGESTIONS = [
  "Increase uptime for 5 MRI labs",
  "Upgrade to HIPAA-compliant routers",
  "Standardize New York Hub equipment",
  "Optimize maintenance for CT scanners"
];

const CATALOG_SUGGESTIONS = [
  "Mixed Hub Bundles",
  "MRI Cooling modules",
  "Diagnostic routers",
  "Fiber optic bridges"
];

interface OutcomeSearchProps {
  onReviewPlan: (id: string) => void;
  onViewProduct: (id: string) => void;
  onBack: () => void;
}

// Helper function to calculate quote total (matching LiveQuoteWorkspace logic)
const calculateQuoteTotal = (planId: string, baseCost: string, recurringCost?: string): number => {
  // Parse base cost
  const base = parseFloat(baseCost.replace(/[^0-9.]/g, ''));
  
  // For bundle-1, the actual items are: 142500 + 2499 = 144999
  let subtotal = base;
  if (planId === 'bundle-1') {
    subtotal = 142500 + 2499; // Hardware + subscription
  } else if (planId === 'fast-1') {
    subtotal = 85000 + 22000 + 6528.63 + 3471.37; // All items (Magnetom + Cryo + Service + Installation)
  } else if (planId === 'lowcost-1') {
    subtotal = 80000 + 5000; // Hardware + service
  }
  
  // Calculate Contract + Volume Savings (5-8% based on order size)
  let contractVolumeSavings = 0;
  if (subtotal >= 150000) {
    contractVolumeSavings = subtotal * 0.08;
  } else if (subtotal >= 100000) {
    contractVolumeSavings = subtotal * 0.07;
  } else if (subtotal >= 50000) {
    contractVolumeSavings = subtotal * 0.06;
  } else {
    contractVolumeSavings = subtotal * 0.05;
  }
  
  // Calculate Standard Shipping
  const itemCount = planId === 'bundle-1' ? 3 : planId === 'fast-1' ? 4 : 2;
  const baseShipping = 500;
  const perItemShipping = 150;
  const volumeShippingDiscount = subtotal >= 100000 ? 0.3 : subtotal >= 50000 ? 0.2 : 0;
  const shipping = (baseShipping + (itemCount * perItemShipping)) * (1 - volumeShippingDiscount);
  
  // Calculate One-time Loyalty Discount
  let loyaltyPercent = 0.02;
  if (subtotal >= 150000) {
    loyaltyPercent = 0.04;
  } else if (subtotal >= 100000) {
    loyaltyPercent = 0.03;
  }
  const loyaltyDiscount = subtotal * loyaltyPercent;
  
  // Calculate tax and total
  const taxable = Math.max(0, subtotal - contractVolumeSavings + shipping - loyaltyDiscount);
  const tax = taxable * 0.0825;
  const total = taxable + tax;
  
  return Math.round(total);
};

// Helper function to get icon and color for equipment features
const getEquipmentIcon = (item: string) => {
  const lowerItem = item.toLowerCase();
  
  if (lowerItem.includes('tco') || lowerItem.includes('capex') || lowerItem.includes('cost')) {
    return { Icon: TrendingDown, color: 'text-emerald-600' };
  }
  if (lowerItem.includes('uptime') || lowerItem.includes('sla')) {
    return { Icon: Activity, color: 'text-blue-600' };
  }
  if (lowerItem.includes('energy') || lowerItem.includes('eco') || lowerItem.includes('green')) {
    return { Icon: Leaf, color: 'text-green-600' };
  }
  if (lowerItem.includes('warranty') || lowerItem.includes('guarantee')) {
    return { Icon: Award, color: 'text-blue-600' };
  }
  if (lowerItem.includes('faster') || lowerItem.includes('speed') || lowerItem.includes('scan cycles')) {
    return { Icon: Zap, color: 'text-amber-600' };
  }
  if (lowerItem.includes('hipaa') || lowerItem.includes('compliance') || lowerItem.includes('security')) {
    return { Icon: ShieldCheck, color: 'text-blue-600' };
  }
  if (lowerItem.includes('roi') || lowerItem.includes('revenue') || lowerItem.includes('increase')) {
    return { Icon: TrendingUp, color: 'text-emerald-600' };
  }
  // Default
  return { Icon: CheckCircle2, color: 'text-[#009999]' };
};

const OutcomeSearch: React.FC<OutcomeSearchProps> = ({ onReviewPlan, onViewProduct, onBack }) => {
  const [searchMode, setSearchMode] = useState<'goal' | 'catalog'>('goal');
  const [query, setQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [outcomeResults, setOutcomeResults] = useState<(OutcomePlan & { recurringCost?: string })[] | null>(null);
  const [catalogResults, setCatalogResults] = useState<CatalogItem[] | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  
  // Filters State
  const [filters, setFilters] = useState({
    categories: ['All'],
    stockOnly: false,
    priceRange: 'All',
    priorities: ['All']
  });

  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, [searchMode]);

  const handleSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!query) return;
    setIsSearching(true);
    setOutcomeResults(null);
    setCatalogResults(null);

    setTimeout(() => {
      if (searchMode === 'goal') {
        setOutcomeResults(MOCK_PLANS);
      } else {
        setCatalogResults(MOCK_CATALOG);
      }
      setIsSearching(false);
    }, 1500);
  };

  const handleSuggestionClick = (suggestion: string) => {
    setQuery(suggestion);
    setIsSearching(true);
    setOutcomeResults(null);
    setCatalogResults(null);
    setTimeout(() => {
      if (searchMode === 'goal') {
        setOutcomeResults(MOCK_PLANS);
      } else {
        setCatalogResults(MOCK_CATALOG);
      }
      setIsSearching(false);
    }, 1200);
  };

  const toggleCategory = (cat: string) => {
    setFilters(prev => {
      const current = prev.categories;
      if (cat === 'All') return { ...prev, categories: ['All'] };
      
      let newCats;
      if (current.includes('All')) {
        newCats = [cat];
      } else if (current.includes(cat)) {
        newCats = current.filter(c => c !== cat);
        if (newCats.length === 0) newCats = ['All'];
      } else {
        newCats = [...current, cat];
      }
      return { ...prev, categories: newCats };
    });
  };

  const togglePriority = (prio: string) => {
    setFilters(prev => {
      const current = prev.priorities;
      if (prio === 'All') return { ...prev, priorities: ['All'] };
      
      let newPrios;
      if (current.includes('All')) {
        newPrios = [prio];
      } else if (current.includes(prio)) {
        newPrios = current.filter(p => p !== prio);
        if (newPrios.length === 0) newPrios = ['All'];
      } else {
        newPrios = [...current, prio];
      }
      return { ...prev, priorities: newPrios };
    });
  };

  const filteredCatalog = useMemo(() => {
    if (!catalogResults) return null;
    return catalogResults.filter(item => {
      const catMatch = filters.categories.includes('All') || filters.categories.includes(item.category);
      const stockMatch = !filters.stockOnly || item.stockStatus === 'In Stock';
      let priceMatch = true;
      const numericPrice = parseFloat(item.price.split('+')[0].replace(/[^\d.]/g, ''));
      if (filters.priceRange === '< $5k') priceMatch = numericPrice < 5000;
      if (filters.priceRange === '$5k - $10k') {
        priceMatch = numericPrice >= 5000 && numericPrice <= 10000;
      }
      if (filters.priceRange === '> $10k') priceMatch = numericPrice > 10000;
      
      return catMatch && stockMatch && priceMatch;
    });
  }, [catalogResults, filters]);

  const filteredOutcome = useMemo(() => {
    if (!outcomeResults) return null;
    return outcomeResults.filter(plan => {
      return filters.priorities.includes('All') || filters.priorities.includes(plan.type);
    });
  }, [outcomeResults, filters]);

  const clearFilters = () => setFilters({ categories: ['All'], stockOnly: false, priceRange: 'All', priorities: ['All'] });

  return (
    <div className="max-w-7xl mx-auto py-12 px-4 animate-in fade-in slide-in-from-right-4 duration-500">
      
      {/* SEARCH MODE TOGGLE */}
      <div className="flex justify-center mb-8">
        <div className="bg-gray-100 p-1.5 rounded-full flex items-center space-x-1 shadow-inner">
          <button 
            onClick={() => { setSearchMode('goal'); setOutcomeResults(null); setCatalogResults(null); setQuery(''); clearFilters(); }}
            className={`flex items-center space-x-2 px-8 py-3 rounded-full font-bold text-sm transition-all ${searchMode === 'goal' ? 'bg-white text-[#009999] shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
          >
            <Target className="w-4 h-4" />
            <span>Goal-Based</span>
          </button>
          <button 
            onClick={() => { setSearchMode('catalog'); setOutcomeResults(null); setCatalogResults(null); setQuery(''); clearFilters(); }}
            className={`flex items-center space-x-2 px-8 py-3 rounded-full font-bold text-sm transition-all ${searchMode === 'catalog' ? 'bg-white text-[#009999] shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
          >
            <List className="w-4 h-4" />
            <span>Catalog Browse</span>
          </button>
        </div>
      </div>

      {/* Header Section with Back Button */}
      <div className="flex items-center mb-10 relative">
        <button 
          onClick={onBack} 
          className="p-3 hover:bg-gray-100 rounded-full transition-all group mr-6 -ml-4"
          title="Back to Command Center"
        >
          <ArrowLeft className="w-8 h-8 text-gray-400 group-hover:text-gray-600" />
        </button>
        <div className="space-y-1">
          <h1 className="text-4xl font-bold text-gray-900 tracking-tight text-left">
            {searchMode === 'goal' ? 'Outcome Search' : 'Catalog Search'}
          </h1>
          <p className="text-xl text-gray-500 text-left">
            {searchMode === 'goal' 
              ? 'What are you trying to achieve for your labs?' 
              : 'Find specific equipment and modules in our inventory.'}
          </p>
        </div>
      </div>

      {/* MAIN SEARCH CONTAINER */}
      <div className="bg-white rounded-[40px] shadow-xl shadow-gray-200/40 p-12 md:p-16 space-y-12 overflow-hidden border border-gray-200">
        <div className="max-w-6xl mx-auto space-y-12">
          <form onSubmit={handleSearch} className="relative w-full">
            <div className="relative flex items-center bg-gray-50 border border-gray-200 rounded-[48px] shadow-inner focus-within:ring-4 focus-within:ring-teal-50 focus-within:bg-white focus-within:border-[#009999] transition-all py-2.5 pl-2.5 pr-[20px]">
              <div className="flex-shrink-0 pl-8 flex items-center">
                <Search className="h-8 w-8 text-gray-300" />
              </div>
              <input
                ref={inputRef}
                type="text"
                className="flex-1 min-w-0 py-7 pl-5 pr-6 bg-transparent text-2xl outline-none placeholder:text-gray-300 text-gray-800 font-medium"
                placeholder={searchMode === 'goal' ? 'Try "Reduce lab downtime by 20%"' : 'Search catalog for "routers", "MRI modules", etc.'}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <button 
                type="submit"
                className="flex-shrink-0 px-12 py-5 bg-[#009999] text-white rounded-full font-bold text-xl hover:bg-[#007a7a] transition-all flex items-center justify-center space-x-3 shadow-lg hover:scale-[1.02] active:scale-95 whitespace-nowrap disabled:opacity-70 disabled:cursor-not-allowed"
                disabled={isSearching}
              >
                {isSearching ? (
                  <>
                    <div className="w-6 h-6 border-3 border-white/30 border-t-white rounded-full animate-spin flex-shrink-0" />
                    <span>{searchMode === 'goal' ? 'Generating Plans...' : 'Searching...'}</span>
                  </>
                ) : (
                  <>
                    {searchMode === 'goal' ? (
                      <Bot className="w-6 h-6 stroke-[2.5] flex-shrink-0" />
                    ) : (
                      <Search className="w-6 h-6 stroke-[2.5] flex-shrink-0" />
                )}
                <span>{searchMode === 'goal' ? 'Generate Plans' : 'Search Catalog'}</span>
                  </>
                )}
              </button>
            </div>
          </form>

          <div className="space-y-6">
            {searchMode === 'catalog' && (
              <div className="flex items-center space-x-2 ml-1">
                  <TrendingUp className="w-4 h-4 text-gray-400" />
                  <span className="text-xs font-black text-gray-400 uppercase tracking-[0.2em]">Trending Searches</span>
              </div>
            )}
            <div className="flex flex-wrap gap-4">
              {(searchMode === 'goal' ? GOAL_SUGGESTIONS : CATALOG_SUGGESTIONS).map((s, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSuggestionClick(s)}
                  className="text-base font-semibold text-gray-500 bg-gray-50 border border-gray-200 px-8 py-4 rounded-full hover:bg-white hover:border-[#009999]/30 hover:text-[#009999] transition-all hover:shadow-md"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* FILTER BAR */}
      {(filteredOutcome || filteredCatalog) && !isSearching && (
        <div className="mt-12 flex items-center justify-between bg-white px-8 py-4 rounded-[30px] shadow-sm border border-gray-200">
           <div className="flex items-center space-x-8">
              <button 
                onClick={() => setShowFilters(!showFilters)}
                className={`flex items-center space-x-2 font-bold text-sm py-2 px-5 rounded-full transition-all ${showFilters ? 'bg-[#009999] text-white' : 'bg-gray-50 text-gray-600 hover:bg-gray-100'}`}
              >
                 <Filter className="w-4 h-4" />
                 <span>Filters</span>
                 {showFilters ? <X className="w-4 h-4 ml-2" /> : <ChevronDown className="w-4 h-4 ml-2" />}
              </button>

              <div className="flex items-center space-x-4">
                 <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Active Filters:</span>
                 {/* Categories */}
                 {!filters.categories.includes('All') && filters.categories.map(cat => (
                   <span key={cat} className="text-[11px] font-bold bg-teal-50 text-[#009999] px-3 py-1 rounded-full">{cat}</span>
                 ))}
                 
                 {/* Price Range */}
                 {filters.priceRange !== 'All' && <span className="text-[11px] font-bold bg-blue-50 text-blue-600 px-3 py-1 rounded-full">{filters.priceRange}</span>}
                 
                 {/* Stock */}
                 {filters.stockOnly && <span className="text-[11px] font-bold bg-green-50 text-green-600 px-3 py-1 rounded-full">In Stock</span>}
                 
                 {/* Priorities */}
                 {!filters.priorities.includes('All') && filters.priorities.map(prio => (
                   <span key={prio} className="text-[11px] font-bold bg-slate-50 text-slate-600 px-3 py-1 rounded-full">{prio}</span>
                 ))}
              </div>
           </div>
           <p className="text-sm font-bold text-gray-400">
             Showing {searchMode === 'goal' ? filteredOutcome?.length : filteredCatalog?.length} results
           </p>
        </div>
      )}

      {/* MAIN RESULTS GRID */}
      <div className="mt-8 flex flex-col lg:flex-row gap-8">
        {showFilters && !isSearching && (
          <aside className="w-full lg:w-72 space-y-8 animate-in slide-in-from-left-4 duration-300">
            <div className="bg-white p-8 rounded-[36px] border border-gray-200 shadow-sm space-y-8 sticky top-24">
              {searchMode === 'catalog' ? (
                <>
                  <div className="space-y-4 text-left">
                    <p className="text-xs font-black text-gray-400 uppercase tracking-widest">Category</p>
                    <div className="space-y-2">
                      {['All', 'Integrated Solutions', 'Imaging Routers', 'Diagnostic Bridges', 'Cooling Systems'].map(cat => (
                        <label key={cat} className="flex items-center space-x-3 cursor-pointer group">
                          <input 
                            type="checkbox" 
                            name="category" 
                            checked={filters.categories.includes(cat)}
                            onChange={() => toggleCategory(cat)}
                            className="w-4 h-4 text-[#009999] focus:ring-[#009999] rounded border-gray-300 accent-[#009999]" 
                          />
                          <span className={`text-sm font-bold transition-colors ${filters.categories.includes(cat) ? 'text-[#009999]' : 'text-gray-500 group-hover:text-gray-800'}`}>{cat}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </>
              ) : (
                <div className="space-y-4 text-left">
                  <p className="text-xs font-black text-gray-400 uppercase tracking-widest">Goal Priority</p>
                  <div className="space-y-2">
                    {['All', 'Fastest', 'Lowest Cost', 'Compliance'].map(prio => (
                      <label key={prio} className="flex items-center space-x-3 cursor-pointer group">
                        <input 
                          type="checkbox" 
                          name="priority" 
                          checked={filters.priorities.includes(prio)}
                          onChange={() => togglePriority(prio)}
                          className="w-4 h-4 text-[#009999] focus:ring-[#009999] rounded border-gray-300 accent-[#009999]" 
                        />
                        <span className={`text-sm font-bold transition-colors ${filters.priorities.includes(prio) ? 'text-[#009999]' : 'text-gray-500 group-hover:text-gray-800'}`}>{prio}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </aside>
        )}

        <div className="flex-1">
          {isSearching && (
            <div className="text-center py-24 space-y-6">
              <div className="flex justify-center">
                <div className="w-24 h-24 bg-teal-50 rounded-full flex items-center justify-center animate-pulse">
                  {searchMode === 'goal' ? <Bot className="w-12 h-12 text-[#009999]" /> : <Boxes className="w-12 h-12 text-[#009999]" />}
                </div>
              </div>
              <p className="text-2xl font-semibold text-[#009999] tracking-tight">
                {searchMode === 'goal' ? 'Architecting custom solution paths...' : 'Retrieving catalog results...'}
              </p>
            </div>
          )}

          {/* OUTCOME RESULTS - Solution Plans */}
          {filteredOutcome && !isSearching && searchMode === 'goal' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-12 duration-700">
              {filteredOutcome.map((plan) => (
                <div 
                  key={plan.id}
                  className="bg-white rounded-[32px] overflow-hidden shadow-sm border border-gray-200 flex flex-col hover:shadow-2xl hover:-translate-y-2 transition-all group"
                >
                  <div className="relative h-48 overflow-hidden rounded-t-[32px]">
                     <GeminiImage src={plan.imageUrl} alt={plan.title} fill />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                     <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                        <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-[0.1em] shadow-lg ${
                          plan.type === 'Fastest' ? 'bg-[#009999] text-white' : 
                          plan.type === 'Compliance' ? 'bg-slate-700 text-white' : 'bg-[#006666] text-white'
                        }`}>
                          {plan.type}
                        </span>
                        {plan.recurringCost && (
                          <span className="px-4 py-1.5 bg-white text-[#009999] rounded-full text-[9px] font-black uppercase tracking-[0.1em] shadow-lg flex items-center space-x-1.5">
                            <Layers className="w-2.5 h-2.5" />
                            <span>Mixed Bundle</span>
                          </span>
                        )}
                     </div>
                     <div className="absolute bottom-4 left-6 text-left">
                        <p className="text-2xl font-black text-white">
                          ${calculateQuoteTotal(plan.id, plan.cost, plan.recurringCost).toLocaleString()}
                          {plan.recurringCost && <span className="text-sm font-bold opacity-80 ml-1.5">+ {plan.recurringCost}</span>}
                        </p>
                     </div>
                  </div>

                  <div className="p-6 space-y-6 flex-1 flex flex-col">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2 text-left line-clamp-1">{plan.title}</h3>
                      <p className="text-gray-500 leading-relaxed text-xs text-left line-clamp-2">
                        {plan.description}
                      </p>
                    </div>

                    <div className="mb-8 text-left bg-white border border-gray-200 p-6 rounded-2xl shadow-sm mt-auto">
                      <p className="text-xs font-black text-gray-500 uppercase tracking-wider mb-4">
                        Lead Time & Equipment Features
                      </p>
                      <div className="space-y-3">
                        <div className="flex items-start space-x-3">
                          <div className="flex-shrink-0 mt-0.5">
                            <Clock className="w-4 h-4 text-[#009999]" />
                          </div>
                          <span className="text-sm font-semibold text-gray-800 leading-relaxed flex-1">
                            Lead Time: {plan.leadTime}
                          </span>
                        </div>
                        {plan.equipment.map((item, idx) => {
                          const { Icon, color } = getEquipmentIcon(item);
                          return (
                            <div key={idx} className="flex items-start space-x-3">
                              <div className="flex-shrink-0 mt-0.5">
                                <Icon className={`w-4 h-4 ${color}`} />
                      </div>
                              <span className="text-sm font-semibold text-gray-800 leading-relaxed flex-1">
                                {item}
                           </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <button 
                      onClick={() => onReviewPlan(plan.id)}
                      className="w-full py-4 bg-[#009999] text-white rounded-full font-black text-sm hover:bg-[#007a7a] transition-all flex items-center justify-center group shadow-md"
                    >
                      <span>Explore Quote</span>
                      <ArrowRight className="w-4 h-4 ml-2 translate-x-0 group-hover:translate-x-1 transition-all" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* CATALOG RESULTS - Individual Products */}
          {filteredCatalog && !isSearching && searchMode === 'catalog' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-12 duration-700">
              {filteredCatalog.map((item) => {
                const isBundle = item.price.includes('+');
                return (
                  <div 
                    key={item.id}
                    className="bg-white rounded-[40px] overflow-hidden shadow-sm border border-gray-200 flex flex-col hover:shadow-xl transition-all group"
                  >
                    <div className="h-56 relative overflow-hidden bg-gray-50 rounded-t-[40px]">
                       <GeminiImage src={item.imageUrl} alt={item.name} fill />
                       {isBundle && (
                         <div className="absolute top-4 left-4">
                            <span className="px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-wider shadow-md bg-[#009999] text-white flex items-center space-x-1.5">
                              <Layers className="w-3 h-3" />
                              <span>Mixed Bundle</span>
                            </span>
                         </div>
                       )}
                       <div className="absolute top-4 right-4 flex flex-col items-end gap-2">
                          <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-wider shadow-md ${
                            item.stockStatus === 'In Stock' ? 'bg-white text-emerald-600' : 'bg-white text-amber-600'
                          }`}>
                            {item.stockStatus}
                          </span>
                       </div>
                    </div>

                    <div className="p-8 flex flex-col flex-1">
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 text-left">{item.category}</p>
                      <h3 className="text-xl font-bold text-gray-900 mb-3 text-left leading-tight group-hover:text-[#009999] transition-colors line-clamp-2">{item.name}</h3>
                      <p className="text-gray-600 mb-6 flex-1 leading-relaxed text-sm text-left line-clamp-3 min-h-[3.5rem]">
                        {item.description}
                      </p>

                      <div className="mb-8 text-left bg-white border border-gray-200 p-6 rounded-2xl shadow-sm">
                        <p className="text-xs font-black text-gray-500 uppercase tracking-wider mb-4">
                          {isBundle ? 'Bundle Components' : 'Technical Specifications'}
                        </p>
                        <div className="space-y-3">
                        {item.specs.map((spec, idx) => (
                            <div key={idx} className="flex items-start space-x-3">
                              <div className="flex-shrink-0 mt-0.5">
                                {isBundle && idx === 1 ? (
                                  <Zap className="w-4 h-4 text-amber-500" />
                                ) : (
                                  <Package className="w-4 h-4 text-[#009999]" />
                                )}
                              </div>
                              <span className="text-sm font-semibold text-gray-800 leading-relaxed flex-1">
                            {spec}
                              </span>
                          </div>
                        ))}
                        </div>
                      </div>

                      <div className="flex items-center justify-between mt-auto pt-6 border-t border-gray-200">
                        <div className="text-left">
                          <p className="text-[10px] font-black text-gray-500 uppercase tracking-wider leading-none mb-2">
                            {isBundle ? 'Upfront + Subscription' : 'Unit Price'}
                          </p>
                          <p className="font-black text-gray-900 text-2xl">{item.price}</p>
                        </div>
                        <button 
                          onClick={() => onViewProduct(item.id)}
                          className="p-3 bg-[#009999]/10 text-[#009999] rounded-full hover:bg-[#009999] hover:text-white transition-all group-hover:shadow-lg active:scale-95 border border-[#009999]/30"
                        >
                          <ArrowRight className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default OutcomeSearch;