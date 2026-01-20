import { useQuery } from '@tanstack/react-query';
import {
  getMockFeaturedProducts,
  getMockProduct,
  getMockProducts,
  getMockSearchResults,
} from '../lib/mockStorefront';

const API_HOST = import.meta.env.VITE_API_URL || (import.meta.env.DEV ? 'http://localhost:3001' : '');
const API_BASE = API_HOST ? `${API_HOST}/api/storefront` : '/api/storefront';
const USE_MOCK_FALLBACK = import.meta.env.VITE_USE_MOCK_STORE !== 'false';

export interface StorefrontProduct {
  id: number;
  name: string;
  slug: string;
  description?: string;
  short_description?: string;
  price_ex_vat: number;
  vat_rate: number;
  price_inc_vat: number;
  compare_at_price?: number;
  stock_quantity: number;
  stock_status: 'in_stock' | 'low_stock' | 'out_of_stock';
  category_id?: number;
  category?: Category;
  brand_id?: number;
  brand?: Brand;
  is_featured: boolean;
  is_new: boolean;
  warranty_years?: number;
  image_url?: string;
  images?: string[];
  specifications?: Record<string, string>;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  description?: string;
  parent_id?: number;
  image_url?: string;
  display_order: number;
  is_active: boolean;
  children?: Category[];
}

export interface Brand {
  id: number;
  name: string;
  slug: string;
  logo_url?: string;
  website_url?: string;
  display_order: number;
  is_featured: boolean;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

export interface ProductFilters {
  category?: string;
  brand?: string;
  min_price?: number;
  max_price?: number;
  in_stock?: boolean;
  sort?: 'newest' | 'price_asc' | 'price_desc' | 'name_asc' | 'name_desc';
  page?: number;
  limit?: number;
}

async function fetchProducts(filters: ProductFilters = {}) {
  const params = new URLSearchParams();
  if (filters.category) params.set('category', filters.category);
  if (filters.brand) params.set('brand', filters.brand);
  if (filters.min_price) params.set('min_price', filters.min_price.toString());
  if (filters.max_price) params.set('max_price', filters.max_price.toString());
  if (filters.in_stock) params.set('in_stock', 'true');
  if (filters.sort) params.set('sort', filters.sort);
  if (filters.page) params.set('page', filters.page.toString());
  if (filters.limit) params.set('limit', filters.limit.toString());

  try {
    const res = await fetch(`${API_BASE}/products?${params}`);
    if (!res.ok) throw new Error('Failed to fetch products');
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) throw new Error('Non-JSON response');
    const payload = await res.json() as { data: StorefrontProduct[]; pagination: PaginationMeta };
    if (USE_MOCK_FALLBACK && payload.data.length === 0) {
      console.warn('[storefront] API returned 0 products, using mock data.');
      return getMockProducts(filters);
    }
    return payload;
  } catch (error) {
    if (USE_MOCK_FALLBACK) {
      console.warn('[storefront] Falling back to mock products data.');
      return getMockProducts(filters);
    }
    throw error;
  }
}

async function fetchFeaturedProducts(limit = 8) {
  try {
    const res = await fetch(`${API_BASE}/products/featured?limit=${limit}`);
    if (!res.ok) throw new Error('Failed to fetch featured products');
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) throw new Error('Non-JSON response');
    const payload = await res.json() as { data: StorefrontProduct[] };
    if (USE_MOCK_FALLBACK && payload.data.length === 0) {
      console.warn('[storefront] API returned 0 featured products, using mock data.');
      return getMockFeaturedProducts(limit);
    }
    return payload;
  } catch (error) {
    if (USE_MOCK_FALLBACK) {
      console.warn('[storefront] Falling back to mock featured products.');
      return getMockFeaturedProducts(limit);
    }
    throw error;
  }
}

async function fetchProduct(slug: string) {
  try {
    const res = await fetch(`${API_BASE}/products/${slug}`);
    if (!res.ok) throw new Error('Product not found');
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) throw new Error('Non-JSON response');
    return res.json() as Promise<{ data: StorefrontProduct; related: StorefrontProduct[] }>;
  } catch (error) {
    if (USE_MOCK_FALLBACK) {
      const response = getMockProduct(slug);
      if (!response) {
        throw error;
      }
      console.warn('[storefront] Falling back to mock product detail.');
      return response;
    }
    throw error;
  }
}

async function searchProducts(query: string, page = 1, limit = 20) {
  const params = new URLSearchParams({ q: query, page: page.toString(), limit: limit.toString() });
  try {
    const res = await fetch(`${API_BASE}/search?${params}`);
    if (!res.ok) throw new Error('Search failed');
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) throw new Error('Non-JSON response');
    return res.json() as Promise<{ data: StorefrontProduct[]; pagination: PaginationMeta; query: string }>;
  } catch (error) {
    if (USE_MOCK_FALLBACK) {
      console.warn('[storefront] Falling back to mock search results.');
      return getMockSearchResults(query, page, limit);
    }
    throw error;
  }
}

export function useProducts(filters: ProductFilters = {}) {
  return useQuery({
    queryKey: ['storefront-products', filters],
    queryFn: () => fetchProducts(filters),
  });
}

export function useFeaturedProducts(limit = 8) {
  return useQuery({
    queryKey: ['storefront-featured-products', limit],
    queryFn: () => fetchFeaturedProducts(limit),
  });
}

export function useProduct(slug: string) {
  return useQuery({
    queryKey: ['storefront-product', slug],
    queryFn: () => fetchProduct(slug),
    enabled: !!slug,
  });
}

export function useProductSearch(query: string, page = 1, limit = 20) {
  return useQuery({
    queryKey: ['storefront-search', query, page, limit],
    queryFn: () => searchProducts(query, page, limit),
    enabled: query.length >= 2,
  });
}
