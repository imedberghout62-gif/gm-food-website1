import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* HERO SECTION */}
      <section className="relative bg-[var(--ink)] text-[var(--cream)] py-24 sm:py-32">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 text-center">
          <span className="text-[var(--terracotta)] text-sm uppercase tracking-[3px] font-medium mb-4 block">
            EURL GM FOOD — Algerian Food Exporter
          </span>
          <h1 className="text-[clamp(2.5rem,6vw,4rem)] font-medium text-white mb-6 leading-tight">
            Premium Agricultural Staples <br className="hidden sm:inline" /> Sourced from Algerian Soil
          </h1>
          <p className="text-[var(--muted-dk)] text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Direct B2B supply of certified Deglet Nour dates, extra virgin olive oil, and premium semolina couscous to global markets.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact" className="btn-flat btn-primary w-full sm:w-auto">
              Request Export Quote
            </Link>
            <Link href="/products" className="btn-flat border border-white text-white hover:bg-white hover:text-black transition-colors w-full sm:w-auto">
              View all products
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS SHOWCASE */}
      <section className="py-[80px] bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-medium text-[var(--ink)] mb-4">Our Core Export Range</h2>
            <p className="text-[var(--muted)] max-w-xl mx-auto">
              Sourced with care, packed to international standard, and shipped worldwide. Click any category to explore related products.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Dates */}
            <Link 
              href="/products?category=dates"
              className="group bg-[var(--cream-bg)] rounded-lg overflow-hidden border border-[var(--line)] flex flex-col hover:border-[var(--terracotta)] transition-colors"
            >
              <div className="h-64 overflow-hidden">
                <img 
                  src="/dates.jpg" 
                  alt="Deglet Nour Dates" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <span className="text-[var(--terracotta)] text-xs uppercase tracking-wider font-medium">Dates</span>
                  <h3 className="text-xl font-medium text-[var(--ink)] mt-1 mb-2 group-hover:text-[var(--terracotta)] transition-colors">
                    Deglet Nour Dates
                  </h3>
                  <p className="text-[var(--muted)] text-sm mb-4">
                    Authentic Algerian amber dates on branches, highly prized for soft texture and rich honeyed taste.
                  </p>
                </div>
                <span className="text-sm font-medium text-[var(--ink)] group-hover:text-[var(--terracotta)] transition-colors flex items-center gap-1">
                  View Specifications →
                </span>
              </div>
            </Link>

            {/* Olive Oil */}
            <Link 
              href="/products?category=olive-oil"
              className="group bg-[var(--cream-bg)] rounded-lg overflow-hidden border border-[var(--line)] flex flex-col hover:border-[var(--terracotta)] transition-colors"
            >
              <div className="h-64 overflow-hidden">
                <img 
                  src="/oliveoil.jpg" 
                  alt="Extra Virgin Olive Oil" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <span className="text-[var(--terracotta)] text-xs uppercase tracking-wider font-medium">Oils</span>
                  <h3 className="text-xl font-medium text-[var(--ink)] mt-1 mb-2 group-hover:text-[var(--terracotta)] transition-colors">
                    Extra Virgin Olive Oil
                  </h3>
                  <p className="text-[var(--muted)] text-sm mb-4">
                    First cold-pressed from traditional Mediterranean groves, offering rich fruitiness and low acidity.
                  </p>
                </div>
                <span className="text-sm font-medium text-[var(--ink)] group-hover:text-[var(--terracotta)] transition-colors flex items-center gap-1">
                  View Specifications →
                </span>
              </div>
            </Link>

            {/* Couscous & Grains */}
            <Link 
              href="/products?category=grains"
              className="group bg-[var(--cream-bg)] rounded-lg overflow-hidden border border-[var(--line)] flex flex-col hover:border-[var(--terracotta)] transition-colors"
            >
              <div className="h-64 overflow-hidden">
                <img 
                  src="/couscous.jpg" 
                  alt="Traditional Couscous" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <span className="text-[var(--terracotta)] text-xs uppercase tracking-wider font-medium">Staples</span>
                  <h3 className="text-xl font-medium text-[var(--ink)] mt-1 mb-2 group-hover:text-[var(--terracotta)] transition-colors">
                    Traditional Couscous
                  </h3>
                  <p className="text-[var(--muted)] text-sm mb-4">
                    Rolled hard-durum wheat semolina available in fine, medium, and large/pearl grain sizes.
                  </p>
                </div>
                <span className="text-sm font-medium text-[var(--ink)] group-hover:text-[var(--terracotta)] transition-colors flex items-center gap-1">
                  View Specifications →
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}