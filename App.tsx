import React, { useState, useEffect } from 'react';
import { PageType } from './types';
import Navigation from './components/Navigation';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import PredictiveDashboard from './pages/PredictiveDashboard';
import PlanDetail from './pages/PlanDetail';
import Subscriptions from './pages/Subscriptions';
import SubscriptionDetail from './pages/SubscriptionDetail';
import OutcomeSearch from './pages/OutcomeSearch';
import RapidReorder from './pages/RapidReorder';
import ProductDetailPage from './pages/ProductDetailPage';
import LiveQuoteWorkspace from './pages/LiveQuoteWorkspace';
import MyQuotes from './pages/MyQuotes';
import Cart from './pages/Cart';
import ContractRenewal from './pages/ContractRenewal';
import "./styles/gemini-images.css";

const App: React.FC = () => {
  // Theme state - load from localStorage or default to 'light'
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const stored = localStorage.getItem('theme');
      return (stored === 'light' || stored === 'dark') ? stored : 'light';
    } catch (e) {
      return 'light';
    }
  });

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    // Update body class for global theme
    document.body.className = newTheme === 'dark' ? 'dark-theme' : 'light-theme';
  };

  // Apply theme class on mount and when theme changes
  useEffect(() => {
    document.body.className = theme === 'dark' ? 'dark-theme' : 'light-theme';
  }, [theme]);

  const [currentPage, setCurrentPage] = useState<PageType>('predictive');
  const [selectedPlanId, setSelectedPlanId] = useState<string | null>(null);
  const [selectedSubId, setSelectedSubId] = useState<string | null>(null);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [selectedContractId, setSelectedContractId] = useState<string | null>(null);
  const [returnPage, setReturnPage] = useState<PageType>('outcome');
  const [hasLiveQuote, setHasLiveQuote] = useState(false);
  
  // Store items added from other pages to the live quote
  const [liveQuoteItems, setLiveQuoteItems] = useState<any[]>([]);
  
  // Store cart items
  const [cartItems, setCartItems] = useState<any[]>([]);
  
  // Store saved user templates - load from localStorage on mount
  const [savedTemplates, setSavedTemplates] = useState<any[]>(() => {
    try {
      const stored = localStorage.getItem('savedTemplates');
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      return [];
    }
  });

  const navigateTo = (page: PageType, id?: string) => {
    if (page === 'plan-detail') setSelectedPlanId(id || null);
    if (page === 'sub-detail') setSelectedSubId(id || null);
    if (page === 'product-detail') setSelectedProductId(id || null);
    if (page === 'contract-renewal') setSelectedContractId(id || null);
    
    if (page === 'live-quote') {
      setHasLiveQuote(true);
      // Set the planId if provided, otherwise preserve existing selectedPlanId
      if (id) {
        setSelectedPlanId(id);
      }
      // If no id provided but we have a selectedPlanId (e.g., from plan-detail), keep it
      // This ensures planId is preserved when opening live quote from plan-detail
    }

    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleViewProduct = (productId: string, source: PageType) => {
    setReturnPage(source);
    navigateTo('product-detail', productId);
  };

  const handleAddToLiveQuote = (item: any) => {
      setLiveQuoteItems(prev => {
        // Check if item already exists, if so update it, otherwise add it
        const existingIndex = prev.findIndex(i => i.id === item.id);
        if (existingIndex >= 0) {
          const updated = [...prev];
          updated[existingIndex] = { ...updated[existingIndex], qty: updated[existingIndex].qty + item.qty };
          return updated;
        }
        return [...prev, item];
      });
      setHasLiveQuote(true);
      // Navigate to live quote workspace
      navigateTo('live-quote');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'landing':
        return <LandingPage onLoginClick={() => navigateTo('login')} theme={theme} onToggleTheme={toggleTheme} />;
      case 'login':
        return <LoginPage onSsoComplete={() => navigateTo('predictive')} />;
      case 'predictive':
        return <PredictiveDashboard 
          onNavigate={navigateTo}
          onReviewPlan={(id) => navigateTo('plan-detail', id)} 
          onReviewRenewal={(id) => navigateTo('contract-renewal', id)}
          onViewAllSubscriptions={() => navigateTo('subscriptions')}
          theme={theme}
        />;
      case 'outcome':
        return <OutcomeSearch 
          onReviewPlan={(id) => navigateTo('live-quote', id)} 
          onViewProduct={(id) => handleViewProduct(id, 'outcome')}
          onBack={() => navigateTo('predictive')} 
          theme={theme}
        />;
      case 'product-detail':
        return <ProductDetailPage 
          productId={selectedProductId} 
          onBack={() => navigateTo(returnPage)} 
          backLabel={returnPage === 'live-quote' ? 'Back to live quote workspace' : 'Back to Catalog'}
          onAddToLiveQuote={handleAddToLiveQuote}
          onOpenLiveQuote={() => navigateTo('live-quote')}
          theme={theme}
        />;
      case 'my-quotes':
        return <MyQuotes onNavigate={navigateTo} theme={theme} />;
      case 'cart':
        return <Cart 
          items={cartItems} 
          onBack={() => navigateTo('reorder')} 
          onNavigate={navigateTo}
          theme={theme}
        />;
      case 'subscriptions':
        return <Subscriptions onBack={() => setCurrentPage('predictive')} onManageSubscription={(id) => navigateTo('sub-detail', id)} theme={theme} />;
      case 'sub-detail':
        return <SubscriptionDetail subscriptionId={selectedSubId} onBack={() => setCurrentPage('subscriptions')} theme={theme} />;
      case 'plan-detail':
        // Get template name from saved templates or mock data
        const getTemplateName = () => {
          if (!selectedPlanId?.startsWith('k')) return undefined;
          const mockTemplates: Record<string, string> = {
            'k1': 'Lab Imaging Router Kit X200',
            'k2': 'Modular Diagnostic Switch + Pack',
            'k3': 'Standard Diagnostic Cooling Array',
            'k4': 'High-Throughput Scanner Hub'
          };
          return mockTemplates[selectedPlanId] || 'Template';
        };
        
        return <PlanDetail 
          planId={selectedPlanId} 
          templateName={getTemplateName()}
          onBack={() => {
            if (selectedPlanId?.startsWith('k')) {
              navigateTo('reorder');
            } else {
              setCurrentPage('predictive');
            }
          }} 
          onOpenLiveQuote={(id) => navigateTo('live-quote', id)}
          onAddToCart={(items) => {
            setCartItems(items);
            navigateTo('cart');
          }}
          onSaveTemplate={(templateId, templateName, customizations) => {
            const savedTemplate = {
              id: `my-${templateId}-${Date.now()}`,
              orderId: `MY-${templateId}`,
              name: templateName,
              units: customizations.quantity || 1,
              price: '$0',
              lastOrdered: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
              status: 'Saved' as const,
              customizations
            };
            setSavedTemplates(prev => {
              const filtered = prev.filter(t => !t.id.startsWith(`my-${templateId}-`));
              return [...filtered, savedTemplate];
            });
            try {
              const existing = localStorage.getItem('savedTemplates');
              const templates = existing ? JSON.parse(existing) : [];
              const filtered = templates.filter((t: any) => !t.id.startsWith(`my-${templateId}-`));
              localStorage.setItem('savedTemplates', JSON.stringify([...filtered, savedTemplate]));
            } catch (e) {
              console.error('Failed to save to localStorage', e);
            }
            setTimeout(() => {
              navigateTo('reorder');
            }, 500);
          }}
          theme={theme}
        />;
      case 'reorder':
        return <RapidReorder 
          onReorder={(id) => {
            const templateNames: Record<string, string> = {
              'k1': 'Lab Imaging Router Kit X200',
              'k2': 'Modular Diagnostic Switch + Pack',
              'k3': 'Standard Diagnostic Cooling Array',
              'k4': 'High-Throughput Scanner Hub'
            };
            const templateComponents: Record<string, any[]> = {
              'k1': [
                { name: 'X200 Router Unit', price: 35000, qty: 1, image: 'https://marketing.webassets.siemens-healthineers.com/1800000006160328/45fcce223dc1/v/3435b1533723/Medium-150_DPI-SH_MR_44511_18_1800000006160328.jpg', type: 'Hardware' },
                { name: 'AI Vision License', price: 899, qty: 1, image: 'https://marketing.webassets.siemens-healthineers.com/9ddef20c81692423/16b8bd567d86/v/a48982be9f3d/siemens-healthineers_dh_teamplayimages_keyvisual.jpg', type: 'Subscription' },
                { name: 'Mounting Brackets', price: 3700, qty: 2, image: 'https://marketing.webassets.siemens-healthineers.com/4e3405b30753922a/878aa9d280fe/v/76481fdc04ce/siemens-healthineers_CT_ProPulse_Hero_02_3k.png?nowebp=1', type: 'Hardware' }
              ],
              'k2': [
                { name: 'Bridge Module', price: 12000, qty: 1, image: 'https://marketing.webassets.siemens-healthineers.com/2f868fa3695902e9/a817bd0cc4b0/v/af0051eecafb/siemens-healthineers_CT_ProPulse_Hero_01_3k.png?nowebp=1', type: 'Hardware' },
                { name: 'Threat Detection Service', price: 249, qty: 1, image: 'https://marketing.webassets.siemens-healthineers.com/9ddef20c81692423/16b8bd567d86/v/a48982be9f3d/siemens-healthineers_dh_teamplayimages_keyvisual.jpg', type: 'Subscription' },
                { name: 'Installation Kit', price: 3200, qty: 1, image: 'https://marketing.webassets.siemens-healthineers.com/79c8f7175e94b33e/b6bea6a326d0/v/041b8c38d6f6/NAEOTOM-Alpha.Peak-image-9.jpg?nowebp=1', type: 'Hardware' }
              ],
              'k3': [
                { name: 'Coolant Array Unit', price: 24500, qty: 1, image: 'https://marketing.webassets.siemens-healthineers.com/1800000006160325/46ca92712d8b/v/fcffd27b61de/Medium-150_DPI-SH_MR_44508_18_1800000006160325.jpg', type: 'Hardware' },
                { name: 'Valve Kit', price: 1500, qty: 1, image: 'https://marketing.webassets.siemens-healthineers.com/216adcb11952b396/482df6f1a903/v/dfd7e272a691/NAEOTOM-Alpha.Peak-image-6.jpg?nowebp=1', type: 'Hardware' },
                { name: 'Thermal Probes', price: 1000, qty: 2, image: 'https://marketing.webassets.siemens-healthineers.com/1800000006160327/9f575aafea6d/v/d8ccadb4d068/Medium-150_DPI-SH_MR_44508_18_1800000006160327.jpg', type: 'Hardware' }
              ],
              'k4': [
                { name: 'Gradient Coil Upgrade', price: 65000, qty: 1, image: 'https://marketing.webassets.siemens-healthineers.com/1800000006160323/e0e2179c7a32/v/296aa9c8bf4d/Medium-150_DPI-SH_MR_44493_18_1800000006160323.jpg', type: 'Hardware' },
                { name: 'Flow AI Vision Subscription', price: 1299, qty: 1, image: 'https://marketing.webassets.siemens-healthineers.com/9ddef20c81692423/16b8bd567d86/v/a48982be9f3d/siemens-healthineers_dh_teamplayimages_keyvisual.jpg', type: 'Subscription' },
                { name: 'Eco-Power Transformer', price: 8000, qty: 1, image: 'https://marketing.webassets.siemens-healthineers.com/40bca460c9892723/67334709c3df/v/4da8ac02f72b/NAEOTOM-Alpha.Peak-image-2.jpg?nowebp=1', type: 'Hardware' },
                { name: 'Performance Monitoring Hub', price: 12000, qty: 1, image: 'https://marketing.webassets.siemens-healthineers.com/1800000006160324/cdb0f4e73239/v/23de68205bc1/Medium-150_DPI-SH_MR_44494_18_1800000006160324.jpg', type: 'Hardware' }
              ]
            };
            const components = templateComponents[id] || [
              { name: 'Template Item', price: 100000, qty: 1, image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=400&h=400&auto=format&fit=crop', type: 'Hardware' }
            ];
            const templateName = templateNames[id] || `Template ${id}`;
            const templateItems = components.map((component, index) => ({
              id: `template-${id}-item-${index}`,
              name: component.name,
              desc: `From template: ${id}`,
              price: component.price,
              qty: component.qty,
              baseQty: component.qty,
              image: component.image,
              type: component.type,
              templateId: id,
              templateName: templateName,
              isFromTemplate: true
            }));
            setCartItems(templateItems);
            navigateTo('cart');
          }}
          onModify={(id, templateName) => {
            setSelectedPlanId(id);
            navigateTo('plan-detail', id);
          }}
          onNavigate={navigateTo}
          onSaveTemplate={(templateId, templateName, customizations) => {
            const savedTemplate = {
              id: `my-${templateId}-${Date.now()}`,
              orderId: `MY-${templateId}`,
              name: templateName,
              units: customizations.quantity || 1,
              price: '$0',
              lastOrdered: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
              status: 'Saved' as const,
              customizations
            };
            setSavedTemplates(prev => {
              const filtered = prev.filter(t => !t.id.startsWith(`my-${templateId}-`));
              return [...filtered, savedTemplate];
            });
            try {
              const existing = localStorage.getItem('savedTemplates');
              const templates = existing ? JSON.parse(existing) : [];
              const filtered = templates.filter((t: any) => !t.id.startsWith(`my-${templateId}-`));
              localStorage.setItem('savedTemplates', JSON.stringify([...filtered, savedTemplate]));
            } catch (e) {
              console.error('Failed to save to localStorage', e);
            }
          }}
          savedTemplates={savedTemplates}
          onRemoveTemplate={(id) => {
            setSavedTemplates(prev => prev.filter(t => t.id !== id));
            try {
              const existing = localStorage.getItem('savedTemplates');
              const templates = existing ? JSON.parse(existing) : [];
              const filtered = templates.filter((t: any) => t.id !== id);
              localStorage.setItem('savedTemplates', JSON.stringify(filtered));
            } catch (e) {
              console.error('Failed to remove from localStorage', e);
            }
          }}
          onBack={() => navigateTo('predictive')} 
          theme={theme}
        />;
      case 'live-quote':
        return <LiveQuoteWorkspace 
          onBack={() => navigateTo('predictive')} 
          onConfigureProduct={(id) => handleViewProduct(id, 'live-quote')}
          additionalItems={liveQuoteItems}
          planId={selectedPlanId}
          theme={theme}
        />;
      case 'contract-renewal':
        return <ContractRenewal 
          contractId={selectedContractId || '2'}
          onBack={() => navigateTo('predictive')}
          onRenew={(renewalOption, term) => {
            // Handle renewal - could navigate to a confirmation page or update state
            console.log('Renewing contract:', selectedContractId, 'with option:', renewalOption, 'term:', term);
            // For now, just show an alert and navigate back
            alert(`Contract renewal confirmed! Option: ${renewalOption}, Term: ${term} months`);
            navigateTo('predictive');
          }}
          theme={theme}
        />;
      default:
        return <PredictiveDashboard 
          onNavigate={navigateTo}
          onReviewPlan={(id) => navigateTo('plan-detail', id)} 
          onReviewRenewal={(id) => navigateTo('contract-renewal', id)}
          onViewAllSubscriptions={() => navigateTo('subscriptions')}
          theme={theme}
        />;
    }
  };

  return (
    <div className={`min-h-screen flex flex-col relative bg-[#F9FAFB]`}>
      {/* Animated background particles - only show in dark mode */}
      {theme === 'dark' && (
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
          <div className="particle w-96 h-96 top-10 left-10 opacity-20" style={{ animationDelay: '0s' }}></div>
          <div className="particle w-64 h-64 top-1/2 right-20 opacity-15" style={{ animationDelay: '2s' }}></div>
          <div className="particle w-80 h-80 bottom-20 left-1/3 opacity-10" style={{ animationDelay: '4s' }}></div>
        </div>
      )}
      
      <div className="relative z-10">
        {currentPage !== 'live-quote' && currentPage !== 'landing' && currentPage !== 'login' && currentPage !== 'cart' && <Navigation activePage={currentPage} onNavigate={navigateTo} hasLiveQuote={hasLiveQuote} cartItemCount={cartItems.length} theme={theme} onToggleTheme={toggleTheme} />}
      <main className={currentPage === 'live-quote' ? 'flex-1 h-screen overflow-hidden' : currentPage === 'landing' || currentPage === 'login' ? 'flex-1' : 'flex-1 container mx-auto px-4 py-8'}>
        {renderPage()}
      </main>
      {currentPage !== 'live-quote' && currentPage !== 'landing' && currentPage !== 'login' && currentPage !== 'cart' && (
          <footer className="glass border-t border-dark-border py-6 mt-12 relative z-10">
            <div className="container mx-auto px-4 text-center text-sm text-gray-400">
              © 2026 Siemens Medical • Next-Gen Procurement Platform
          </div>
        </footer>
      )}
      </div>
    </div>
  );
};

export default App;
