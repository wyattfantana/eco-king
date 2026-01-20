import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCategories } from '../../hooks/useCategories';

export function Header() {
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { data: categoriesData } = useCategories();
  const categories = categoriesData?.data || [];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-eco-cream border-b border-eco-olive/20">
      {/* Top bar */}
      <div className="bg-eco-ink text-eco-cream text-xs py-2">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <span>Free UK delivery on orders over £500</span>
          <div className="hidden sm:flex items-center gap-4">
            <span>Call us: 0800 ECO KING</span>
            <span>|</span>
            <Link to="/sign-in" className="hover:text-eco-lime transition-colors">Trade Account</Link>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 shrink-0">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-eco-ink text-eco-cream font-display text-lg">
              EK
            </span>
            <div className="hidden sm:block">
              <p className="font-display text-xl text-eco-ink">Eco King</p>
              <p className="text-xs text-eco-muted">Green energy supply</p>
            </div>
          </Link>

          {/* Search */}
          <form onSubmit={handleSearch} className="flex-1 max-w-xl hidden md:block">
            <div className="relative">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full px-4 py-2.5 pl-10 rounded-full border border-eco-olive/30 bg-white focus:outline-none focus:border-eco-olive focus:ring-1 focus:ring-eco-olive"
              />
              <svg
                className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-eco-muted"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
          </form>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <Link
              to="/sign-in"
              className="hidden sm:flex items-center gap-2 text-sm text-eco-ink hover:text-eco-olive transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
              <span>Account</span>
            </Link>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-eco-ink hover:text-eco-olive"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile search */}
        <form onSubmit={handleSearch} className="mt-3 md:hidden">
          <div className="relative">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="w-full px-4 py-2.5 pl-10 rounded-full border border-eco-olive/30 bg-white focus:outline-none focus:border-eco-olive"
            />
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-eco-muted"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
        </form>
      </div>

      {/* Category navigation */}
      <nav className="hidden md:block border-t border-eco-olive/10 bg-eco-cream/50">
        <div className="max-w-7xl mx-auto px-4">
          <ul className="flex items-center gap-1">
            <li>
              <Link
                to="/products"
                className="block px-4 py-3 text-sm font-medium text-eco-ink hover:text-eco-olive hover:bg-eco-olive/5 rounded-t-lg transition-colors"
              >
                All Products
              </Link>
            </li>
            {categories.map((category) => (
              <li key={category.id}>
                <Link
                  to={`/category/${category.slug}`}
                  className="block px-4 py-3 text-sm font-medium text-eco-ink hover:text-eco-olive hover:bg-eco-olive/5 rounded-t-lg transition-colors"
                >
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-eco-olive/10 bg-eco-cream">
          <nav className="max-w-7xl mx-auto px-4 py-4">
            <ul className="space-y-2">
              <li>
                <Link
                  to="/products"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-2 text-sm font-medium text-eco-ink hover:text-eco-olive hover:bg-eco-olive/5 rounded-lg"
                >
                  All Products
                </Link>
              </li>
              {categories.map((category) => (
                <li key={category.id}>
                  <Link
                    to={`/category/${category.slug}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-4 py-2 text-sm font-medium text-eco-ink hover:text-eco-olive hover:bg-eco-olive/5 rounded-lg"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
              <li className="pt-2 border-t border-eco-olive/10">
                <Link
                  to="/sign-in"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-2 text-sm font-medium text-eco-ink hover:text-eco-olive hover:bg-eco-olive/5 rounded-lg"
                >
                  Sign In / Trade Account
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
}
