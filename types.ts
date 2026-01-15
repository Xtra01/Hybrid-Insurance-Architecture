export interface HardwareSpec {
  title: string;
  subtitle: string;
  priceRange: string;
  features: string[];
  recommendedModel: string;
  type: 'local' | 'cloud';
}

export type ChecklistCategory = 'legal' | 'server' | 'office' | 'software';

export interface ChecklistItem {
  id: string;
  category: ChecklistCategory;
  title: string;
  description: string;
  critical?: boolean;
}