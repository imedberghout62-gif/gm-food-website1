'use client';

import { useState, useEffect, ChangeEvent } from 'react';
import { useRouter } from 'next/navigation';

interface Category {
  id: string;
  name: string;
}

interface EditProductPageProps {
  params: {
    id: string;
  };
}

export default function EditProductPage({ params }: EditProductPageProps) {
  const router = useRouter();
  const { id } = params; // Unwrapped directly (No use() hook needed)

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);

  // Image Upload States
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const [form, setForm] = useState({
    name: '',
    shortDesc: '',
    description: '',
    categoryId: '',
    packaging: '',
    moq: '',
    incoterm: 'FOB Algiers',
    shelfLife: '',
    container20: '',
    container40: '',
    origin: 'Algeria',
    hsCode: '',
    certificationsStr: '',
    imageUrl: '',
    published: true,
  });

  // Load categories and initial product data
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch Categories
        const catRes = await fetch('/api/categories');
        const catData = await catRes.json();
        if (Array.isArray(catData)) setCategories(catData);

        // Fetch Product Data
        const prodRes = await fetch(`/api/admin/products/${id}`);
        if (!prodRes.ok) throw new Error('Failed to load product');

        const product = await prodRes.json();

        setForm({
          name: product.name || '',
          shortDesc: product.shortDesc || '',
          description: product.description || '',
          categoryId: product.categoryId || '',
          packaging: product.packaging || '',
          moq: product.moq || '',
          incoterm: product.incoterm || 'FOB Algiers',
          shelfLife: product.shelfLife || '',
          container20: product.container20 || '',
          container40: product.container40 || '',
          origin: product.origin || 'Algeria',
          hsCode: product.hsCode || '',
          certificationsStr: Array.isArray(product.certifications)
            ? product.certifications.join(', ')
            : '',
          imageUrl: product.images?.[0]?.url || '',
          published: product.published ?? true,
        });

        if (product.images?.[0]?.url) {
          setImagePreview(product.images[0].url);
        }
      } catch (err) {
        console.error('Error loading product:', err);
        alert('Could not load product details.');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchData();
    }
  }, [id]);

  // Handle local image selection
  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    let finalImageUrl = form.imageUrl;

    // 1. Upload new image if selected
    if (selectedFile) {
      const formData = new FormData();
      formData.append('file', selectedFile);

      try {
        const uploadRes = await fetch('/api/upload', {
          method: 'POST',
          body: formData,
        });

        const uploadData = await uploadRes.json();
        if (!uploadRes.ok) throw new Error(uploadData.error || 'Upload failed');

        finalImageUrl = uploadData.url;
      } catch (err: any) {
        alert(`Image Upload Error: ${err.message}`);
        setSubmitting(false);
        return;
      }
    }

    // 2. Parse certifications
    const certifications = form.certificationsStr
      .split(',')
      .map((c) => c.trim())
      .filter((c) => c.length > 0);

    // 3. Update Product
    try {
      const res = await fetch(`/api/admin/products/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, imageUrl: finalImageUrl, certifications }),
      });

      if (res.ok) {
        alert('Product updated successfully!');
        router.push('/admin/products');
        router.refresh();
      } else {
        const err = await res.json();
        alert(`Error: ${err.error || 'Failed to update product'}`);
      }
    } catch (error) {
      alert('Failed to submit updates.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto p-12 text-center text-slate-500 font-medium">
        Loading product details...
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-8 bg-white rounded-xl shadow-lg my-10 border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Edit Product</h1>
        <button
          type="button"
          onClick={() => router.back()}
          className="text-sm font-semibold text-slate-600 hover:text-slate-900"
        >
          ← Cancel
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Core Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700">Product Name *</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full mt-1 p-2 border rounded-lg text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700">Category *</label>
            <select
              required
              value={form.categoryId}
              onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
              className="w-full mt-1 p-2 border rounded-lg bg-white text-sm"
            >
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700">Short Description *</label>
          <input
            type="text"
            required
            value={form.shortDesc}
            onChange={(e) => setForm({ ...form, shortDesc: e.target.value })}
            className="w-full mt-1 p-2 border rounded-lg text-sm"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700">Full Description *</label>
          <textarea
            rows={4}
            required
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full mt-1 p-2 border rounded-lg text-sm"
          />
        </div>

        {/* Media */}
        <div className="border-t pt-4">
          <h2 className="text-lg font-bold text-gray-800 mb-3">Product Image</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Replace File from PC
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-emerald-50 file:text-emerald-700 hover:file:bg-emerald-100 cursor-pointer"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Or Image URL
                </label>
                <input
                  type="url"
                  disabled={!!selectedFile}
                  value={form.imageUrl}
                  onChange={(e) => {
                    setForm({ ...form, imageUrl: e.target.value });
                    setImagePreview(e.target.value);
                  }}
                  className="w-full p-2 border rounded-lg text-sm disabled:bg-gray-100"
                />
              </div>
            </div>

            {/* Preview Box */}
            <div className="flex flex-col items-center justify-center border border-dashed rounded-xl p-4 min-h-[140px] bg-gray-50">
              {imagePreview ? (
                <div className="relative w-32 h-32 rounded-lg overflow-hidden border border-gray-200">
                  <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                </div>
              ) : (
                <p className="text-xs text-gray-400">No Image</p>
              )}
            </div>
          </div>
        </div>

        {/* B2B Export Specs */}
        <div className="border-t pt-4">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Export & Logistics Specs</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-600">MOQ</label>
              <input
                type="text"
                value={form.moq}
                onChange={(e) => setForm({ ...form, moq: e.target.value })}
                className="w-full mt-1 p-2 border rounded-lg text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600">Incoterms</label>
              <input
                type="text"
                value={form.incoterm}
                onChange={(e) => setForm({ ...form, incoterm: e.target.value })}
                className="w-full mt-1 p-2 border rounded-lg text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600">HS Code</label>
              <input
                type="text"
                value={form.hsCode}
                onChange={(e) => setForm({ ...form, hsCode: e.target.value })}
                className="w-full mt-1 p-2 border rounded-lg text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600">Packaging Specs</label>
              <input
                type="text"
                value={form.packaging}
                onChange={(e) => setForm({ ...form, packaging: e.target.value })}
                className="w-full mt-1 p-2 border rounded-lg text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600">Shelf Life</label>
              <input
                type="text"
                value={form.shelfLife}
                onChange={(e) => setForm({ ...form, shelfLife: e.target.value })}
                className="w-full mt-1 p-2 border rounded-lg text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600">Certifications</label>
              <input
                type="text"
                value={form.certificationsStr}
                onChange={(e) => setForm({ ...form, certificationsStr: e.target.value })}
                className="w-full mt-1 p-2 border rounded-lg text-sm"
              />
            </div>
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-amber-600 text-white py-3 rounded-lg font-semibold hover:bg-amber-700 transition disabled:opacity-50 text-sm"
        >
          {submitting ? 'Saving Changes...' : 'Save Product Changes'}
        </button>
      </form>
    </div>
  );
}