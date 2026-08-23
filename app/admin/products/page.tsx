'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface AdminProduct {
  id: string;
  name: string;
  slug: string;
  packaging: string | null;
  moq: string | null;
  published: boolean;
  category: { name: string };
  images: Array<{ url: string; alt: string }>;
}

export default function AdminProductsPage() {
  const [products, setProducts] = useState<AdminProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const loadProducts = async (showRefreshing = false) => {
    if (showRefreshing) setRefreshing(true);

    try {
      const res = await fetch('/api/admin/products', { cache: 'no-store' });
      if (!res.ok) throw new Error('Failed to load products');

      const data: AdminProduct[] = await res.json();
      setProducts(data);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
      if (showRefreshing) setRefreshing(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  // Delete Product Handler
  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Are you sure you want to delete "${name}"? This action cannot be undone.`)) {
      return;
    }

    setDeletingId(id);
    try {
      const res = await fetch(`/api/admin/products/${id}`, {
        method: 'DELETE',
      });

      if (res.ok) {
        setProducts((prev) => prev.filter((p) => p.id !== id));
      } else {
        const err = await res.json();
        alert(`Failed to delete product: ${err.error || 'Server error'}`);
      }
    } catch (error) {
      alert('Network error while deleting product.');
    } finally {
      setDeletingId(null);
    }
  };

  // Toggle Published Status Handler
  const handleToggleStatus = async (id: string, currentStatus: boolean) => {
    try {
      const res = await fetch(`/api/admin/products/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ published: !currentStatus }),
      });

      if (res.ok) {
        setProducts((prev) =>
          prev.map((p) => (p.id === id ? { ...p, published: !currentStatus } : p))
        );
      } else {
        alert('Failed to update product status.');
      }
    } catch (error) {
      alert('Network error updating status.');
    }
  };

  return (
    <div className="space-y-6 max-w-6xl">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Products Catalog</h1>
          <p className="text-slate-500 text-sm">Manage products shown to international buyers.</p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => loadProducts(true)}
            disabled={refreshing}
            className="bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold px-4 py-2.5 rounded-lg disabled:opacity-70 transition-colors"
          >
            {refreshing ? 'Refreshing...' : 'Refresh'}
          </button>

          <Link
            href="/admin/add-product"
            className="bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            <span>+</span> Add New Product
          </Link>
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-[11px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100">
                <th className="p-4 pl-6">Product</th>
                <th className="p-4">Category</th>
                <th className="p-4">Packaging</th>
                <th className="p-4">MOQ</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right pr-6">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {loading ? (
                <tr>
                  <td colSpan={6} className="p-6 text-center text-slate-500">
                    Loading products...
                  </td>
                </tr>
              ) : products.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-6 text-center text-slate-500">
                    No products found.
                  </td>
                </tr>
              ) : (
                products.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-4 pl-6">
                      <div className="flex items-center gap-3">
                        <img
                          src={p.images[0]?.url || '/dates.jpg'}
                          alt={p.images[0]?.alt || p.name}
                          className="w-12 h-12 rounded-lg object-cover border border-slate-200"
                        />
                        <div>
                          <div className="font-bold text-slate-900">{p.name}</div>
                          <div className="text-xs text-slate-400">{p.slug}</div>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="text-xs font-semibold px-2.5 py-1 bg-slate-100 text-slate-700 rounded-md">
                        {p.category?.name || 'Uncategorized'}
                      </span>
                    </td>
                    <td className="p-4 text-slate-600 max-w-xs">
                      {p.packaging || 'Not specified'}
                    </td>
                    <td className="p-4 text-slate-700 font-medium">
                      {p.moq || 'Not specified'}
                    </td>
                    <td className="p-4">
                      <button
                        onClick={() => handleToggleStatus(p.id, p.published)}
                        className={`px-2.5 py-1 rounded-full text-xs font-semibold transition cursor-pointer ${
                          p.published
                            ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
                            : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                        }`}
                        title="Click to toggle status"
                      >
                        {p.published ? 'Active' : 'Hidden'}
                      </button>
                    </td>
                    <td className="p-4 text-right pr-6 space-x-2">
                      <Link
                        href={`/admin/products/${p.id}/edit`}
                        className="text-xs font-semibold text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg transition inline-block"
                      >
                        Edit
                      </Link>

                      <button
                        onClick={() => handleDelete(p.id, p.name)}
                        disabled={deletingId === p.id}
                        className="text-xs font-semibold text-red-600 hover:text-red-800 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-lg transition disabled:opacity-50"
                      >
                        {deletingId === p.id ? 'Deleting...' : 'Delete'}
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}