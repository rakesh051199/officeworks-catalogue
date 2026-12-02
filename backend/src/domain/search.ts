import type { Product } from "./product.js";

function tokens(text: string): string[] {
  return text.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
}

function tokenMatches(token: string, needle: string): boolean {
  return token === needle || token === `${needle}s`;
}

function searchableText(product: Product): string {
  return `${product.title} ${product.description} ${product.category}`;
}

export function matchesSearchTerm(product: Product, term: string): boolean {
  const needle = term.trim().toLowerCase();
  if (!needle) {
    return false;
  }
  return tokens(searchableText(product)).some((token) => tokenMatches(token, needle));
}

export function searchProducts(products: Product[], term: string): Product[] {
  return products.filter((product) => matchesSearchTerm(product, term));
}
