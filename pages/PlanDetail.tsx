import React, { useState, useEffect } from 'react';
import { ArrowLeft, Plus, Minus, Info, Trash2 } from 'lucide-react';

interface PlanDetailProps {
  planId: string | null;
  templateName?: string;
  onBack: () => void;
  onOpenLiveQuote: (id: string) => void;
  onSaveTemplate?: (templateId: string, templateName: string, customizations: any) => void;
  onAddToCart?: (items: any[]) => void;
}

const PlanDetail: React.FC<PlanDetailProps> = ({ planId, templateName, onBack, onOpenLiveQuote, onSaveTemplate, onAddToCart }) => {
  const [quantity, setQuantity] = useState(1);
  const [isQuoting, setIsQuoting] = useState(false);
  const [editableName, setEditableName] = useState(templateName || '');
  const [isEditingName, setIsEditingName] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (templateName) {
      setEditableName(templateName);
    }
  }, [templateName]);

  // Determine if this is the mixed bundle based on mock ID
  const isMixedBundle = planId === 'bundle-1' || planId?.startsWith('cat-');

  // Base costs for hardware
  const unitCost = isMixedBundle ? 142500 : 117000;
  // Subscription / Service costs
  const recurringCost = isMixedBundle ? 2499 : 0;
  const serviceCost = isMixedBundle ? 0 : 12000; // Legacy plans have flat annual service, bundles have monthly sub

  const handleLiveQuote = () => {
    setIsQuoting(true);
    setTimeout(() => {
      setIsQuoting(false);
      onOpenLiveQuote(planId || 'custom-plan');
    }, 800);
  };

  const handleAddToCart = () => {
    if (!onAddToCart) return;
    
    const templateNames: Record<string, string> = {
      'k1': 'Lab Imaging Router Kit X200',
      'k2': 'Modular Diagnostic Switch + Pack',
      'k3': 'Standard Diagnostic Cooling Array',
      'k4': 'High-Throughput Scanner Hub'
    };
    
    const templateName = templateNames[planId || ''] || editableName || `Template ${planId}`;
    
    // Format items the same way as reorder does
    const cartItems = items.map((item, index) => {
      const itemQty = itemQuantities[index] || (item.qty || 1);
      const priceValue = item.price === 'Included' ? 0 : parseFloat(item.price.replace(/[^0-9.-]+/g, ''));
      
      return {
        id: `template-${planId}-item-${index}`,
        name: item.name,
        desc: item.desc || `From template: ${planId}`,
        price: priceValue,
        qty: itemQty,
        baseQty: item.qty || 1,
        image: item.imageUrl || '',
        type: item.type || 'Hardware',
        templateId: planId,
        templateName: templateName,
        isFromTemplate: true
      };
    });
    
    onAddToCart(cartItems);
  };

  const handleSaveTemplate = () => {
    if (!planId?.startsWith('k')) {
      alert('This is not a template. Only templates can be saved.');
      return;
    }
    
    if (!onSaveTemplate) {
      alert('Save functionality is not available.');
      return;
    }
    
    setIsSaving(true);
    const customizations = {
      quantity,
      items: items.map(item => ({ ...item, qty: quantity }))
    };
    
    const nameToSave = editableName.trim() || templateName || 'Custom Template';
    
    // Call the save function
    onSaveTemplate(planId, nameToSave, customizations);
    
    setTimeout(() => {
      setIsSaving(false);
      // Navigate back to reorder page after saving
      onBack();
    }, 1000);
  };

  const [itemQuantities, setItemQuantities] = useState<Record<number, number>>({});

  const updateItemQuantity = (index: number, newQty: number) => {
    if (newQty < 1) return;
    setItemQuantities(prev => ({ ...prev, [index]: newQty }));
  };

  // Template components mapping (same as in App.tsx)
  const templateComponents: Record<string, any[]> = {
    'k1': [
      { name: 'X200 Router Unit', desc: 'Primary router hardware', price: 35000, imageUrl: 'https://marketing.webassets.siemens-healthineers.com/1800000006160328/45fcce223dc1/v/3435b1533723/Medium-150_DPI-SH_MR_44511_18_1800000006160328.jpg', type: 'Hardware' },
      { name: 'AI Vision License', desc: 'Cloud-based diagnostic SaaS', price: 899, imageUrl: 'https://marketing.webassets.siemens-healthineers.com/9ddef20c81692423/16b8bd567d86/v/a48982be9f3d/siemens-healthineers_dh_teamplayimages_keyvisual.jpg', type: 'Subscription' },
      { name: 'Mounting Brackets', desc: 'Installation hardware', price: 3700, imageUrl: 'https://marketing.webassets.siemens-healthineers.com/4e3405b30753922a/878aa9d280fe/v/76481fdc04ce/siemens-healthineers_CT_ProPulse_Hero_02_3k.png?nowebp=1', type: 'Hardware', defaultQty: 2 }
    ],
    'k2': [
      { name: 'Bridge Module', desc: 'Physical interface hardware', price: 30000, imageUrl: 'https://marketing.webassets.siemens-healthineers.com/2f868fa3695902e9/a817bd0cc4b0/v/af0051eecafb/siemens-healthineers_CT_ProPulse_Hero_01_3k.png?nowebp=1', type: 'Hardware' },
      { name: 'Threat Detection Service', desc: 'Managed security service', price: 8000, imageUrl: 'https://marketing.webassets.siemens-healthineers.com/9ddef20c81692423/16b8bd567d86/v/a48982be9f3d/siemens-healthineers_dh_teamplayimages_keyvisual.jpg', type: 'Subscription' },
      { name: 'Installation Kit', desc: 'Complete installation fittings', price: 2120, imageUrl: 'https://marketing.webassets.siemens-healthineers.com/79c8f7175e94b33e/b6bea6a326d0/v/041b8c38d6f6/NAEOTOM-Alpha.Peak-image-9.jpg?nowebp=1', type: 'Hardware' }
    ],
    'k3': [
      { name: 'Coolant Array Unit', desc: 'Primary cooling pump', price: 24500, imageUrl: 'https://marketing.webassets.siemens-healthineers.com/1800000006160325/46ca92712d8b/v/fcffd27b61de/Medium-150_DPI-SH_MR_44508_18_1800000006160325.jpg', type: 'Hardware' },
      { name: 'Valve Kit', desc: 'Control valves', price: 1500, imageUrl: 'https://marketing.webassets.siemens-healthineers.com/216adcb11952b396/482df6f1a903/v/dfd7e272a691/NAEOTOM-Alpha.Peak-image-6.jpg?nowebp=1', type: 'Hardware' },
      { name: 'Thermal Probes', desc: 'High precision sensors', price: 1000, imageUrl: 'https://marketing.webassets.siemens-healthineers.com/1800000006160327/9f575aafea6d/v/d8ccadb4d068/Medium-150_DPI-SH_MR_44509_18_1800000006160327.jpg', type: 'Hardware', defaultQty: 2 }
    ],
    'k4': [
      { name: 'Gradient Coil Upgrade', desc: 'Core MRI upgrade unit', price: 65000, imageUrl: 'https://marketing.webassets.siemens-healthineers.com/1800000006160323/e0e2179c7a32/v/296aa9c8bf4d/Medium-150_DPI-SH_MR_44493_18_1800000006160323.jpg', type: 'Hardware' },
      { name: 'Flow AI Vision Subscription', desc: 'AI-powered image optimization', price: 1299, imageUrl: 'https://marketing.webassets.siemens-healthineers.com/9ddef20c81692423/16b8bd567d86/v/a48982be9f3d/siemens-healthineers_dh_teamplayimages_keyvisual.jpg', type: 'Subscription' },
      { name: 'Eco-Power Transformer', desc: 'Power management unit', price: 8000, imageUrl: 'https://marketing.webassets.siemens-healthineers.com/40bca460c9892723/67334709c3df/v/4da8ac02f72b/NAEOTOM-Alpha.Peak-image-2.jpg?nowebp=1', type: 'Hardware' },
      { name: 'Performance Monitoring Hub', desc: 'Real-time monitoring system', price: 12000, imageUrl: 'https://marketing.webassets.siemens-healthineers.com/1800000006160324/cdb0f4e73239/v/23de68205bc1/Medium-150_DPI-SH_MR_44494_18_1800000006160324.jpg', type: 'Hardware' }
    ]
  };

  // Get items based on planId
  const getItems = () => {
    if (planId?.startsWith('k') && templateComponents[planId]) {
      return templateComponents[planId].map(item => ({
        ...item,
        price: `$${item.price.toLocaleString()}`,
        qty: item.defaultQty || 1
      }));
    }
    if (isMixedBundle) {
      return [
        { name: 'X-Series Hub Unit', desc: 'Main physical hardware module', price: '$142,500', imageUrl: 'https://marketing.webassets.siemens-healthineers.com/40bca460c9892723/67334709c3df/v/4da8ac02f72b/NAEOTOM-Alpha.Peak-image-2.jpg?nowebp=1', type: 'Hardware' },
        { name: 'AI Vision Subscription', desc: 'Cloud-based diagnostic SaaS', price: '$2,499', imageUrl: 'https://marketing.webassets.siemens-healthineers.com/06800f6592ee5ba0/bae87d005b57/siemens-healthineers_teamplay_dashboard_overview.jpg', type: 'Subscription' },
        { name: 'Security Hub Bridge', desc: 'Secure data interconnect', price: 'Included', imageUrl: 'https://marketing.webassets.siemens-healthineers.com/1a2b3c4d5e6f7890/998877665544/siemens-healthineers_teamplay_collaboration_ui.jpg', type: 'Hardware' }
      ];
    }
    return [
      { name: 'MRI Imaging Router X-Series', desc: 'Main diagnostic unit', price: '$85,000', imageUrl: 'https://marketing.webassets.siemens-healthineers.com/1800000006160324/cdb0f4e73239/v/23de68205bc1/Medium-150_DPI-SH_MR_44494_18_1800000006160324.jpg', type: 'Hardware' },
      { name: 'Redundant Cooling Unit', desc: 'Thermal failover module', price: '$22,000', imageUrl: 'https://marketing.webassets.siemens-healthineers.com/1800000006160327/9f575aafea6d/v/d8ccadb4d068/Medium-150_DPI-SH_MR_44509_18_1800000006160327.jpg', type: 'Hardware' },
      { name: 'Fiber Interconnect', desc: 'Network module', price: '$10,000', imageUrl: 'https://marketing.webassets.siemens-healthineers.com/2f868fa3695902e9/a817bd0cc4b0/v/af0051eecafb/siemens-healthineers_CT_ProPulse_Hero_01_3k.png?nowebp=1', type: 'Hardware' }
    ];
  };

  const items = getItems();

  // Calculate totals from solution components for templates and alerts
  const calculateTotalFromItems = () => {
    // For alert IDs ('1', '2') and templates ('k1', 'k2', etc.), calculate from actual items
    if (planId?.startsWith('k') || planId === '1' || planId === '2') {
      let hardwareTotal = 0;
      let subscriptionTotal = 0;
      
      items.forEach((item, idx) => {
        const itemQty = itemQuantities[idx] || (item.qty || 1);
        const priceValue = item.price === 'Included' ? 0 : parseFloat(item.price.replace(/[^0-9.-]+/g, ''));
        const itemTotal = priceValue * itemQty;
        
        if (item.type === 'Subscription') {
          subscriptionTotal += itemTotal;
        } else {
          hardwareTotal += itemTotal;
        }
      });
      
      return {
        hardware: hardwareTotal,
        subscription: subscriptionTotal,
        service: 0,
        total: hardwareTotal + subscriptionTotal
      };
    }
    
    // For other non-template plans, use the existing logic
    return {
      hardware: unitCost * quantity,
      subscription: isMixedBundle ? recurringCost * quantity : 0,
      service: isMixedBundle ? 0 : serviceCost,
      total: unitCost * quantity + (isMixedBundle ? 0 : serviceCost)
    };
  };

  // Calculate quote total matching LiveQuoteWorkspace logic (with discounts, shipping, tax)
  const calculateQuoteTotal = () => {
    const baseTotals = calculateTotalFromItems();
    const subtotal = baseTotals.total;
    
    // Calculate Contract + Volume Savings (5-8% based on order size)
    let contractVolumeSavings = 0;
    if (subtotal >= 150000) {
      contractVolumeSavings = subtotal * 0.08; // 8% for large orders
    } else if (subtotal >= 100000) {
      contractVolumeSavings = subtotal * 0.07; // 7% for medium-large orders
    } else if (subtotal >= 50000) {
      contractVolumeSavings = subtotal * 0.06; // 6% for medium orders
    } else {
      contractVolumeSavings = subtotal * 0.05; // 5% for smaller orders
    }
    
    // Calculate Standard Shipping
    const itemCount = items.reduce((sum, item, idx) => {
      const itemQty = itemQuantities[idx] || (item.qty || 1);
      return sum + itemQty;
    }, 0);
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
    
    return {
      ...baseTotals,
      quoteTotal: Math.round(total) // This matches what LiveQuoteWorkspace will show
    };
  };

  // Always calculate quote total (includes discounts, shipping, tax) for all plans
  const financialTotals = calculateQuoteTotal();
  
  // Ensure quoteTotal is always available
  if (!financialTotals.quoteTotal) {
    financialTotals.quoteTotal = financialTotals.total;
  }

  return (
    <div className="max-w-5xl mx-auto animate-in fade-in slide-in-from-right-4 duration-500">
      <button 
        onClick={onBack}
        className="flex items-center text-sm font-bold text-[#009999] mb-8 hover:underline"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        {planId?.startsWith('k') ? 'Back to Rapid Reorder' : 'Back to Dashboard'}
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-8">
          <section className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-200 space-y-6">
            <div className="flex justify-between items-center gap-4">
              <div className="flex-1 flex items-center gap-3">
                {planId?.startsWith('k') && isEditingName ? (
                  <input
                    type="text"
                    value={editableName}
                    onChange={(e) => setEditableName(e.target.value)}
                    onBlur={() => setIsEditingName(false)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        setIsEditingName(false);
                      }
                    }}
                    className="text-3xl font-bold text-gray-900 tracking-tight leading-tight bg-transparent border-b-2 border-[#009999] focus:outline-none flex-1"
                    autoFocus
                  />
                ) : (
                  <h1 
                    className="text-3xl font-bold text-gray-900 tracking-tight leading-tight cursor-text hover:text-[#009999] transition-colors"
                    onClick={() => planId?.startsWith('k') && setIsEditingName(true)}
                    title={planId?.startsWith('k') ? 'Click to edit' : ''}
                  >
                    {planId?.startsWith('k') ? editableName : 'Review Configuration & Plan'}
                  </h1>
                )}
                <span className="bg-teal-50 text-[#009999] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest whitespace-nowrap">
                  Enterprise Ready
                </span>
                {isMixedBundle && (
                  <span className="bg-[#009999] text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest whitespace-nowrap">
                    Mixed Bundle
                  </span>
                )}
              </div>
            </div>
            
            <p className="text-gray-500 leading-relaxed text-lg text-left">
              {planId?.startsWith('k') 
                ? "This is a company-configured order template. Customize quantities, locations, and configurations before creating your quote."
                : isMixedBundle 
                ? "This hybrid solution combines localized hardware with a real-time subscription for AI-driven diagnostics and fleet management."
                : "Based on the fleet alert for New York Logistics Hub, we've pre-filled this replacement kit with optimal hardware and SLA tiers."}
            </p>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-gray-50 rounded-2xl text-left">
                 <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest mb-1">Contract Tier</p>
                 <p className="font-bold text-gray-800">Enterprise Plus</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-2xl text-left">
                 <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest mb-1">Billing Model</p>
                 <p className="font-bold text-gray-800">{isMixedBundle ? 'Upfront + Subscription' : 'Capital Expenditure'}</p>
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold text-gray-900 ml-2 text-left">Solution Components</h2>
            <div className="bg-white rounded-[32px] border border-gray-200 shadow-sm overflow-hidden">
                {items.map((item, idx) => {
                  const itemQty = itemQuantities[idx] || (item.qty || 1);
                  const priceValue = item.price === 'Included' ? 0 : parseFloat(item.price.replace(/[^0-9.-]+/g, ''));
                  const displayPrice = item.price === 'Included' ? 'Included' : `$${(priceValue * itemQty).toLocaleString()}`;
                  
                  return (
                    <div key={idx} className={`p-6 flex items-start space-x-6 ${idx !== items.length - 1 ? 'border-b border-gray-200' : ''}`}>
                         <div className="w-24 h-24 bg-gray-50 rounded-2xl overflow-hidden flex-shrink-0 border border-gray-200">
                            <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover mix-blend-multiply" />
                        </div>
                        <div className="flex-1 min-w-0 text-left">
                            <div className="flex justify-between items-start mb-1">
                                <h3 className="font-bold text-gray-900 text-lg truncate pr-4">{item.name}</h3>
                          <span className="text-xl font-black text-gray-900">{displayPrice}</span>
                            </div>
                        {item.desc && (
                            <p className="text-sm text-gray-500 mb-4 max-w-md">{item.desc}</p>
                        )}
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                            {item.type === 'Subscription' ? (
                              <div className="flex items-center space-x-3">
                                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest bg-gray-50 px-2 py-1 rounded-md">{item.type}</span>
                                <span className="text-sm text-gray-600">
                                  <span className="font-bold text-[#009999]">${priceValue.toLocaleString()}/mo</span>
                                  <span className="text-gray-500 ml-1">• Monthly recurring</span>
                                </span>
                              </div>
                            ) : (
                              <>
                                <div className="flex items-center space-x-2 bg-gray-50 rounded-lg px-3 py-2 border border-gray-200">
                                  <button
                                    onClick={() => updateItemQuantity(idx, itemQty - 1)}
                                    className="p-1 hover:text-[#009999] text-gray-400 transition-colors"
                                  >
                                    <Minus className="w-4 h-4" />
                                  </button>
                                  <span className="font-bold text-gray-900 w-8 text-center">{itemQty}</span>
                                  <button
                                    onClick={() => updateItemQuantity(idx, itemQty + 1)}
                                    className="p-1 hover:text-[#009999] text-gray-400 transition-colors"
                                  >
                                    <Plus className="w-4 h-4" />
                                 </button>
                                </div>
                                {item.type && (
                                  <span className="text-xs font-bold text-gray-400 uppercase tracking-widest bg-gray-50 px-2 py-1 rounded-md">{item.type}</span>
                                )}
                              </>
                            )}
                          </div>
                            </div>
                        </div>
                    </div>
                  );
                })}
            </div>
          </section>
        </div>

        <aside className="space-y-6">
          <div className="bg-white p-8 rounded-[32px] shadow-lg border border-gray-200 sticky top-24">
            <h2 className="text-lg font-bold text-gray-900 mb-6 text-left">Financial Summary</h2>
            
            <div className="space-y-4 mb-8">
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-500">Hardware Units</span>
                <div className="flex items-center space-x-3 bg-gray-50 p-1.5 rounded-full border border-gray-100">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-1 hover:text-[#009999]"><Minus className="w-4 h-4" /></button>
                  <span className="font-bold text-gray-800 w-4 text-center">{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)} className="p-1 hover:text-[#009999]"><Plus className="w-4 h-4" /></button>
                </div>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-500">Shipping Mode</span>
                <span className="font-bold text-gray-800">Priority Ground</span>
              </div>
            </div>

            <div className="pt-6 border-t border-gray-100 mb-8 space-y-4">
              {/* For alert IDs and templates, show calculation breakdown only (items are shown in Solution Components) */}
              {(planId === '1' || planId === '2' || planId?.startsWith('k')) ? (
                (() => {
                  const baseTotals = calculateTotalFromItems();
                  const subtotal = baseTotals.total;
                  const contractVolumeSavings = subtotal >= 150000 ? subtotal * 0.08 : 
                                               subtotal >= 100000 ? subtotal * 0.07 : 
                                               subtotal >= 50000 ? subtotal * 0.06 : subtotal * 0.05;
                  const itemCount = items.reduce((sum, item, idx) => {
                    const itemQty = itemQuantities[idx] || (item.qty || 1);
                    return sum + itemQty;
                  }, 0);
                  const shipping = (500 + (itemCount * 150)) * (subtotal >= 100000 ? 0.7 : subtotal >= 50000 ? 0.8 : 1);
                  const loyaltyDiscount = subtotal * (subtotal >= 150000 ? 0.04 : subtotal >= 100000 ? 0.03 : 0.02);
                  const taxable = Math.max(0, subtotal - contractVolumeSavings + shipping - loyaltyDiscount);
                  const tax = taxable * 0.0825;
                  
                  return (
                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-gray-500">Subtotal</span>
                        <span className="font-bold text-gray-700">${ subtotal.toLocaleString() }</span>
                      </div>
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-gray-500">Contract + Volume Savings</span>
                        <span className="font-bold text-green-600">-${ Math.round(contractVolumeSavings).toLocaleString() }</span>
                      </div>
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-gray-500">Standard Shipping</span>
                        <span className="font-bold text-gray-700">${ Math.round(shipping).toLocaleString() }</span>
                      </div>
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-gray-500">One-time Loyalty Discount</span>
                        <span className="font-bold text-green-600">-${ Math.round(loyaltyDiscount).toLocaleString() }</span>
                      </div>
                      <div className="flex justify-between items-center text-xs pt-2 border-t border-gray-200">
                        <span className="text-gray-500">Tax (8.25%)</span>
                        <span className="font-bold text-gray-700">${ Math.round(tax).toLocaleString() }</span>
                      </div>
                    </div>
                  );
                })()
              ) : (
                <>
              <div className="flex justify-between items-center">
                <span className="text-gray-500 text-sm">Hardware (Upfront)</span>
                    <span className="font-bold text-gray-900">${ financialTotals.hardware.toLocaleString() }</span>
              </div>
                  {financialTotals.subscription > 0 && (
                <div className="flex justify-between items-center">
                  <span className="text-gray-500 text-sm">Subscription (Monthly)</span>
                      <span className="font-bold text-[#009999]">${ financialTotals.subscription.toLocaleString() }</span>
                </div>
                  )}
                  {financialTotals.service > 0 && (
                <div className="flex justify-between items-center">
                  <span className="text-gray-500 text-sm">Service Plan (Annual)</span>
                      <span className="font-bold text-gray-900">${ financialTotals.service.toLocaleString() }</span>
                </div>
                  )}
                </>
              )}
              
              <div className="flex flex-col items-end pt-4 space-y-1 border-t border-gray-200">
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Total Initial Investment</span>
                <span className="text-3xl font-black text-[#009999]">
                  ${ financialTotals.quoteTotal ? financialTotals.quoteTotal.toLocaleString() : financialTotals.total.toLocaleString() }
                </span>
                {financialTotals.subscription > 0 && (
                  <span className="text-xs font-bold text-gray-400">
                    + ${ financialTotals.subscription.toLocaleString() } recurring /mo
                  </span>
                )}
              </div>
            </div>

            <div className="space-y-3">
              <button 
                onClick={handleLiveQuote}
                className="w-full py-4 bg-[#009999] text-white rounded-full font-bold shadow-lg hover:shadow-xl hover:bg-[#007a7a] transition-all flex items-center justify-center"
              >
                {isQuoting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                    <span>Opening...</span>
                  </>
                ) : (
                  <span>Open Live Quote</span>
                )}
              </button>
              {onAddToCart && (
                <button 
                  onClick={handleAddToCart}
                  className="w-full py-4 bg-white text-[#009999] border-2 border-[#009999] rounded-full font-bold shadow-sm hover:bg-[#009999] hover:text-white transition-all flex items-center justify-center"
                >
                  Add to Cart
                </button>
              )}
              {planId?.startsWith('k') && onSaveTemplate && (
                <button 
                  onClick={handleSaveTemplate}
                  disabled={isSaving}
                  className="w-full py-2.5 text-sm text-[#009999] hover:text-[#007a7a] hover:underline transition-all flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed font-medium"
                >
                  {isSaving ? (
                    <>
                      <div className="w-4 h-4 border-2 border-[#009999]/30 border-t-[#009999] rounded-full animate-spin mr-2" />
                      <span>Saving...</span>
                    </>
                  ) : (
                    <span>Save to My Templates</span>
                  )}
                </button>
              )}
            </div>

            <div className="mt-6 flex items-start space-x-2 p-4 bg-blue-50 rounded-2xl text-left">
               <Info className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
               <p className="text-[10px] text-blue-800 leading-normal">
                 Mixed bundles combine CapEx hardware with OpEx subscription models. Billing for subscription components begins upon hardware activation.
               </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default PlanDetail;