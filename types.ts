
export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: 'Infrastructure' | 'Development' | 'Marketing' | 'Automation';
  features: string[];
}

export interface ProductPackage {
  id: string;
  name: string;
  price: string;
  type: 'Theme' | 'Automation';
  baseService: string;
  customizationTier: 'Basic' | 'Standard' | 'Pro';
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}
