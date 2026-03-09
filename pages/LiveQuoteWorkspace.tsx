import React, { useState, useEffect, useRef } from 'react';
import { 
  ArrowLeft, Bot, Send, CheckCircle2, User, 
  ChevronRight, Info, ShieldCheck, Zap, 
  Download, Share2, MoreHorizontal, Plus, Minus,
  Loader2, Users, ArrowRight
} from 'lucide-react';

interface LiveQuoteWorkspaceProps {
  onBack: () => void;
  onConfigureProduct: (id: string) => void;
  additionalItems?: any[];
  planId?: string | null;
  theme?: 'light' | 'dark';
}

interface GenerationStep {
  id: string;
  label: string;
  status: 'waiting' | 'loading' | 'done';
}

const LiveQuoteWorkspace: React.FC<LiveQuoteWorkspaceProps> = ({ onBack, onConfigureProduct, additionalItems, planId, theme = 'light' }) => {
  const [step, setStep] = useState(0);
  const [chatMessages, setChatMessages] = useState<any[]>([]);
  const [quoteStatus, setQuoteStatus] = useState('Draft');
  const [showComparison, setShowComparison] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [isWaitingForTargetAmount, setIsWaitingForTargetAmount] = useState(false);
  const [targetAmountInput, setTargetAmountInput] = useState('');
  
  // Financial State - will be calculated dynamically
  const [shippingCost, setShippingCost] = useState(0);
  const [loyaltyDiscount, setLoyaltyDiscount] = useState(0);
  
  // Generation Animation State
  const [genSteps, setGenSteps] = useState<GenerationStep[]>([
    { id: 'g1', label: 'Computing standard accessories', status: 'waiting' },
    { id: 'g2', label: 'Streamlined setup & training', status: 'waiting' },
    { id: 'g3', label: 'Lowering consolidated shipping rate', status: 'waiting' },
    { id: 'g4', label: 'Finalizing loyalty discount application', status: 'waiting' },
  ]);

  const scrollRef = useRef<HTMLDivElement>(null);
  const initialMessageSent = useRef(false);
  const previousPlanId = useRef<string | null | undefined>(planId);
  const finalMessageSent = useRef(false);
  const selectedOptionBPrice = useRef<number | null>(null);

  // Map quote item IDs to product catalog IDs for product detail pages
  // Most items now have direct entries in PRODUCT_CATALOG_DATA
  const getProductCatalogId = (itemId: string): string | null => {
    // Direct mapping - items that exist in PRODUCT_CATALOG_DATA
    const directMatches = [
      'prod-magnetom', 'prod-cryo', 'prod-service', 'prod-mri-router', 
      'prod-cooling', 'prod-fiber', 'prod-xhub', 'prod-ai-vision',
      'prod-essential', 'prod-service-basic', 'prod-lab-scanner-service',
      'template-k1-router', 'template-k1-license', 'template-k2-bridge',
      'template-k2-threat', 'template-k3-coolant', 'template-k4-coil',
      'template-k4-ai'
    ];
    
    if (directMatches.includes(itemId)) {
      return itemId;
    }
    
    return null;
  };

  // Quote Item Data (Siemens Medical Context)
  const defaultItems = [
    {
      id: 'prod-magnetom', 
      name: 'Magnetom Flow Performance Upgrade',
      desc: 'Energy & carbon saving · lowest kWh per scan · eco-cooling',
      price: 85000,
      originalPrice: 92000,
      qty: 1,
      image: 'https://marketing.webassets.siemens-healthineers.com/1800000006160323/e0e2179c7a32/v/296aa9c8bf4d/Medium-150_DPI-SH_MR_44493_18_1800000006160323.jpg'
    },
    {
      id: 'prod-cryo', 
      name: 'Advanced Cryo-Cooling Array',
      desc: 'Liquid nitrogen recycling · custom thermal sequencing',
      price: 22000,
      originalPrice: 24500,
      qty: 1,
      image: 'https://marketing.webassets.siemens-healthineers.com/1800000006160325/46ca92712d8b/v/fcffd27b61de/Medium-150_DPI-SH_MR_44508_18_1800000006160325.jpg'
    },
    {
      id: 'prod-service', 
      name: 'Service & Compliance Bundle',
      desc: '24/7 Remote Monitoring · HIPAA Audit Logs · 3 Year Warranty',
      price: 6528.63, 
      originalPrice: 8000,
      qty: 1,
      image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=400&h=400&auto=format&fit=crop'
    },
    {
      id: 'install-1',
      name: 'Installation & Calibration',
      desc: 'Onsite install · Quick calibration across 20 nodes',
      price: 3471.37,
      originalPrice: 3471.37,
      qty: 1,
      image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=400&h=400&auto=format&fit=crop',
      isFixed: true
    }
  ];

  // Convert planId to quote items
  const getItemsFromPlanId = (planId: string | null | undefined): any[] => {
    if (!planId) return [];
    
    // Map plan IDs to their corresponding items based on cost from OutcomeSearch and PlanDetail
    const planItemsMap: Record<string, any[]> = {
      'fast-1': [
        {
          id: 'prod-magnetom',
          name: 'Magnetom Flow Performance Upgrade',
          desc: 'Energy & carbon saving · lowest kWh per scan · eco-cooling',
          price: 85000,
          originalPrice: 92000,
          qty: 1,
          image: 'https://marketing.webassets.siemens-healthineers.com/1800000006160323/e0e2179c7a32/v/296aa9c8bf4d/Medium-150_DPI-SH_MR_44493_18_1800000006160323.jpg'
        },
        {
          id: 'prod-cryo',
          name: 'Advanced Cryo-Cooling Array',
          desc: 'Liquid nitrogen recycling · custom thermal sequencing',
          price: 22000,
          originalPrice: 24500,
          qty: 1,
          image: 'https://marketing.webassets.siemens-healthineers.com/1800000006160325/46ca92712d8b/v/fcffd27b61de/Medium-150_DPI-SH_MR_44508_18_1800000006160325.jpg'
        },
        {
          id: 'prod-service',
          name: 'Service & Compliance Bundle',
          desc: '24/7 Remote Monitoring · HIPAA Audit Logs · 3 Year Warranty',
          price: 6528.63,
          originalPrice: 8000,
          qty: 1,
          image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=400&h=400&auto=format&fit=crop'
        },
        {
          id: 'install-1',
          name: 'Installation & Calibration',
          desc: 'Onsite install · Quick calibration across 20 nodes',
          price: 3471.37,
          originalPrice: 3471.37,
          qty: 1,
          image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=400&h=400&auto=format&fit=crop',
          isFixed: true
        }
      ],
      'bundle-1': [
        {
          id: 'prod-xhub',
          name: 'X-Series Hub Unit',
          desc: 'Main physical hardware module',
          price: 142500,
          originalPrice: 150000,
          qty: 1,
          image: 'https://marketing.webassets.siemens-healthineers.com/40bca460c9892723/67334709c3df/v/4da8ac02f72b/NAEOTOM-Alpha.Peak-image-2.jpg?nowebp=1'
        },
        {
          id: 'prod-ai-vision',
          name: 'AI Vision Subscription',
          desc: 'Cloud-based diagnostic SaaS',
          price: 2499,
          originalPrice: 2499,
          qty: 1,
          image: 'https://marketing.webassets.siemens-healthineers.com/9ddef20c81692423/16b8bd567d86/v/a48982be9f3d/siemens-healthineers_dh_teamplayimages_keyvisual.jpg'
        },
        {
          id: 'prod-security',
          name: 'Security Hub Bridge',
          desc: 'Secure data interconnect',
          price: 0,
          originalPrice: 0,
          qty: 1,
          image: 'https://marketing.webassets.siemens-healthineers.com/2f868fa3695902e9/a817bd0cc4b0/v/af0051eecafb/siemens-healthineers_CT_ProPulse_Hero_01_3k.png?nowebp=1',
          isFixed: true
        }
      ],
      'lowcost-1': [
        {
          id: 'prod-essential',
          name: 'Essential Core Refurbishment',
          desc: 'Optimize for budget while maintaining core diagnostic integrity',
          price: 80000,
          originalPrice: 85000,
          qty: 1,
          image: 'https://marketing.webassets.siemens-healthineers.com/782c9ea365c47050/fb213e8adada/v/1620b42606f8/NAEOTOM-Alpha.Peak-image-3.jpg?nowebp=1'
        },
        {
          id: 'prod-service-basic',
          name: 'Basic Remote Support',
          desc: 'Basic Remote Support (1 Yr)',
          price: 5000,
          originalPrice: 6000,
          qty: 1,
          image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=400&h=400&auto=format&fit=crop'
        }
      ],
      // PlanDetail plans (from PredictiveDashboard alerts) - default $117,000 plan
      '1': [
        {
          id: 'prod-mri-router',
          name: 'MRI Imaging Router X-Series',
          desc: 'Main diagnostic unit',
          price: 85000,
          originalPrice: 92000,
          qty: 1,
          image: 'https://marketing.webassets.siemens-healthineers.com/1800000006160324/cdb0f4e73239/v/23de68205bc1/Medium-150_DPI-SH_MR_44494_18_1800000006160324.jpg'
        },
        {
          id: 'prod-cooling',
          name: 'Redundant Cooling Unit',
          desc: 'Thermal failover module',
          price: 22000,
          originalPrice: 24500,
          qty: 1,
          image: 'https://marketing.webassets.siemens-healthineers.com/1800000006160327/9f575aafea6d/v/d8ccadb4d068/Medium-150_DPI-SH_MR_44509_18_1800000006160327.jpg'
        },
        {
          id: 'prod-fiber',
          name: 'Fiber Interconnect',
          desc: 'Network module',
          price: 10000,
          originalPrice: 12000,
          qty: 1,
          image: 'https://marketing.webassets.siemens-healthineers.com/2f868fa3695902e9/a817bd0cc4b0/v/af0051eecafb/siemens-healthineers_CT_ProPulse_Hero_01_3k.png?nowebp=1'
        }
      ],
      '2': [
        {
          id: 'prod-lab-scanner-service',
          name: 'Lab Scanner Module 12 Service Contract',
          desc: 'Service contract renewal for Lab Scanner Module 12',
          price: 41600,
          originalPrice: 45000,
          qty: 1,
          image: 'https://marketing.webassets.siemens-healthineers.com/9ddef20c81692423/16b8bd567d86/v/a48982be9f3d/siemens-healthineers_dh_teamplayimages_keyvisual.jpg'
        }
      ],
      // Template components from RapidReorder
      'k1': [
        {
          id: 'template-k1-router',
          name: 'X200 Router Unit',
          desc: 'Primary router hardware',
          price: 35000,
          originalPrice: 40000,
          qty: 1,
          image: 'https://marketing.webassets.siemens-healthineers.com/1800000006160328/45fcce223dc1/v/3435b1533723/Medium-150_DPI-SH_MR_44511_18_1800000006160328.jpg'
        },
        {
          id: 'template-k1-license',
          name: 'AI Vision License',
          desc: 'Cloud-based diagnostic SaaS',
          price: 899,
          originalPrice: 899,
          qty: 1,
          image: 'https://marketing.webassets.siemens-healthineers.com/9ddef20c81692423/16b8bd567d86/v/a48982be9f3d/siemens-healthineers_dh_teamplayimages_keyvisual.jpg'
        },
        {
          id: 'template-k1-brackets',
          name: 'Mounting Brackets',
          desc: 'Installation hardware',
          price: 3700,
          originalPrice: 4000,
          qty: 2,
          image: 'https://marketing.webassets.siemens-healthineers.com/4e3405b30753922a/878aa9d280fe/v/76481fdc04ce/siemens-healthineers_CT_ProPulse_Hero_02_3k.png?nowebp=1'
        }
      ],
      'k2': [
        {
          id: 'template-k2-bridge',
          name: 'Bridge Module',
          desc: 'Physical interface hardware',
          price: 12000,
          originalPrice: 14000,
          qty: 1,
          image: 'https://marketing.webassets.siemens-healthineers.com/2f868fa3695902e9/a817bd0cc4b0/v/af0051eecafb/siemens-healthineers_CT_ProPulse_Hero_01_3k.png?nowebp=1'
        },
        {
          id: 'template-k2-threat',
          name: 'Threat Detection Service',
          desc: 'Managed security service',
          price: 249,
          originalPrice: 249,
          qty: 1,
          image: 'https://marketing.webassets.siemens-healthineers.com/9ddef20c81692423/16b8bd567d86/v/a48982be9f3d/siemens-healthineers_dh_teamplayimages_keyvisual.jpg'
        },
        {
          id: 'template-k2-install',
          name: 'Installation Kit',
          desc: 'Complete installation fittings',
          price: 3200,
          originalPrice: 3500,
          qty: 1,
          image: 'https://marketing.webassets.siemens-healthineers.com/79c8f7175e94b33e/b6bea6a326d0/v/041b8c38d6f6/NAEOTOM-Alpha.Peak-image-9.jpg?nowebp=1'
        }
      ],
      'k3': [
        {
          id: 'template-k3-coolant',
          name: 'Coolant Array Unit',
          desc: 'Primary cooling pump',
          price: 24500,
          originalPrice: 27000,
          qty: 1,
          image: 'https://marketing.webassets.siemens-healthineers.com/1800000006160325/46ca92712d8b/v/fcffd27b61de/Medium-150_DPI-SH_MR_44508_18_1800000006160325.jpg'
        },
        {
          id: 'template-k3-valve',
          name: 'Valve Kit',
          desc: 'Control valves',
          price: 1500,
          originalPrice: 1800,
          qty: 1,
          image: 'https://marketing.webassets.siemens-healthineers.com/216adcb11952b396/482df6f1a903/v/dfd7e272a691/NAEOTOM-Alpha.Peak-image-6.jpg?nowebp=1'
        },
        {
          id: 'template-k3-probes',
          name: 'Thermal Probes',
          desc: 'High precision sensors',
          price: 1000,
          originalPrice: 1200,
          qty: 2,
          image: 'https://marketing.webassets.siemens-healthineers.com/1800000006160327/9f575aafea6d/v/d8ccadb4d068/Medium-150_DPI-SH_MR_44509_18_1800000006160327.jpg'
        }
      ],
      'k4': [
        {
          id: 'template-k4-coil',
          name: 'Gradient Coil Upgrade',
          desc: 'Core MRI upgrade unit',
          price: 65000,
          originalPrice: 70000,
          qty: 1,
          image: 'https://marketing.webassets.siemens-healthineers.com/1800000006160323/e0e2179c7a32/v/296aa9c8bf4d/Medium-150_DPI-SH_MR_44493_18_1800000006160323.jpg'
        },
        {
          id: 'template-k4-ai',
          name: 'Flow AI Vision Subscription',
          desc: 'AI-powered image optimization',
          price: 1299,
          originalPrice: 1299,
          qty: 1,
          image: 'https://marketing.webassets.siemens-healthineers.com/9ddef20c81692423/16b8bd567d86/v/a48982be9f3d/siemens-healthineers_dh_teamplayimages_keyvisual.jpg'
        },
        {
          id: 'template-k4-transformer',
          name: 'Eco-Power Transformer',
          desc: 'Power management unit',
          price: 8000,
          originalPrice: 9000,
          qty: 1,
          image: 'https://marketing.webassets.siemens-healthineers.com/40bca460c9892723/67334709c3df/v/4da8ac02f72b/NAEOTOM-Alpha.Peak-image-2.jpg?nowebp=1'
        },
        {
          id: 'template-k4-monitor',
          name: 'Performance Monitoring Hub',
          desc: 'Real-time monitoring system',
          price: 12000,
          originalPrice: 14000,
          qty: 1,
          image: 'https://marketing.webassets.siemens-healthineers.com/1800000006160324/cdb0f4e73239/v/23de68205bc1/Medium-150_DPI-SH_MR_44494_18_1800000006160324.jpg'
        }
      ]
    };
    
    return planItemsMap[planId] || [];
  };

  const [quoteItems, setQuoteItems] = useState(() => {
    try {
      // If planId is provided, use items from that plan
      if (planId) {
        const planItems = getItemsFromPlanId(planId);
        if (planItems.length > 0) {
      const additional = Array.isArray(additionalItems) ? additionalItems : [];
      const validAdditional = additional.filter(item => item && typeof item === 'object');
          return [...planItems, ...validAdditional];
        }
      }
      
      // Otherwise, use default items or additional items
      const additional = Array.isArray(additionalItems) ? additionalItems : [];
      const validAdditional = additional.filter(item => item && typeof item === 'object');
      
      // If we have additional items but no planId, use only additional items
      if (validAdditional.length > 0 && !planId) {
        return validAdditional;
      }
      
      // Default fallback
      return [...defaultItems, ...validAdditional];
    } catch (error) {
      console.error('Error initializing quote items:', error);
      return [...defaultItems];
    }
  });

  // Update quoteItems when planId or additionalItems change
  useEffect(() => {
    try {
      // Only reset chat if planId actually changed (not just on mount)
      const planIdChanged = previousPlanId.current !== planId;
      
      if (planId) {
        const planItems = getItemsFromPlanId(planId);
        if (planItems.length > 0) {
          const additional = Array.isArray(additionalItems) ? additionalItems : [];
          const validAdditional = additional.filter(item => item && typeof item === 'object');
          setQuoteItems([...planItems, ...validAdditional]);
          // Only reset chat if planId actually changed
          if (planIdChanged) {
            initialMessageSent.current = false;
            setChatMessages([]);
          }
          previousPlanId.current = planId;
          return;
        }
      }
      
      const additional = Array.isArray(additionalItems) ? additionalItems : [];
      const validAdditional = additional.filter(item => item && typeof item === 'object');
      
      if (validAdditional.length > 0 && !planId) {
        setQuoteItems(validAdditional);
        if (planIdChanged) {
          initialMessageSent.current = false;
          setChatMessages([]);
        }
      } else if (!planId && additionalItems && additionalItems.length === 0) {
        // Only reset if we're going back to defaults and planId changed
        if (planIdChanged) {
          setQuoteItems([...defaultItems, ...validAdditional]);
        }
      }
      
      previousPlanId.current = planId;
    } catch (error) {
      console.error('Error updating quote items:', error);
    }
  }, [planId, additionalItems]);

  // Handle Qty Update
  const handleUpdateQty = (id: string, delta: number) => {
    setQuoteItems(prev => {
      const updated = prev.map(item => {
        if (item.id === id) {
          return { ...item, qty: item.qty + delta };
        }
        return item;
      });
      // Filter out items with 0 or less quantity
      return updated.filter(item => item.qty > 0);
    });
  };

  // Helper function to calculate base shipping and loyalty (for initialization)
  const calculateBaseShippingAndLoyalty = (items: any[]) => {
    const sub = items.reduce((sum, item) => {
      const price = typeof item.price === 'number' ? item.price : 0;
      const qty = typeof item.qty === 'number' ? item.qty : 1;
      return sum + (price * qty);
    }, 0);
    
    // Calculate Standard Shipping (based on subtotal and item count)
    let calculatedShipping = 0;
    if (sub > 0) {
      const itemCount = items.reduce((sum, item) => sum + (typeof item.qty === 'number' ? item.qty : 1), 0);
      const baseShipping = 500; // Base shipping cost
      const perItemShipping = 150; // Per item shipping
      const volumeShippingDiscount = sub >= 100000 ? 0.3 : sub >= 50000 ? 0.2 : 0; // Volume discount on shipping
      
      calculatedShipping = (baseShipping + (itemCount * perItemShipping)) * (1 - volumeShippingDiscount);
    }
    
    // Calculate One-time Loyalty Discount (based on subtotal)
    let calculatedLoyaltyDiscount = 0;
    if (sub > 0) {
      // Base loyalty discount: 2-4% of subtotal
      let loyaltyPercent = 0.02; // Default 2%
      if (sub >= 150000) {
        loyaltyPercent = 0.04; // 4% for large orders
      } else if (sub >= 100000) {
        loyaltyPercent = 0.03; // 3% for medium-large orders
      }
      calculatedLoyaltyDiscount = sub * loyaltyPercent;
    }
    
    return { shipping: calculatedShipping, loyalty: calculatedLoyaltyDiscount };
  };

  // Calculate totals helper with dynamic calculations
  const calculateTotals = (items: any[], shipping: number, loyalty: number) => {
      // Calculate subtotal
      const sub = items.reduce((sum, item) => {
        const price = typeof item.price === 'number' ? item.price : 0;
        const qty = typeof item.qty === 'number' ? item.qty : 1;
        return sum + (price * qty);
      }, 0);
      
      // Calculate Contract + Volume Savings (5-8% of subtotal based on order size)
      // Larger orders get better savings
      let contractVolumeSavings = 0;
      if (sub > 0) {
        if (sub >= 150000) {
          contractVolumeSavings = sub * 0.08; // 8% for large orders
        } else if (sub >= 100000) {
          contractVolumeSavings = sub * 0.07; // 7% for medium-large orders
        } else if (sub >= 50000) {
          contractVolumeSavings = sub * 0.06; // 6% for medium orders
        } else {
          contractVolumeSavings = sub * 0.05; // 5% for smaller orders
        }
      }
      
      // Use provided shipping and loyalty values (from state, which can be updated during negotiation)
      const taxable = Math.max(0, sub - contractVolumeSavings + shipping - loyalty);
      const tax = taxable * 0.0825;
      const total = taxable + tax;
      return { 
        sub, 
        sav: contractVolumeSavings, 
        taxable, 
        tax, 
        total 
      };
  };

  // Calculate dynamic shipping and loyalty discount based on quote items
  useEffect(() => {
    const { shipping, loyalty } = calculateBaseShippingAndLoyalty(quoteItems);
    setShippingCost(shipping);
    setLoyaltyDiscount(loyalty);
  }, [quoteItems]);

  // Initial Chat Sequence - only run once on mount
  useEffect(() => {
    if (initialMessageSent.current) return;
    
    // Calculate initial total to display in chat using actual quoteItems state
    const { shipping, loyalty } = calculateBaseShippingAndLoyalty(quoteItems);
    const { total } = calculateTotals(quoteItems, shipping, loyalty);
    const formattedTotal = Math.round(total).toLocaleString();

    // Step 0: Intro message
    setChatMessages([
      {
        id: 'bot-intro',
        sender: 'bot',
        text: "Great choice. As your Siemens procurement agent, I'm generating a custom quote optimized for your objective."
      }
    ]);

    // Step 1: Result message after delay
    const timer = setTimeout(() => {
        setChatMessages(prev => [...prev, {
            id: 'bot-1',
            sender: 'bot',
            text: `🎉🎉🎉 Congratulations! Your Quote #Q-2030-88A for $${formattedTotal} is ready.`,
            actions: ['Instant checkout', 'Send for internal approval', 'Invite collaborators', 'Request changes']
        }]);
        initialMessageSent.current = true;
    }, 1500);

    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [quoteItems]);

  // Auto-scroll chat
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [chatMessages, genSteps]); 

  const handleUserAction = (text: string) => {
    if (text === 'Accept Quote') {
        setShowSuccess(true);
        return;
    }

    // Check for "1 Year" FIRST before any other processing (including target amount check)
    if (text.includes('1 Year') || text.includes('1 year') || text.includes('1 Year (Base)') || text === '1 Year (Base)') {
        setIsWaitingForTargetAmount(false); // Clear any waiting state
        setTargetAmountInput(''); // Clear input
        const newMsg = { id: `user-${Date.now()}`, sender: 'user', text };
        setChatMessages(prev => [...prev, newMsg]);
        advanceToStep(7);
        return; // Early return to prevent other pattern matching
    }

    const newMsg = { id: `user-${Date.now()}`, sender: 'user', text };
    setChatMessages(prev => [...prev, newMsg]);

    // If waiting for target amount, process it
    if (isWaitingForTargetAmount) {
        const targetAmount = parseFloat(text.replace(/[^0-9.]/g, ''));
        if (!isNaN(targetAmount) && targetAmount > 0) {
            setIsWaitingForTargetAmount(false);
            setTargetAmountInput('');
            // Calculate discount percentage from target amount
            const { total: currentTotal } = calculateTotals(quoteItems, shippingCost, loyaltyDiscount);
            const discountAmount = currentTotal - targetAmount;
            const discountPercent = (discountAmount / currentTotal) * 100;
            // Proceed with negotiation
            advanceToStep(2, targetAmount, discountPercent);
        } else {
            // Invalid input, ask again
            setTimeout(() => {
                setChatMessages(prev => [...prev, {
                    id: 'bot-invalid',
                    sender: 'bot',
                    text: "I need a valid target amount. Please enter a number, for example: 120000 or $120,000"
                }]);
            }, 500);
        }
        return;
    }
    
    if (text === 'Request changes' || text.toLowerCase().includes('request changes')) {
        advanceToStep(2);
    } else if (text.toLowerCase().includes('10%') || text.toLowerCase().includes('discount') || text.toLowerCase().includes('reduce') || text.match(/\$?\d+[,\d]*/)) {
        advanceToStep(2);
    } else if (text.includes('Option 2') || text.includes('Option B')) {
        // Store Option B price before advancing (it should already be stored from step 3 display)
        // If not stored, calculate it now to ensure consistency
        if (selectedOptionBPrice.current === null) {
            const { shipping: baseShipping, loyalty: baseLoyalty } = calculateBaseShippingAndLoyalty(quoteItems);
            const option2Shipping = baseShipping * 0.5;
            const option2Loyalty = baseLoyalty * 1.5;
            const option2Items = quoteItems.map(item => {
                if(item.id === 'prod-service') {
                    return { ...item, price: 2028.63, originalPrice: 6528.63 };
                }
                return item;
            });
            const { total: option2Price } = calculateTotals(option2Items, option2Shipping, option2Loyalty);
            selectedOptionBPrice.current = option2Price;
        }
        advanceToStep(4);
    } else if (text.includes('finalise')) {
        advanceToStep(6);
    } else if (text.includes('Option A')) {
        // Reset Option B price since Option A is selected
        selectedOptionBPrice.current = null;
        advanceToStep(4); 
    }
  };

  const advanceToStep = (nextStep: number, targetAmount?: number, discountPercent?: number) => {
    setStep(nextStep);

    if (nextStep === 2) {
        const { shipping, loyalty } = calculateBaseShippingAndLoyalty(quoteItems);
        const { total: currentTotal } = calculateTotals(quoteItems, shipping, loyalty);
        
        // If target amount was provided, use it; otherwise ask for it
        if (targetAmount && discountPercent !== undefined) {
            // User provided target amount, proceed with negotiation
        setTimeout(() => {
            setChatMessages(prev => [...prev, {
                id: 'bot-2', sender: 'bot', text: "To reduce this further, we'd need to adjust coverage or rebalance the package. Let me loop in your sales rep, Mike."
            }]);
        }, 1000);
        setTimeout(() => {
            setChatMessages(prev => [...prev, {
                id: 'sys-1', sender: 'system', text: "Mike (Siemens sales rep) has joined the chat"
            }]);
        }, 3000);
        setTimeout(() => {
            setChatMessages(prev => [...prev, {
                    id: 'mike-1', sender: 'mike', text: `Hi Jane, Mike here. A ${Math.round(discountPercent)}% discount wouldn't be possible without cutting core coverage — but I can offer two scenarios that preserve your upgrade scope while optimizing the commercial terms.`
            }]);
        }, 5500);
        setTimeout(() => {
             setChatMessages(prev => [...prev, {
                id: 'mike-2', sender: 'mike', text: "We've outlined two paths to finalize your upgrade. Review the scope and commercial terms on the right."
            }]);
            setQuoteStatus('Negotiating');
            setStep(3); // Show options
        }, 8500);
        } else {
            // Ask user for target amount
            setIsWaitingForTargetAmount(true);
            setTimeout(() => {
                setChatMessages(prev => [...prev, {
                    id: 'bot-ask-target',
                    sender: 'bot',
                    text: "What's your target amount for this quote? Please enter the total amount you'd like to achieve."
                }]);
            }, 1000);
        }
    }

    if (nextStep === 4) {
        setTimeout(() => {
             setChatMessages(prev => [...prev, {
                id: 'bot-generating', sender: 'mike', text: "Wonderful! Generating a revised quote...",
            }]);
            setQuoteStatus('Generating');
        }, 600);

        setTimeout(() => {
            setChatMessages(prev => [...prev, {
                id: 'gen-progress-card', sender: 'progress', text: 'Generating Quote...'
            }]);
            runGenerationSequence();
        }, 1200);
    }

    if (nextStep === 6) {
        setTimeout(() => {
            setChatMessages(prev => [...prev, {
                id: 'bot-4', 
                sender: 'mike', 
                text: "You can also extend the term to stabilize pricing and service levels over time.",
                actions: ['1 Year (Base)', '3 Years (Save additional 5%)', '5 Years (Save additional 8%)']
            }]);
        }, 600);
    }

    if (nextStep === 7) {
        setTimeout(() => {
            setChatMessages(prev => [...prev, {
                id: 'bot-5', 
                sender: 'mike', 
                isFinal: true,
                text: "Please review the details and click Accept Quote whenever you're ready to proceed. You can also access the Quote through the My Quotes section.",
                mainAction: 'Accept Quote'
            }]);
        }, 800);
    }
  };

  const runGenerationSequence = () => {
    // Reset the final message flag when starting a new generation
    finalMessageSent.current = false;
    
    const updateStep = (index: number, status: 'loading' | 'done') => {
        setGenSteps(prev => {
            const newSteps = [...prev];
            newSteps[index] = { ...newSteps[index], status };
            return newSteps;
        });
    };

    // 1. Start: Computing standard accessories
    updateStep(0, 'loading');
    setTimeout(() => {
        updateStep(0, 'done');
        updateStep(1, 'loading');
    }, 1500);

    // 2. Setup & Training (Update price here)
    setTimeout(() => {
        setQuoteItems(prev => prev.map(item => {
            if(item.id === 'prod-service') return { ...item, price: 2028.63, originalPrice: 6528.63 }; 
            return item;
        }));
        updateStep(1, 'done');
        updateStep(2, 'loading');
    }, 3000);

    // 3. Lowering Shipping (apply additional volume discount during negotiation)
    setTimeout(() => {
        setQuoteItems(currentItems => {
            const { shipping } = calculateBaseShippingAndLoyalty(currentItems);
            // Apply 50% shipping discount during negotiation to show better rates
            setShippingCost(shipping * 0.5);
            updateStep(2, 'done');
            updateStep(3, 'loading');
            return currentItems;
        });
    }, 4500);

    // 4. Loyalty Discount & Finish (apply additional loyalty discount)
    setTimeout(() => {
        setQuoteItems(currentItems => {
            const { shipping, loyalty } = calculateBaseShippingAndLoyalty(currentItems);
            // Keep the shipping discount and apply 50% additional loyalty discount
            setShippingCost(shipping * 0.5);
            setLoyaltyDiscount(loyalty * 1.5);
            updateStep(3, 'done');
            return currentItems;
        });
    }, 5500);

    setTimeout(() => {
        if (finalMessageSent.current) return; // Prevent duplicate messages
        
        setQuoteStatus('Finalized');
        setStep(5);
        
        // Calculate total and add message - use functional update to get latest quoteItems
        setQuoteItems(currentItems => {
            // Only calculate and add message once
            if (!finalMessageSent.current) {
                // Use stored Option B price if available to ensure it matches what was displayed
                let finalTotal: number;
                if (selectedOptionBPrice.current !== null) {
                    finalTotal = selectedOptionBPrice.current;
                } else {
                    // Fallback: calculate using the same logic as Option B
                    const { shipping, loyalty } = calculateBaseShippingAndLoyalty(currentItems);
                    const currentShipping = shipping * 0.5; // Applied discount from generation
                    const currentLoyalty = loyalty * 1.5; // Applied discount from generation
                    const { total } = calculateTotals(currentItems, currentShipping, currentLoyalty);
                    finalTotal = total;
                }
                const formattedTotal = Math.round(finalTotal).toLocaleString();
                
                // Add message with duplicate check
                setChatMessages(prev => {
                    // Check if message already exists
                    if (prev.some(msg => msg.id === 'bot-final-ready')) {
                        return prev;
                    }
                    return [...prev, {
                        id: 'bot-final-ready', 
                        sender: 'mike', 
                        text: `🎉🎉🎉 Congratulations! Your revised Quote #Q-2030-88A for $${formattedTotal} is ready to accept.`,
                        actions: ['Finalize Quote', 'Revise further']
                    }];
                });
                
                finalMessageSent.current = true;
            }
            
            return currentItems; // Return unchanged since we're just using it for calculation
        });
    }, 6000);
  };

  // --- HELPERS FOR LAZY LOADING ---
  const isGenerating = quoteStatus === 'Generating';
  
  // Logic to determine if specific sections should be hidden/skeletonized
  const showItemsTop = !isGenerating || genSteps[0].status === 'done';
  const showItemsBottom = !isGenerating || genSteps[1].status === 'done';
  const showShipping = !isGenerating || genSteps[2].status === 'done';
  const showDiscount = !isGenerating || genSteps[3].status === 'done';

  // Dynamic calculations
  // Use stored Option B price if available to ensure it matches what was displayed
  const calculatedTotals = calculateTotals(quoteItems, shippingCost, loyaltyDiscount);
  const { sub, sav, taxable, tax } = calculatedTotals;
  const total = (selectedOptionBPrice.current !== null && quoteStatus === 'Finalized') 
    ? selectedOptionBPrice.current 
    : calculatedTotals.total;

  if (showSuccess) {
    // Recalculate total to ensure we have the latest value at acceptance time
    const finalTotal = calculateTotals(quoteItems, shippingCost, loyaltyDiscount);
    
    // Calculate delivery date (30 days from now)
    const deliveryDate = new Date();
    deliveryDate.setDate(deliveryDate.getDate() + 30);
    const formattedDeliveryDate = deliveryDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

    return (
      <div className="flex h-screen bg-[#F9FAFB] items-center justify-center p-4">
        <div className="bg-white rounded-[32px] shadow-2xl border border-gray-200 max-w-2xl w-full p-12 text-center space-y-8 animate-in zoom-in-95 duration-500 relative overflow-hidden">
            {/* Teal-green line at top */}
            <div className="absolute top-0 left-0 w-full h-1 bg-[#009999]" />
            
            {/* Success Icon with Animation */}
            <div className="w-24 h-24 bg-[#E6F7F7] border-4 border-[#009999] rounded-full flex items-center justify-center mx-auto mb-4 relative">
                <div className="absolute inset-0 bg-[#009999] rounded-full animate-ping opacity-20" />
                <CheckCircle2 
                    className="w-12 h-12 text-white relative z-10" 
                    strokeWidth={3} 
                    fill="#009999"
                    style={{
                        animation: 'checkmarkPop 0.6s ease-out'
                    }}
                />
            </div>
            
            {/* Main Heading and Message */}
            <div className="space-y-3">
                <h1 className="text-4xl font-black text-gray-900 tracking-tight">Quote Accepted!</h1>
                <p className="text-lg text-gray-600 max-w-md mx-auto leading-relaxed">
                    Your order <span className="font-bold text-gray-900">#Q-2030-88A</span> has been successfully processed and sent to fulfillment.
                </p>
            </div>

            {/* Order Summary Box */}
            <div className="bg-gray-50 rounded-[24px] p-8 border border-gray-200 max-w-lg mx-auto">
                 {/* Total Value Row */}
                 <div className="flex justify-between items-center border-b border-gray-200 pb-6 mb-6">
                    <span className="text-xs font-black text-gray-400 uppercase tracking-widest">Total Value</span>
                    <span className="text-3xl font-black text-gray-900">${Math.round(finalTotal.total).toLocaleString()}</span>
                 </div>
                 
                 {/* Confirmation and Delivery Row */}
                 <div className="grid grid-cols-2 gap-6">
                    <div className="text-left">
                        <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Confirmation Sent To</p>
                        <p className="font-bold text-gray-900 text-sm">james.doe@siemens-health.com</p>
                    </div>
                    <div className="text-right">
                        <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Est. Delivery</p>
                        <p className="font-bold text-gray-900 text-sm">{formattedDeliveryDate}</p>
                    </div>
                 </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-2 space-y-3">
                <button 
                    onClick={onBack}
                    className="w-full max-w-md mx-auto py-4 bg-[#009999] text-white rounded-full font-bold text-base shadow-lg hover:bg-[#007a7a] transition-all active:scale-95 flex items-center justify-center space-x-2"
                >
                    <span>Return to Command Center</span>
                    <ArrowRight className="w-5 h-5" />
                </button>
                <button className="text-sm font-bold text-gray-400 hover:text-gray-600 transition-colors block mx-auto">
                    View Order Details
                </button>
            </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-[#F9FAFB] text-gray-900 font-sans overflow-hidden">
        
      {/* LEFT PANEL: Chat (1/3) */}
      <div className="w-1/3 flex flex-col border-r border-gray-200 bg-white z-10 shadow-xl shadow-gray-200/50">
        
        {/* Header */}
        <div className="px-6 py-5 border-b border-gray-200 flex items-center space-x-4 bg-white">
            <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <ArrowLeft className="w-5 h-5 text-[#009999]" />
            </button>
            <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-teal-50 text-[#009999] rounded-lg flex items-center justify-center">
                    <Bot size={18} />
                </div>
                <h1 className="font-bold text-gray-900 text-lg">Live quote workspace</h1>
            </div>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-gray-50/30" ref={scrollRef}>
            {chatMessages.map((msg) => (
                <div key={msg.id} className={`flex w-full ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                    {/* Avatar */}
                    {msg.sender !== 'user' && msg.sender !== 'system' && (
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 mt-1 shadow-sm border border-white overflow-hidden ${msg.sender === 'mike' ? 'bg-indigo-100' : 'bg-[#009999]'}`}>
                            {msg.sender === 'mike' ? (
                                <img src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=200&h=200&auto=format&fit=crop" alt="Mike" className="w-full h-full object-cover" />
                            ) : (
                                <Bot size={16} className="text-white" />
                            )}
                        </div>
                    )}

                    {/* Message Bubble Logic */}
                    <div className={`max-w-[85%] space-y-2 ${msg.sender === 'system' ? 'w-full text-center' : ''}`}>
                        
                        {msg.sender === 'system' && (
                            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{msg.text}</span>
                        )}

                        {/* PROGRESS CARD (Light Mode, Adaptive Width, Left Aligned in Container with Avatar) */}
                        {msg.sender === 'progress' && (
                            <div className="bg-white p-6 rounded-xl rounded-tl-none shadow-lg border border-gray-200 w-fit min-w-[300px] animate-in fade-in slide-in-from-bottom-2">
                                <div className="flex items-center justify-between mb-4 border-b border-gray-200 pb-3">
                                    <h3 className="text-sm font-bold text-gray-900">
                                        {genSteps.every(s => s.status === 'done') ? 'Quote updated' : 'Updating Quote...'}
                                    </h3>
                                </div>
                                <ul className="space-y-4">
                                    {genSteps.map((step) => (
                                        <li key={step.id} className="flex items-center justify-between group space-x-4">
                                            <span className={`text-sm font-medium transition-colors duration-300 ${
                                                step.status === 'waiting' ? 'text-gray-400' : 
                                                step.status === 'loading' ? 'text-[#009999] font-bold' : 'text-gray-900'
                                            }`}>
                                                {step.label}
                                            </span>
                                            <div className="w-6 h-6 flex-shrink-0 flex items-center justify-center">
                                                {step.status === 'waiting' && <div className="w-2 h-2 rounded-full bg-gray-200" />}
                                                {step.status === 'loading' && <Loader2 className="w-4 h-4 text-[#009999] animate-spin" />}
                                                {step.status === 'done' && <CheckCircle2 className="w-5 h-5 text-brand-secondary animate-in zoom-in duration-300" />}
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {msg.sender !== 'system' && msg.sender !== 'progress' && (
                            <>
                                {msg.isFinal ? (
                                    <div className="space-y-3 animate-in fade-in slide-in-from-bottom-2">
                                        <div className="p-6 rounded-[24px] shadow-md font-medium leading-relaxed bg-white border border-gray-200 text-gray-900 text-base max-w-md">
                                            <p className="mb-6 text-gray-800">
                                                Please review the details and click Accept Quote whenever you're ready to proceed. You can also access the Quote through the <span className="underline decoration-2 underline-offset-2 cursor-pointer hover:text-[#009999] transition-colors font-bold">My Quotes</span> section.
                                            </p>
                                            <button 
                                                onClick={() => handleUserAction(msg.mainAction)}
                                                className="w-full py-4 bg-[#009999] hover:bg-[#007a7a] text-white rounded-full font-bold text-base transition-all shadow-lg active:scale-95"
                                            >
                                                {msg.mainAction}
                                            </button>
                                        </div>
                                        
                                        <div className="flex flex-col items-start space-y-2.5">
                                            <button className="flex items-center space-x-2.5 px-5 py-2.5 bg-white border border-[#009999] text-[#009999] rounded-full text-sm font-bold hover:bg-teal-50 transition-all shadow-sm active:scale-95">
                                                <CheckCircle2 size={16} strokeWidth={2.5} />
                                                <span>Instant checkout</span>
                                            </button>
                                            <button className="flex items-center space-x-2.5 px-5 py-2.5 bg-white border border-[#009999] text-[#009999] rounded-full text-sm font-bold hover:bg-teal-50 transition-all shadow-sm active:scale-95">
                                                <ArrowRight size={16} strokeWidth={2.5} />
                                                <span>Send to approval</span>
                                            </button>
                                            <button className="flex items-center space-x-2.5 px-5 py-2.5 bg-white border border-[#009999] text-[#009999] rounded-full text-sm font-bold hover:bg-teal-50 transition-all shadow-sm active:scale-95">
                                                <Users size={16} strokeWidth={2.5} />
                                                <span>Invite collaborators</span>
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    <div className={`p-4 rounded-xl shadow-sm font-medium leading-relaxed ${
                                        msg.sender === 'user' 
                                            ? 'bg-gray-200 text-gray-900 rounded-tr-none text-base' 
                                            : 'bg-white border border-gray-200 text-gray-900 rounded-tl-none text-base'
                                    }`}>
                                        {msg.isLoading ? (
                                            <div className="flex items-center space-x-2">
                                                <div className="w-2 h-2 bg-[#009999] rounded-full animate-bounce" />
                                                <div className="w-2 h-2 bg-[#009999] rounded-full animate-bounce delay-75" />
                                                <div className="w-2 h-2 bg-[#009999] rounded-full animate-bounce delay-150" />
                                            </div>
                                        ) : (
                                            msg.text
                                        )}
                                    </div>
                                )}
                                
                                {!msg.isFinal && msg.actions && (
                                    <div className="flex flex-wrap gap-2">
                                        {msg.actions.map((action: string) => (
                                            <button 
                                                key={action}
                                                onClick={() => {
                                                    if(action.includes('Finalize')) handleUserAction("Let's finalise this Quote!");
                                                    else if(action.includes('Option')) handleUserAction(action);
                                                    else if(action === 'Request changes') {
                                                        handleUserAction('Request changes');
                                                    } else handleUserAction(action);
                                                }}
                                                className="px-4 py-2 bg-white border border-[#009999] text-[#009999] rounded-full text-xs font-bold hover:bg-teal-50 transition-all shadow-sm active:scale-95"
                                            >
                                                {action}
                                            </button>
                                        ))}
                                    </div>
                                )}
                                {!msg.isFinal && msg.mainAction && (
                                    <button className="w-full py-4 bg-[#009999] text-white rounded-lg font-bold text-sm shadow-lg hover:bg-[#007a7a] active:scale-95 transition-all">
                                        {msg.mainAction}
                                    </button>
                                )}
                            </>
                        )}
                    </div>

                    {msg.sender === 'user' && (
                        <div className="w-8 h-8 rounded-full bg-gray-200 border border-gray-300 flex items-center justify-center ml-3 mt-1 shadow-sm">
                            <span className="text-[10px] font-bold text-gray-700">JD</span>
                        </div>
                    )}
                </div>
            ))}
        </div>

        {/* Input Area */}
        <div className="p-5 border-t border-gray-200 bg-white">
            <div className="relative">
                <input 
                    type="text" 
                    placeholder={isWaitingForTargetAmount ? "Enter target amount (e.g., 120000 or $120,000)..." : "Share your needs..."}
                    value={targetAmountInput}
                    onChange={(e) => setTargetAmountInput(e.target.value)}
                    onKeyPress={(e) => {
                        if (e.key === 'Enter' && targetAmountInput.trim()) {
                            handleUserAction(targetAmountInput);
                            setTargetAmountInput('');
                        }
                    }}
                    className="w-full bg-gray-50 border border-gray-200 rounded-full pl-6 pr-12 py-4 text-sm font-medium text-gray-900 focus:ring-2 focus:ring-[#009999] focus:bg-white outline-none transition-all"
                />
                <button 
                    onClick={() => {
                        if (targetAmountInput.trim()) {
                            handleUserAction(targetAmountInput);
                            setTargetAmountInput('');
                        }
                    }}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-[#009999] text-white rounded-full hover:bg-[#007a7a] transition-colors"
                >
                    <Send size={16} />
                </button>
            </div>
        </div>
      </div>

      {/* RIGHT PANEL: Workspace (2/3) */}
      <div className="w-2/3 bg-[#F9FAFB] overflow-y-auto">
         <div className="max-w-4xl mx-auto p-12 space-y-10">
            
            {/* Header */}
            <div className="flex items-center justify-between">
                <h2 className="text-3xl font-black text-gray-900 tracking-tight">Quote #Q-2030-88A</h2>
                <div className="flex items-center space-x-4">
                    {quoteStatus === 'Generating' ? (
                        <div className="flex items-center space-x-2 px-4 py-2 rounded-lg border bg-blue-50 border-blue-100 text-blue-700 animate-pulse">
                            <Loader2 size={14} className="animate-spin" />
                            <span className="text-xs font-black uppercase tracking-widest">Generating...</span>
                        </div>
                    ) : (
                        <span className={`px-4 py-2 rounded-lg text-xs font-black uppercase tracking-widest border ${
                            quoteStatus === 'Draft' ? 'bg-gray-100 text-gray-500 border-gray-200' : 
                            quoteStatus === 'Negotiating' ? 'bg-amber-50 text-amber-600 border-amber-200' :
                            'bg-green-50 text-green-600 border-green-200'
                        }`}>
                            Status: {quoteStatus === 'Finalized' ? 'Ready to Accept' : quoteStatus}
                        </span>
                    )}
                    
                    {quoteStatus === 'Finalized' && (
                        <div className="flex items-center space-x-2 bg-white rounded-lg border border-gray-200 p-1 animate-in fade-in">
                            <button className="p-2 hover:bg-gray-50 rounded-md text-gray-500"><Download size={16} /></button>
                            <button className="p-2 hover:bg-gray-50 rounded-md text-gray-500"><Share2 size={16} /></button>
                            <button className="p-2 hover:bg-gray-50 rounded-md text-gray-500"><MoreHorizontal size={16} /></button>
                        </div>
                    )}
                </div>
            </div>

            {/* Negotiation Overlay */}
            {step === 3 && (() => {
                const { total: currentTotal } = calculateTotals(quoteItems, shippingCost, loyaltyDiscount);
                
                // Option 1: Simple 8% discount
                const option1Discount = currentTotal * 0.08;
                const option1Price = currentTotal - option1Discount;
                
                // Option 2: Calculate actual total with shipping and loyalty discounts applied
                // This matches what happens in runGenerationSequence when Option 2 is selected
                const { shipping: baseShipping, loyalty: baseLoyalty } = calculateBaseShippingAndLoyalty(quoteItems);
                const option2Shipping = baseShipping * 0.5; // 50% shipping discount
                const option2Loyalty = baseLoyalty * 1.5; // 150% loyalty discount (additional 50%)
                // Also apply service price reduction if applicable
                const option2Items = quoteItems.map(item => {
                    if(item.id === 'prod-service') {
                        return { ...item, price: 2028.63, originalPrice: 6528.63 };
                    }
                    return item;
                });
                const { total: option2Price } = calculateTotals(option2Items, option2Shipping, option2Loyalty);
                // Store the Option B price to ensure final total matches
                selectedOptionBPrice.current = option2Price;
                
                return (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
                    <h3 className="text-xl font-bold text-gray-900">Negotiation Options</h3>
                    <div className="grid grid-cols-2 gap-8">
                        {/* Option 1 */}
                        <div className="bg-white p-8 rounded-[32px] border border-gray-200 shadow-sm flex flex-col hover:border-gray-300 transition-all group pt-16 relative">
                            <div className="mb-4">
                                <h4 className="font-bold text-lg text-gray-900">Phase the Upgrade</h4>
                                <p className="text-xs text-gray-500 mt-1">Reduce upfront CapEx by staging the rollout</p>
                            </div>
                            <div className="mb-6">
                                <span className="text-4xl font-black text-gray-900">${Math.round(option1Price).toLocaleString()}</span>
                            </div>
                            <ul className="space-y-3 mb-8 flex-1">
                                {['Full EOL replacement phased', 'Non-critical deferred', 'SLA unchanged'].map((item, i) => (
                                    <li key={i} className="flex items-start text-xs font-medium text-gray-500">
                                        <CheckCircle2 size={14} className="mr-2 text-gray-300 mt-0.5" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                            <div className="bg-gray-50 p-3 rounded-xl flex items-start space-x-3 mb-6">
                                <Info size={14} className="text-gray-400 mt-0.5" />
                                <div>
                                    <p className="text-[10px] font-black uppercase text-gray-400">Tradeoff</p>
                                    <p className="text-[10px] text-gray-500">Longer overall rollout timeline</p>
                                </div>
                            </div>
                            <button 
                                onClick={() => handleUserAction("Proceed with Option A")}
                                className="w-full py-4 border border-gray-200 rounded-full font-bold text-sm text-gray-500 hover:bg-gray-50 transition-all flex items-center justify-center space-x-2"
                            >
                                <span>Proceed with Option A</span>
                                <ChevronRight size={16} />
                            </button>
                        </div>

                        {/* Option 2 */}
                        <div className="bg-white p-8 rounded-[32px] border-2 border-[#009999] shadow-xl shadow-teal-500/10 flex flex-col group">
                            <div className="mb-4">
                                 <span className="bg-[#009999] text-white text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-lg inline-block">
                                    Recommended
                                 </span>
                            </div>
                            
                            <div className="mb-4">
                                <h4 className="font-bold text-lg text-[#009999]">Adjust Commercial Terms</h4>
                                <p className="text-xs text-gray-500 mt-1">Preserve full upgrade with targeted levers</p>
                            </div>
                            <div className="mb-6">
                                <span className="text-4xl font-black text-gray-900">${Math.round(option2Price).toLocaleString()}</span>
                            </div>
                            <ul className="space-y-3 mb-8 flex-1">
                                {['Full end-of-life replacement', 'One-time loyalty credit applied', 'Priority shipping included'].map((item, i) => (
                                    <li key={i} className="flex items-start text-xs font-medium text-gray-600">
                                        <CheckCircle2 size={14} className="mr-2 text-[#009999] mt-0.5" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                            <div className="bg-teal-50 p-3 rounded-xl flex items-start space-x-3 mb-6 border border-teal-100">
                                <Info size={14} className="text-[#009999] mt-0.5" />
                                <div>
                                    <p className="text-[10px] font-black uppercase text-[#009999]">Tradeoff</p>
                                    <p className="text-[10px] text-teal-800">Slightly higher upfront CapEx</p>
                                </div>
                            </div>
                            <button 
                                onClick={() => handleUserAction("Proceed with Option B")}
                                className="w-full py-4 bg-[#009999] text-white rounded-full font-bold text-sm hover:bg-[#007a7a] transition-all flex items-center justify-center space-x-2"
                            >
                                <span>Proceed with Option B</span>
                                <ChevronRight size={16} />
                            </button>
                        </div>
                    </div>

                    <div className="pt-8">
                        <div className="bg-white border border-gray-200 rounded-[24px] overflow-hidden transition-all duration-300">
                             <div 
                                onClick={() => setShowComparison(!showComparison)}
                                className="px-8 py-4 bg-gray-50 border-b border-gray-200 flex justify-between items-center cursor-pointer hover:bg-gray-100 transition-colors"
                             >
                                 <span className="text-xs font-black uppercase tracking-widest text-gray-500">
                                    {showComparison ? 'Hide Comparison Details' : 'Compare Options Details'}
                                 </span>
                                 <ChevronRight className={`w-4 h-4 text-gray-400 transition-transform duration-300 ${showComparison ? '-rotate-90' : 'rotate-90'}`} />
                             </div>
                             
                             {showComparison && (
                                <div className="animate-in slide-in-from-top-4 duration-500">
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-left min-w-[600px]">
                                            <thead>
                                                <tr className="bg-white border-b border-gray-200">
                                                    <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest w-[25%]">Decision Criteria</th>
                                                    <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest w-[30%]">Option A</th>
                                                    <th className="px-8 py-6 text-[10px] font-black text-[#009999] uppercase tracking-widest w-[45%]">Option B (Recommended)</th>
                                                </tr>
                                            </thead>
                                            <tbody className="text-sm">
                                                {[
                                                  { label: 'Upgrade Scope', o1: 'Phased EOL rollout', o2: 'Full EOL rollout' },
                                                  { label: 'Upfront CapEx', o1: 'Lower', o2: 'Moderate' },
                                                  { label: 'Ongoing OpEx Impact', o1: 'Partial reduction', o2: '65% reduction' },
                                                  { label: 'Operational Risk', o1: 'Medium', o2: 'Low' },
                                                  { label: 'Approval Readiness', o1: 'Review required', o2: 'Auto-approved' }
                                                ].map((row, i) => (
                                                    <tr key={i} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50 transition-colors">
                                                        <td className="px-8 py-5 font-bold text-gray-900">{row.label}</td>
                                                        <td className="px-8 py-5 text-gray-500">{row.o1}</td>
                                                        <td className="px-8 py-5 text-gray-900 font-bold">{row.o2}</td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                    <div className="bg-gray-50 px-8 py-4 flex justify-center border-t border-gray-200">
                                        <button 
                                            onClick={() => setShowComparison(false)}
                                            className="flex items-center text-xs font-bold text-gray-500 hover:text-gray-900 transition-colors"
                                        >
                                            <Bot size={14} className="mr-2" />
                                            <span>Hide comparison</span>
                                        </button>
                                    </div>
                                </div>
                             )}
                        </div>
                    </div>
                </div>
                );
            })()}

            {/* Quote List View - with Lazy Loading Logic */}
            {step !== 3 && (
                <div className="space-y-4 animate-in fade-in duration-500">
                    <div className="bg-white rounded-[32px] border border-gray-200 shadow-sm overflow-hidden">
                        <div className="max-h-[600px] overflow-y-auto">
                            {quoteItems.map((item, idx) => {
                                // Logic for skeleton/lazy loading
                                const isTopSection = idx < 2;
                                const isBottomSection = idx >= 2;
                                const isHidden = (isTopSection && !showItemsTop) || (isBottomSection && !showItemsBottom);
                                
                                return (
                                    <div key={item.id} className={`p-6 flex items-start space-x-6 ${idx !== quoteItems.length - 1 ? 'border-b border-gray-200' : ''}`}>
                                        {isHidden ? (
                                            // SKELETON ROW
                                            <div className="w-full flex items-start space-x-6 animate-pulse">
                                                <div className="w-24 h-24 bg-gray-100 rounded-2xl" />
                                                <div className="flex-1 space-y-4 py-2">
                                                    <div className="flex justify-between">
                                                        <div className="h-6 bg-gray-100 rounded w-1/3" />
                                                        <div className="h-6 bg-gray-100 rounded w-24" />
                                                    </div>
                                                    <div className="h-4 bg-gray-50 rounded w-1/2" />
                                                    <div className="h-8 bg-gray-50 rounded w-32 mt-4" />
                                                </div>
                                            </div>
                                        ) : (
                                            // ACTUAL CONTENT
                                            <div className="w-full flex items-start space-x-6 animate-in fade-in slide-in-from-bottom-2">
                                                <div className="w-24 h-24 bg-gray-50 rounded-2xl overflow-hidden flex-shrink-0 border border-gray-200">
                                                    <img src={item.image} alt={item.name} className="w-full h-full object-cover mix-blend-multiply" />
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <div className="flex justify-between items-start mb-1">
                                                        <h3 className="font-bold text-gray-900 text-lg truncate pr-4">{item.name}</h3>
                                                        <div className="flex items-center space-x-3 flex-shrink-0">
                                                            {item.originalPrice !== item.price && (
                                                                <span className="text-sm font-bold text-gray-300 line-through decoration-2">${Math.round(item.originalPrice).toLocaleString()}</span>
                                                            )}
                                                            <span className="text-xl font-black text-gray-900">${Math.round(item.price).toLocaleString()}</span>
                                                        </div>
                                                    </div>
                                                    <p className="text-sm text-gray-500 mb-6 max-w-md">{item.desc}</p>
                                                    {!item.isFixed && (
                                                        <div className="flex items-center space-x-4">
                                                            <div className="flex items-center bg-gray-50 rounded-lg border border-gray-200 p-1">
                                                                <button onClick={() => handleUpdateQty(item.id, -1)} className="p-1 hover:text-[#009999] text-gray-400"><Minus size={14} /></button>
                                                                <span className="w-8 text-center text-xs font-bold text-gray-900">{item.qty}</span>
                                                                <button onClick={() => handleUpdateQty(item.id, 1)} className="p-1 hover:text-[#009999] text-gray-400"><Plus size={14} /></button>
                                                            </div>
                                                            {getProductCatalogId(item.id) && (
                                                                <button 
                                                                    onClick={() => onConfigureProduct(getProductCatalogId(item.id)!)}
                                                                    className="text-base font-bold text-[#009999] hover:underline"
                                                                >
                                                                    View Details
                                                                </button>
                                                            )}
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Summary Footer - COMPACTED SPACING */}
                    <div className="space-y-2 pt-4 px-4">
                        <div className="flex justify-between text-sm">
                            <span className="font-medium text-gray-500">Subtotal</span>
                            <span className="font-bold text-gray-900">${Math.round(sub).toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="font-medium text-[#009999]">Contract + volume savings</span>
                            <span className="font-bold text-[#009999]">- ${Math.round(sav).toLocaleString()}</span>
                        </div>
                        
                        {/* Progressive Reveal for Shipping */}
                        {showShipping ? (
                             <div className="flex justify-between text-sm animate-in fade-in slide-in-from-right-4">
                                <span className="font-medium text-gray-500">Standard Shipping</span>
                                <span className="font-bold text-gray-900">${Math.round(shippingCost).toLocaleString()}</span>
                            </div>
                        ) : (
                            <div className="flex justify-between items-center animate-pulse">
                                <div className="h-4 bg-gray-100 rounded w-24" />
                                <div className="h-4 bg-gray-100 rounded w-16" />
                            </div>
                        )}

                        {/* Progressive Reveal for Discount - MOVED BEFORE TAX AS REQUESTED */}
                        {showDiscount ? (
                             <div className="flex justify-between text-sm animate-in fade-in slide-in-from-right-6 border-b border-gray-200 pb-2">
                                <span className="font-medium text-[#009999]">One time loyalty discount</span>
                                <span className="font-bold text-[#009999]">- ${Math.round(loyaltyDiscount).toLocaleString()}</span>
                            </div>
                        ) : isGenerating && (
                            <div className="flex justify-between items-center animate-pulse">
                                <div className="h-4 bg-gray-100 rounded w-32" />
                                <div className="h-4 bg-gray-100 rounded w-16" />
                            </div>
                        )}

                        {/* Tax and Subtotal - Revealed with Discount/Final step */}
                        {showDiscount && (
                            <>
                                <div className="flex justify-between text-sm animate-in fade-in slide-in-from-right-8">
                                    <span className="font-medium text-gray-500">Taxable subtotal</span>
                                    <span className="font-bold text-gray-900">${Math.round(taxable).toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between text-sm animate-in fade-in slide-in-from-right-10">
                                    <span className="font-medium text-gray-500">Tax at 8.25%</span>
                                    <span className="font-bold text-gray-900">${Math.round(tax).toLocaleString()}</span>
                                </div>
                            </>
                        )}

                        <div className="flex justify-between items-end border-t border-gray-200 pt-6">
                            <span className="font-bold text-gray-900 text-lg">Total</span>
                            {showDiscount ? (
                                <span className="text-4xl font-black text-gray-900 animate-in zoom-in duration-300">
                                    ${Math.round(total).toLocaleString()}
                                </span>
                            ) : (
                                <div className="h-10 bg-gray-200 rounded w-48 animate-pulse" />
                            )}
                        </div>
                    </div>
                </div>
            )}

         </div>
      </div>

    </div>
  );
};

export default LiveQuoteWorkspace;