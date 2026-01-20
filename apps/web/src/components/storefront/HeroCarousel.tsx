import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const slides = [
  {
    id: 1,
    title: 'Smart EV Charging',
    subtitle: 'Power your journey with intelligent home chargers',
    description: 'Save money with off-peak charging and solar integration. Our smart chargers learn your habits.',
    cta: { text: 'Shop EV Chargers', link: '/category/ev-equipment' },
    bgColor: 'from-eco-olive/20 to-eco-lime/30',
    accent: 'bg-eco-olive',
  },
  {
    id: 2,
    title: 'Home Energy Storage',
    subtitle: 'Store sunshine for when you need it most',
    description: 'Battery systems that pay for themselves. Store cheap energy and use it during peak times.',
    cta: { text: 'Shop Batteries', link: '/category/eco-power' },
    bgColor: 'from-eco-amber/20 to-eco-lime/20',
    accent: 'bg-eco-amber',
  },
  {
    id: 3,
    title: 'Heat Pump Revolution',
    subtitle: '3x more efficient than gas boilers',
    description: 'Slash your heating bills and carbon footprint with air source heat pumps.',
    cta: { text: 'Shop Heat Pumps', link: '/category/heating-cooling' },
    bgColor: 'from-eco-ink/10 to-eco-olive/20',
    accent: 'bg-eco-ink',
  },
];

export function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const slide = slides[currentSlide];

  return (
    <section className={`relative overflow-hidden bg-gradient-to-br ${slide.bgColor} transition-all duration-700`}>
      <div className="absolute inset-0 eco-grid opacity-20" />
      <div className="relative max-w-7xl mx-auto px-4 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            <span className={`inline-block px-3 py-1 text-xs font-medium text-white rounded-full ${slide.accent}`}>
              Featured
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-eco-ink leading-tight">
              {slide.title}
            </h1>
            <p className="text-xl text-eco-muted">{slide.subtitle}</p>
            <p className="text-eco-muted max-w-md">{slide.description}</p>
            <div className="flex flex-wrap gap-4">
              <Link to={slide.cta.link} className="eco-button eco-button-solid">
                {slide.cta.text}
              </Link>
              <Link to="/products" className="eco-button eco-button-outline">
                Browse All Products
              </Link>
            </div>
          </div>
          <div className="hidden md:block">
            <div className="relative">
              <div className="absolute inset-0 bg-eco-olive/10 rounded-3xl blur-2xl transform rotate-3" />
              <div className="relative bg-white/50 backdrop-blur rounded-3xl p-8 border border-eco-olive/20">
                <div className="aspect-square flex items-center justify-center">
                  <div className="text-center">
                    <div className={`w-24 h-24 rounded-full ${slide.accent} mx-auto mb-4 flex items-center justify-center`}>
                      <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                    <p className="font-display text-2xl text-eco-ink">{slide.title}</p>
                    <p className="text-sm text-eco-muted mt-2">Premium eco-tech solutions</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Slide indicators */}
        <div className="flex justify-center gap-2 mt-12">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentSlide
                  ? 'w-8 bg-eco-ink'
                  : 'bg-eco-ink/30 hover:bg-eco-ink/50'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
