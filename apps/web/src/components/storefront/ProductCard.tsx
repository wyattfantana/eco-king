import { Link } from 'react-router-dom';
import type { StorefrontProduct } from '../../hooks/useProducts';

interface ProductCardProps {
  product: StorefrontProduct;
}

export function ProductCard({ product }: ProductCardProps) {
  const hasDiscount = product.compare_at_price && product.compare_at_price > product.price_inc_vat;
  const discountPercent = hasDiscount
    ? Math.round((1 - product.price_inc_vat / product.compare_at_price!) * 100)
    : 0;

  const stockStatusConfig = {
    in_stock: { label: 'In Stock', className: 'text-green-700 bg-green-100' },
    low_stock: { label: 'Low Stock', className: 'text-amber-700 bg-amber-100' },
    out_of_stock: { label: 'Out of Stock', className: 'text-red-700 bg-red-100' },
  };

  const stockInfo = stockStatusConfig[product.stock_status];

  return (
    <Link
      to={`/products/${product.slug}`}
      className="group bg-white rounded-2xl border border-eco-olive/10 overflow-hidden hover:shadow-lg hover:border-eco-olive/30 transition-all duration-300"
    >
      {/* Image */}
      <div className="relative aspect-square bg-eco-cream/50 overflow-hidden">
        {product.image_url ? (
          <img
            src={product.image_url}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={(e) => {
              e.currentTarget.src = `https://placehold.co/400x400/f7f4ed/5d6b55?text=${encodeURIComponent(product.name)}`;
            }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="text-center p-4">
              <div className="w-16 h-16 mx-auto mb-2 rounded-full bg-eco-olive/10 flex items-center justify-center">
                <svg className="w-8 h-8 text-eco-olive" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <span className="text-sm text-eco-muted font-display">{product.name}</span>
            </div>
          </div>
        )}

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.is_new && (
            <span className="px-2 py-1 text-xs font-medium bg-eco-olive text-white rounded-full">
              New
            </span>
          )}
          {hasDiscount && (
            <span className="px-2 py-1 text-xs font-medium bg-red-500 text-white rounded-full">
              Save {discountPercent}%
            </span>
          )}
        </div>

        {/* Brand badge */}
        {product.brand && (
          <div className="absolute top-3 right-3">
            <span className="px-2 py-1 text-xs font-medium bg-white/90 text-eco-muted rounded-full shadow-sm">
              {product.brand.name}
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Category */}
        {product.category && (
          <p className="text-xs text-eco-olive uppercase tracking-wide mb-1">
            {product.category.name}
          </p>
        )}

        {/* Name */}
        <h3 className="font-display text-lg text-eco-ink group-hover:text-eco-olive transition-colors line-clamp-2">
          {product.name}
        </h3>

        {/* Short description */}
        {product.short_description && (
          <p className="mt-1 text-sm text-eco-muted line-clamp-2">
            {product.short_description}
          </p>
        )}

        {/* Price */}
        <div className="mt-3 space-y-1">
          <div className="flex items-baseline gap-2">
            <span className="font-display text-xl text-eco-ink">
              £{Number(product.price_inc_vat).toFixed(2)}
            </span>
            {hasDiscount && (
              <span className="text-sm text-eco-muted line-through">
                £{Number(product.compare_at_price).toFixed(2)}
              </span>
            )}
          </div>
          <p className="text-xs text-eco-muted">
            £{Number(product.price_ex_vat).toFixed(2)} ex VAT
          </p>
        </div>

        {/* Footer */}
        <div className="mt-3 flex items-center justify-between">
          <span className={`text-xs px-2 py-0.5 rounded-full ${stockInfo.className}`}>
            {stockInfo.label}
          </span>
          {product.warranty_years && (
            <span className="text-xs text-eco-muted">
              {product.warranty_years} year warranty
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
