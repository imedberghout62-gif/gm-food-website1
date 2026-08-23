import Link from 'next/link';

export default function QualityPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* HEADER SECTION */}
      <section className="bg-[var(--ink)] text-[var(--cream)] py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-[clamp(2rem,5vw,3rem)] font-medium text-white mb-4">Uncompromising Quality</h1>
          <p className="text-[var(--muted-dk)] text-lg max-w-2xl mx-auto">
            From the Algerian soil to your warehouse, every step of our supply chain is rigorously monitored to meet European and international standards.
          </p>
        </div>
      </section>

      {/* STANDARDS & CERTIFICATIONS */}
      <section className="py-[80px] bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <h2 className="text-3xl font-medium text-[var(--ink)] mb-6">Certified Export Ready</h2>
              <p className="text-[var(--muted)] text-lg leading-relaxed mb-6">
                We understand that compliance is non-negotiable for our B2B partners. Our facilities operate under strict HACCP guidelines, ensuring complete food safety and traceability from harvest to export.
              </p>
              <ul className="space-y-4">
                {[
                  'HACCP Compliant Facilities',
                  'ISO 22000 Food Safety Management',
                  'Phytosanitary Certificates Provided per Shipment',
                  'EUR.1 Movement Certificates for EU Customs'
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-[var(--green)] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-[var(--ink)] font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="h-[400px] bg-[var(--cream-bg)] rounded-lg overflow-hidden border border-[var(--line)]">
               <img 
                src="https://placehold.co/600x400/FBF6EC/2A1D16?text=Quality+Control+Facility" 
                alt="Quality Control"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* THE PROCESS GRID */}
      <section className="py-[80px] bg-[var(--cream-bg)] border-t border-[var(--line)]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-medium text-[var(--ink)] mb-4">Our Quality Guarantee</h2>
            <p className="text-[var(--muted)] max-w-2xl mx-auto">How we ensure excellence in every single order.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Source Selection', desc: 'We partner directly with trusted, multi-generational farmers across Algeria to secure only the finest raw harvests.' },
              { title: 'Laboratory Testing', desc: 'Every batch undergoes rigorous independent lab testing for moisture levels, acidity, and sensory profiles before packing.' },
              { title: 'Secure Packaging', desc: 'Products are sealed in export-grade, moisture-resistant packaging designed to withstand international transit.' }
            ].map((step, i) => (
              <div key={i} className="bg-white p-8 rounded-lg border border-[var(--line)] shadow-sm">
                <span className="text-[var(--terracotta)] text-4xl font-light mb-4 block">0{i + 1}</span>
                <h3 className="text-xl font-medium text-[var(--ink)] mb-3">{step.title}</h3>
                <p className="text-[var(--muted)] leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA */}
      <section className="bg-white py-16 border-t border-[var(--line)] text-center">
         <div className="max-w-[800px] mx-auto px-4">
            <h2 className="text-2xl font-medium mb-6">Need specific lab results or certificates?</h2>
            <Link href="/contact" className="btn-flat btn-primary">
              Contact our Quality Team
            </Link>
         </div>
      </section>
    </div>
  );
}