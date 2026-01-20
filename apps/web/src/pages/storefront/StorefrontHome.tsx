import { Link } from 'react-router-dom';
import { HeroCarousel, InfoBar, CategoryNav, BrandCarousel, ProductGrid, NewsletterSignup } from '../../components/storefront';
import { useFeaturedProducts } from '../../hooks/useProducts';

export function StorefrontHome() {
  const { data, isLoading } = useFeaturedProducts(8);
  const featuredProducts = data?.data || [];

  return (
    <>
      <HeroCarousel />
      <InfoBar />
      <CategoryNav />

      {/* Featured Products */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-eco-olive mb-2">
                Featured Products
              </p>
              <h2 className="font-display text-2xl md:text-3xl text-eco-ink">
                Popular This Season
              </h2>
            </div>
            <Link
              to="/products"
              className="text-sm text-eco-olive hover:text-eco-ink font-medium flex items-center gap-1"
            >
              View All Products
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
          <ProductGrid products={featuredProducts} isLoading={isLoading} />
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-eco-cream">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-xs uppercase tracking-[0.3em] text-eco-olive mb-2">
              Why Eco King
            </p>
            <h2 className="font-display text-2xl md:text-3xl text-eco-ink">
              The Green Energy Experts
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-eco-olive/10 flex items-center justify-center">
                <svg className="w-8 h-8 text-eco-olive" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="font-display text-xl text-eco-ink mb-2">Expert Advice</h3>
              <p className="text-sm text-eco-muted">
                Our team of certified installers and energy experts are here to guide you through every step.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-eco-olive/10 flex items-center justify-center">
                <svg className="w-8 h-8 text-eco-olive" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-display text-xl text-eco-ink mb-2">Best Prices</h3>
              <p className="text-sm text-eco-muted">
                Competitive pricing with flexible payment options including 0% finance available.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-eco-olive/10 flex items-center justify-center">
                <svg className="w-8 h-8 text-eco-olive" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="font-display text-xl text-eco-ink mb-2">Fast Delivery</h3>
              <p className="text-sm text-eco-muted">
                Next-day delivery on stocked items. Free UK delivery on orders over £500.
              </p>
            </div>
          </div>
        </div>
      </section>

      <BrandCarousel />
      <NewsletterSignup />
    </>
  );
}
