import { prisma } from '@/lib/prisma';
import Link from 'next/link';

// Forces Next.js to fetch fresh products from DB on every page visit
export const dynamic = 'force-dynamic';

export default async function ProductsPage() {
  const products = await prisma.product.findMany({
    where: { published: true },
    include: {
      category: true,
      images: true,
    },
    orderBy: { sortOrder: 'asc' },
  });

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="mb-8 border-b pb-4">
        <h1 className="text-3xl font-bold text-gray-900">Export Products Catalog</h1>
        <p className="text-gray-600 mt-1">Browse our complete range of food & agricultural products.</p>
      </div>

      {products.length === 0 ? (
        <div className="bg-yellow-50 border border-yellow-200 text-yellow-800 p-6 rounded-xl">
          No published products available. Add and publish products from the admin panel!
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => {
            const primaryImage =
              product.images?.[0]?.url ||
              'https://images.unsplash.com/photo-1546069901-ba9599a7e63c';

            return (
              <div
                key={product.id}
                className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden flex flex-col justify-between hover:shadow-lg transition"
              >
                <div>
                  <div className="relative h-48 w-full bg-gray-100">
                    <img
                      src={primaryImage}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                    {product.origin && (
                      <span className="absolute top-3 right-3 bg-emerald-800 text-white text-xs font-semibold px-2.5 py-1 rounded-md">
                        {product.origin}
                      </span>
                    )}
                  </div>

                  <div className="p-5">
                    <span className="text-xs font-bold text-emerald-700 uppercase tracking-wide">
                      {product.category?.name || 'General'}
                    </span>
                    <h2 className="text-xl font-bold text-gray-900 mt-1">
                      {product.name}
                    </h2>
                    <p className="text-gray-600 text-sm mt-2 line-clamp-2">
                      {product.shortDesc}
                    </p>

                    {product.certifications?.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-3">
                        {product.certifications.map((cert) => (
                          <span
                            key={cert}
                            className="bg-gray-100 text-gray-700 text-xs px-2 py-0.5 rounded font-medium"
                          >
                            {cert}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="p-5 bg-gray-50 border-t border-gray-100 flex justify-between items-center text-xs text-gray-600">
                  <div>
                    <span className="block font-semibold text-gray-800">
                      MOQ: {product.moq || 'N/A'}
                    </span>
                    <span>Incoterm: {product.incoterm || 'FOB Algiers'}</span>
                  </div>
                  <Link
                    href={`/products/${product.slug}`}
                    className="bg-emerald-700 hover:bg-emerald-800 text-white px-3 py-1.5 rounded-lg text-sm font-medium transition"
                  >
                    View Specs
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}