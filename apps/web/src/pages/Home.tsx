import { Link } from 'react-router-dom';

const highlightStats = [
  { label: 'Install partners', value: '120+' },
  { label: 'Active chargers', value: '9,400' },
  { label: 'Energy saved', value: '18.2 GWh' },
];

const productTiles = [
  {
    name: 'EV Chargers',
    description: 'Fast, smart chargers with load balancing and solar sync.',
  },
  {
    name: 'Home Batteries',
    description: 'Store surplus energy and keep your home running overnight.',
  },
  {
    name: 'Solar Kits',
    description: 'Premium panels and inverters tuned for high yield rooftops.',
  },
  {
    name: 'Energy Monitors',
    description: 'Real-time usage insights that cut waste instantly.',
  },
];

const serviceSteps = [
  {
    title: 'Assess',
    description: 'We map your site, fleet, and energy goals in under 48 hours.',
  },
  {
    title: 'Design',
    description: 'Custom bundles that blend EV, storage, and solar for max ROI.',
  },
  {
    title: 'Install',
    description: 'Certified partners deliver clean installs with minimal downtime.',
  },
  {
    title: 'Optimize',
    description: 'Ongoing performance tracking and proactive support.',
  },
];

const valueProps = [
  {
    title: 'Energy that pays you back',
    detail: 'Smart tariff routing and peak-shave automation built in.',
  },
  {
    title: 'Hardware that looks premium',
    detail: 'Design-forward units that blend into modern architecture.',
  },
  {
    title: 'All-in-one ecosystem',
    detail: 'One dashboard for charge, store, and spend analytics.',
  },
];

export function Home() {
  return (
    <div className="min-h-screen bg-eco-cream text-eco-ink">
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 eco-grid" />
        <div className="absolute -top-24 right-0 h-64 w-64 rounded-full bg-eco-lime/30 blur-3xl" />
        <div className="absolute top-32 left-0 h-72 w-72 rounded-full bg-eco-amber/30 blur-3xl" />

        <nav className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-eco-ink text-eco-cream font-display text-lg">
              EK
            </span>
            <div>
              <p className="font-display text-xl">Eco King</p>
              <p className="text-xs text-eco-muted">Green energy supply</p>
            </div>
          </div>
          <div className="hidden items-center gap-6 text-sm md:flex">
            <a href="#products" className="hover:text-eco-olive transition-colors">
              Products
            </a>
            <a href="#solutions" className="hover:text-eco-olive transition-colors">
              Solutions
            </a>
            <a href="#process" className="hover:text-eco-olive transition-colors">
              Process
            </a>
            <a href="#impact" className="hover:text-eco-olive transition-colors">
              Impact
            </a>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/sign-in"
              className="text-sm font-medium text-eco-ink/80 hover:text-eco-ink transition-colors"
            >
              Sign in
            </Link>
            <Link to="/sign-up" className="eco-button eco-button-solid text-sm">
              Get a quote
            </Link>
          </div>
        </nav>

        <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 px-6 pb-20 pt-12 md:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-eco-olive/30 bg-eco-cream/70 px-4 py-2 text-xs uppercase tracking-[0.2em] text-eco-olive">
              Clean energy storefront
            </p>
            <h1 className="mt-6 font-display text-4xl leading-tight md:text-6xl">
              Green energy gear fit for modern living.
            </h1>
            <p className="mt-4 text-lg text-eco-muted">
              Eco King curates premium EV charging, storage, and solar tech that
              makes every home or fleet more independent and efficient.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link to="/sign-up" className="eco-button eco-button-solid">
                Build my package
              </Link>
              <a href="#products" className="eco-button eco-button-outline">
                Browse gear
              </a>
            </div>
            <div className="mt-10 grid gap-6 sm:grid-cols-3">
              {highlightStats.map((stat) => (
                <div key={stat.label} className="eco-stat">
                  <p className="font-display text-2xl">{stat.value}</p>
                  <p className="text-xs text-eco-muted uppercase tracking-wide">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="eco-card eco-float">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-widest text-eco-muted">
                    Smart bundle
                  </p>
                  <p className="mt-2 font-display text-2xl">EV + Solar Sync</p>
                  <p className="mt-2 text-sm text-eco-muted">
                    Charge 3x faster while storing surplus energy for nights and
                    weekends.
                  </p>
                </div>
                <span className="rounded-full bg-eco-olive/20 px-3 py-1 text-xs text-eco-olive">
                  New
                </span>
              </div>
              <div className="mt-6 space-y-4">
                <div className="eco-meter">
                  <span>Charge speed</span>
                  <div>
                    <div style={{ width: '82%' }} />
                  </div>
                </div>
                <div className="eco-meter">
                  <span>Solar capture</span>
                  <div>
                    <div style={{ width: '74%' }} />
                  </div>
                </div>
                <div className="eco-meter">
                  <span>Backup reserve</span>
                  <div>
                    <div style={{ width: '66%' }} />
                  </div>
                </div>
              </div>
              <div className="mt-6 flex items-center justify-between text-xs text-eco-muted">
                <span>Starts at $3,800</span>
                <span>Install in 10 days</span>
              </div>
            </div>
            <div className="absolute -bottom-10 -left-8 hidden rounded-3xl border border-eco-olive/20 bg-eco-cream/90 p-4 text-xs text-eco-muted shadow-md md:block">
              <p className="font-display text-base text-eco-ink">98%</p>
              <p>Customer satisfaction</p>
            </div>
          </div>
        </div>
      </header>

      <main>
        <section id="products" className="mx-auto max-w-6xl px-6 py-20">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-eco-olive">
                Featured gear
              </p>
              <h2 className="mt-3 font-display text-3xl md:text-4xl">
                Build your green energy stack.
              </h2>
            </div>
            <Link to="/sign-up" className="eco-button eco-button-outline">
              Schedule a consult
            </Link>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {productTiles.map((product) => (
              <div key={product.name} className="eco-card">
                <div className="flex items-center justify-between">
                  <p className="font-display text-xl">{product.name}</p>
                  <span className="text-xs text-eco-olive">Eco Pick</span>
                </div>
                <p className="mt-3 text-sm text-eco-muted">{product.description}</p>
                <div className="mt-6 flex items-center gap-3 text-xs text-eco-muted">
                  <span className="rounded-full bg-eco-olive/10 px-3 py-1">Certified</span>
                  <span className="rounded-full bg-eco-amber/20 px-3 py-1">
                    Rapid install
                  </span>
                  <span className="rounded-full bg-eco-ink/10 px-3 py-1">
                    10-year support
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section
          id="solutions"
          className="relative overflow-hidden bg-eco-ink py-20 text-eco-cream"
        >
          <div className="absolute inset-0 opacity-60">
            <div className="absolute right-12 top-10 h-72 w-72 rounded-full bg-eco-olive/30 blur-3xl" />
            <div className="absolute -left-8 bottom-0 h-72 w-72 rounded-full bg-eco-amber/20 blur-3xl" />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-[1fr_1.2fr]">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-eco-cream/70">
                Why Eco King
              </p>
              <h2 className="mt-4 font-display text-3xl md:text-4xl">
                Products, installs, and software in one place.
              </h2>
              <p className="mt-4 text-sm text-eco-cream/70">
                We help homeowners and fleet operators switch to clean energy
                without the guesswork. Every product is vetted for performance
                and backed by our optimization team.
              </p>
              <div className="mt-8 space-y-4">
                {valueProps.map((item) => (
                  <div key={item.title} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="font-display text-lg">{item.title}</p>
                    <p className="mt-2 text-sm text-eco-cream/70">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              <div className="eco-panel">
                <p className="text-xs uppercase tracking-[0.2em] text-eco-cream/70">
                  Fleet ready
                </p>
                <p className="mt-4 font-display text-2xl">Charge depots faster.</p>
                <p className="mt-2 text-sm text-eco-cream/70">
                  Modular hubs that scale from 5 to 150 vehicles with onsite
                  storage.
                </p>
              </div>
              <div className="eco-panel">
                <p className="text-xs uppercase tracking-[0.2em] text-eco-cream/70">
                  Home ready
                </p>
                <p className="mt-4 font-display text-2xl">Power resilient homes.</p>
                <p className="mt-2 text-sm text-eco-cream/70">
                  Seamless integrations with smart meters, apps, and solar.
                </p>
              </div>
              <div className="eco-panel">
                <p className="text-xs uppercase tracking-[0.2em] text-eco-cream/70">
                  Energy trading
                </p>
                <p className="mt-4 font-display text-2xl">Sell power back.</p>
                <p className="mt-2 text-sm text-eco-cream/70">
                  Automatically route stored energy when rates spike.
                </p>
              </div>
              <div className="eco-panel">
                <p className="text-xs uppercase tracking-[0.2em] text-eco-cream/70">
                  Service crew
                </p>
                <p className="mt-4 font-display text-2xl">White-glove installs.</p>
                <p className="mt-2 text-sm text-eco-cream/70">
                  Dedicated project managers and remote monitoring included.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="process" className="mx-auto max-w-6xl px-6 py-20">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-eco-olive">
                Our process
              </p>
              <h2 className="mt-3 font-display text-3xl md:text-4xl">
                Energy upgrades in four clear steps.
              </h2>
            </div>
            <a href="#impact" className="eco-button eco-button-outline">
              View impact
            </a>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {serviceSteps.map((step, index) => (
              <div key={step.title} className="eco-card">
                <p className="text-xs text-eco-muted">0{index + 1}</p>
                <p className="mt-4 font-display text-xl">{step.title}</p>
                <p className="mt-2 text-sm text-eco-muted">{step.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="impact" className="mx-auto max-w-6xl px-6 pb-24">
          <div className="rounded-[32px] bg-eco-lime/30 p-10 md:p-14">
            <div className="flex flex-wrap items-center justify-between gap-8">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-eco-olive">
                  Impact
                </p>
                <h2 className="mt-3 font-display text-3xl md:text-4xl">
                  Cleaner energy, measurable results.
                </h2>
                <p className="mt-3 text-sm text-eco-muted">
                  Track energy output, charging efficiency, and emissions
                  reductions in one dashboard.
                </p>
              </div>
              <Link to="/sign-up" className="eco-button eco-button-solid">
                Talk to Eco King
              </Link>
            </div>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              <div className="eco-stat eco-stat-dark">
                <p className="font-display text-3xl">42%</p>
                <p className="text-xs uppercase tracking-wide text-eco-muted">
                  Avg. energy cost drop
                </p>
              </div>
              <div className="eco-stat eco-stat-dark">
                <p className="font-display text-3xl">24 hrs</p>
                <p className="text-xs uppercase tracking-wide text-eco-muted">
                  Monitoring response time
                </p>
              </div>
              <div className="eco-stat eco-stat-dark">
                <p className="font-display text-3xl">15k+</p>
                <p className="text-xs uppercase tracking-wide text-eco-muted">
                  Tonnes CO2 offset
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-eco-olive/20 bg-eco-cream">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-8 text-sm text-eco-muted">
          <span>Eco King. Clean energy products and services.</span>
          <span>hello@ecoking.com • 1-800-ECO-KING</span>
        </div>
      </footer>
    </div>
  );
}
