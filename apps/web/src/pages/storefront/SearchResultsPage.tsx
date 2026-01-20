import { useSearchParams, Link } from 'react-router-dom';
import { ProductGrid } from '../../components/storefront';
import { useProductSearch } from '../../hooks/useProducts';

export function SearchResultsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const page = Number(searchParams.get('page')) || 1;

  const { data, isLoading } = useProductSearch(query, page, 20);
  const products = data?.data || [];
  const pagination = data?.pagination;

  const handlePageChange = (newPage: number) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', newPage.toString());
    setSearchParams(params);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-eco-cream">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-eco-olive/10">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <nav className="flex items-center gap-2 text-sm">
            <Link to="/" className="text-eco-muted hover:text-eco-olive">Home</Link>
            <span className="text-eco-muted">/</span>
            <span className="text-eco-ink">Search Results</span>
          </nav>
        </div>
      </div>

      {/* Header */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <h1 className="font-display text-3xl md:text-4xl text-eco-ink">
            Search Results
          </h1>
          {query && (
            <p className="mt-2 text-eco-muted">
              {isLoading ? 'Searching...' : (
                <>
                  {pagination?.total || 0} results for "<span className="text-eco-ink">{query}</span>"
                </>
              )}
            </p>
          )}
        </div>
      </div>

      {/* Results */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {!query ? (
          <div className="text-center py-16">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-eco-olive/10 flex items-center justify-center">
              <svg className="w-8 h-8 text-eco-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <h2 className="font-display text-xl text-eco-ink mb-2">Enter a search term</h2>
            <p className="text-eco-muted">Use the search bar above to find products</p>
          </div>
        ) : query.length < 2 ? (
          <div className="text-center py-16">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-eco-olive/10 flex items-center justify-center">
              <svg className="w-8 h-8 text-eco-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <h2 className="font-display text-xl text-eco-ink mb-2">Search term too short</h2>
            <p className="text-eco-muted">Please enter at least 2 characters</p>
          </div>
        ) : (
          <>
            <ProductGrid
              products={products}
              isLoading={isLoading}
              emptyMessage={`No products found for "${query}"`}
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
                    .filter(p => {
                      const current = pagination.page;
                      return p === 1 || p === pagination.totalPages || (p >= current - 1 && p <= current + 1);
                    })
                    .map((p, index, arr) => {
                      const prevPage = arr[index - 1];
                      const showEllipsis = prevPage && p - prevPage > 1;
                      return (
                        <span key={p} className="flex items-center gap-2">
                          {showEllipsis && <span className="text-eco-muted">...</span>}
                          <button
                            onClick={() => handlePageChange(p)}
                            className={`w-10 h-10 rounded-lg text-sm font-medium ${
                              p === pagination.page
                                ? 'bg-eco-ink text-eco-cream'
                                : 'border border-eco-olive/30 hover:bg-eco-olive/5'
                            }`}
                          >
                            {p}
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

            {/* No results suggestions */}
            {!isLoading && products.length === 0 && (
              <div className="mt-8 text-center">
                <h3 className="font-display text-lg text-eco-ink mb-4">Suggestions:</h3>
                <ul className="text-eco-muted space-y-2">
                  <li>Check your spelling</li>
                  <li>Try more general terms</li>
                  <li>Try different keywords</li>
                </ul>
                <Link to="/products" className="eco-button eco-button-solid mt-6">
                  Browse All Products
                </Link>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
