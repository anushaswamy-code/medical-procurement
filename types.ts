
export type PageType = 'landing' | 'login' | 'predictive' | 'outcome' | 'reorder' | 'plan-detail' | 'subscriptions' | 'sub-detail' | 'product-detail' | 'live-quote' | 'my-quotes' | 'cart' | 'contract-renewal';

export interface NavLink {
  label: string;
  href: string;
}

export interface CardItem {
  id: string;
  title: string;
  description?: string;
  imageUrl?: string;
  linkText?: string;
}

export interface FleetAlert {
  id: string;
  title: string;
  location: string;
  severity: 'high' | 'medium' | 'low';
  description: string;
}

export interface OutcomePlan {
  id: string;
  type: 'Fastest' | 'Lowest Cost' | 'Compliance';
  title: string;
  description: string;
  cost: string;
  leadTime: string;
  equipment: string[];
  servicePlan: string;
  imageUrl?: string;
}

export interface CatalogItem {
  id: string;
  name: string;
  category: string;
  price: string;
  stockStatus: 'In Stock' | 'Low Stock' | 'Backorder';
  description: string;
  specs: string[];
  imageUrl?: string;
}

export interface ReorderKit {
  id: string;
  orderId: string;
  name: string;
  units: number;
  price: string;
  lastOrdered: string;
  status: 'Delivered' | 'Installed' | 'In Progress' | 'Saved';
  customizations?: any;
}

export interface Subscription {
  id: string;
  name: string;
  type: string;
  status: 'Active' | 'Expiring Soon' | 'Auto-renew';
  cost: string;
  billing: string;
  expiryDate: string;
}

// New Types for Quote System
export type QuoteStatus = 'Draft' | 'In Review' | 'Awaiting Approval' | 'Finalized' | 'Converted';

export interface Quote {
  id: string;
  title: string;
  customer: string;
  totalValue: number;
  status: QuoteStatus;
  lastUpdated: string;
  type: 'Hardware' | 'Subscription' | 'Mixed Bundle';
  progress: number; // 0 to 100
  location: string;
  items: number;
  owner: string;
  nextStep: string;
  velocity: 'stalled' | 'moving' | 'fast';
  aiInsight?: string;
}
