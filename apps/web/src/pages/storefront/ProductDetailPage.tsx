import { useParams, Link } from 'react-router-dom';
import { useProduct } from '../../hooks/useProducts';
import { ProductGrid } from '../../components/storefront';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { data, isLoading, error } = useProduct(slug || '');

  const product = data?.data;
  const relatedProducts = data?.related || [];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-eco-cream">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="animate-pulse">
            <div className="h-4 bg-eco-olive/20 rounded w-48 mb-8" />
            <div className="grid md:grid-cols-2 gap-12">
              <div className="aspect-square bg-eco-olive/10 rounded-2xl" />
              <div className="space-y-4">
                <div className="h-8 bg-eco-olive/20 rounded w-3/4" />
                <div className="h-4 bg-eco-olive/10 rounded w-1/2" />
                <div className="h-10 bg-eco-olive/20 rounded w-1/3 mt-6" />
                <div className="h-20 bg-eco-olive/10 rounded mt-4" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-eco-cream flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-display text-2xl text-eco-ink mb-4">Product Not Found</h1>
          <p className="text-eco-muted mb-6">The product you're looking for doesn't exist or has been removed.</p>
          <Link to="/products" className="eco-button eco-button-solid">
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  const hasDiscount = product.compare_at_price && product.compare_at_price > product.price_inc_vat;
  const discountPercent = hasDiscount
    ? Math.round((1 - product.price_inc_vat / product.compare_at_price!) * 100)
    : 0;

  const stockStatusConfig = {
    in_stock: { label: 'In Stock', className: 'text-green-700 bg-green-100', icon: '✓' },
    low_stock: { label: 'Low Stock - Order Soon', className: 'text-amber-700 bg-amber-100', icon: '!' },
    out_of_stock: { label: 'Out of Stock', className: 'text-red-700 bg-red-100', icon: '✗' },
  };
  const stockInfo = stockStatusConfig[product.stock_status];

  return (
    <div className="min-h-screen bg-eco-cream">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-eco-olive/10">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <nav className="flex items-center gap-2 text-sm flex-wrap">
            <Link to="/" className="text-eco-muted hover:text-eco-olive">Home</Link>
            <span className="text-eco-muted">/</span>
            <Link to="/products" className="text-eco-muted hover:text-eco-olive">Products</Link>
            {product.category && (
              <>
                <span className="text-eco-muted">/</span>
                <Link to={`/category/${product.category.slug}`} className="text-eco-muted hover:text-eco-olive">
                  {product.category.name}
                </Link>
              </>
            )}
            <span className="text-eco-muted">/</span>
            <span className="text-eco-ink">{product.name}</span>
          </nav>
        </div>
      </div>

      {/* Product details */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* Image */}
          <div className="space-y-4">
            <div className="relative aspect-square bg-white rounded-2xl border border-eco-olive/10 overflow-hidden">
              {product.image_url ? (
                <img
                  src={product.image_url}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.src = `https://placehold.co/600x600/f7f4ed/5d6b55?text=${encodeURIComponent(product.name)}`;
                  }}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-eco-cream/50">
                  <div className="text-center p-8">
                    <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-eco-olive/10 flex items-center justify-center">
                      <svg className="w-12 h-12 text-eco-olive" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                    <span className="text-eco-muted font-display">{product.name}</span>
                  </div>
                </div>
              )}

              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {product.is_new && (
                  <span className="px-3 py-1 text-sm font-medium bg-eco-olive text-white rounded-full">
                    New
                  </span>
                )}
                {hasDiscount && (
                  <span className="px-3 py-1 text-sm font-medium bg-red-500 text-white rounded-full">
                    Save {discountPercent}%
                  </span>
                )}
              </div>
            </div>

            {/* Additional images (placeholder) */}
            {product.images && product.images.length > 0 && (
              <div className="flex gap-3 overflow-x-auto pb-2">
                {product.images.map((img, index) => (
                  <div key={index} className="w-20 h-20 shrink-0 rounded-lg border border-eco-olive/10 bg-white overflow-hidden">
                    <img src={img} alt={`${product.name} ${index + 1}`} className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div>
            {/* Brand */}
            {product.brand && (
              <Link
                to={`/brand/${product.brand.slug}`}
                className="inline-block text-sm text-eco-olive hover:text-eco-ink mb-2"
              >
                {product.brand.name}
              </Link>
            )}

            {/* Name */}
            <h1 className="font-display text-3xl md:text-4xl text-eco-ink">{product.name}</h1>

            {/* Category */}
            {product.category && (
              <Link
                to={`/category/${product.category.slug}`}
                className="inline-block text-sm text-eco-muted hover:text-eco-olive mt-2"
              >
                {product.category.name}
              </Link>
            )}

            {/* Price */}
            <div className="mt-6 p-4 bg-white rounded-xl border border-eco-olive/10">
              <div className="flex items-baseline gap-3">
                <span className="font-display text-3xl text-eco-ink">
                  £{Number(product.price_inc_vat).toFixed(2)}
                </span>
                {hasDiscount && (
                  <span className="text-lg text-eco-muted line-through">
                    £{Number(product.compare_at_price).toFixed(2)}
                  </span>
                )}
                <span className="text-sm text-eco-muted">inc VAT</span>
              </div>
              <p className="text-sm text-eco-muted mt-1">
                £{Number(product.price_ex_vat).toFixed(2)} ex VAT
              </p>
            </div>

            {/* Stock status */}
            <div className="mt-4">
              <span className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium ${stockInfo.className}`}>
                {stockInfo.icon} {stockInfo.label}
              </span>
            </div>

            {/* Short description */}
            {product.short_description && (
              <p className="mt-6 text-eco-muted">{product.short_description}</p>
            )}

            {/* CTA Buttons (Browse only - no cart) */}
            <div className="mt-6 space-y-3">
              <a
                href="tel:0800326546"
                className="eco-button eco-button-solid w-full justify-center"
              >
                Call to Order: 0800 ECO KING
              </a>
              <Link
                to={`/category/${product.category?.slug || ''}`}
                className="eco-button eco-button-outline w-full justify-center"
              >
                Browse Similar Products
              </Link>
            </div>

            {/* Key features */}
            <div className="mt-8 space-y-3">
              {product.warranty_years && (
                <div className="flex items-center gap-3 text-sm">
                  <svg className="w-5 h-5 text-eco-olive" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  <span>{product.warranty_years} Year Warranty</span>
                </div>
              )}
              <div className="flex items-center gap-3 text-sm">
                <svg className="w-5 h-5 text-eco-olive" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                </svg>
                <span>Free UK Delivery on orders over £500</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <svg className="w-5 h-5 text-eco-olive" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>Finance options available</span>
              </div>
            </div>
          </div>
        </div>

        {/* Full description */}
        {product.description && (
          <div className="mt-12 bg-white rounded-2xl border border-eco-olive/10 p-6 md:p-8">
            <h2 className="font-display text-xl text-eco-ink mb-4">Product Description</h2>
            <div className="prose prose-eco max-w-none text-eco-muted">
              <p className="whitespace-pre-line">{product.description}</p>
            </div>
          </div>
        )}

        {/* Specifications */}
        {product.specifications && Object.keys(product.specifications).length > 0 && (
          <div className="mt-8 bg-white rounded-2xl border border-eco-olive/10 p-6 md:p-8">
            <h2 className="font-display text-xl text-eco-ink mb-4">Specifications</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {Object.entries(product.specifications).map(([key, value]) => (
                <div key={key} className="flex justify-between py-2 border-b border-eco-olive/10">
                  <span className="text-eco-muted">{key}</span>
                  <span className="text-eco-ink font-medium">{value}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Related products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <h2 className="font-display text-2xl text-eco-ink mb-6">Related Products</h2>
            <ProductGrid products={relatedProducts} />
          </div>
        )}
      </div>
    </div>
  );
}
