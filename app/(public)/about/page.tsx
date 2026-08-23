import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* HEADER SECTION */}
      <section className="bg-[var(--ink)] text-[var(--cream)] py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 text-center">
          <span className="text-[var(--terracotta)] text-[0.7rem] uppercase tracking-[3px] font-medium mb-3 block">
            About EURL GM FOOD
          </span>
          <h1 className="text-[clamp(2rem,5vw,3rem)] font-medium text-white mb-4">
            Bridging Algerian Produce & Global Markets
          </h1>
          <p className="text-[var(--muted-dk)] text-lg max-w-2xl mx-auto">
            Dedicated to delivering authentic, high-quality agricultural staples from local growers directly to international distributors.
          </p>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="py-[80px] bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-medium text-[var(--ink)]">Rooted in Excellence, Driven by Integrity</h2>
              <p className="text-[var(--muted)] text-lg leading-relaxed">
                GM FOOD was established with a single vision: to showcase the rich agricultural potential of Algeria on the international stage. 
              </p>
              <p className="text-[var(--muted)] leading-relaxed">
                We act as a direct link between dedicated Algerian producers and wholesale buyers worldwide. By managing quality control, packaging, and export logistics under one roof, we eliminate friction and guarantee reliable delivery.
              </p>
            </div>
            <div className="h-[380px] bg-[var(--cream-bg)] rounded-lg overflow-hidden border border-[var(--line)]">
              <img 
                src="https://placehold.co/600x400/FBF6EC/2A1D16?text=Algerian+Agriculture" 
                alt="Algerian Agriculture" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="py-[80px] bg-[var(--cream-bg)] border-t border-[var(--line)]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-medium text-[var(--ink)] mb-4">Why Global Partners Trust Us</h2>
            <p className="text-[var(--muted)] max-w-2xl mx-auto">The pillars behind our export operations.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg border border-[var(--line)]">
              <div className="w-12 h-12 rounded-md bg-[var(--cream-bg)] flex items-center justify-center text-[var(--terracotta)] font-bold text-xl mb-6">
                01
              </div>
              <h3 className="text-xl font-medium text-[var(--ink)] mb-3">Direct Sourcing</h3>
              <p className="text-[var(--muted)] leading-relaxed">
                We work closely with local farms, ensuring fair practices, fresh harvests, and complete origin traceability.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg border border-[var(--line)]">
              <div className="w-12 h-12 rounded-md bg-[var(--cream-bg)] flex items-center justify-center text-[var(--terracotta)] font-bold text-xl mb-6">
                02
              </div>
              <h3 className="text-xl font-medium text-[var(--ink)] mb-3">Seamless Logistics</h3>
              <p className="text-[var(--muted)] leading-relaxed">
                Strategic access to major ports like Algiers and Béjaïa allows us to offer efficient FOB and CIF delivery terms.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg border border-[var(--line)]">
              <div className="w-12 h-12 rounded-md bg-[var(--cream-bg)] flex items-center justify-center text-[var(--terracotta)] font-bold text-xl mb-6">
                03
              </div>
              <h3 className="text-xl font-medium text-[var(--ink)] mb-3">Custom Packaging</h3>
              <p className="text-[var(--muted)] leading-relaxed">
                We cater to diverse market needs with flexible packaging solutions, from retail-ready boxes to bulk industrial containers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="bg-[var(--ink)] text-[var(--cream)] py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="text-2xl font-medium text-white mb-2">Want to learn more about our export capabilities?</h2>
            <p className="text-[var(--muted-dk)]">Get in touch with our commercial team today.</p>
          </div>
          <Link href="/contact" className="btn-flat btn-primary shrink-0">
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
}