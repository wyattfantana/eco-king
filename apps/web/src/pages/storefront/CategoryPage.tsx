import { useState } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { ProductGrid, ProductFilters } from '../../components/storefront';
import { useProducts, type ProductFilters as FilterType } from '../../hooks/useProducts';
import { useCategory } from '../../hooks/useCategories';

export function CategoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);

  // Build filters from URL params
  const filters: FilterType = {
    category: slug,
    brand: searchParams.get('brand') || undefined,
    min_price: searchParams.get('min_price') ? Number(searchParams.get('min_price')) : undefined,
    max_price: searchParams.get('max_price') ? Number(searchParams.get('max_price')) : undefined,
    in_stock: searchParams.get('in_stock') === 'true',
    sort: (searchParams.get('sort') as FilterType['sort']) || 'newest',
    page: searchParams.get('page') ? Number(searchParams.get('page')) : 1,
    limit: 12,
  };

  // If we have a category slug, get category details
  const { data: categoryData, isLoading: categoryLoading } = useCategory(slug || '', 1, 1);
  const category = categoryData?.data?.category;

  // Get products (either filtered by category or all)
  const { data: productsData, isLoading: productsLoading } = useProducts(slug ? filters : { ...filters, category: undefined });
  const products = productsData?.data || [];
  const pagination = productsData?.pagination;

  const handleFilterChange = (newFilters: FilterType) => {
    const params = new URLSearchParams();
    if (newFilters.brand) params.set('brand', newFilters.brand);
    if (newFilters.min_price) params.set('min_price', newFilters.min_price.toString());
    if (newFilters.max_price) params.set('max_price', newFilters.max_price.toString());
    if (newFilters.in_stock) params.set('in_stock', 'true');
    if (newFilters.sort && newFilters.sort !== 'newest') params.set('sort', newFilters.sort);
    setSearchParams(params);
  };

  const handlePageChange = (page: number) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', page.toString());
    setSearchParams(params);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const pageTitle = slug ? (category?.name || 'Category') : 'All Products';
  const pageDescription = slug ? category?.description : 'Browse our complete range of eco-friendly energy products';

  return (
    <div className="min-h-screen bg-eco-cream">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-eco-olive/10">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <nav className="flex items-center gap-2 text-sm">
            <Link to="/" className="text-eco-muted hover:text-eco-olive">Home</Link>
            <span className="text-eco-muted">/</span>
            {slug ? (
              <>
                <Link to="/products" className="text-eco-muted hover:text-eco-olive">Products</Link>
                <span className="text-eco-muted">/</span>
                <span className="text-eco-ink">{pageTitle}</span>
              </>
            ) : (
              <span className="text-eco-ink">All Products</span>
            )}
          </nav>
        </div>
      </div>

      {/* Header */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <h1 className="font-display text-3xl md:text-4xl text-eco-ink">{pageTitle}</h1>
          {pageDescription && (
            <p className="mt-2 text-eco-muted max-w-2xl">{pageDescription}</p>
          )}
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters sidebar - desktop */}
          <aside className="hidden lg:block w-64 shrink-0">
            <div className="sticky top-24 bg-white rounded-2xl border border-eco-olive/10 p-6">
              <h2 className="font-display text-lg text-eco-ink mb-4">Filters</h2>
              <ProductFilters filters={filters} onFilterChange={handleFilterChange} />
            </div>
          </aside>

          {/* Products */}
          <div className="flex-1">
            {/* Mobile filter toggle & results count */}
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-eco-muted">
                {pagination ? `${pagination.total} products` : 'Loading...'}
              </p>
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="lg:hidden flex items-center gap-2 text-sm text-eco-ink hover:text-eco-olive"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                </svg>
                Filters
              </button>
            </div>

            {/* Mobile filters */}
            {showFilters && (
              <div className="lg:hidden bg-white rounded-2xl border border-eco-olive/10 p-6 mb-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-display text-lg text-eco-ink">Filters</h2>
                  <button
                    onClick={() => setShowFilters(false)}
                    className="text-eco-muted hover:text-eco-ink"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                <ProductFilters filters={filters} onFilterChange={handleFilterChange} />
              </div>
            )}

            {/* Product grid */}
            <ProductGrid
              products={products}
              isLoading={productsLoading || categoryLoading}
              emptyMessage="No products found matching your criteria"
            />

            {/* Pagination */}
            {pagination && pagination.totalPages > 1 && (
              <div className="mt-8 flex justify-center">
                <nav className="flex items-center gap-2">
                  <button
                    onClick={() => handlePageChange(pagination.page - 1)}
                    disabled={!pagination.hasPrev}
                    className="px-3 py-2 rounded-lg border border-eco-olive/30 text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-eco-olive/5"
                  >
                    Previous
                  </button>
                  {Array.from({ length: pagination.totalPages }, (_, i) => i + 1)
                    .filter(page => {
                      const current = pagination.page;
                      return page === 1 || page === pagination.totalPages || (page >= current - 1 && page <= current + 1);
                    })
                    .map((page, index, arr) => {
                      const prevPage = arr[index - 1];
                      const showEllipsis = prevPage && page - prevPage > 1;
                      return (
                        <span key={page} className="flex items-center gap-2">
                          {showEllipsis && <span className="text-eco-muted">...</span>}
                          <button
                            onClick={() => handlePageChange(page)}
                            className={`w-10 h-10 rounded-lg text-sm font-medium ${
                              page === pagination.page
                                ? 'bg-eco-ink text-eco-cream'
                                : 'border border-eco-olive/30 hover:bg-eco-olive/5'
                            }`}
                          >
                            {page}
                          </button>
                        </span>
                      );
                    })}
                  <button
                    onClick={() => handlePageChange(pagination.page + 1)}
                    disabled={!pagination.hasNext}
                    className="px-3 py-2 rounded-lg border border-eco-olive/30 text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-eco-olive/5"
                  >
                    Next
                  </button>
                </nav>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
