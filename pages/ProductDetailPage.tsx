import React, { useState, useMemo } from 'react';
import { ShoppingCart, ArrowLeft } from 'lucide-react';
import ProductGallery from '../components/ProductGallery';
import ProductSummary from '../components/ProductSummary';
import BundleList from '../components/BundleList';
import AddOnCard from '../components/AddOnCard';
import RequestQuoteModal from '../components/RequestQuoteModal';

// Shared or centralized mock data for products
const PRODUCT_CATALOG_DATA: Record<string, any> = {
  'cat-1': {
    name: "X200 Hub + AI Vision Subscription",
    price: "$42,400",
    oldPrice: "$48,200",
    subscriptionPrice: "$899/mo",
    ref: "SIE-X200-AV",
    description: "The ultimate mixed bundle for diagnostic edge computing. Includes the X200 physical router hardware and a 12-month renewable subscription to AI Vision diagnostics.",
    subscriptionOptions: [
      { label: "12 Months", value: "12" },
      { label: "24 Months", value: "24" },
      { label: "36 Months", value: "36" }
    ],
    images: [
      "https://marketing.webassets.siemens-healthineers.com/1800000006160323/e0e2179c7a32/v/296aa9c8bf4d/Medium-150_DPI-SH_MR_44493_18_1800000006160323.jpg",
      "https://marketing.webassets.siemens-healthineers.com/1800000006160324/cdb0f4e73239/v/23de68205bc1/Medium-150_DPI-SH_MR_44494_18_1800000006160324.jpg",
      "https://marketing.webassets.siemens-healthineers.com/1800000006160325/46ca92712d8b/v/fcffd27b61de/Medium-150_DPI-SH_MR_44508_18_1800000006160325.jpg"
    ],
    bundleItems: [
        { id: 'b1', name: 'X200 Router Unit', qty: 1, price: '$35,000', type: 'Hardware', notes: 'Primary Unit', imageUrl: 'https://marketing.webassets.siemens-healthineers.com/1800000006160328/45fcce223dc1/v/3435b1533723/Medium-150_DPI-SH_MR_44511_18_1800000006160328.jpg' },
        { id: 'b2', name: 'AI Vision License', qty: 1, price: '$899/mo', type: 'Subscription', notes: 'Monthly Recurring', imageUrl: 'https://marketing.webassets.siemens-healthineers.com/9ddef20c81692423/16b8bd567d86/v/a48982be9f3d/siemens-healthineers_dh_teamplayimages_keyvisual.jpg' },
        { id: 'b3', name: 'Mounting Brackets', qty: 2, price: '$7,400', type: 'Hardware', notes: 'Included Accessory', imageUrl: 'https://marketing.webassets.siemens-healthineers.com/4e3405b30753922a/878aa9d280fe/v/76481fdc04ce/siemens-healthineers_CT_ProPulse_Hero_02_3k.png?nowebp=1' }
    ]
  },
  'cat-2': {
    name: "Smart Bridge Pro + Security Subscription",
    price: "$15,200",
    oldPrice: "$17,500",
    subscriptionPrice: "$249/mo",
    ref: "SIE-BRG-PRO",
    description: "Connect legacy lab scanners to modern networks with an integrated security subscription for automated threat detection and firewall management.",
    subscriptionOptions: [
      { label: "12 Months", value: "12" },
      { label: "24 Months", value: "24" }
    ],
    images: [
      "https://marketing.webassets.siemens-healthineers.com/06800f6592ee5ba0/bae87d005b57/siemens-healthineers_teamplay_dashboard_overview.jpg",
      "https://marketing.webassets.siemens-healthineers.com/1800000000199847/111c13b27129/v/288f8d03902c/sm21956_MR_09_1800000000199847.jpg",
      "https://marketing.webassets.siemens-healthineers.com/40bca460c9892723/67334709c3df/v/4da8ac02f72b/NAEOTOM-Alpha.Peak-image-2.jpg?nowebp=1"
    ],
    bundleItems: [
        { id: 'sb1', name: 'Bridge Module', qty: 1, price: '$12,000', type: 'Hardware', notes: 'Physical Interface', imageUrl: 'https://marketing.webassets.siemens-healthineers.com/2f868fa3695902e9/a817bd0cc4b0/v/af0051eecafb/siemens-healthineers_CT_ProPulse_Hero_01_3k.png?nowebp=1' },
        { id: 'sb2', name: 'Threat Detection Service', qty: 1, price: '$249/mo', type: 'Subscription', notes: 'Managed Service', imageUrl: 'https://marketing.webassets.siemens-healthineers.com/06800f6592ee5ba0/bae87d005b57/siemens-healthineers_teamplay_dashboard_overview.jpg' },
        { id: 'sb3', name: 'Installation Kit', qty: 1, price: '$3,200', type: 'Hardware', notes: 'Complete Fittings', imageUrl: 'https://marketing.webassets.siemens-healthineers.com/79c8f7175e94b33e/b6bea6a326d0/v/041b8c38d6f6/NAEOTOM-Alpha.Peak-image-9.jpg?nowebp=1' }
    ]
  },
  'cat-3': {
    name: "Liquid Nitrogen Coolant Array V4",
    price: "$28,000",
    oldPrice: "$31,500",
    subscriptionPrice: "$0/mo",
    ref: "SIE-LN-V4",
    description: "Advanced thermal management for heavy-duty MRI and CT scanner hubs. High-efficiency hardware for extreme workloads.",
    subscriptionOptions: [],
    images: [
      "https://marketing.webassets.siemens-healthineers.com/1800000006160325/46ca92712d8b/v/fcffd27b61de/Medium-150_DPI-SH_MR_44508_18_1800000006160325.jpg",
      "https://marketing.webassets.siemens-healthineers.com/1800000000199849/cb401064a650/v/b9a1f8d39821/sm21940_MR_09_1800000000199849.jpg"
    ],
    bundleItems: [
        { id: 'b1', name: 'Coolant Array Unit', qty: 1, price: '$24,500', type: 'Hardware', notes: 'Primary Unit', imageUrl: 'https://marketing.webassets.siemens-healthineers.com/1800000006160325/46ca92712d8b/v/fcffd27b61de/Medium-150_DPI-SH_MR_44508_18_1800000006160325.jpg' },
        { id: 'b2', name: 'Valve Kit', qty: 1, price: '$1,500', type: 'Hardware', notes: 'Included', imageUrl: 'https://marketing.webassets.siemens-healthineers.com/216adcb11952b396/482df6f1a903/v/dfd7e272a691/NAEOTOM-Alpha.Peak-image-6.jpg?nowebp=1' },
        { id: 'b3', name: 'Thermal Probes', qty: 2, price: '$2,000', type: 'Hardware', notes: 'High Precision', imageUrl: 'https://marketing.webassets.siemens-healthineers.com/1800000006160327/9f575aafea6d/v/d8ccadb4d068/Medium-150_DPI-SH_MR_44509_18_1800000006160327.jpg' }
    ]
  },
  'cat-4': {
    name: "Standard Fiber Interconnect",
    price: "$4,500",
    subscriptionPrice: "$0/mo",
    ref: "SIE-FIB-STD",
    description: "Industrial grade fiber optic bridge for high-fidelity data transmission across hub sites. Titanium casing for durability.",
    subscriptionOptions: [],
    images: [
      "https://marketing.webassets.siemens-healthineers.com/1800000006160328/45fcce223dc1/v/3435b1533723/Medium-150_DPI-SH_MR_44511_18_1800000006160328.jpg",
      "https://marketing.webassets.siemens-healthineers.com/4e3405b30753922a/878aa9d280fe/v/76481fdc04ce/siemens-healthineers_CT_ProPulse_Hero_02_3k.png?nowebp=1"
    ],
    bundleItems: [
        { id: 'fb1', name: 'Fiber Cable Spool', qty: 2, price: '$3,800', type: 'Hardware', notes: '50m Length', imageUrl: 'https://marketing.webassets.siemens-healthineers.com/1800000006160328/45fcce223dc1/v/3435b1533723/Medium-150_DPI-SH_MR_44511_18_1800000006160328.jpg' },
        { id: 'fb2', name: 'Optical Transceivers', qty: 2, price: '$700', type: 'Hardware', notes: 'SFP+ Modules', imageUrl: 'https://marketing.webassets.siemens-healthineers.com/216adcb11952b396/482df6f1a903/v/dfd7e272a691/NAEOTOM-Alpha.Peak-image-6.jpg?nowebp=1' }
    ]
  },
  'cat-5': {
    name: "Thermal Sensor E1 + Alert Subscription",
    price: "$2,450",
    subscriptionPrice: "$45/mo",
    ref: "SIE-THM-E1",
    description: "Localized thermal monitoring bundle with automated mobile alert subscription for on-call lab technicians.",
    subscriptionOptions: [
      { label: "Monthly", value: "1" }
    ],
    images: [
      "https://marketing.webassets.siemens-healthineers.com/46e61f90f91491df/4be009846ccb/v/48a53f6dcf6f/siemens-healthineers_dh_teamplayimages_iPhone.jpg",
      "https://marketing.webassets.siemens-healthineers.com/9ddef20c81692423/16b8bd567d86/v/a48982be9f3d/siemens-healthineers_dh_teamplayimages_keyvisual.jpg"
    ],
    bundleItems: [
        { id: 'ts1', name: 'E1 Sensor Unit', qty: 5, price: '$2,000', type: 'Hardware', notes: 'IoT Device', imageUrl: 'https://marketing.webassets.siemens-healthineers.com/5f1e2c9a8b7d6e54/9a8b7c6d5e4f/siemens-healthineers_teamplay_dose_ui.jpg' },
        { id: 'ts2', name: 'Alert App License', qty: 1, price: '$45/mo', type: 'Subscription', notes: 'Mobile Access', imageUrl: 'https://marketing.webassets.siemens-healthineers.com/06800f6592ee5ba0/bae87d005b57/siemens-healthineers_teamplay_dashboard_overview.jpg' },
        { id: 'ts3', name: 'Hub Connectivity Bridge', qty: 1, price: '$450', type: 'Hardware', notes: 'Zigbee Hub', imageUrl: 'https://marketing.webassets.siemens-healthineers.com/0c01de5b17998db5/957c78414859/v/64e92ad57594/NAEOTOM-Alpha.Peak-image-7.jpg?nowebp=1' }
    ]
  },
  'cat-6': {
    name: "X-Series Hub Power Module",
    price: "$8,200",
    subscriptionPrice: "$0/mo",
    ref: "SIE-PWR-X",
    description: "Redundant power supply unit designed for X-Series diagnostic hubs. Hot-swappable for zero-downtime maintenance.",
    subscriptionOptions: [],
    images: [
      "https://marketing.webassets.siemens-healthineers.com/40bca460c9892723/67334709c3df/v/4da8ac02f72b/NAEOTOM-Alpha.Peak-image-2.jpg?nowebp=1",
      "https://marketing.webassets.siemens-healthineers.com/0c01de5b17998db5/957c78414859/v/64e92ad57594/NAEOTOM-Alpha.Peak-image-7.jpg?nowebp=1"
    ],
    bundleItems: [
        { id: 'b1', name: 'PSU Module', qty: 1, price: '$7,200', type: 'Hardware', notes: 'Primary Unit', imageUrl: 'https://marketing.webassets.siemens-healthineers.com/40bca460c9892723/67334709c3df/v/4da8ac02f72b/NAEOTOM-Alpha.Peak-image-2.jpg?nowebp=1' },
        { id: 'b2', name: 'Management Interface', qty: 1, price: '$1,000', type: 'Hardware', notes: 'Monitoring Board', imageUrl: 'https://marketing.webassets.siemens-healthineers.com/06800f6592ee5ba0/bae87d005b57/siemens-healthineers_teamplay_dashboard_overview.jpg' }
    ]
  },
  // NEW ITEMS FOR LIVE QUOTE
  'prod-magnetom': {
    name: "Magnetom Flow Performance Upgrade",
    price: "$85,000",
    oldPrice: "$92,000",
    subscriptionPrice: "$1,299/mo",
    ref: "SIE-MAG-FLOW",
    description: "The ultimate mixed bundle for MRI performance enhancement. Includes the Magnetom Flow hardware upgrade and a 12-month renewable subscription to Flow AI Vision diagnostics for real-time image optimization and energy management.",
    subscriptionOptions: [
      { label: "12 Months", value: "12" },
      { label: "24 Months", value: "24" },
      { label: "36 Months", value: "36" }
    ],
    images: [
      "https://marketing.webassets.siemens-healthineers.com/1800000006160323/e0e2179c7a32/v/296aa9c8bf4d/Medium-150_DPI-SH_MR_44493_18_1800000006160323.jpg",
      "https://marketing.webassets.siemens-healthineers.com/1800000000199961/a70e0fecc827/v/85f473800112/sm22010_MR_09_1800000000199961.jpg",
      "https://marketing.webassets.siemens-healthineers.com/1800000000199847/111c13b27129/v/288f8d03902c/sm21956_MR_09_1800000000199847.jpg"
    ],
    bundleItems: [
        { id: 'm1', name: 'Gradient Coil Upgrade', qty: 1, price: '$65,000', type: 'Hardware', notes: 'Core Unit', imageUrl: 'https://marketing.webassets.siemens-healthineers.com/1800000006160323/e0e2179c7a32/v/296aa9c8bf4d/Medium-150_DPI-SH_MR_44493_18_1800000006160323.jpg' },
        { id: 'm2', name: 'Flow AI Vision Subscription', qty: 1, price: '$1,299/mo', type: 'Subscription', notes: 'Monthly Recurring', imageUrl: 'https://marketing.webassets.siemens-healthineers.com/9ddef20c81692423/16b8bd567d86/v/a48982be9f3d/siemens-healthineers_dh_teamplayimages_keyvisual.jpg' },
        { id: 'm3', name: 'Eco-Power Transformer', qty: 1, price: '$8,000', type: 'Hardware', notes: 'Power Management', imageUrl: 'https://marketing.webassets.siemens-healthineers.com/40bca460c9892723/67334709c3df/v/4da8ac02f72b/NAEOTOM-Alpha.Peak-image-2.jpg?nowebp=1' },
        { id: 'm4', name: 'Performance Monitoring Hub', qty: 1, price: '$12,000', type: 'Hardware', notes: 'Included Accessory', imageUrl: 'https://marketing.webassets.siemens-healthineers.com/1800000006160324/cdb0f4e73239/v/23de68205bc1/Medium-150_DPI-SH_MR_44494_18_1800000006160324.jpg' }
    ]
  },
  'prod-cryo': {
    name: "Advanced Cryo-Cooling Array",
    price: "$22,000",
    oldPrice: "$24,500",
    subscriptionPrice: "$0/mo",
    ref: "SIE-CRYO-V2",
    description: "Next-gen liquid nitrogen recycling system designed for high-throughput imaging centers. Maintains absolute zero stability with 99% uptime.",
    subscriptionOptions: [],
    images: [
      "https://marketing.webassets.siemens-healthineers.com/1800000006160325/46ca92712d8b/v/fcffd27b61de/Medium-150_DPI-SH_MR_44508_18_1800000006160325.jpg",
      "https://marketing.webassets.siemens-healthineers.com/216adcb11952b396/482df6f1a903/v/dfd7e272a691/NAEOTOM-Alpha.Peak-image-6.jpg?nowebp=1"
    ],
    bundleItems: [
        { id: 'c1', name: 'Cryo-Pump V2', qty: 1, price: '$15,000', type: 'Hardware', notes: 'Primary Pump', imageUrl: 'https://marketing.webassets.siemens-healthineers.com/1800000006160325/46ca92712d8b/v/fcffd27b61de/Medium-150_DPI-SH_MR_44508_18_1800000006160325.jpg' },
        { id: 'c2', name: 'Nitrogen Recycler', qty: 1, price: '$7,000', type: 'Hardware', notes: 'Expansion Module', imageUrl: 'https://marketing.webassets.siemens-healthineers.com/1800000006160327/9f575aafea6d/v/d8ccadb4d068/Medium-150_DPI-SH_MR_44509_18_1800000006160327.jpg' }
    ]
  },
  'prod-service': {
    name: "Service & Compliance Bundle",
    price: "$6,528",
    oldPrice: "$8,000",
    subscriptionPrice: "$500/mo",
    ref: "SIE-SVC-COMP",
    description: "Comprehensive 24/7 remote monitoring with automated HIPAA compliance logging and priority fleet support.",
    subscriptionOptions: [
        { label: "1 Year", value: "12" },
        { label: "3 Years", value: "36" }
    ],
    images: [
      "https://marketing.webassets.siemens-healthineers.com/5c8a9d0f6e3b2a11/9e2f4c6a8b7d/siemens-healthineers_service_lifecycle_management.jpg",
      "https://marketing.webassets.siemens-healthineers.com/9ddef20c81692423/16b8bd567d86/v/a48982be9f3d/siemens-healthineers_dh_teamplayimages_keyvisual.jpg"
    ],
    bundleItems: [
        { id: 's1', name: 'Remote Monitoring Agent', qty: 1, price: '$500/mo', type: 'Software', notes: 'SaaS License', imageUrl: 'https://marketing.webassets.siemens-healthineers.com/3c2b1a0f9e8d7c65/112233445566/siemens-healthineers_teamplay_usage_analytics.jpg' },
        { id: 's2', name: 'Compliance Audit Log', qty: 1, price: '$6,528', type: 'Service', notes: 'Annual Report', imageUrl: 'https://marketing.webassets.siemens-healthineers.com/46e61f90f91491df/4be009846ccb/v/48a53f6dcf6f/siemens-healthineers_dh_teamplayimages_iPhone.jpg' }
    ]
  },
  // Items from Live Quote Workspace
  'prod-mri-router': {
    name: "MRI Imaging Router X-Series",
    price: "$85,000",
    oldPrice: "$92,000",
    subscriptionPrice: "$1,199/mo",
    ref: "SIE-MRI-ROUTER-X",
    description: "Main diagnostic unit for MRI imaging systems. High-performance router with advanced connectivity and data management capabilities. Includes hardware and AI-powered diagnostic subscription for real-time monitoring and optimization.",
    subscriptionOptions: [
      { label: "12 Months", value: "12" },
      { label: "24 Months", value: "24" },
      { label: "36 Months", value: "36" }
    ],
    images: [
      "https://marketing.webassets.siemens-healthineers.com/1800000006160324/cdb0f4e73239/v/23de68205bc1/Medium-150_DPI-SH_MR_44494_18_1800000006160324.jpg",
      "https://marketing.webassets.siemens-healthineers.com/1800000006160323/e0e2179c7a32/v/296aa9c8bf4d/Medium-150_DPI-SH_MR_44493_18_1800000006160323.jpg"
    ],
    bundleItems: [
        { id: 'mri1', name: 'Router Core Unit', qty: 1, price: '$75,000', type: 'Hardware', notes: 'Primary Unit', imageUrl: 'https://marketing.webassets.siemens-healthineers.com/1800000006160324/cdb0f4e73239/v/23de68205bc1/Medium-150_DPI-SH_MR_44494_18_1800000006160324.jpg' },
        { id: 'mri2', name: 'Network Interface Module', qty: 1, price: '$10,000', type: 'Hardware', notes: 'Connectivity', imageUrl: 'https://marketing.webassets.siemens-healthineers.com/1800000006160328/45fcce223dc1/v/3435b1533723/Medium-150_DPI-SH_MR_44511_18_1800000006160328.jpg' },
        { id: 'mri3', name: 'AI Diagnostic Monitoring Subscription', qty: 1, price: '$1,199/mo', type: 'Subscription', notes: 'Monthly Recurring', imageUrl: 'https://marketing.webassets.siemens-healthineers.com/9ddef20c81692423/16b8bd567d86/v/a48982be9f3d/siemens-healthineers_dh_teamplayimages_keyvisual.jpg' }
    ]
  },
  'prod-cooling': {
    name: "Redundant Cooling Unit",
    price: "$22,000",
    oldPrice: "$24,500",
    subscriptionPrice: "$0/mo",
    ref: "SIE-COOL-RED",
    description: "Thermal failover module providing redundant cooling for critical diagnostic equipment. Ensures continuous operation even during primary cooling system failures.",
    subscriptionOptions: [],
    images: [
      "https://marketing.webassets.siemens-healthineers.com/1800000006160327/9f575aafea6d/v/d8ccadb4d068/Medium-150_DPI-SH_MR_44509_18_1800000006160327.jpg",
      "https://marketing.webassets.siemens-healthineers.com/1800000006160325/46ca92712d8b/v/fcffd27b61de/Medium-150_DPI-SH_MR_44508_18_1800000006160325.jpg"
    ],
    bundleItems: [
        { id: 'cool1', name: 'Cooling Pump Unit', qty: 1, price: '$18,000', type: 'Hardware', notes: 'Primary Pump', imageUrl: 'https://marketing.webassets.siemens-healthineers.com/1800000006160327/9f575aafea6d/v/d8ccadb4d068/Medium-150_DPI-SH_MR_44509_18_1800000006160327.jpg' },
        { id: 'cool2', name: 'Thermal Sensors', qty: 4, price: '$4,000', type: 'Hardware', notes: 'Monitoring', imageUrl: 'https://marketing.webassets.siemens-healthineers.com/1800000006160325/46ca92712d8b/v/fcffd27b61de/Medium-150_DPI-SH_MR_44508_18_1800000006160325.jpg' }
    ]
  },
  'prod-fiber': {
    name: "Fiber Interconnect",
    price: "$10,000",
    oldPrice: "$12,000",
    subscriptionPrice: "$0/mo",
    ref: "SIE-FIB-INT",
    description: "Network module providing high-speed fiber optic connectivity for diagnostic imaging systems. Low-latency data transmission with redundant pathways.",
    subscriptionOptions: [],
    images: [
      "https://marketing.webassets.siemens-healthineers.com/2f868fa3695902e9/a817bd0cc4b0/v/af0051eecafb/siemens-healthineers_CT_ProPulse_Hero_01_3k.png?nowebp=1",
      "https://marketing.webassets.siemens-healthineers.com/1800000006160328/45fcce223dc1/v/3435b1533723/Medium-150_DPI-SH_MR_44511_18_1800000006160328.jpg"
    ],
    bundleItems: [
        { id: 'fib1', name: 'Fiber Optic Module', qty: 1, price: '$8,500', type: 'Hardware', notes: 'Core Module', imageUrl: 'https://marketing.webassets.siemens-healthineers.com/2f868fa3695902e9/a817bd0cc4b0/v/af0051eecafb/siemens-healthineers_CT_ProPulse_Hero_01_3k.png?nowebp=1' },
        { id: 'fib2', name: 'Transceiver Pair', qty: 2, price: '$1,500', type: 'Hardware', notes: 'SFP+ Modules', imageUrl: 'https://marketing.webassets.siemens-healthineers.com/1800000006160328/45fcce223dc1/v/3435b1533723/Medium-150_DPI-SH_MR_44511_18_1800000006160328.jpg' }
    ]
  },
  'prod-xhub': {
    name: "X-Series Hub Unit",
    price: "$142,500",
    oldPrice: "$150,000",
    subscriptionPrice: "$0/mo",
    ref: "SIE-X-HUB",
    description: "Main physical hardware module for X-Series diagnostic systems. Enterprise-grade hub with advanced processing capabilities and expandable architecture.",
    subscriptionOptions: [],
    images: [
      "https://marketing.webassets.siemens-healthineers.com/40bca460c9892723/67334709c3df/v/4da8ac02f72b/NAEOTOM-Alpha.Peak-image-2.jpg?nowebp=1",
      "https://marketing.webassets.siemens-healthineers.com/1800000006160324/cdb0f4e73239/v/23de68205bc1/Medium-150_DPI-SH_MR_44494_18_1800000006160324.jpg"
    ],
    bundleItems: [
        { id: 'xh1', name: 'Hub Core Unit', qty: 1, price: '$120,000', type: 'Hardware', notes: 'Primary Unit', imageUrl: 'https://marketing.webassets.siemens-healthineers.com/40bca460c9892723/67334709c3df/v/4da8ac02f72b/NAEOTOM-Alpha.Peak-image-2.jpg?nowebp=1' },
        { id: 'xh2', name: 'Processing Module', qty: 1, price: '$22,500', type: 'Hardware', notes: 'Compute Unit', imageUrl: 'https://marketing.webassets.siemens-healthineers.com/1800000006160324/cdb0f4e73239/v/23de68205bc1/Medium-150_DPI-SH_MR_44494_18_1800000006160324.jpg' }
    ]
  },
  'prod-ai-vision': {
    name: "AI Vision Subscription",
    price: "$2,499",
    subscriptionPrice: "$2,499/mo",
    ref: "SIE-AI-VISION",
    description: "Cloud-based diagnostic SaaS providing AI-powered image analysis, real-time diagnostics, and automated reporting capabilities.",
    subscriptionOptions: [
      { label: "12 Months", value: "12" },
      { label: "24 Months", value: "24" },
      { label: "36 Months", value: "36" }
    ],
    images: [
      "https://marketing.webassets.siemens-healthineers.com/9ddef20c81692423/16b8bd567d86/v/a48982be9f3d/siemens-healthineers_dh_teamplayimages_keyvisual.jpg",
      "https://marketing.webassets.siemens-healthineers.com/06800f6592ee5ba0/bae87d005b57/siemens-healthineers_teamplay_dashboard_overview.jpg"
    ],
    bundleItems: [
        { id: 'ai1', name: 'AI Diagnostic Engine', qty: 1, price: '$2,499/mo', type: 'Subscription', notes: 'Monthly Recurring', imageUrl: 'https://marketing.webassets.siemens-healthineers.com/9ddef20c81692423/16b8bd567d86/v/a48982be9f3d/siemens-healthineers_dh_teamplayimages_keyvisual.jpg' }
    ]
  },
  'prod-essential': {
    name: "Essential Core Refurbishment",
    price: "$80,000",
    oldPrice: "$85,000",
    subscriptionPrice: "$0/mo",
    ref: "SIE-ESS-CORE",
    description: "Optimize for budget while maintaining core diagnostic integrity. Essential components for reliable imaging system operation.",
    subscriptionOptions: [],
    images: [
      "https://marketing.webassets.siemens-healthineers.com/782c9ea365c47050/fb213e8adada/v/1620b42606f8/NAEOTOM-Alpha.Peak-image-3.jpg?nowebp=1",
      "https://marketing.webassets.siemens-healthineers.com/1800000006160324/cdb0f4e73239/v/23de68205bc1/Medium-150_DPI-SH_MR_44494_18_1800000006160324.jpg"
    ],
    bundleItems: [
        { id: 'ess1', name: 'Core Processing Unit', qty: 1, price: '$65,000', type: 'Hardware', notes: 'Primary Unit', imageUrl: 'https://marketing.webassets.siemens-healthineers.com/782c9ea365c47050/fb213e8adada/v/1620b42606f8/NAEOTOM-Alpha.Peak-image-3.jpg?nowebp=1' },
        { id: 'ess2', name: 'Essential Components Kit', qty: 1, price: '$15,000', type: 'Hardware', notes: 'Supporting Components', imageUrl: 'https://marketing.webassets.siemens-healthineers.com/1800000006160324/cdb0f4e73239/v/23de68205bc1/Medium-150_DPI-SH_MR_44494_18_1800000006160324.jpg' }
    ]
  },
  'prod-service-basic': {
    name: "Basic Remote Support",
    price: "$5,000",
    oldPrice: "$6,000",
    subscriptionPrice: "$0/mo",
    ref: "SIE-SVC-BASIC",
    description: "Basic Remote Support (1 Yr) providing essential monitoring and remote assistance for diagnostic equipment.",
    subscriptionOptions: [
        { label: "1 Year", value: "12" }
    ],
    images: [
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=400&h=400&auto=format&fit=crop",
      "https://marketing.webassets.siemens-healthineers.com/9ddef20c81692423/16b8bd567d86/v/a48982be9f3d/siemens-healthineers_dh_teamplayimages_keyvisual.jpg"
    ],
    bundleItems: [
        { id: 'svc1', name: 'Remote Monitoring', qty: 1, price: '$5,000', type: 'Service', notes: 'Annual Service', imageUrl: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=400&h=400&auto=format&fit=crop' }
    ]
  },
  'prod-lab-scanner-service': {
    name: "Lab Scanner Module 12 Service Contract",
    price: "$41,600",
    oldPrice: "$45,000",
    subscriptionPrice: "$0/mo",
    ref: "SIE-LAB-SVC-12",
    description: "Service contract renewal for Lab Scanner Module 12. Comprehensive maintenance and support package.",
    subscriptionOptions: [
        { label: "1 Year", value: "12" },
        { label: "3 Years", value: "36" }
    ],
    images: [
      "https://marketing.webassets.siemens-healthineers.com/9ddef20c81692423/16b8bd567d86/v/a48982be9f3d/siemens-healthineers_dh_teamplayimages_keyvisual.jpg",
      "https://marketing.webassets.siemens-healthineers.com/5c8a9d0f6e3b2a11/9e2f4c6a8b7d/siemens-healthineers_service_lifecycle_management.jpg"
    ],
    bundleItems: [
        { id: 'lab1', name: 'Service Contract', qty: 1, price: '$41,600', type: 'Service', notes: 'Annual Contract', imageUrl: 'https://marketing.webassets.siemens-healthineers.com/9ddef20c81692423/16b8bd567d86/v/a48982be9f3d/siemens-healthineers_dh_teamplayimages_keyvisual.jpg' }
    ]
  },
  'template-k1-router': {
    name: "X200 Router Unit",
    price: "$35,000",
    oldPrice: "$40,000",
    subscriptionPrice: "$0/mo",
    ref: "SIE-X200-ROUTER",
    description: "Primary router hardware for diagnostic network infrastructure. High-performance routing with advanced connectivity options.",
    subscriptionOptions: [],
    images: [
      "https://marketing.webassets.siemens-healthineers.com/1800000006160328/45fcce223dc1/v/3435b1533723/Medium-150_DPI-SH_MR_44511_18_1800000006160328.jpg",
      "https://marketing.webassets.siemens-healthineers.com/1800000006160324/cdb0f4e73239/v/23de68205bc1/Medium-150_DPI-SH_MR_44494_18_1800000006160324.jpg"
    ],
    bundleItems: [
        { id: 'k1r1', name: 'Router Core', qty: 1, price: '$35,000', type: 'Hardware', notes: 'Primary Unit', imageUrl: 'https://marketing.webassets.siemens-healthineers.com/1800000006160328/45fcce223dc1/v/3435b1533723/Medium-150_DPI-SH_MR_44511_18_1800000006160328.jpg' }
    ]
  },
  'template-k1-license': {
    name: "AI Vision License",
    price: "$899",
    subscriptionPrice: "$899/mo",
    ref: "SIE-AI-LICENSE",
    description: "Cloud-based diagnostic SaaS license providing AI-powered image analysis and diagnostic capabilities.",
    subscriptionOptions: [
      { label: "12 Months", value: "12" },
      { label: "24 Months", value: "24" }
    ],
    images: [
      "https://marketing.webassets.siemens-healthineers.com/9ddef20c81692423/16b8bd567d86/v/a48982be9f3d/siemens-healthineers_dh_teamplayimages_keyvisual.jpg"
    ],
    bundleItems: [
        { id: 'k1l1', name: 'AI Vision License', qty: 1, price: '$899/mo', type: 'Subscription', notes: 'Monthly Recurring', imageUrl: 'https://marketing.webassets.siemens-healthineers.com/9ddef20c81692423/16b8bd567d86/v/a48982be9f3d/siemens-healthineers_dh_teamplayimages_keyvisual.jpg' }
    ]
  },
  'template-k2-bridge': {
    name: "Bridge Module",
    price: "$12,000",
    oldPrice: "$14,000",
    subscriptionPrice: "$0/mo",
    ref: "SIE-BRIDGE-MOD",
    description: "Physical interface hardware for connecting legacy systems to modern diagnostic networks.",
    subscriptionOptions: [],
    images: [
      "https://marketing.webassets.siemens-healthineers.com/2f868fa3695902e9/a817bd0cc4b0/v/af0051eecafb/siemens-healthineers_CT_ProPulse_Hero_01_3k.png?nowebp=1",
      "https://marketing.webassets.siemens-healthineers.com/1800000006160328/45fcce223dc1/v/3435b1533723/Medium-150_DPI-SH_MR_44511_18_1800000006160328.jpg"
    ],
    bundleItems: [
        { id: 'k2b1', name: 'Bridge Core Unit', qty: 1, price: '$12,000', type: 'Hardware', notes: 'Primary Unit', imageUrl: 'https://marketing.webassets.siemens-healthineers.com/2f868fa3695902e9/a817bd0cc4b0/v/af0051eecafb/siemens-healthineers_CT_ProPulse_Hero_01_3k.png?nowebp=1' }
    ]
  },
  'template-k2-threat': {
    name: "Threat Detection Service",
    price: "$249",
    subscriptionPrice: "$249/mo",
    ref: "SIE-THREAT-DET",
    description: "Managed security service providing automated threat detection and firewall management for diagnostic networks.",
    subscriptionOptions: [
      { label: "12 Months", value: "12" },
      { label: "24 Months", value: "24" }
    ],
    images: [
      "https://marketing.webassets.siemens-healthineers.com/9ddef20c81692423/16b8bd567d86/v/a48982be9f3d/siemens-healthineers_dh_teamplayimages_keyvisual.jpg",
      "https://marketing.webassets.siemens-healthineers.com/06800f6592ee5ba0/bae87d005b57/siemens-healthineers_teamplay_dashboard_overview.jpg"
    ],
    bundleItems: [
        { id: 'k2t1', name: 'Threat Detection Service', qty: 1, price: '$249/mo', type: 'Subscription', notes: 'Monthly Recurring', imageUrl: 'https://marketing.webassets.siemens-healthineers.com/9ddef20c81692423/16b8bd567d86/v/a48982be9f3d/siemens-healthineers_dh_teamplayimages_keyvisual.jpg' }
    ]
  },
  'template-k3-coolant': {
    name: "Coolant Array Unit",
    price: "$24,500",
    oldPrice: "$27,000",
    subscriptionPrice: "$0/mo",
    ref: "SIE-COOL-ARR",
    description: "Primary cooling pump for thermal management systems. High-efficiency liquid cooling for heavy-duty diagnostic equipment.",
    subscriptionOptions: [],
    images: [
      "https://marketing.webassets.siemens-healthineers.com/1800000006160325/46ca92712d8b/v/fcffd27b61de/Medium-150_DPI-SH_MR_44508_18_1800000006160325.jpg",
      "https://marketing.webassets.siemens-healthineers.com/1800000006160327/9f575aafea6d/v/d8ccadb4d068/Medium-150_DPI-SH_MR_44509_18_1800000006160327.jpg"
    ],
    bundleItems: [
        { id: 'k3c1', name: 'Coolant Pump', qty: 1, price: '$24,500', type: 'Hardware', notes: 'Primary Pump', imageUrl: 'https://marketing.webassets.siemens-healthineers.com/1800000006160325/46ca92712d8b/v/fcffd27b61de/Medium-150_DPI-SH_MR_44508_18_1800000006160325.jpg' }
    ]
  },
  'template-k4-coil': {
    name: "Gradient Coil Upgrade",
    price: "$65,000",
    oldPrice: "$70,000",
    subscriptionPrice: "$0/mo",
    ref: "SIE-GRAD-COIL",
    description: "Core MRI upgrade unit providing enhanced gradient performance for improved image quality and faster scan times.",
    subscriptionOptions: [],
    images: [
      "https://marketing.webassets.siemens-healthineers.com/1800000006160323/e0e2179c7a32/v/296aa9c8bf4d/Medium-150_DPI-SH_MR_44493_18_1800000006160323.jpg",
      "https://marketing.webassets.siemens-healthineers.com/1800000000199961/a70e0fecc827/v/85f473800112/sm22010_MR_09_1800000000199961.jpg"
    ],
    bundleItems: [
        { id: 'k4c1', name: 'Gradient Coil Assembly', qty: 1, price: '$65,000', type: 'Hardware', notes: 'Core Upgrade', imageUrl: 'https://marketing.webassets.siemens-healthineers.com/1800000006160323/e0e2179c7a32/v/296aa9c8bf4d/Medium-150_DPI-SH_MR_44493_18_1800000006160323.jpg' }
    ]
  },
  'template-k4-ai': {
    name: "Flow AI Vision Subscription",
    price: "$1,299",
    subscriptionPrice: "$1,299/mo",
    ref: "SIE-FLOW-AI",
    description: "AI-powered image optimization subscription for MRI systems. Real-time image enhancement and diagnostic assistance.",
    subscriptionOptions: [
      { label: "12 Months", value: "12" },
      { label: "24 Months", value: "24" },
      { label: "36 Months", value: "36" }
    ],
    images: [
      "https://marketing.webassets.siemens-healthineers.com/9ddef20c81692423/16b8bd567d86/v/a48982be9f3d/siemens-healthineers_dh_teamplayimages_keyvisual.jpg",
      "https://marketing.webassets.siemens-healthineers.com/06800f6592ee5ba0/bae87d005b57/siemens-healthineers_teamplay_dashboard_overview.jpg"
    ],
    bundleItems: [
        { id: 'k4a1', name: 'Flow AI Vision', qty: 1, price: '$1,299/mo', type: 'Subscription', notes: 'Monthly Recurring', imageUrl: 'https://marketing.webassets.siemens-healthineers.com/9ddef20c81692423/16b8bd567d86/v/a48982be9f3d/siemens-healthineers_dh_teamplayimages_keyvisual.jpg' }
    ]
  }
};

const ADD_ONS = [
  { id: 'a1', name: 'Extended Warranty (2 Years)', price: '$1,200', image: 'https://images.unsplash.com/photo-1581092162384-8987c1d64718?auto=format&fit=crop&q=80&w=400&h=400&auto=format&fit=crop' }, 
  { id: 'a2', name: 'Pro Installation Service', price: '$2,500', image: 'https://marketing.webassets.siemens-healthineers.com/4e3405b30753922a/878aa9d280fe/v/76481fdc04ce/siemens-healthineers_CT_ProPulse_Hero_02_3k.png?nowebp=1' }, // Tech/Hardware
  { id: 'a3', name: 'Legacy Port Adapter Kit', price: '$450', image: 'https://marketing.webassets.siemens-healthineers.com/79c8f7175e94b33e/b6bea6a326d0/v/041b8c38d6f6/NAEOTOM-Alpha.Peak-image-9.jpg?nowebp=1' } // Component
];

interface ProductDetailPageProps {
  productId: string | null;
  onBack: () => void;
  backLabel?: string;
  onAddToLiveQuote?: (item: any) => void;
  onOpenLiveQuote?: () => void;
}

const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ productId, onBack, backLabel = 'Back to Catalog', onAddToLiveQuote, onOpenLiveQuote }) => {
  const [showQuoteModal, setShowQuoteModal] = useState(false);
  
  const product = useMemo(() => {
    if (!productId || !PRODUCT_CATALOG_DATA[productId]) return PRODUCT_CATALOG_DATA['cat-1'];
    return PRODUCT_CATALOG_DATA[productId];
  }, [productId]);

  const handleAddOnQuote = (addon: typeof ADD_ONS[0]) => {
      if (onAddToLiveQuote) {
          const numericPrice = Number(addon.price.replace(/[^0-9.-]+/g,""));
          onAddToLiveQuote({
              id: addon.id,
              name: addon.name,
              desc: 'Recommended Add-on Component',
              price: numericPrice,
              originalPrice: numericPrice,
              qty: 1,
              image: addon.image,
              isFixed: false
          });
      }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 animate-in fade-in slide-in-from-right-4 duration-500 pb-24">
      
      {/* 1. Breadcrumb / Back Navigation */}
      <div className="flex items-center justify-between mb-8">
        <button 
          onClick={onBack}
          className="group flex items-center text-sm font-bold text-gray-500 hover:text-[#009999] transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2 transition-transform group-hover:-translate-x-1" />
          <span>{backLabel}</span>
        </button>
      </div>

      {/* 2. Main Product Hero */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
        <div className="lg:col-span-7">
           <ProductGallery images={product.images} />
        </div>
        <div className="lg:col-span-5">
           <ProductSummary product={product} onRequestQuote={() => setShowQuoteModal(true)} />
        </div>
      </div>

      {/* 3. Bundle Contents (if applicable) */}
      {product.bundleItems && product.bundleItems.length > 0 && (
        <div className="mb-16">
           <BundleList items={product.bundleItems} />
        </div>
      )}

      {/* 4. Add-ons / Related */}
      <div className="space-y-6">
         <h3 className="text-2xl font-bold text-gray-900">Recommended Add-Ons</h3>
         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ADD_ONS.map(addon => (
               <AddOnCard 
                key={addon.id} 
                addon={addon} 
                onAddToQuote={() => handleAddOnQuote(addon)}
               />
            ))}
             {/* Empty slot / placeholder for discovery */}
            <div className="border-2 border-dashed border-gray-200 rounded-[32px] flex flex-col items-center justify-center p-6 text-center space-y-3 hover:bg-gray-50 transition-colors cursor-pointer group">
               <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                  <ShoppingCart className="w-5 h-5 text-gray-300 group-hover:text-[#009999]" />
               </div>
               <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Browse Accessories</p>
            </div>
         </div>
      </div>

      {/* Quote Modal */}
      {showQuoteModal && (
        <RequestQuoteModal 
          productName={product.name} 
          productId={productId || undefined}
          productPrice={product.price}
          productImage={product.images?.[0]}
          onClose={() => setShowQuoteModal(false)} 
          onOpenLiveQuote={onOpenLiveQuote}
          onAddToLiveQuote={onAddToLiveQuote}
        />
      )}

    </div>
  );
};

export default ProductDetailPage;