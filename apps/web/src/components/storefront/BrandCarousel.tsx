import { useBrands } from '../../hooks/useCategories';
import { Link } from 'react-router-dom';

export function BrandCarousel() {
  const { data, isLoading } = useBrands();
  const brands = data?.data || [];

  if (isLoading) {
    return (
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="animate-pulse">
            <div className="h-6 w-48 bg-eco-olive/20 rounded mb-8 mx-auto" />
            <div className="flex justify-center gap-8">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="w-24 h-12 bg-eco-olive/10 rounded" />
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <p className="text-center text-xs uppercase tracking-[0.3em] text-eco-muted mb-8">
          Trusted Brands
        </p>
        <div className="relative overflow-hidden">
          <div className="flex items-center justify-center flex-wrap gap-8 md:gap-12">
            {brands.map((brand) => (
              <Link
                key={brand.id}
                to={`/brand/${brand.slug}`}
                className="group flex items-center justify-center px-6 py-3 rounded-lg hover:bg-eco-olive/5 transition-colors"
              >
                {brand.logo_url ? (
                  <img
                    src={brand.logo_url}
                    alt={brand.name}
                    className="h-8 w-auto object-contain grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                      e.currentTarget.nextElementSibling?.classList.remove('hidden');
                    }}
                  />
                ) : null}
                <span className={`font-display text-lg text-eco-muted group-hover:text-eco-ink transition-colors ${brand.logo_url ? 'hidden' : ''}`}>
                  {brand.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
