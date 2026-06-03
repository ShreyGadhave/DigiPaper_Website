import products from '../../data/products.json';
import type { Product } from '@/types/product';

export const catalogue = products as Product[];

export const categoryOrder = ['All', 'Copier Paper', 'Art Card', 'Glossy Sticker', 'Matte Sticker', 'Other'] as const;

export const categoryCopy: Record<string, { label: string; summary: string }> = {
  'Copier Paper': {
    label: 'Copier Paper',
    summary: 'Dependable office and bulk print stock for daily business use.'
  },
  'Art Card': {
    label: 'Art Card Sheet',
    summary: 'Premium stiff paper for covers, packaging, and stationery.'
  },
  'Glossy Sticker': {
    label: 'Glossy Sticker Paper',
    summary: 'Shiny adhesive stock for labels, branding, and displays.'
  },
  'Matte Sticker': {
    label: 'Matte Sticker Paper',
    summary: 'Low-glare adhesive stock for clean professional labels.'
  },
  Other: {
    label: 'Other',
    summary: 'Additional paper and specialty stock from the godown.'
  }
};

export function getCategoryCopy(category: string) {
  return categoryCopy[category] ?? { label: category, summary: 'Wholesale paper and specialty stock from Digi Paper.' };
}

export function getCatalogueCategories() {
  const unique = Array.from(new Set(catalogue.map((product) => product.category)));
  return ['All', ...unique.sort((left, right) => categoryOrder.indexOf(left as (typeof categoryOrder)[number]) - categoryOrder.indexOf(right as (typeof categoryOrder)[number]))];
}

export function getCategoryCounts() {
  const counts: Record<string, number> = { All: catalogue.length };
  for (const product of catalogue) {
    counts[product.category] = (counts[product.category] ?? 0) + 1;
  }
  return counts;
}

export function getProductsByCategory(category: string) {
  if (category === 'All') {
    return catalogue;
  }
  return catalogue.filter((product) => product.category === category);
}