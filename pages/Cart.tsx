import React, { useState } from 'react';
import { ArrowLeft, ShoppingCart, Trash2, Plus, Minus, CreditCard, ChevronDown, ChevronUp, Package } from 'lucide-react';
import { PageType } from '../types';

interface CartItem {
  id: string;
  name: string;
  desc?: string;
  price: number;
  qty: number;
  baseQty?: number; // Base quantity for template items
  image?: string;
  type?: string;
  templateId?: string;
  templateName?: string;
  isFromTemplate?: boolean;
}

interface CartProps {
  items: CartItem[];
  onBack: () => void;
  onNavigate: (page: PageType) => void;
}

const Cart: React.FC<CartProps> = ({ items: initialItems, onBack, onNavigate }) => {
  const [items, setItems] = useState<CartItem[]>(initialItems);
  const [expandedTemplates, setExpandedTemplates] = useState<Set<string>>(new Set());
  const [bundleQuantities, setBundleQuantities] = useState<Record<string, number>>(() => {
    // Calculate bundle quantities from current item quantities
    const quantities: Record<string, number> = {};
    const templateGroups: Record<string, CartItem[]> = {};
    
    items.forEach(item => {
      if (item.isFromTemplate && item.templateId) {
        if (!templateGroups[item.templateId]) {
          templateGroups[item.templateId] = [];
        }
        templateGroups[item.templateId].push(item);
      }
    });
    
    // Calculate bundle quantity for each template
    Object.keys(templateGroups).forEach(templateId => {
      const group = templateGroups[templateId];
      if (group.length > 0) {
        // Find the bundle quantity by comparing item qty to baseQty
        const firstItem = group[0];
        if (firstItem.baseQty && firstItem.baseQty > 0) {
          quantities[templateId] = Math.round(firstItem.qty / firstItem.baseQty);
        } else {
          quantities[templateId] = 1;
        }
      }
    });
    
    return quantities;
  });

  const updateQuantity = (id: string, newQty: number) => {
    if (newQty <= 0) {
      setItems(items.filter(item => item.id !== id));
      return;
    }
    setItems(items.map(item => item.id === id ? { ...item, qty: newQty } : item));
  };

  const updateBundleQuantity = (templateId: string, newBundleQty: number) => {
    if (newBundleQty <= 0) {
      // Remove all items from this template
      setItems(items.filter(item => !(item.isFromTemplate && item.templateId === templateId)));
      return;
    }
    
    setBundleQuantities(prev => ({ ...prev, [templateId]: newBundleQty }));
    
    // Update all items in this template: multiply base quantity by bundle quantity
    setItems(items.map(item => {
      if (item.isFromTemplate && item.templateId === templateId) {
        const baseQty = item.baseQty || item.qty / (bundleQuantities[templateId] || 1);
        return { ...item, qty: baseQty * newBundleQty, baseQty };
      }
      return item;
    }));
  };

  const removeItem = (id: string) => {
    setItems(items.filter(item => item.id !== id));
  };

  const removeBundle = (templateId: string) => {
    setItems(items.filter(item => !(item.isFromTemplate && item.templateId === templateId)));
  };

  const toggleTemplateDetails = (templateId: string) => {
    const newExpanded = new Set(expandedTemplates);
    if (newExpanded.has(templateId)) {
      newExpanded.delete(templateId);
    } else {
      newExpanded.add(templateId);
    }
    setExpandedTemplates(newExpanded);
  };

  // Group items by template
  const groupedItems = items.reduce((acc, item) => {
    if (item.isFromTemplate && item.templateId) {
      const key = item.templateId;
      if (!acc[key]) {
        acc[key] = [];
      }
      acc[key].push(item);
    } else {
      if (!acc['individual']) {
        acc['individual'] = [];
      }
      acc['individual'].push(item);
    }
    return acc;
  }, {} as Record<string, CartItem[]>);

  const subtotal = items.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const tax = subtotal * 0.08; // 8% tax
  const total = subtotal + tax;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 animate-in fade-in slide-in-from-right-4 duration-500">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center space-x-4">
          <button 
            onClick={onBack}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ArrowLeft className="w-6 h-6 text-gray-500" />
          </button>
          <div>
            <h1 className="text-4xl font-bold text-gray-900 tracking-tight">Shopping Cart</h1>
            <p className="text-gray-500 mt-1">{items.length} {items.length === 1 ? 'item' : 'items'}</p>
          </div>
        </div>
      </div>

      {items.length === 0 ? (
        <div className="bg-white rounded-2xl p-16 text-center border border-gray-200">
          <ShoppingCart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
          <p className="text-gray-500 mb-6">Add items to your cart to continue</p>
          <button
            onClick={() => onNavigate('outcome')}
            className="bg-[#009999] text-white px-8 py-3 rounded-full font-bold hover:bg-[#007a7a] transition-all"
          >
            Browse Products
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {/* Template Groups */}
            {Object.entries(groupedItems).map(([key, groupItems]) => {
              if (key === 'individual') {
                // Individual items (not from template)
                return groupItems.map((item) => (
                  <div key={item.id} className="bg-white rounded-2xl p-6 border border-gray-200 flex items-center space-x-6">
                    {item.image && (
                      <img 
                        src={item.image} 
                        alt={item.name}
                        className="w-24 h-24 object-cover rounded-lg"
                      />
                    )}
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-gray-900 mb-1">{item.name}</h3>
                      {item.desc && (
                        <p className="text-sm text-gray-500 mb-2">{item.desc}</p>
                      )}
                      <p className="text-xl font-black text-[#009999]">${(item.price * item.qty).toLocaleString()}</p>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-2 bg-gray-50 rounded-lg px-3 py-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.qty - 1)}
                          className="p-1 hover:text-[#009999] text-gray-400 transition-colors"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="font-bold text-gray-900 w-8 text-center">{item.qty}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.qty + 1)}
                          className="p-1 hover:text-[#009999] text-gray-400 transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="p-2 hover:bg-red-50 text-gray-400 hover:text-red-600 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ));
              }

              // Template group
              const bundleQty = bundleQuantities[key] || 1;
              const templateTotal = groupItems.reduce((sum, item) => sum + (item.price * item.qty), 0);
              const isExpanded = expandedTemplates.has(key);
              const templateName = groupItems[0]?.templateName || `Template ${key}`;

              return (
                <div key={key} className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                  {/* Template Header */}
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      {/* Left: Template Info */}
                      <div className="flex items-start space-x-4 flex-1">
                        <div className="w-16 h-16 bg-gradient-to-br from-teal-50 to-teal-100 rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm">
                          <Package className="w-8 h-8 text-[#009999]" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center space-x-2 mb-2">
                            <h3 className="text-xl font-bold text-gray-900">{templateName}</h3>
                            <span className="px-2.5 py-0.5 bg-teal-50 text-[#009999] text-[10px] font-black uppercase tracking-widest rounded-full">Template</span>
                          </div>
                          <p className="text-sm text-gray-500">
                            <span className="font-semibold text-gray-700">{groupItems.length}</span> {groupItems.length === 1 ? 'component' : 'components'} included
                          </p>
                        </div>
                      </div>

                      {/* Right: Total Value */}
                      <div className="text-right ml-4">
                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Total Value</p>
                        <p className="text-2xl font-black text-[#009999]">${templateTotal.toLocaleString()}</p>
                      </div>
                    </div>

                    {/* Bottom: Quantity and Actions */}
                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-3">
                          <span className="text-sm font-semibold text-gray-600">Quantity:</span>
                          <div className="flex items-center space-x-2 bg-gray-50 rounded-lg px-3 py-2 border border-gray-200">
                            <button
                              onClick={() => updateBundleQuantity(key, bundleQty - 1)}
                              className="p-1 hover:text-[#009999] text-gray-400 transition-colors hover:bg-white rounded"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="font-bold text-gray-900 w-10 text-center text-base">{bundleQty}</span>
                            <button
                              onClick={() => updateBundleQuantity(key, bundleQty + 1)}
                              className="p-1 hover:text-[#009999] text-gray-400 transition-colors hover:bg-white rounded"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <button
                          onClick={() => toggleTemplateDetails(key)}
                          className="px-4 py-2 text-sm font-bold text-[#009999] hover:bg-teal-50 rounded-lg transition-colors flex items-center space-x-2 border border-teal-100"
                        >
                          <span>{isExpanded ? 'Hide' : 'View'} Details</span>
                          {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </button>
                        <button
                          onClick={() => removeBundle(key)}
                          className="p-2 hover:bg-red-50 text-gray-400 hover:text-red-600 rounded-lg transition-colors"
                          title="Remove bundle"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Solution Components (Expandable) */}
                  {isExpanded && (
                    <div className="px-6 pb-6 bg-gray-50 border-t border-gray-200">
                      <div className="pt-6 mb-4">
                        <h2 className="text-lg font-bold text-gray-900 mb-1">Solution Components</h2>
                        <p className="text-sm text-gray-500">All items included in this template bundle</p>
                      </div>
                      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                        {groupItems.map((item, idx) => (
                          <div key={item.id} className={`p-6 flex items-start space-x-6 ${idx !== groupItems.length - 1 ? 'border-b border-gray-200' : ''}`}>
                            <div className="w-24 h-24 bg-gray-50 rounded-2xl overflow-hidden flex-shrink-0 border border-gray-200">
                              {item.image && (
                                <img 
                                  src={item.image} 
                                  alt={item.name} 
                                  className="w-full h-full object-cover mix-blend-multiply" 
                                />
                              )}
                            </div>
                            <div className="flex-1 min-w-0 text-left">
                              <div className="flex justify-between items-start mb-1">
                                <h3 className="font-bold text-gray-900 text-lg truncate pr-4">{item.name}</h3>
                                <span className="text-xl font-black text-gray-900">${(item.price * item.qty).toLocaleString()}</span>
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
                                        <span className="font-bold text-[#009999]">${item.price.toLocaleString()}/mo</span>
                                        <span className="text-gray-500 ml-1">• Monthly recurring</span>
                                      </span>
                                    </div>
                                  ) : (
                                    <div className="flex items-center space-x-3">
                                      <span className="text-xs font-bold text-gray-400 uppercase tracking-widest bg-gray-50 px-2 py-1 rounded-md">Qty: {item.qty}</span>
                                      {item.type && (
                                        <span className="text-xs font-bold text-gray-400 uppercase tracking-widest bg-gray-50 px-2 py-1 rounded-md">{item.type}</span>
                                      )}
                                    </div>
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 border border-gray-200 sticky top-24">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-bold">${subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Tax (8%)</span>
                  <span className="font-bold">${tax.toLocaleString()}</span>
                </div>
                <div className="border-t border-gray-200 pt-4 flex justify-between">
                  <span className="text-lg font-bold text-gray-900">Total</span>
                  <span className="text-2xl font-black text-[#009999]">${total.toLocaleString()}</span>
                </div>
              </div>

              <button
                className="w-full bg-[#009999] text-white py-4 rounded-full font-bold text-lg shadow-lg hover:bg-[#007a7a] transition-all active:scale-95 flex items-center justify-center space-x-2 mb-4"
              >
                <CreditCard className="w-5 h-5" />
                <span>Proceed to Checkout</span>
              </button>

              <button
                onClick={() => onNavigate('outcome')}
                className="w-full bg-gray-50 text-gray-700 py-3 rounded-full font-bold border border-gray-200 hover:bg-gray-100 transition-all"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;

