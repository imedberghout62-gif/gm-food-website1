import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

interface ProductPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;

  const product = await prisma.product.findUnique({
    where: { slug },
    include: {
      category: true,
      images: true,
    },
  });

  if (!product) {
    notFound();
  }

  const primaryImage =
    product.images?.[0]?.url ||
    'https://images.unsplash.com/photo-1546069901-ba9599a7e63c';

  return (
    <div className="max-w-6xl mx-auto p-6 my-8">
      {/* Back Button */}
      <Link
        href="/products"
        className="inline-flex items-center text-sm font-medium text-emerald-700 hover:underline mb-6"
      >
        ← Back to Products Catalog
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        {/* Left Column: Image Gallery */}
        <div>
          <div className="relative h-96 w-full rounded-xl overflow-hidden bg-gray-100 border border-gray-100">
            <img
              src={primaryImage}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            {product.origin && (
              <span className="absolute top-4 right-4 bg-emerald-800 text-white text-xs font-semibold px-3 py-1.5 rounded-lg shadow-sm">
                Origin: {product.origin}
              </span>
            )}
          </div>

          {/* Certifications Badges */}
          {product.certifications.length > 0 && (
            <div className="mt-6">
              <h3 className="text-sm font-semibold text-gray-700 mb-2">
                Quality & Export Certifications:
              </h3>
              <div className="flex flex-wrap gap-2">
                {product.certifications.map((cert) => (
                  <span
                    key={cert}
                    className="bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs px-3 py-1 rounded-md font-medium"
                  >
                    ✓ {cert}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Title & B2B Specs Table */}
        <div className="flex flex-col justify-between">
          <div>
            <span className="text-xs font-bold text-emerald-700 uppercase tracking-widest">
              {product.category?.name || 'Category'}
            </span>
            <h1 className="text-3xl font-bold text-gray-900 mt-1 mb-3">
              {product.name}
            </h1>
            <p className="text-gray-600 text-base mb-6 leading-relaxed">
              {product.description}
            </p>

            {/* B2B Export Specification Details */}
            <div className="bg-gray-50 rounded-xl p-5 border border-gray-200 space-y-3 text-sm">
              <h3 className="text-sm font-bold text-gray-800 border-b pb-2">
                Logistics & Technical Specs
              </h3>

              <div className="grid grid-cols-2 gap-2 text-gray-700">
                <div>
                  <span className="text-gray-500 block text-xs">Minimum Order (MOQ)</span>
                  <span className="font-semibold">{product.moq || 'N/A'}</span>
                </div>
                <div>
                  <span className="text-gray-500 block text-xs">Incoterm</span>
                  <span className="font-semibold">{product.incoterm || 'FOB Algiers'}</span>
                </div>
                <div>
                  <span className="text-gray-500 block text-xs">HS Code</span>
                  <span className="font-semibold">{product.hsCode || 'N/A'}</span>
                </div>
                <div>
                  <span className="text-gray-500 block text-xs">Shelf Life</span>
                  <span className="font-semibold">{product.shelfLife || 'N/A'}</span>
                </div>
                <div>
                  <span className="text-gray-500 block text-xs">Packaging</span>
                  <span className="font-semibold">{product.packaging || 'N/A'}</span>
                </div>
                <div>
                  <span className="text-gray-500 block text-xs">Country of Origin</span>
                  <span className="font-semibold">{product.origin || 'Algeria'}</span>
                </div>
              </div>

              {(product.container20 || product.container40) && (
                <div className="pt-3 border-t border-gray-200 grid grid-cols-2 gap-2">
                  <div>
                    <span className="text-gray-500 block text-xs">20ft Container Load</span>
                    <span className="font-semibold">{product.container20 || 'N/A'}</span>
                  </div>
                  <div>
                    <span className="text-gray-500 block text-xs">40ft Container Load</span>
                    <span className="font-semibold">{product.container40 || 'N/A'}</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Action CTA */}
          <div className="mt-8 pt-6 border-t border-gray-100 flex gap-4">
            <Link
              href="/contact"
              className="flex-1 bg-emerald-700 hover:bg-emerald-800 text-white text-center py-3 rounded-xl font-semibold shadow transition"
            >
              Request Export Quote / RFQ
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}