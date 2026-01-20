import { useQuery } from '@tanstack/react-query';
import type { Category, Brand, StorefrontProduct, PaginationMeta } from './useProducts';
import { getMockBrand, getMockBrands, getMockCategories, getMockCategory } from '../lib/mockStorefront';

const API_HOST = import.meta.env.VITE_API_URL || (import.meta.env.DEV ? 'http://localhost:3001' : '');
const API_BASE = API_HOST ? `${API_HOST}/api/storefront` : '/api/storefront';
const USE_MOCK_FALLBACK = import.meta.env.VITE_USE_MOCK_STORE !== 'false';

async function fetchCategories() {
  try {
    const res = await fetch(`${API_BASE}/categories`);
    if (!res.ok) throw new Error('Failed to fetch categories');
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) throw new Error('Non-JSON response');
    const payload = await res.json() as { data: Category[] };
    if (USE_MOCK_FALLBACK && payload.data.length === 0) {
      console.warn('[storefront] API returned 0 categories, using mock data.');
      return getMockCategories();
    }
    return payload;
  } catch (error) {
    if (USE_MOCK_FALLBACK) {
      console.warn('[storefront] Falling back to mock categories.');
      return getMockCategories();
    }
    throw error;
  }
}

async function fetchCategory(slug: string, page = 1, limit = 20) {
  const params = new URLSearchParams({ page: page.toString(), limit: limit.toString() });
  try {
    const res = await fetch(`${API_BASE}/categories/${slug}?${params}`);
    if (!res.ok) throw new Error('Category not found');
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) throw new Error('Non-JSON response');
    const payload = await res.json() as {
      data: { category: Category; products: StorefrontProduct[] };
      pagination: PaginationMeta;
    };
    if (USE_MOCK_FALLBACK && payload.data.products.length === 0) {
      const response = getMockCategory(slug, page, limit);
      if (response) {
        console.warn('[storefront] API returned 0 category products, using mock data.');
        return response;
      }
    }
    return payload;
  } catch (error) {
    if (USE_MOCK_FALLBACK) {
      const response = getMockCategory(slug, page, limit);
      if (!response) {
        throw error;
      }
      console.warn('[storefront] Falling back to mock category.');
      return response;
    }
    throw error;
  }
}

async function fetchBrands() {
  try {
    const res = await fetch(`${API_BASE}/brands`);
    if (!res.ok) throw new Error('Failed to fetch brands');
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) throw new Error('Non-JSON response');
    const payload = await res.json() as { data: Brand[] };
    if (USE_MOCK_FALLBACK && payload.data.length === 0) {
      console.warn('[storefront] API returned 0 brands, using mock data.');
      return getMockBrands();
    }
    return payload;
  } catch (error) {
    if (USE_MOCK_FALLBACK) {
      console.warn('[storefront] Falling back to mock brands.');
      return getMockBrands();
    }
    throw error;
  }
}

async function fetchBrand(slug: string, page = 1, limit = 20) {
  const params = new URLSearchParams({ page: page.toString(), limit: limit.toString() });
  try {
    const res = await fetch(`${API_BASE}/brands/${slug}?${params}`);
    if (!res.ok) throw new Error('Brand not found');
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) throw new Error('Non-JSON response');
    const payload = await res.json() as {
      data: { brand: Brand; products: StorefrontProduct[] };
      pagination: PaginationMeta;
    };
    if (USE_MOCK_FALLBACK && payload.data.products.length === 0) {
      const response = getMockBrand(slug, page, limit);
      if (response) {
        console.warn('[storefront] API returned 0 brand products, using mock data.');
        return response;
      }
    }
    return payload;
  } catch (error) {
    if (USE_MOCK_FALLBACK) {
      const response = getMockBrand(slug, page, limit);
      if (!response) {
        throw error;
      }
      console.warn('[storefront] Falling back to mock brand.');
      return response;
    }
    throw error;
  }
}

export function useCategories() {
  return useQuery({
    queryKey: ['storefront-categories'],
    queryFn: fetchCategories,
    staleTime: 1000 * 60 * 10, // 10 minutes
  });
}

export function useCategory(slug: string, page = 1, limit = 20) {
  return useQuery({
    queryKey: ['storefront-category', slug, page, limit],
    queryFn: () => fetchCategory(slug, page, limit),
    enabled: !!slug,
  });
}

export function useBrands() {
  return useQuery({
    queryKey: ['storefront-brands'],
    queryFn: fetchBrands,
    staleTime: 1000 * 60 * 10, // 10 minutes
  });
}

export function useBrand(slug: string, page = 1, limit = 20) {
  return useQuery({
    queryKey: ['storefront-brand', slug, page, limit],
    queryFn: () => fetchBrand(slug, page, limit),
    enabled: !!slug,
  });
}
