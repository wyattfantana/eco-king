import { useCategories, useBrands } from '../../hooks/useCategories';
import type { ProductFilters as FilterType } from '../../hooks/useProducts';

interface ProductFiltersProps {
  filters: FilterType;
  onFilterChange: (filters: FilterType) => void;
}

export function ProductFilters({ filters, onFilterChange }: ProductFiltersProps) {
  const { data: categoriesData } = useCategories();
  const { data: brandsData } = useBrands();

  const categories = categoriesData?.data || [];
  const brands = brandsData?.data || [];

  const sortOptions = [
    { value: 'newest', label: 'Newest First' },
    { value: 'price_asc', label: 'Price: Low to High' },
    { value: 'price_desc', label: 'Price: High to Low' },
    { value: 'name_asc', label: 'Name: A to Z' },
    { value: 'name_desc', label: 'Name: Z to A' },
  ];

  return (
    <div className="space-y-6">
      {/* Sort */}
      <div>
        <label className="block text-sm font-display text-eco-ink mb-2">
          Sort By
        </label>
        <select
          value={filters.sort || 'newest'}
          onChange={(e) => onFilterChange({ ...filters, sort: e.target.value as FilterType['sort'] })}
          className="w-full px-3 py-2 rounded-lg border border-eco-olive/30 bg-white text-sm focus:outline-none focus:border-eco-olive focus:ring-1 focus:ring-eco-olive"
        >
          {sortOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      {/* Categories */}
      <div>
        <label className="block text-sm font-display text-eco-ink mb-2">
          Category
        </label>
        <select
          value={filters.category || ''}
          onChange={(e) => onFilterChange({ ...filters, category: e.target.value || undefined })}
          className="w-full px-3 py-2 rounded-lg border border-eco-olive/30 bg-white text-sm focus:outline-none focus:border-eco-olive focus:ring-1 focus:ring-eco-olive"
        >
          <option value="">All Categories</option>
          {categories.map((category) => (
            <option key={category.id} value={category.slug}>
              {category.name}
            </option>
          ))}
        </select>
      </div>

      {/* Brands */}
      <div>
        <label className="block text-sm font-display text-eco-ink mb-2">
          Brand
        </label>
        <select
          value={filters.brand || ''}
          onChange={(e) => onFilterChange({ ...filters, brand: e.target.value || undefined })}
          className="w-full px-3 py-2 rounded-lg border border-eco-olive/30 bg-white text-sm focus:outline-none focus:border-eco-olive focus:ring-1 focus:ring-eco-olive"
        >
          <option value="">All Brands</option>
          {brands.map((brand) => (
            <option key={brand.id} value={brand.slug}>
              {brand.name}
            </option>
          ))}
        </select>
      </div>

      {/* Price Range */}
      <div>
        <label className="block text-sm font-display text-eco-ink mb-2">
          Price Range
        </label>
        <div className="flex gap-2 items-center">
          <input
            type="number"
            placeholder="Min"
            value={filters.min_price || ''}
            onChange={(e) => onFilterChange({ ...filters, min_price: e.target.value ? Number(e.target.value) : undefined })}
            className="w-full px-3 py-2 rounded-lg border border-eco-olive/30 bg-white text-sm focus:outline-none focus:border-eco-olive focus:ring-1 focus:ring-eco-olive"
          />
          <span className="text-eco-muted">-</span>
          <input
            type="number"
            placeholder="Max"
            value={filters.max_price || ''}
            onChange={(e) => onFilterChange({ ...filters, max_price: e.target.value ? Number(e.target.value) : undefined })}
            className="w-full px-3 py-2 rounded-lg border border-eco-olive/30 bg-white text-sm focus:outline-none focus:border-eco-olive focus:ring-1 focus:ring-eco-olive"
          />
        </div>
      </div>

      {/* In Stock */}
      <div>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={filters.in_stock || false}
            onChange={(e) => onFilterChange({ ...filters, in_stock: e.target.checked || undefined })}
            className="w-4 h-4 rounded border-eco-olive/30 text-eco-olive focus:ring-eco-olive"
          />
          <span className="text-sm text-eco-ink">In Stock Only</span>
        </label>
      </div>

      {/* Clear Filters */}
      {(filters.category || filters.brand || filters.min_price || filters.max_price || filters.in_stock) && (
        <button
          onClick={() => onFilterChange({ sort: filters.sort })}
          className="w-full py-2 text-sm text-eco-olive hover:text-eco-ink border border-eco-olive/30 rounded-lg hover:bg-eco-olive/5 transition-colors"
        >
          Clear Filters
        </button>
      )}
    </div>
  );
}
