
import React from 'react';
import { Server, Code, Globe, Megaphone, Zap, Layout, ShoppingCart, MessageSquare } from 'lucide-react';
import { ServiceItem, ProductPackage } from './types';

export const SERVICES: ServiceItem[] = [
  {
    id: 'hosting-setup',
    title: 'Web Hosting Setup',
    description: 'Cloud infrastructure deployment tailored for high performance and 99.9% uptime.',
    icon: 'Server',
    category: 'Infrastructure',
    features: ['VPS Configuration', 'SSL Integration', 'Server Hardening', 'Auto-scaling']
  },
  {
    id: 'backend-arch',
    title: 'Backend Architecture',
    description: 'Robust server-side logic and database design for scalable applications.',
    icon: 'Code',
    category: 'Development',
    features: ['REST/GraphQL APIs', 'Database Sharding', 'Microservices', 'Node.js/Python']
  },
  {
    id: 'domain-management',
    title: 'Domain Management',
    description: 'End-to-end domain procurement, DNS management, and brand protection.',
    icon: 'Globe',
    category: 'Infrastructure',
    features: ['DNS Propagation', 'WHOIS Privacy', 'CDN Integration', 'Domain Transfer']
  },
  {
    id: 'marketing-suite',
    title: 'Omnichannel Marketing',
    description: 'Strategic campaign setups for Google, FB, Instagram, and TikTok.',
    icon: 'Megaphone',
    category: 'Marketing',
    features: ['Ad Management', 'Retargeting Pixels', 'Conversion Tracking', 'Audience Analytics']
  },
  {
    id: 'automation-dev',
    title: 'Custom Automation',
    description: 'Bespoke workflow automation to eliminate manual business tasks.',
    icon: 'Zap',
    category: 'Automation',
    features: ['Zapier/Make Expert', 'Python Scripting', 'CRM Sync', 'AI Integration']
  },
  {
    id: 'google-business',
    title: 'Google Business Pro',
    description: 'Optimization of local presence and search engine visibility.',
    icon: 'Globe',
    category: 'Marketing',
    features: ['Local SEO', 'Review Automation', 'Maps Placement', 'NAP Consistency']
  }
];

export const PACKAGES: ProductPackage[] = [
  {
    id: 'p1',
    name: 'Next-Gen Portfolio Theme',
    price: '$149',
    type: 'Theme',
    baseService: 'React + Framer Motion',
    customizationTier: 'Standard'
  },
  {
    id: 'p2',
    name: 'E-commerce Engine',
    price: '$299',
    type: 'Theme',
    baseService: 'Shopify / Next.js',
    customizationTier: 'Pro'
  },
  {
    id: 'p3',
    name: 'Customer Support Bot',
    price: '$199',
    type: 'Automation',
    baseService: 'Gemini API Workflow',
    customizationTier: 'Standard'
  }
];

export const getIcon = (iconName: string) => {
  switch (iconName) {
    case 'Server': return <Server className="w-6 h-6 text-blue-400" />;
    case 'Code': return <Code className="w-6 h-6 text-purple-400" />;
    case 'Globe': return <Globe className="w-6 h-6 text-emerald-400" />;
    case 'Megaphone': return <Megaphone className="w-6 h-6 text-rose-400" />;
    case 'Zap': return <Zap className="w-6 h-6 text-amber-400" />;
    case 'Layout': return <Layout className="w-6 h-6 text-cyan-400" />;
    case 'ShoppingCart': return <ShoppingCart className="w-6 h-6 text-indigo-400" />;
    case 'MessageSquare': return <MessageSquare className="w-6 h-6 text-blue-500" />;
    default: return <Zap className="w-6 h-6" />;
  }
};
